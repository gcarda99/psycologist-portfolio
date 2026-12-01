import landing from '../assets/webp/landing.webp'
import {professionalData} from './professionalData'

export const headerData = {
    name: professionalData.displayName,
    title: professionalData.shortTitle,
    headline: 'Psicologa a Mercato San Severino',
    description: "\"Non giudicare ogni giorno dal raccolto che raccogli, ma dai semi che pianti.\"",
    image: landing,
    imageAlt: `${professionalData.displayName}, psicologa a Mercato San Severino`,
    resumeName: `CV - ${professionalData.name}`
}
