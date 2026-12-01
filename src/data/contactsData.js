import {professionalData} from './professionalData'

// postalAddress e geo alimentano anche i dati strutturati (src/seo/structuredData.js)
export const contactsData = {
    whatsapp: professionalData.whatsapp,
    email: professionalData.email,
    phone: professionalData.phone,
    addresses: [
        {
            id: 'mercato-san-severino',
            type: 'studio',
            locationName: 'Meta Studio APS',
            relationship: 'Presso Meta Studio APS:',
            label: 'Via Carmine Amato, 12, 84085 Mercato San Severino (SA)',
            googleMapsUrl: 'https://maps.app.goo.gl/YkpeMDmYMswDH8U18',
            postalAddress: {
                streetAddress: 'Via Carmine Amato, 12',
                postalCode: '84085',
                addressLocality: 'Mercato San Severino',
                addressRegion: 'SA',
                addressCountry: 'IT'
            },
            geo: {latitude: 40.774637, longitude: 14.7339974}
        },
        {
            id: 'castel-san-giorgio',
            type: 'studio',
            locationName: 'SalutePsy',
            relationship: 'Presso SalutePsy:',
            label: 'Via Palmiro Togliatti, 21, 84083 Castel San Giorgio (SA)',
            googleMapsUrl: 'https://maps.app.goo.gl/8v5y6kNmY6RcDqY38',
            postalAddress: {
                streetAddress: 'Via Palmiro Togliatti, 21',
                postalCode: '84083',
                addressLocality: 'Castel San Giorgio',
                addressRegion: 'SA',
                addressCountry: 'IT'
            },
            geo: {latitude: 40.7732118, longitude: 14.6699735}
        },
        {
            id: 'online',
            type: 'online',
            label: 'Sedute anche Online'
        }
    ]
}