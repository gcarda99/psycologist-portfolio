import {access, mkdir, rm, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {promisify} from 'node:util';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {brotliCompress, gzip} from 'node:zlib';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDirectory = path.join(projectRoot, 'build');
const serverBuildDirectory = path.join(projectRoot, '.prerender');
const templatePath = path.join(buildDirectory, 'index.html');
const gzipAsync = promisify(gzip);
const brotliCompressAsync = promisify(brotliCompress);

const HEAD_PLACEHOLDER = '<!--app-head-->';
const ROOT_PLACEHOLDER = '<div id="root"></div>';

const escapeAttribute = (value) => value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;');

// "/" -> index.html, "/404" -> 404.html, "/a/b" -> a/b.html e a/b/index.html
const outputsFor = (route) => {
    if (route.path === '/') {
        return ['index.html'];
    }
    if (route.kind === 'notFound') {
        return ['404.html'];
    }

    const relativePath = route.path.replace(/^\//, '');
    return [`${relativePath}.html`, path.join(relativePath, 'index.html')];
};

const writeWithCompressedVariants = async (outputPath, content) => {
    const buffer = Buffer.from(content);
    const [gzipContent, brotliContent] = await Promise.all([
        gzipAsync(buffer),
        brotliCompressAsync(buffer)
    ]);

    await mkdir(path.dirname(outputPath), {recursive: true});
    await Promise.all([
        writeFile(outputPath, buffer),
        writeFile(`${outputPath}.gz`, gzipContent),
        writeFile(`${outputPath}.br`, brotliContent)
    ]);
};

// Un preload verso un file inesistente sprecherebbe banda e non accelererebbe l'LCP.
const assertBuildAssetExists = async (assetUrl, routePath) => {
    try {
        await access(path.join(buildDirectory, assetUrl.replace(/^\//, '')));
    } catch {
        throw new Error(`L'asset in preload "${assetUrl}" della route ${routePath} non esiste nella build client.`);
    }
};

try {
    const serverEntry = pathToFileURL(path.join(serverBuildDirectory, 'entry-server.js')).href;
    const {render, seoRoutes, notFoundRoute, renderHead, renderSitemap} = await import(serverEntry);
    const template = await readFile(templatePath, 'utf8');

    for (const placeholder of [HEAD_PLACEHOLDER, ROOT_PLACEHOLDER]) {
        if (!template.includes(placeholder)) {
            throw new Error(`Il template client non contiene il segnaposto ${placeholder}.`);
        }
    }

    for (const route of [...seoRoutes, notFoundRoute]) {
        if (route.preloadImage) {
            await assertBuildAssetExists(route.preloadImage, route.path);
        }

        const appHtml = await render(route.path);
        const rootMarkup = `<div id="root" data-prerendered-path="${escapeAttribute(route.path)}">${appHtml}</div>`;
        const document = template
            .replace(HEAD_PLACEHOLDER, () => renderHead(route))
            .replace(ROOT_PLACEHOLDER, () => rootMarkup);

        for (const output of outputsFor(route)) {
            await writeWithCompressedVariants(path.join(buildDirectory, output), document);
            console.log(`Prerendered ${route.path} -> build/${output.replaceAll('\\', '/')}`);
        }
    }

    await writeFile(path.join(buildDirectory, 'sitemap.xml'), renderSitemap(seoRoutes));
    console.log(`Generated build/sitemap.xml (${seoRoutes.length} URL)`);
} finally {
    await rm(serverBuildDirectory, {recursive: true, force: true});
}
