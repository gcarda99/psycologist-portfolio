import {headerData} from '../data/headerData';
import {visibleServicePages, servicePath} from '../data/servicePagesData';
import {homeSeo, legalSeo, notFoundSeo} from './pageSeo';

/*
 * Registro delle pagine pubbliche, usato solo in fase di build
 * (src/entry-server.jsx → scripts/prerender.mjs).
 *
 * Ogni voce genera un file HTML prerenderizzato con il proprio <head>
 * e una riga della sitemap. Aggiornare `lastmod` (AAAA-MM-GG) quando il
 * contenuto della pagina cambia in modo significativo.
 *
 * Una nuova pagina pubblica va aggiunta qui e in src/App.js.
 */
export const seoRoutes = [
    {
        ...homeSeo,
        kind: 'home',
        lastmod: '2026-12-01',
        changefreq: 'monthly',
        priority: '1.0',
        preloadImage: headerData.image
    },
    ...visibleServicePages.map((page) => ({
        path: servicePath(page.slug),
        title: page.seoTitle,
        description: page.seoDescription,
        kind: 'service',
        service: page,
        lastmod: page.lastReviewed,
        changefreq: 'yearly',
        priority: '0.8'
    })),
    {
        ...legalSeo,
        kind: 'legal',
        lastmod: '2026-07-16',
        changefreq: 'yearly',
        priority: '0.3'
    }
];

// Servita dall'hosting con stato HTTP 404 per ogni URL inesistente: non va in sitemap.
export const notFoundRoute = {
    ...notFoundSeo,
    kind: 'notFound',
    noindex: true
};
