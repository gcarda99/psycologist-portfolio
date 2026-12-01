# Architettura del progetto

> Documento di riferimento per comprendere ed evolvere il portfolio della Dott.ssa Albano Mariaelisabetta.
>
> Stato analizzato: 28 novembre 2026.

## 1. Scopo del sistema

Il progetto è il sito professionale pubblico di una psicologa. L'applicazione presenta:

- identità e profilo professionale;
- servizi offerti;
- percorso formativo;
- recapiti e collegamenti social;
- modulo per richieste di appuntamento;
- privacy policy;
- metadati SEO, social e dati strutturati per i motori di ricerca.

Il prodotto è una **Single Page Application statica**: non esistono backend, database o API proprietarie. Il browser scarica HTML, CSS, JavaScript e asset generati da Vite. Le sole operazioni remote eseguite a runtime sono:

- invio del modulo tramite EmailJS;
- caricamento di Google Fonts;
- caricamento ed esecuzione di Google Analytics;
- navigazione verso servizi esterni come WhatsApp e social network.

## 2. Contesto e infrastruttura

```mermaid
flowchart LR
    U[Visitatore] --> C[Cloudflare<br/>DNS, proxy e CDN]
    C --> N[Netlify<br/>hosting statico]
    N --> SPA[React SPA]
    SPA --> E[EmailJS]
    SPA --> G[Google Analytics]
    SPA --> F[Google Fonts]
    SPA --> X[WhatsApp e social]
```

La documentazione del repository indica:

| Responsabilità | Soluzione |
|---|---|
| Registrar del dominio | OVHcloud |
| DNS, proxy, CDN e protezione DDoS | Cloudflare |
| Hosting e deploy continuo | Netlify |
| Dominio pubblico | `https://psicologalbano.it` |
| URL canonici SEO | `https://www.psicologalbano.it` |
| Branch di produzione | `main` |

Il repository non contiene workflow CI, `netlify.toml` o altra configurazione Infrastructure as Code. Il collegamento Netlify-GitHub, il comando di build e le impostazioni del dominio sono quindi configurati esternamente al codice e devono essere verificati nel pannello Netlify.

## 3. Stack tecnologico

| Area | Tecnologia | Ruolo |
|---|---|---|
| UI | React 18 | Componenti e stato nel browser |
| Bootstrap DOM | `react-dom/client` | Mount tramite `createRoot` |
| Build e sviluppo | Vite 6 | Dev server, bundling e ottimizzazione |
| Routing | React Router DOM 6 | Routing client-side |
| Link interni | `@xzar90/react-router-hash-link` | Navigazione fluida verso sezioni della homepage |
| Component library | Material UI 6 | Drawer, button, snackbar, icone e primitive di stile |
| Styling MUI | Emotion | Implementazione di `styled` e `sx` |
| Animazioni | Framer Motion 12 | Entrata delle card e animazioni del menu |
| Icone | React Icons e MUI Icons | Iconografia delle sezioni e dei controlli |
| Head metadata | `react-helmet-async` | Titolo delle route attive |
| Form | Validator | Validazione email client-side |
| Email | EmailJS Browser SDK | Invio richiesta e autoresponder senza backend |
| Compressione build | `vite-plugin-compression` | Generazione degli asset `.gz` e `.br` |

Il codice è JavaScript con JSX, anche nei file `.js`. `vite.config.js` configura esplicitamente esbuild per interpretare come JSX sia `src/**/*.js` sia `src/**/*.jsx`.

## 4. Struttura del repository

```text
.
├── docs/
│   ├── ARCHITECTURE.md       # questo documento
│   ├── README.md             # guida generale, sviluppo e infrastruttura
│   └── ROADMAP.md            # evoluzioni previste
├── public/
│   ├── _headers              # cache lunga per gli asset con hash (Netlify)
│   ├── _redirects            # nessun fallback SPA: gli URL inesistenti ricevono 404
│   ├── favicon.ico
│   ├── favicon.png
│   ├── manifest.json
│   ├── og-image.png
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── svg/
│   │   └── webp/
│   ├── components/           # sezioni e componenti presentazionali
│   ├── contexts/
│   │   └── ThemeContext.js
│   ├── data/                 # contenuti e configurazioni editoriali
│   ├── pages/                # componenti associati alle route
│   ├── seo/                  # registro pagine, <head>, JSON-LD e sitemap (solo build)
│   ├── styles/               # stili condivisi delle pagine di contenuto
│   ├── theme/                # palette e riferimenti agli asset del tema
│   ├── utils/                # utility React
│   ├── App.css
│   ├── App.js                # router principale
│   ├── entry-server.jsx      # entry SSR usata solo durante il prerendering
│   ├── index.css             # reset e regole globali
│   └── main.jsx              # entry point React
├── scripts/
│   └── prerender.mjs         # genera HTML statici, 404.html e sitemap.xml
├── .env.example              # variabili EmailJS richieste
├── index.html                # shell HTML con segnaposto <!--app-head--> e analytics
├── package.json
├── package-lock.json
└── vite.config.js
```

### Convenzioni strutturali

- Ogni componente complesso ha una directory dedicata con file JavaScript e CSS affiancati.
- I contenuti modificabili sono generalmente separati dalla UI e collocati in `src/data`.
- Le immagini importate dal codice sono in `src/assets` e vengono elaborate da Vite.
- I file da pubblicare senza trasformazioni sono in `public`.
- Non esiste un livello di servizi condiviso: l'unica integrazione applicativa, EmailJS, è implementata direttamente in `Contacts.js`.

## 5. Bootstrap dell'applicazione

Nel browser il flusso di inizializzazione è:

```text
index.html
└── src/main.jsx
    ├── HelmetProvider
    ├── ThemeContextProvider
    ├── MUI ThemeProvider
    └── App
        └── BrowserRouter
            ├── ScrollToTop
            ├── Routes
            └── BackToTop
```

### `index.html`

È il template HTML della build. Contiene:

- nodo `#root`, vuoto nel sorgente e popolato dal prerendering in `build/`;
- segnaposto `<!--app-head-->`, sostituito in build con title, description, robots, canonical, Open Graph, Twitter Card, eventuale preload e JSON-LD della singola pagina;
- caricamento di `src/main.jsx`;
- icone, manifest e `theme-color`;
- caricamento del font Poppins;
- snippet Google Analytics.

In sviluppo (`npm run dev`) il segnaposto non viene sostituito: è presente solo il `<title>` impostato da Helmet. I metadati SEO vanno quindi verificati sulla build (`npm run build && npm run preview`).

### `src/main.jsx`

Monta React e compone i provider globali:

1. `HelmetProvider`, necessario per `react-helmet-async`;
2. `ThemeContextProvider`, che espone la palette custom;
3. `ThemeProvider` di Material UI, inizializzato con il tema MUI predefinito;
4. `App`.

Se il nodo `#root` contiene HTML prerenderizzato per il pathname corrente, verificato tramite `data-prerendered-path`, `main.jsx` usa `hydrateRoot`. Durante lo sviluppo o quando l'hosting restituisce `404.html` per un URL inesistente, il nodo viene svuotato e montato con `createRoot`, evitando mismatch di idratazione. La palette applicativa e il tema MUI sono due sistemi distinti: il primo guida i colori del sito, mentre il secondo fornisce soprattutto breakpoint e comportamento dei componenti MUI.

### Prerendering

`npm run build` esegue in sequenza:

1. la build client Vite;
2. una build SSR temporanea da `src/entry-server.jsx`;
3. `scripts/prerender.mjs`, che per ogni voce di `seoRoutes` (`src/seo/routes.js`) renderizza la pagina e inietta il relativo `<head>`, generando `build/index.html`, `build/<path>.html` e `build/<path>/index.html`;
4. la generazione di `build/404.html` (pagina non indicizzabile) e di `build/sitemap.xml`;
5. la compressione gzip e Brotli degli HTML generati;
6. la rimozione del bundle SSR temporaneo `.prerender`.

Lo script verifica che il template contenga i segnaposto attesi e che le immagini in preload esistano nella build client; in caso contrario la build fallisce.

## 6. Routing

Le route attive sono definite in `src/App.js`.

| Path | Pagina | Stato |
|---|---|---|
| `/` | `pages/Main/Main.js` | Attiva |
| `/servizi/:slug` | `pages/Service/ServicePage.js` | Attiva, una pagina per voce di `servicePagesData.js` |
| `/info-legale` | `pages/InfoLegale/InfoLegale.js` | Attiva |
| Qualsiasi altro path | `pages/NotFound/NotFound.js` | Attiva, `noindex` |
| `/blog` | `pages/Blog/BlogPage.js` | Presente ma disabilitata |
| `/projects` | `pages/Project/ProjectPage.js` | Presente ma disabilitata |

Le pagine attive sono caricate con `React.lazy` e racchiuse in `Suspense`. Il fallback è uno scheletro neutro che occupa la viewport.

Non esiste un fallback SPA: tutte le pagine pubbliche sono prerenderizzate e Netlify serve direttamente il file HTML corrispondente. Per gli URL senza file, Netlify restituisce `build/404.html` con stato HTTP 404; in questo modo Google non indicizza come duplicati della homepage indirizzi inesistenti ("soft 404"). Anche uno slug di servizio sconosciuto (`/servizi/xyz`) mostra `NotFound`.

`ScrollToTop` riporta la finestra all'inizio quando cambia il pathname. `BackToTop` è montato fuori dal router ma dentro l'albero dei provider e appare dopo 300 pixel di scroll.

## 7. Homepage e albero dei componenti

`pages/Main/Main.js` compone la homepage in quest'ordine:

```text
Main
├── Navbar
├── Landing
├── About       [lazy]
├── Services    [lazy]
├── Education   [lazy]
├── Faq         [lazy]
├── Contacts    [lazy]
└── Footer      [lazy]
```

`Navbar` e `Landing` sono inclusi nel chunk della pagina `Main`, caricato appena viene risolta la route `/`. Le sezioni successive sono divise in chunk caricati dinamicamente. Ogni sezione lazy ha un proprio `Suspense` per permettere un caricamento progressivo indipendente.

### Sezioni attive

| Sezione | ID/hash | Responsabilità | Sorgente contenuti |
|---|---|---|---|
| Navbar | Nessuno | Drawer di navigazione verso le sezioni | `headerData.js` e costante locale `NAV_ITEMS` |
| Landing | Inizio pagina | Hero, foto, citazione, social e CTA | `headerData.js`, `socialsData.js` |
| About | `#about` | Profilo professionale | `aboutData.js` |
| Services | `#services` | Griglia dei servizi, ogni card collega alla pagina `/servizi/<slug>` | `servicesData.js` |
| Education | `#education` | Timeline/card della formazione | `educationData.js` |
| FAQ | `#faq` | Accordion semantico delle domande frequenti | `faqData.js` |
| Contacts | `#contacts` | Form, recapiti e indirizzo | `contactsData.js`, variabili Vite |
| Footer | Nessuno | Dati professionali, sitemap, legale e social | `footerData.js`, `socialsData.js` |

La navigazione della homepage usa hash link come `/#services`. Gli ID delle sezioni sono quindi parte del contratto di navigazione e non devono essere rinominati senza aggiornare Navbar, Footer e ogni link esterno che li utilizza.

## 8. Modello dei contenuti

Non esiste un CMS. I contenuti sono moduli JavaScript versionati nel repository.

### File attivamente utilizzati

| File | Contenuto |
|---|---|
| `professionalData.js` | Fonte canonica per nome, qualifiche, telefono, email, PEC e identificativi professionali |
| `headerData.js` | Nome, qualifica, citazione e immagine hero |
| `aboutData.js` | Testo della sezione "Su di me" |
| `servicesData.js` | Card dei servizi in homepage, icone React e `pageSlug` della pagina collegata |
| `servicePagesData.js` | Testi, title, description e data di revisione delle pagine `/servizi/<slug>` |
| `servicePaths.js` | Costruzione dell'URL di una pagina servizio, senza importare i testi |
| `educationData.js` | Formazione accademica e specializzazioni |
| `faqData.js` | Domande e risposte mostrate nella sezione FAQ |
| `contactsData.js` | Sedi, relazioni con le strutture, link Google Maps, indirizzi strutturati e coordinate usati anche dal JSON-LD |
| `socialsData.js` | URL social, email e PEC |
| `footerData.js` | Nome, partita IVA e iscrizione all'Albo |
| `privacyPolicyData.js` | Dati del titolare e data della privacy policy |
| `themeData.js` | Tema custom attivo |

### Caratteristiche del modello

- Gli elenchi usano ID stabili come chiavi React.
- `contactsData.addresses` modella sedi e disponibilità online come una lista di oggetti con ID, tipo, testo e link Google Maps opzionale.
- I campi facoltativi sono gestiti tramite controlli locali, ad esempio voto, tesi e partita IVA.
- Le icone dei servizi sono elementi JSX memorizzati direttamente nei dati; il file non è quindi JSON puro.
- Non esistono schemi, TypeScript, PropTypes o validazione automatica dei contenuti.

### Duplicazione dei dati pubblici

Nome, recapiti, indirizzi, servizi e profilo professionale compaiono in più sorgenti:

- `src/data/*`;
- testi JSX della privacy policy e del footer;
- title e description in `src/seo/pageSeo.js` e `src/data/servicePagesData.js`;
- descrizioni testuali in `src/seo/structuredData.js`;
- `public/og-image.png` e `public/manifest.json`.

FAQ, sedi, coordinate, servizi e profilo professionale del JSON-LD sono invece generati dagli stessi file di `src/data` usati dalla UI.

Ogni modifica a identità professionale, indirizzi, servizi, dominio o contatti richiede una ricerca globale per evitare divergenze tra contenuto visibile, SEO e dati legali.

## 9. Tema e styling

### Tema custom

La palette attiva è `purpleThemeLight`, definita in `src/theme/theme.js` e selezionata da `src/data/themeData.js`.

Le proprietà principali sono:

- `primary`: viola del brand;
- `secondary`: sfondo chiaro;
- `tertiary`: testo scuro;
- varianti alpha e tonalità intermedie;
- `contactsImg`: asset decorativo della sezione contatti.

`ThemeContextProvider` espone `{ theme }`. Il valore è inizializzato con `useState`, ma non esiste un setter né un selettore dark/light: il tema è attualmente statico.

### Strategie CSS

Lo styling è ibrido:

- CSS globale in `src/index.css` e `src/App.css`;
- fogli CSS affiancati ai componenti;
- stili inline basati sul tema;
- `sx` di Material UI;
- `styled` di Material UI/Emotion;
- colori hardcoded in alcuni CSS e nell'SVG decorativo.

`App.css` definisce `--primaryFont` come Poppins. `index.css` registra anche il font locale Bestermind, usato dal logo testuale nella Navbar.

I breakpoint ricorrenti sono:

- oltre `2560px`: monitor 2K/ultrawide;
- `992px-1380px`: laptop;
- sotto `992px`: tablet;
- sotto `800px` e `600px`: mobile;
- sotto `400px`: dispositivi molto stretti.

La responsività è gestita a livello di singolo foglio CSS, senza un file centralizzato di breakpoint o token.

## 10. Animazioni e interazioni

Framer Motion è usato per:

- apertura progressiva degli elementi del drawer;
- entrata dal basso delle card di servizi e formazione;
- hover e scaling di controlli e card.

Altre animazioni sono CSS:

- frecce di scroll nella hero;
- movimento dell'icona dei servizi;
- stato di invio del form.

Le animazioni `whileInView` sono configurate con `viewport.once = true`, quindi vengono eseguite solo la prima volta che l'elemento entra nel viewport.

## 11. Flusso del modulo contatti

Il modulo è completamente client-side e vive in `src/components/Contacts/Contacts.js`.

```mermaid
sequenceDiagram
    actor U as Utente
    participant C as Contacts.js
    participant V as Validator
    participant E as EmailJS

    U->>C: Compila e invia il form
    C->>C: Trim e controllo campi/minimi
    C->>V: Verifica indirizzo email
    V-->>C: Email valida
    C->>C: Blocca invii duplicati
    par Richiesta alla psicologa
        C->>E: TEMPLATE_REQUEST
    and Autoresponder all'utente
        C->>E: TEMPLATE_AUTOREPLY
    end
    E-->>C: Risultato Promise.all
    C-->>U: Snackbar di successo o errore
```

### Variabili richieste

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_REQUEST=
VITE_EMAILJS_TEMPLATE_AUTOREPLY=
VITE_EMAILJS_PUBLIC_KEY=
```

Sono documentate in `.env.example`. In Vite, tutte le variabili con prefisso `VITE_` vengono incorporate nel bundle e sono leggibili dal browser. La public key EmailJS non deve essere trattata come un segreto server-side; protezione antiabuso, limiti, template e domini consentiti devono essere configurati sul servizio EmailJS.

### Validazione

Prima dell'invio vengono verificati:

- presenza di tutti i campi;
- nome di almeno 3 caratteri;
- oggetto di almeno 5 caratteri;
- messaggio di almeno 10 caratteri;
- email formalmente valida.

Un ref sincrono e lo stato `isSubmitting` impediscono doppi invii durante una richiesta. Non sono presenti CAPTCHA, rate limiting applicativo o validazione server proprietaria.

I due messaggi EmailJS sono inviati in parallelo con `Promise.all`. Non esiste atomicità: uno dei due invii può completarsi anche se l'altro fallisce e l'interfaccia mostra un errore complessivo.

## 12. SEO, indicizzazione e analytics

### Metadati per pagina

La SEO è generata in fase di build dal modulo `src/seo/`:

| File | Responsabilità | Usato da |
|---|---|---|
| `site.js` | URL canonico del sito, nome, lingua, immagine social | client e build |
| `pageSeo.js` | title e description di homepage, privacy e 404 | client (Helmet) e build |
| `routes.js` | registro `seoRoutes`: path, tipo di pagina, `lastmod`, priorità, preload | solo build |
| `structuredData.js` | grafo JSON-LD per tipo di pagina | solo build |
| `render.js` | tag `<head>` e `sitemap.xml` | solo build |

Ogni pagina prerenderizzata ha title, description, `robots`, canonical, Open Graph e Twitter Card propri. Il preload dell'immagine LCP è presente solo in homepage. Nel browser, Helmet aggiorna soltanto il `<title>` durante la navigazione client-side.

### Dati strutturati

| Pagina | Grafo JSON-LD |
|---|---|
| Homepage | `Person`, `MedicalBusiness` (studio con catalogo dei servizi e relativi URL), partner (`SalutePsy`, `Meta Studio APS`), `WebSite`, `WebPage`, `FAQPage` |
| Servizio | `WebSite`, `Person`, `MedicalBusiness`, `WebPage` con autrice e data di revisione, `BreadcrumbList`, `Service` |
| Privacy | `WebSite`, `WebPage`, `BreadcrumbList` |
| 404 | nessuno, `noindex` |

Le FAQ del JSON-LD sono ricavate dal contenuto di `faqData.js` convertito in testo: non esiste più un blocco da sincronizzare a mano.

### Pagine servizio

Le pagine `/servizi/<slug>` sono generate dal template `pages/Service/ServicePage.js` a partire da `servicePagesData.js`. Ogni pagina contiene H1 localizzato, sezioni informative, sedi con link Maps, invito al contatto, autrice con numero di iscrizione all'Albo, data di ultimo aggiornamento e link ai servizi correlati. Le card della sezione Servizi in homepage puntano a queste pagine tramite `pageSlug`.

I testi sono contenuti sanitari scritti in prima persona: ogni modifica va rivista dalla professionista e accompagnata dall'aggiornamento di `lastReviewed`.

Un servizio si nasconde senza cancellarne i testi impostando `hidden: true` sia sulla pagina in `servicePagesData.js` sia sulla card in `servicesData.js`: la pagina non viene prerenderizzata (l'URL risponde 404) ed esce da sitemap, dati strutturati, servizi correlati e pagina 404. Le FAQ vanno aggiornate a mano. Attualmente è nascosto "Valutazioni psicodiagnostiche".

### File per crawler

- `public/robots.txt` consente la scansione e dichiara la sitemap;
- `build/sitemap.xml` è generata da `seoRoutes` a ogni build;
- `build/404.html` è servita con stato 404 per gli URL inesistenti;
- `public/og-image.png` è l'immagine social e l'immagine dei dati strutturati;
- `public/manifest.json` fornisce metadati installabili di base.

### Google Analytics

Google Analytics è caricato direttamente in `index.html` con measurement ID `G-VB2PFVSKQM`.

La privacy policy dichiara l'uso di Google Analytics e dei relativi cookie. Rimane una criticità tecnica: lo script viene caricato immediatamente da `index.html`, senza un meccanismo che raccolga il consenso e blocchi Analytics prima dell'accettazione.

## 13. Asset e performance

### Asset

- Le immagini principali sono WebP per contenere il peso.
- Le icone decorative locali sono SVG.
- Il font calligrafico è locale in formato WOFF2.
- Poppins è caricato da Google Fonts.
- favicon, manifest, sitemap e immagine Open Graph sono asset pubblici non trasformati.

### Ottimizzazioni presenti

- route e sezioni secondarie caricate con `React.lazy`;
- immagini non-LCP con `loading="lazy"` e `decoding="async"` in alcune sezioni;
- preload dell'immagine hero;
- font locale con `font-display: swap`;
- chunk manuali per React, MUI e Framer Motion;
- CSS code splitting;
- minificazione esbuild;
- output gzip e Brotli per file oltre 1 KB;
- sourcemap disabilitate in produzione.

### Configurazione build

`vite.config.js` produce la cartella `build` e divide i vendor in:

- `vendor-react`;
- `vendor-mui`;
- `vendor-motion`.

Il target è `esnext`. La build privilegia browser moderni; la sezione `browserslist` di `package.json` non sostituisce il target esplicito configurato in Vite.

Gli asset precompressi sono utili solo se Netlify/Cloudflare li servono correttamente in base all'header `Accept-Encoding`. La loro generazione non garantisce da sola che vengano utilizzati.

## 14. Codice presente ma non attivo

Il repository deriva da un template portfolio più generico e conserva moduli non montati nell'applicazione corrente:

- `Achievement`;
- `Blog` e `BlogPage`;
- `Experience`;
- `Projects` e `ProjectPage`;
- i rispettivi file CSS e data file;
- `skillsData.js`.

I data file legacy contengono ancora contenuti dimostrativi estranei al portfolio della psicologa. Non devono essere considerati contenuto pubblicabile.

Le route Blog e Projects sono commentate in `App.js`; i componenti non sono inclusi nella homepage. Alcuni moduli legacy importano `@mui/styles`, che non è dichiarato nelle dipendenze di `package.json`. Riattivarli richiede quindi una revisione funzionale, editoriale e delle dipendenze, non la sola rimozione dei commenti.

`src/components/index.js` e `src/pages/index.js` esportano anche componenti inattivi. Il percorso attivo preferisce prevalentemente import diretti.

## 15. Qualità, test e osservabilità

### Test

Non esiste un test runner configurato. Lo script:

```
"test": "echo \"No test runner configured\" && exit 0"
```

termina con successo senza eseguire test. Le dipendenze Testing Library sono installate ma non sono presenti file di test.

### Lint e type safety

- Non esiste uno script `lint`.
- È presente una configurazione ESLint ereditata da Create React App, ma non è presente una toolchain ESLint eseguibile nel progetto.
- Non sono usati TypeScript, PropTypes o schemi runtime.

### Errori runtime

- Gli errori EmailJS sono mostrati all'utente con Snackbar.
- Le variabili EmailJS mancanti producono un `console.error` all'import del modulo.
- Non sono presenti error boundary React.
- Non sono presenti logging applicativo o error tracking dedicato.
- Google Analytics è l'unico strumento di osservabilità configurato.

## 16. Debito tecnico e vincoli noti

Questi punti sono importanti per pianificare modifiche future:

1. **Contenuti duplicati:** title, description, descrizioni del JSON-LD, dati legali e contenuti UI sono in file diversi e possono divergere.
2. **Consenso Analytics non implementato:** l'informativa descrive Google Analytics, ma lo script viene caricato prima di un consenso esplicito e non è presente un meccanismo di revoca.
3. **Tema non unificato:** palette custom, tema MUI e colori hardcoded convivono.
4. **Tema statico:** `ThemeContext` non supporta cambio tema nonostante la struttura derivi da un sistema light/dark.
5. **Codice legacy:** moduli inattivi e dati demo aumentano il rumore e possono essere riattivati accidentalmente.
6. **Nessuna copertura automatica:** build e comportamento del form non sono protetti da test.
7. **Integrazione form solo client-side:** sicurezza e affidabilità dipendono da EmailJS.
8. **Registro route da mantenere:** ogni pagina pubblica deve comparire sia in `src/App.js` sia in `src/seo/routes.js`, con `lastmod` aggiornato a mano.
9. **Configurazione deploy esterna:** parte dell'architettura operativa non è versionata.
10. **Target browser moderno:** `build.target = "esnext"` riduce la compatibilità con browser datati.
11. **Metadati SEO assenti in sviluppo:** il dev server non esegue il prerendering, quindi head e JSON-LD si verificano solo sulla build.
12. **Contenuti sanitari da rivedere:** le pagine servizio richiedono una revisione professionale a ogni modifica.

## 17. Linee guida per le evoluzioni

### Modificare contenuti esistenti

1. Aggiornare il file pertinente in `src/data`.
2. Cercare lo stesso dato in `index.html`, privacy policy, footer, manifest e sitemap.
3. Verificare link `tel:`, `mailto:`, WhatsApp e profili social.
4. Eseguire la build di produzione.

### Aggiungere una sezione alla homepage

1. Creare `src/components/<Nome>/<Nome>.js` e il CSS affiancato.
2. Spostare i contenuti editoriali in `src/data/<nome>Data.js`.
3. Montare la sezione in `pages/Main/Main.js`, preferibilmente con lazy loading se non è above-the-fold.
4. Assegnare un ID stabile.
5. Aggiornare Navbar e Footer se la sezione deve essere navigabile.
6. Aggiornare SEO/JSON-LD se introduce informazioni indicizzabili.

### Aggiungere una route pubblica

1. Creare la pagina sotto `src/pages`, con `<Helmet><title>` coerente con il registro.
2. Aggiungere lazy import e `Route` in `App.js`.
3. Registrare path, title, description, `kind` e `lastmod` in `src/seo/routes.js`; se serve un JSON-LD dedicato, aggiungere un builder in `src/seo/structuredData.js`.
4. Collegarla dalla UI con link interni descrittivi.
5. Eseguire `npm run build` e controllare `build/<path>.html` e `build/sitemap.xml`.

Per un nuovo servizio è sufficiente aggiungere una voce a `servicePagesData.js` e, se deve comparire in homepage, il relativo `pageSlug` in `servicesData.js`: route, prerendering, sitemap e JSON-LD sono automatici.

### Evolvere il form

Per semplici modifiche ai template è sufficiente mantenere EmailJS. Per allegati, dati sensibili, audit, rate limiting forte, persistenza o logica transazionale è opportuno introdurre una funzione serverless o un backend, evitando di spostare segreti nel bundle Vite.

### Riattivare Blog, Projects o Experience

Prima della riattivazione:

1. sostituire tutti i dati demo;
2. rimuovere o installare consapevolmente le dipendenze legacy;
3. migrare `react-helmet` a `react-helmet-async`;
4. verificare design e lingua;
5. aggiungere metadata e sitemap;
6. introdurre test almeno per routing e rendering.

## 18. Comandi operativi

```bash
npm install
npm run dev       # dev server su http://localhost:8080
npm run build     # build client + prerendering, output in build/
npm run preview   # preview locale della build
npm test          # attualmente non esegue test reali
```

Requisito documentato: Node.js 18 o superiore.

## 19. Fonti di verità

Per evitare assunzioni nelle future interazioni:

| Informazione | Fonte primaria |
|---|---|
| Route attive | `src/App.js` |
| Route prerenderizzate, metadati per-route e sitemap | `src/seo/routes.js` |
| Contenuti delle pagine servizio | `src/data/servicePagesData.js` |
| Composizione homepage | `src/pages/Main/Main.js` |
| Identità e recapiti professionali | `src/data/professionalData.js` |
| Contenuti visibili | `src/data/*` e componenti attivi |
| Palette | `src/theme/theme.js` e `src/data/themeData.js` |
| Variabili EmailJS | `.env.example` e `Contacts.js` |
| SEO e JSON-LD | `src/seo/` |
| Indicizzazione | `public/robots.txt`, sitemap generata da `src/seo/render.js` |
| Regole hosting (404, cache) | `public/_redirects`, `public/_headers` |
| Build e chunking | `vite.config.js` |
| Dipendenze e script | `package.json` |
| Hosting e dominio | `docs/README.md` più configurazione esterna Netlify/Cloudflare |
| Evoluzioni pianificate | `docs/ROADMAP.md` |

Questo documento descrive l'architettura osservata nel repository alla data indicata. In caso di conflitto, il codice eseguibile e la configurazione effettiva dei provider esterni prevalgono sulla documentazione.
