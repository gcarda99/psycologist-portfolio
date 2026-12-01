import {professionalData} from '../data/professionalData';
import {buildStructuredData} from './structuredData';
import {DEFAULT_SOCIAL_IMAGE, SITE_LOCALE, SITE_NAME, absoluteUrl} from './site';

/*
 * Generazione dei tag <head> e della sitemap in fase di build.
 * L'output viene iniettato da scripts/prerender.mjs al posto di <!--app-head-->.
 */

const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

// Impedisce che il contenuto JSON chiuda prematuramente il tag <script>.
const serializeJsonLd = (data) => JSON.stringify(data).replaceAll('<', '\\u003c');

const metaName = (name, content) => `<meta name="${name}" content="${escapeHtml(content)}"/>`;
const metaProperty = (property, content) => `<meta property="${property}" content="${escapeHtml(content)}"/>`;

export function renderHead(route) {
    const canonical = route.noindex ? null : absoluteUrl(route.path);
    const image = DEFAULT_SOCIAL_IMAGE;
    const structuredData = buildStructuredData(route);

    const tags = [
        `<title>${escapeHtml(route.title)}</title>`,
        metaName('description', route.description),
        metaName('robots', route.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
        canonical && `<link rel="canonical" href="${escapeHtml(canonical)}"/>`,
        metaName('author', professionalData.displayName),
        metaName('geo.region', 'IT-SA'),
        metaName('geo.placename', 'Mercato San Severino, Salerno'),

        metaProperty('og:site_name', SITE_NAME),
        metaProperty('og:locale', SITE_LOCALE),
        metaProperty('og:type', 'website'),
        metaProperty('og:title', route.title),
        metaProperty('og:description', route.description),
        canonical && metaProperty('og:url', canonical),
        metaProperty('og:image', image.url),
        metaProperty('og:image:width', String(image.width)),
        metaProperty('og:image:height', String(image.height)),
        metaProperty('og:image:alt', image.alt),

        metaName('twitter:card', 'summary_large_image'),
        metaName('twitter:title', route.title),
        metaName('twitter:description', route.description),
        metaName('twitter:image', image.url),
        metaName('twitter:image:alt', image.alt),

        route.preloadImage && `<link rel="preload" as="image" href="${escapeHtml(route.preloadImage)}" type="image/webp" fetchpriority="high"/>`,
        structuredData && `<script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`
    ];

    return tags.filter(Boolean).join('\n        ');
}

export function renderSitemap(routes) {
    const urls = routes
        .filter((route) => !route.noindex)
        .map((route) => [
            '  <url>',
            `    <loc>${escapeHtml(absoluteUrl(route.path))}</loc>`,
            route.lastmod && `    <lastmod>${route.lastmod}</lastmod>`,
            route.changefreq && `    <changefreq>${route.changefreq}</changefreq>`,
            route.priority && `    <priority>${route.priority}</priority>`,
            '  </url>'
        ].filter(Boolean).join('\n'));

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        '</urlset>',
        ''
    ].join('\n');
}
