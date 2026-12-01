import {professionalData} from '../data/professionalData';

// Origine canonica: tutte le URL assolute (canonical, Open Graph, sitemap, JSON-LD) partono da qui.
export const SITE_URL = 'https://www.psicologalbano.it';
export const SITE_NAME = `${professionalData.displayName} — Psicologa`;
export const SITE_LOCALE = 'it_IT';
export const SITE_LANGUAGE = 'it-IT';

export const DEFAULT_SOCIAL_IMAGE = {
    url: `${SITE_URL}/og-image.png`,
    width: 1200,
    height: 630,
    alt: `${professionalData.displayName} — Psicologa a Mercato San Severino (SA)`
};

export const absoluteUrl = (path) => new URL(path, `${SITE_URL}/`).href;
