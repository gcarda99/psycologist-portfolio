/* eslint-disable */
import {BsClipboardData} from "react-icons/bs";
import {FaChalkboardTeacher, FaChild} from "react-icons/fa";
import {LuBrain} from "react-icons/lu";
import {MdCastForEducation, MdFamilyRestroom, MdOutlinePsychologyAlt} from "react-icons/md";
import {GiBrainstorm} from "react-icons/gi";
import {FaHandHoldingMedical, FaHandsHoldingChild} from "react-icons/fa6";

// pageSlug collega ogni card alla pagina /servizi/<slug> definita in servicePagesData.js


export const servicesData = [
    {
        id: 1,
        title: 'Supporto Psicologico (bambini, coppie, adulti)',
        pageSlug: 'supporto-psicologico',
        icon: <MdOutlinePsychologyAlt/>
    },
    {
        id: 2,
        title: 'Parent Training',
        pageSlug: 'parent-training',
        icon: <MdFamilyRestroom/>
    },
    {
        id: 3,
        title: 'Potenziamento Abilità Cognitive',
        pageSlug: 'riabilitazione-neuropsicologica',
        icon: <GiBrainstorm/>
    },
    {
        id: 4,
        title: 'Potenziamento degli Apprendimenti',
        pageSlug: 'dsa-bes',
        icon: <LuBrain/>
    },
    {
        id: 5,
        title: 'Tutoring DSA e BES',
        pageSlug: 'dsa-bes',
        icon: <FaChalkboardTeacher/>
    },

    {
        id: 6,
        title: 'Supporto alla Genitorialità',
        pageSlug: 'parent-training',
        icon: <FaHandsHoldingChild/>
    },
    {
        id: 7,
        title: 'Orientamento Scolastico e Lavorativo',
        pageSlug: 'orientamento-scolastico-lavorativo',
        icon: <MdCastForEducation/>
    },
    {
        id: 8,
        title: 'Trattamento ADHD (adulti e bambini)',
        pageSlug: 'adhd',
        icon: <FaChild/>
    },
    {
        id: 9,
        title: 'Valutazioni Psicodiagnostiche',
        pageSlug: 'valutazioni-psicodiagnostiche',
        // Nascosta insieme alla relativa pagina (vedi servicePagesData.js)
        hidden: true,
        icon: <BsClipboardData/>
    },
    {
        id: 10,
        title: 'Riabilitazione Neuropsicologica (adulti e bambini)',
        pageSlug: 'riabilitazione-neuropsicologica',
        icon: <FaHandHoldingMedical/>
    }
]