import {professionalData} from '../data/professionalData';
import {contactsData} from '../data/contactsData';
import {socialsData} from '../data/socialsData';
import {faqData} from '../data/faqData';
import {educationData} from '../data/educationData';
import {visibleServicePages, servicePath} from '../data/servicePagesData';
import {SITE_URL, SITE_NAME, SITE_LANGUAGE, DEFAULT_SOCIAL_IMAGE, absoluteUrl} from './site';

/*
 * Dati strutturati schema.org (JSON-LD) generati in fase di build.
 * Devono descrivere solo informazioni visibili sul sito e verificate:
 * contenuti, sedi e servizi arrivano dagli stessi file di src/data usati dalla UI.
 */

const ids = {
    person: `${SITE_URL}/#person`,
    business: `${SITE_URL}/#localbusiness`,
    salutepsy: `${SITE_URL}/#salutepsy`,
    metastudio: `${SITE_URL}/#metastudio`,
    website: `${SITE_URL}/#website`,
    faq: `${SITE_URL}/#faq`
};

// Profili esterni che rappresentano la stessa persona (segnali di coerenza per Google).
const externalProfiles = [
    'https://maps.app.goo.gl/YkpeMDmYMswDH8U18',
    socialsData.linkedIn,
    'https://www.miodottore.it/mariaelisabetta-albano/psicologo/mercato-san-severino',
    'https://www.salutepsy.it/dott-ssa-elisabetta-albano/',
    socialsData.instagram,
    socialsData.tikTok
];

const areaServed = [
    {'@type': 'City', name: 'Mercato San Severino'},
    {'@type': 'City', name: 'Castel San Giorgio'},
    {'@type': 'AdministrativeArea', name: 'Provincia di Salerno'},
    {
        '@type': 'Country',
        name: 'Italia',
        description: 'Consulenze online disponibili su tutto il territorio nazionale'
    }
];

const findAddress = (id) => {
    const address = contactsData.addresses.find((item) => item.id === id);

    if (!address?.postalAddress || !address?.geo) {
        throw new Error(`Indirizzo strutturato mancante in contactsData per "${id}"`);
    }

    return address;
};

const postalAddress = (address) => ({'@type': 'PostalAddress', ...address.postalAddress});

const geoCoordinates = (address) => ({'@type': 'GeoCoordinates', ...address.geo});

// Converte un nodo React (stringhe, frammenti, <strong>…) in testo semplice per il JSON-LD.
const toPlainText = (node) => {
    if (node === null || node === undefined || typeof node === 'boolean') {
        return '';
    }
    if (typeof node === 'string' || typeof node === 'number') {
        return String(node);
    }
    if (Array.isArray(node)) {
        return node.map(toPlainText).join('');
    }
    if (node.props) {
        return toPlainText(node.props.children);
    }
    return '';
};

const normalizeText = (text) => text.replace(/\s+/g, ' ').trim();

const completedInstitutions = () => [
    ...new Set(
        educationData
            .filter((education) => /^\d{4}$/.test(String(education.endYear)))
            .map((education) => education.institution)
    )
];

const personNode = () => ({
    '@type': 'Person',
    '@id': ids.person,
    name: professionalData.name,
    givenName: professionalData.givenName,
    familyName: professionalData.familyName,
    alternateName: [...professionalData.alternateNames, professionalData.displayName],
    honorificPrefix: 'Dott.ssa',
    jobTitle: 'Psicologa, Psicoterapeuta in formazione',
    description: 'Psicologa iscritta all\'Albo degli Psicologi della Campania e Psicoterapeuta in formazione ad orientamento sistemico-relazionale. Si occupa di supporto psicologico per bambini, adolescenti, adulti e coppie, disturbi dell\'apprendimento, ADHD, Parent Training e supporto alla genitorialità.',
    url: `${SITE_URL}/`,
    image: DEFAULT_SOCIAL_IMAGE.url,
    telephone: professionalData.phone.value,
    knowsLanguage: 'it',
    knowsAbout: [
        'Supporto psicologico',
        'Psicologia sistemico-relazionale',
        'Disturbi specifici dell\'apprendimento',
        'Bisogni educativi speciali',
        'ADHD',
        'Parent training',
        'Neuropsicologia'
    ],
    alumniOf: completedInstitutions().map((name) => ({'@type': 'CollegeOrUniversity', name})),
    memberOf: {
        '@type': 'Organization',
        name: 'Ordine degli Psicologi della Campania',
        url: 'https://www.oprc.it/'
    },
    sameAs: [...externalProfiles, professionalData.registerUrl],
    hasOccupation: {
        '@type': 'Occupation',
        name: 'Psicologa',
        occupationLocation: {'@type': 'Country', name: 'Italia'}
    },
    worksFor: [
        {'@id': ids.business},
        {'@id': ids.salutepsy},
        {'@id': ids.metastudio}
    ]
});

const offerCatalog = () => ({
    '@type': 'OfferCatalog',
    name: 'Servizi psicologici',
    itemListElement: visibleServicePages.map((page) => ({
        '@type': 'Offer',
        itemOffered: {
            '@type': 'Service',
            '@id': `${absoluteUrl(servicePath(page.slug))}#service`,
            name: page.name,
            description: page.summary,
            url: absoluteUrl(servicePath(page.slug))
        }
    }))
});

const businessNode = ({withCatalog = false} = {}) => {
    const studio = findAddress('mercato-san-severino');

    return {
        '@type': 'MedicalBusiness',
        '@id': ids.business,
        name: `${professionalData.displayName} - Psicologa`,
        description: 'Studio di psicologia a Mercato San Severino (SA): supporto psicologico per bambini, adolescenti, adulti e coppie, DSA e BES, ADHD, Parent Training e supporto alla genitorialità. Consulenze in studio e online.',
        url: `${SITE_URL}/`,
        image: DEFAULT_SOCIAL_IMAGE.url,
        telephone: professionalData.phone.value,
        priceRange: '€€',
        currenciesAccepted: 'EUR',
        paymentAccepted: 'Contanti, Bonifico bancario',
        address: postalAddress(studio),
        geo: geoCoordinates(studio),
        hasMap: studio.googleMapsUrl,
        containedInPlace: {'@id': ids.metastudio},
        areaServed,
        ...(withCatalog ? {hasOfferCatalog: offerCatalog()} : {})
    };
};

const partnerNodes = () => {
    const studio = findAddress('mercato-san-severino');
    const salutePsy = findAddress('castel-san-giorgio');

    return [
        {
            '@type': 'MedicalBusiness',
            '@id': ids.salutepsy,
            name: 'SalutePsy',
            description: `Centro di Psicologia, Neuropsicologia e Psicoterapia presso cui la ${professionalData.displayName} collabora come libera professionista.`,
            url: 'https://www.salutepsy.it/',
            address: postalAddress(salutePsy),
            geo: geoCoordinates(salutePsy),
            hasMap: salutePsy.googleMapsUrl
        },
        {
            '@type': 'LocalBusiness',
            '@id': ids.metastudio,
            name: 'Meta Studio APS',
            description: `Associazione di promozione sociale presso cui si trova lo studio della ${professionalData.displayName}.`,
            address: postalAddress(studio)
        }
    ];
};

const websiteNode = () => ({
    '@type': 'WebSite',
    '@id': ids.website,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: `Sito ufficiale della ${professionalData.displayName}, Psicologa e Psicoterapeuta in formazione ad orientamento sistemico-relazionale a Mercato San Severino (SA).`,
    inLanguage: SITE_LANGUAGE,
    publisher: {'@id': ids.person}
});

const faqNode = () => ({
    '@type': 'FAQPage',
    '@id': ids.faq,
    mainEntity: faqData.map((faq) => ({
        '@type': 'Question',
        name: normalizeText(toPlainText(faq.question)),
        acceptedAnswer: {
            '@type': 'Answer',
            text: normalizeText(toPlainText(faq.answer))
        }
    }))
});

const webPageNode = (route, extra = {}) => {
    const url = absoluteUrl(route.path);

    return {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: route.title,
        description: route.description,
        inLanguage: SITE_LANGUAGE,
        isPartOf: {'@id': ids.website},
        ...extra
    };
};

const breadcrumbNode = (route, items) => ({
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(route.path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path)
    }))
});

const homeGraph = (route) => [
    personNode(),
    businessNode({withCatalog: true}),
    ...partnerNodes(),
    websiteNode(),
    webPageNode(route, {
        about: {'@id': ids.business},
        primaryImageOfPage: DEFAULT_SOCIAL_IMAGE.url
    }),
    faqNode()
];

const serviceGraph = (route) => {
    const page = route.service;
    const url = absoluteUrl(route.path);

    return [
        websiteNode(),
        personNode(),
        businessNode(),
        webPageNode(route, {
            breadcrumb: {'@id': `${url}#breadcrumb`},
            about: {'@id': `${url}#service`},
            author: {'@id': ids.person},
            reviewedBy: {'@id': ids.person},
            lastReviewed: page.lastReviewed,
            dateModified: page.lastReviewed
        }),
        breadcrumbNode(route, [
            {name: 'Home', path: '/'},
            {name: 'Servizi', path: '/#services'},
            {name: page.name, path: route.path}
        ]),
        {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: page.name,
            serviceType: page.name,
            description: page.summary,
            url,
            provider: {'@id': ids.business},
            areaServed
        }
    ];
};

const legalGraph = (route) => [
    websiteNode(),
    webPageNode(route, {breadcrumb: {'@id': `${absoluteUrl(route.path)}#breadcrumb`}}),
    breadcrumbNode(route, [
        {name: 'Home', path: '/'},
        {name: 'Privacy Policy', path: route.path}
    ])
];

const graphBuilders = {
    home: homeGraph,
    service: serviceGraph,
    legal: legalGraph
};

export function buildStructuredData(route) {
    const build = graphBuilders[route.kind];

    if (!build) {
        return null;
    }

    return {
        '@context': 'https://schema.org',
        '@graph': build(route)
    };
}
