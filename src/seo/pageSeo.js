import {professionalData} from '../data/professionalData';

/*
 * Title e description delle pagine non legate ai servizi.
 * Il file è importato anche dal client (Helmet), quindi deve restare leggero.
 * I metadati delle pagine servizio sono in src/data/servicePagesData.js.
 */

const name = professionalData.displayName;

export const homeSeo = {
    path: '/',
    title: `Psicologa a Mercato San Severino (SA) | ${name}`,
    description: 'Psicologa a Mercato San Severino (SA): supporto per bambini, adolescenti, adulti e coppie, DSA, ADHD e parent training. Anche a Castel San Giorgio e online.'
};

export const legalSeo = {
    path: '/info-legale',
    title: `Privacy Policy | ${name}`,
    description: `Informativa sul trattamento dei dati personali e sull'utilizzo di Google Analytics nel sito della ${name}.`
};

export const notFoundSeo = {
    path: '/404',
    title: `Pagina non trovata | ${name}`,
    description: 'La pagina richiesta non esiste o è stata spostata.'
};
