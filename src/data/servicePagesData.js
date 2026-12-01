/*
 * Contenuti delle pagine dedicate ai servizi (/servizi/<slug>).
 *
 * Sono testi sanitari scritti in prima persona: ogni modifica deve essere
 * rivista dalla Dott.ssa Albano prima della pubblicazione. Aggiornare
 * `lastReviewed` (formato AAAA-MM-GG) quando il contenuto viene rivisto:
 * la data compare nella pagina, nei dati strutturati e nella sitemap.
 *
 * Campi:
 * - slug: parte finale dell'URL, non modificare dopo la pubblicazione
 * - name: nome breve usato in breadcrumb, link correlati e dati strutturati
 * - summary: una frase usata nelle card correlate e nei dati strutturati
 * - seoTitle / seoDescription: <title> e meta description della pagina
 * - heading / intro: H1 e paragrafo introduttivo visibili
 * - sections: blocchi H2 con paragrafi ed eventuale elenco puntato
 * - relatedSlugs: servizi collegati in fondo alla pagina
 * - hidden: true esclude la pagina da sito, sitemap, dati strutturati e link
 *   correlati (l'URL risponde 404); va nascosta anche la card in servicesData.js
 */

import {servicePath} from './servicePaths';

export const servicePages = [
    {
        slug: 'supporto-psicologico',
        name: 'Supporto psicologico',
        summary: 'Supporto psicologico per adulti, coppie, bambini e adolescenti, con un approccio sistemico-relazionale.',
        seoTitle: 'Supporto psicologico a Mercato San Severino | Dott.ssa Albano',
        seoDescription: 'Supporto psicologico per adulti, coppie, bambini e adolescenti a Mercato San Severino (SA), a Castel San Giorgio e online. Approccio sistemico-relazionale.',
        heading: 'Supporto psicologico a Mercato San Severino',
        intro: 'Uno spazio di ascolto per adulti, coppie, bambini e adolescenti che attraversano un momento di difficoltà o desiderano comprendere meglio sé stessi e le proprie relazioni.',
        sections: [
            {
                title: 'Quando può essere utile rivolgersi a una psicologa',
                paragraphs: [
                    'Non è necessario attendere che un disagio diventi insostenibile. Un supporto psicologico può aiutare quando emozioni, pensieri o situazioni di vita iniziano a pesare sulla quotidianità, sul lavoro, sullo studio o sulle relazioni, ad esempio in caso di:'
                ],
                items: [
                    'ansia, stress e preoccupazioni persistenti;',
                    'momenti di cambiamento o di crisi, come un trasferimento, la fine di una relazione, un lutto o la perdita del lavoro;',
                    'difficoltà nelle relazioni familiari, di coppia o con gli altri;',
                    'calo dell\'autostima e della motivazione;',
                    'difficoltà emotive o comportamentali di bambini e adolescenti.'
                ]
            },
            {
                title: 'Adulti, coppie, bambini e adolescenti',
                paragraphs: [
                    'Con gli adulti lavoro per dare un nome a ciò che si sta vivendo, riconoscere le proprie risorse e individuare strategie concrete per affrontare le difficoltà.',
                    'Con le coppie il lavoro si concentra sulla comunicazione, sulla gestione dei conflitti e sulle fasi di passaggio della vita a due, come la convivenza, l\'arrivo di un figlio o un momento di crisi.',
                    'Con bambini e adolescenti il percorso tiene conto dell\'età e coinvolge, quando è utile, i genitori e gli altri contesti di vita, come la scuola.'
                ]
            },
            {
                title: 'Il mio approccio',
                paragraphs: [
                    'Mi sto specializzando in psicoterapia ad orientamento sistemico-relazionale: guardo alla persona all\'interno delle sue relazioni, come la famiglia, la coppia, la scuola e il lavoro, perché il benessere psicologico è legato anche alla qualità dei legami in cui siamo inseriti.',
                    'Ogni percorso è costruito insieme, a partire da un primo colloquio in cui conoscerci e definire gli obiettivi.'
                ]
            }
        ],
        relatedSlugs: ['parent-training', 'adhd', 'valutazioni-psicodiagnostiche'],
        lastReviewed: '2026-11-28'
    },
    {
        slug: 'dsa-bes',
        name: 'Tutoring DSA e BES',
        summary: 'Tutoring e potenziamento degli apprendimenti per studenti con DSA o Bisogni Educativi Speciali.',
        seoTitle: 'Tutor DSA e BES a Mercato San Severino (SA) | Dott.ssa Albano',
        seoDescription: 'Tutoring DSA e BES e potenziamento degli apprendimenti per studenti con dislessia, disortografia, disgrafia o discalculia a Mercato San Severino (SA).',
        heading: 'Tutoring DSA e BES a Mercato San Severino',
        intro: 'Percorsi di tutoring e di potenziamento degli apprendimenti per bambini e ragazzi con Disturbi Specifici dell\'Apprendimento (DSA) o con Bisogni Educativi Speciali (BES), per costruire un metodo di studio efficace e ritrovare fiducia nelle proprie capacità.',
        sections: [
            {
                title: 'Cosa sono DSA e BES',
                paragraphs: [
                    'I Disturbi Specifici dell\'Apprendimento (dislessia, disortografia, disgrafia e discalculia) riguardano abilità come la lettura, la scrittura e il calcolo, in presenza di capacità intellettive nella norma. In Italia sono tutelati dalla Legge 170/2010: a scuola gli studenti con diagnosi hanno diritto a un Piano Didattico Personalizzato (PDP), con strumenti compensativi e misure dispensative.',
                    'Con Bisogni Educativi Speciali (BES) si indica invece un insieme più ampio di studenti che, per motivi diversi, possono avere bisogno di un\'attenzione didattica personalizzata.'
                ]
            },
            {
                title: 'Tutoring DSA e BES',
                paragraphs: [
                    'Il tutoring è un affiancamento allo studio pensato per lo studente con DSA o BES. Insieme lavoriamo per:'
                ],
                items: [
                    'costruire un metodo di studio autonomo ed efficace;',
                    'imparare a usare gli strumenti compensativi più adatti, come mappe concettuali, schemi, sintesi vocale e calcolatrice;',
                    'organizzare tempi e carichi di studio;',
                    'prepararsi a verifiche e interrogazioni;',
                    'rafforzare motivazione e autostima.'
                ]
            },
            {
                title: 'Potenziamento degli apprendimenti',
                paragraphs: [
                    'Il potenziamento è un intervento mirato sulle abilità di lettura, scrittura e calcolo e sui processi che le sostengono, come attenzione e memoria. Le attività vengono scelte in base alle difficoltà e ai punti di forza di ciascun bambino o ragazzo.'
                ]
            },
            {
                title: 'Il lavoro con la famiglia e con la scuola',
                paragraphs: [
                    'Quando è utile, il percorso prevede momenti di confronto con i genitori e un dialogo con la scuola, così che le strategie individuate possano essere applicate in modo coerente anche in classe e a casa.',
                    'Ho conseguito il Master di II livello in Neuropsicologia dei disturbi dell\'apprendimento presso l\'Università della Campania "Luigi Vanvitelli".'
                ]
            }
        ],
        relatedSlugs: ['adhd', 'riabilitazione-neuropsicologica', 'parent-training', 'orientamento-scolastico-lavorativo'],
        lastReviewed: '2026-11-28'
    },
    {
        slug: 'adhd',
        name: 'ADHD',
        summary: 'Interventi psicologici per bambini, ragazzi e adulti con ADHD e supporto alle loro famiglie.',
        seoTitle: 'ADHD bambini e adulti a Mercato San Severino | Dott.ssa Albano',
        seoDescription: 'Interventi psicologici per l\'ADHD in bambini, ragazzi e adulti: psicoeducazione, strategie di organizzazione e parent training a Mercato San Severino (SA).',
        heading: 'ADHD: interventi per bambini, ragazzi e adulti a Mercato San Severino',
        intro: 'Percorsi di supporto per bambini, ragazzi e adulti con Disturbo da Deficit di Attenzione e Iperattività (ADHD) e per le loro famiglie, con l\'obiettivo di gestire meglio la vita quotidiana, lo studio e le relazioni.',
        sections: [
            {
                title: 'Che cos\'è l\'ADHD',
                paragraphs: [
                    'L\'ADHD è un disturbo del neurosviluppo caratterizzato da difficoltà persistenti di attenzione, iperattività e impulsività, che possono presentarsi in combinazioni diverse da persona a persona. Si manifesta nell\'infanzia, ma spesso accompagna la persona anche in adolescenza e in età adulta, con effetti sullo studio, sul lavoro e sulle relazioni.'
                ]
            },
            {
                title: 'Come posso aiutarti',
                paragraphs: [
                    'Il percorso viene costruito sulle esigenze della persona e della sua famiglia e può comprendere:'
                ],
                items: [
                    'psicoeducazione, per comprendere come funziona l\'ADHD e ridurre senso di colpa e frustrazione;',
                    'strategie per gestire attenzione, impulsività ed emozioni;',
                    'supporto nell\'organizzazione del tempo, dello studio e delle attività quotidiane;',
                    'potenziamento delle funzioni esecutive, come pianificazione e memoria di lavoro;',
                    'parent training, per aiutare i genitori ad affrontare i comportamenti più difficili.'
                ]
            },
            {
                title: 'ADHD in età adulta',
                paragraphs: [
                    'Molti adulti riconoscono di avere l\'ADHD solo dopo anni di difficoltà nell\'organizzazione, nella gestione del tempo o nelle relazioni. Un supporto psicologico può aiutare a comprendere il proprio funzionamento e a trovare strategie concrete per la vita di tutti i giorni.'
                ]
            }
        ],
        relatedSlugs: ['parent-training', 'dsa-bes', 'riabilitazione-neuropsicologica'],
        lastReviewed: '2026-12-01'
    },
    {
        slug: 'parent-training',
        name: 'Parent training e supporto alla genitorialità',
        summary: 'Percorsi per genitori che vogliono comprendere i propri figli e affrontare con più serenità i momenti difficili.',
        seoTitle: 'Parent training a Mercato San Severino (SA) | Dott.ssa Albano',
        seoDescription: 'Parent training e supporto alla genitorialità a Mercato San Severino (SA): strumenti per comprendere i figli e affrontare i momenti difficili in famiglia.',
        heading: 'Parent training e supporto alla genitorialità a Mercato San Severino',
        intro: 'Percorsi rivolti ai genitori che desiderano comprendere meglio i propri figli, gestire comportamenti difficili o affrontare con più serenità le fasi di cambiamento della famiglia.',
        sections: [
            {
                title: 'Che cos\'è il parent training',
                paragraphs: [
                    'Il parent training è un percorso strutturato rivolto ai genitori, che diventano i protagonisti dell\'intervento. È particolarmente indicato quando il bambino o il ragazzo presenta difficoltà di comportamento, ADHD, altri disturbi del neurosviluppo o difficoltà nella regolazione delle emozioni.',
                    'Durante gli incontri lavoriamo su:'
                ],
                items: [
                    'comprendere il significato dei comportamenti del bambino;',
                    'comunicare in modo efficace e rinforzare i comportamenti positivi;',
                    'stabilire regole e routine chiare e sostenibili;',
                    'gestire capricci, opposizione e momenti di crisi;',
                    'ridurre lo stress familiare e ritrovare fiducia nel proprio ruolo.'
                ]
            },
            {
                title: 'Supporto alla genitorialità',
                paragraphs: [
                    'Essere genitori comporta anche momenti di fatica e di dubbio. Il supporto alla genitorialità offre uno spazio di confronto per affrontare le fasi di passaggio, come l\'arrivo di un figlio, l\'ingresso a scuola, l\'adolescenza o una separazione, e per costruire una collaborazione più serena tra i genitori.'
                ]
            },
            {
                title: 'Uno sguardo sistemico-relazionale',
                paragraphs: [
                    'Secondo l\'approccio sistemico-relazionale, le difficoltà di un figlio si comprendono meglio osservando le relazioni della famiglia nel suo insieme. Per questo il lavoro con i genitori non cerca colpe, ma valorizza le risorse già presenti e aiuta a costruire nuovi modi di stare insieme.'
                ]
            }
        ],
        relatedSlugs: ['adhd', 'dsa-bes', 'supporto-psicologico'],
        lastReviewed: '2026-11-28'
    },
    {
        slug: 'valutazioni-psicodiagnostiche',
        // Nascosta su richiesta della Dott.ssa Albano (dicembre 2026): rimuovere la riga per ripubblicarla.
        hidden: true,
        name: 'Valutazioni psicodiagnostiche',
        summary: 'Valutazioni per comprendere in modo approfondito il funzionamento cognitivo, emotivo e relazionale.',
        seoTitle: 'Valutazioni psicodiagnostiche a Mercato San Severino | Dott.ssa Albano',
        seoDescription: 'Valutazioni psicodiagnostiche per bambini, ragazzi e adulti a Mercato San Severino (SA): colloqui clinici e test standardizzati, con restituzione finale.',
        heading: 'Valutazioni psicodiagnostiche a Mercato San Severino',
        intro: 'Una valutazione psicodiagnostica aiuta a comprendere in modo approfondito il funzionamento cognitivo, emotivo e relazionale di una persona, per orientare le scelte successive e il percorso più adatto.',
        sections: [
            {
                title: 'Quando è utile una valutazione',
                paragraphs: [
                    'Una valutazione può essere utile, ad esempio:'
                ],
                items: [
                    'per approfondire difficoltà di apprendimento, attenzione o memoria;',
                    'per comprendere difficoltà emotive o comportamentali di bambini e ragazzi;',
                    'per avere un quadro del proprio funzionamento psicologico in un momento di difficoltà;',
                    'per orientare un percorso di supporto, di potenziamento o di riabilitazione.'
                ]
            },
            {
                title: 'Come si svolge',
                paragraphs: [
                    'La valutazione si articola in più incontri. I colloqui clinici permettono di raccogliere la storia e le esigenze della persona, mentre i test standardizzati consentono di misurare in modo oggettivo specifiche abilità o caratteristiche psicologiche. Nel caso di bambini e ragazzi, i genitori sono coinvolti fin dall\'inizio.'
                ]
            },
            {
                title: 'La restituzione',
                paragraphs: [
                    'Al termine, in un colloquio dedicato, condivido i risultati in modo chiaro e comprensibile e valutiamo insieme i passi successivi. Se emerge l\'opportunità di coinvolgere altri specialisti, ti aiuto a individuare il professionista più adatto.'
                ]
            }
        ],
        relatedSlugs: ['dsa-bes', 'adhd', 'riabilitazione-neuropsicologica'],
        lastReviewed: '2026-11-28'
    },
    {
        slug: 'riabilitazione-neuropsicologica',
        name: 'Riabilitazione neuropsicologica e potenziamento cognitivo',
        summary: 'Interventi per recuperare, mantenere o rafforzare attenzione, memoria, linguaggio e funzioni esecutive.',
        seoTitle: 'Riabilitazione neuropsicologica a Mercato San Severino | Dott.ssa Albano',
        seoDescription: 'Riabilitazione neuropsicologica e potenziamento delle abilità cognitive (attenzione, memoria, funzioni esecutive) per bambini e adulti a Mercato San Severino (SA).',
        heading: 'Riabilitazione neuropsicologica e potenziamento cognitivo a Mercato San Severino',
        intro: 'Interventi mirati per bambini e adulti che vogliono recuperare, mantenere o rafforzare abilità cognitive come attenzione, memoria, linguaggio e funzioni esecutive.',
        sections: [
            {
                title: 'Che cos\'è la riabilitazione neuropsicologica',
                paragraphs: [
                    'La riabilitazione neuropsicologica si rivolge a persone che presentano difficoltà cognitive dovute, ad esempio, a un ictus, a un trauma cranico, a una malattia neurologica o a un disturbo del neurosviluppo. L\'obiettivo è recuperare, per quanto possibile, le funzioni compromesse e sviluppare strategie per compensare le difficoltà nella vita di tutti i giorni.'
                ]
            },
            {
                title: 'Potenziamento delle abilità cognitive',
                paragraphs: [
                    'Il potenziamento cognitivo è un allenamento mirato che si rivolge anche a chi non ha una patologia, ma desidera rafforzare specifiche abilità. Nei bambini può sostenere lo sviluppo di attenzione, memoria e funzioni esecutive, che sono alla base dell\'apprendimento; negli adulti e negli anziani può aiutare a mantenere attiva la mente.'
                ]
            },
            {
                title: 'Come lavoro',
                paragraphs: [
                    'Il percorso parte dalla valutazione delle abilità cognitive e dei bisogni della persona. Sulla base dei risultati costruisco un programma personalizzato di attività e ne verifico nel tempo i progressi. Quando è utile coinvolgo anche la famiglia, perché le strategie apprese possano essere applicate nella vita quotidiana.'
                ]
            }
        ],
        relatedSlugs: ['valutazioni-psicodiagnostiche', 'dsa-bes', 'adhd'],
        lastReviewed: '2026-11-28'
    },
    {
        slug: 'orientamento-scolastico-lavorativo',
        name: 'Orientamento scolastico e lavorativo',
        summary: 'Percorsi per scegliere con consapevolezza la scuola, l\'università o un nuovo percorso professionale.',
        seoTitle: 'Orientamento scolastico e lavorativo a Mercato San Severino | Dott.ssa Albano',
        seoDescription: 'Orientamento scolastico, universitario e lavorativo a Mercato San Severino (SA): conoscere interessi e attitudini per scegliere con più consapevolezza.',
        heading: 'Orientamento scolastico e lavorativo a Mercato San Severino',
        intro: 'Un percorso per ragazzi e adulti che si trovano davanti a una scelta importante, come la scuola superiore, l\'università o un cambiamento professionale, e desiderano affrontarla con maggiore consapevolezza.',
        sections: [
            {
                title: 'A chi si rivolge',
                paragraphs: [
                    'L\'orientamento può essere utile a:'
                ],
                items: [
                    'studenti della scuola secondaria di primo grado che devono scegliere la scuola superiore;',
                    'studenti delle superiori alle prese con la scelta universitaria, ad esempio tra i corsi dell\'Università di Salerno, a pochi minuti da Mercato San Severino;',
                    'universitari che vogliono riflettere sul proprio percorso o valutano un cambio di corso;',
                    'adulti che desiderano reinserirsi nel mondo del lavoro o affrontare un cambiamento professionale.'
                ]
            },
            {
                title: 'Come si svolge il percorso',
                paragraphs: [
                    'Attraverso colloqui e, quando utile, questionari specifici, esploriamo interessi, attitudini, valori e aspettative, insieme alle informazioni sulle diverse opportunità formative e professionali. L\'obiettivo non è scegliere al posto della persona, ma aiutarla a prendere una decisione propria e consapevole.'
                ]
            },
            {
                title: 'Il ruolo della famiglia',
                paragraphs: [
                    'Nelle scelte dei più giovani i genitori hanno un ruolo importante. Quando è utile, sono previsti momenti di confronto con la famiglia, per sostenere il ragazzo o la ragazza senza sostituirsi a lui o a lei.'
                ]
            }
        ],
        relatedSlugs: ['dsa-bes', 'supporto-psicologico', 'valutazioni-psicodiagnostiche'],
        lastReviewed: '2026-11-28'
    }
];

export {servicePath};

// Solo le pagine pubblicate: quelle con `hidden: true` restano nel file ma non compaiono sul sito.
export const visibleServicePages = servicePages.filter((page) => !page.hidden);

export const findServicePage = (slug) => visibleServicePages.find((page) => page.slug === slug);
