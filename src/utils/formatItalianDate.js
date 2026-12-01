const MONTHS = [
    'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'
];

// Formattazione deterministica (identica in prerender e nel browser, nessun mismatch di idratazione).
export const formatItalianDate = (isoDate) => {
    const [year, month, day] = isoDate.split('-').map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
};
