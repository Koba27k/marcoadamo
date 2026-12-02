# SEO, AEO e GEO: implementazione e collaudo locale

2 dicembre 2026. Sito Astro in `sito/`. Stato: **implementato e collaudato in locale; non pubblicato.**
Il dominio di produzione non è ancora deciso: finché non c'è, URL canonici, sitemap e dati strutturati usano il segnaposto `https://marcoadamo.example`.

## Cosa è stato chiesto

- I loghi delle testate che hanno scritto di Marco, nella pagina Stampa, cliccabili verso gli articoli.
- L'indicizzazione della biografia secondo le buone pratiche SEO, AEO e GEO.
- Una `sitemap.xml` con tutte le pagine pubbliche, da inviare a Google Search Console una volta collegato il dominio.

## Pagina per pagina: chi risponde a quale ricerca

| Pagina | Ricerca che deve intercettare | Title | Tipo schema.org |
|---|---|---|---|
| `/` | Marco Adamo, Football Action Painter | Marco Adamo / Football Action Painter | WebPage |
| `/studio/` | Marco Adamo biografia, chi è, come dipinge | Biografia e studio / Marco Adamo | ProfilePage + Person + FAQPage |
| `/opere/` e serie | opere di Marco Adamo, Pallonate su tela | Opere / Marco Adamo, {Serie} / Marco Adamo | CollectionPage |
| `/opere/{serie}/{opera}/` | il titolo dell'opera | {Opera}, {Serie} / Marco Adamo | ItemPage + VisualArtwork |
| `/performance/` e singole | performance con il pallone, Dall'Ara, Viareggio Cup | Performance / Marco Adamo | CollectionPage, Event |
| `/mostre/` | mostre di Marco Adamo, Open Field, l'Arte nel Pallone | Mostre / Marco Adamo | CollectionPage + ExhibitionEvent |
| `/stampa/` | Marco Adamo la Repubblica, Corriere dello Sport… | Stampa / Marco Adamo | CollectionPage + Article |
| `/pubblicazioni/` | cataloghi Open Field, l'Arte nel Pallone | Pubblicazioni / Marco Adamo | Book |
| `/contatti/` | gallerie di Marco Adamo | Gallerie e contatti / Marco Adamo | ContactPage |

L'obiettivo di testa resta la ricerca "Marco Adamo" (con "artista", "pallone", "action painting"): la possiede la home, la biografia la sostiene. Non c'è nessuna garanzia su posizioni, tempi d'indicizzazione o citazioni nelle risposte AI.

## Modifiche

### Stampa: loghi delle testate
- `sito/public/stampa/*.webp`: 10 loghi (la Repubblica, Corriere dello Sport, Il Tempo, La Nazione, Corriere di Bologna, Corriere del Veneto, Adnkronos, Exibart, ArtsLife, Gazzetta di Napoli). Sagome nere su trasparente, alte 120 px. Sorgenti: Wikimedia Commons per i primi cinque, i siti delle testate per gli altri. Il sito serve solo i file rielaborati, mai gli originali.
- `sito/src/data/stampa.ts`: `LOGHI` sostituisce `TESTATE_IN_EVIDENZA`.
- `sito/src/pages/stampa.astro`: griglia 5×2 (2 colonne sotto 980 px). Ogni logo apre l'articolo più recente della sua testata. Il colore è quello del testo secondario e passa all'inchiostro al passaggio del mouse. I loghi hanno tutti la stessa area, così quelli lunghi pesano quanto quelli compatti. Il testo del link, nascosto alla vista, è "testata: titolo dell'articolo".

### Base SEO di tutte le pagine (`sito/src/layouts/Base.astro`)
- `link rel="canonical"` assoluto.
- Open Graph completo: `og:url`, `og:image`, `og:locale`, `og:site_name`, più `twitter:card`.
- Un solo blocco JSON-LD `@graph` per pagina, con questi nodi:
  - WebSite e Person, con `@id` stabili (`/#sito`, `/#persona`);
  - il WebPage della pagina;
  - BreadcrumbList, dove serve;
  - i nodi propri della pagina.
- L'anteprima social predefinita è `sito/public/og/marco-adamo.jpg` (1200×630, da "Il gesto"); le opere usano la propria foto.
- Ogni pagina ha una description unica: nessun duplicato su 68 pagine.
- La home ha un H1, invisibile, perché il pannello ha solo H2.

### Entità Marco Adamo (`sito/src/data/seo.ts`)
- Il nodo Person riporta:
  - nome e descrizione;
  - anno e luogo di nascita (solo l'anno, come in pagina);
  - luogo di lavoro (Trastevere, Roma);
  - argomenti;
  - `sameAs`: Instagram e le schede artista di Contini e SimonBart.
- `CHI_E` è la frase che risponde a "chi è Marco Adamo". È identica in apertura della biografia, nel nodo Person e in `llms.txt`.

### Biografia (`sito/src/pages/studio.astro`)
- Si apre con un paragrafo "Chi è Marco Adamo", dove la risposta viene prima di tutto: un paragrafo che un motore può citare così com'è.
- In fondo ci sono cinque domande frequenti visibili, che finiscono anche nel FAQPage:
  - chi è;
  - come dipinge;
  - dove vedere e comprare le opere;
  - le mostre personali;
  - chi ha scritto di lui.
- Le risposte si generano dai dati: gallerie, mostre e testate.

### File per i crawler
- `sitemap.xml` viene generata alla build da un'integrazione locale in `sito/astro.config.mjs`, senza dipendenze nuove. Contiene tutte le pagine HTML e nient'altro. La `lastmod` è omessa perché non c'è una data vera di modifica.
- `robots.txt` (`sito/src/pages/robots.txt.ts`) permette tutto a tutti, assistenti AI compresi, e indica la sitemap. Lasciare entrare gli assistenti AI è una scelta voluta, per il GEO.
- `llms.txt` (`sito/src/pages/llms.txt.ts`) è il profilo in Markdown per gli assistenti AI: fatti, pagine, serie, mostre, performance, stampa e gallerie. Si genera dai dati del sito.

### Escluso, con motivo
- Copie `.md` di ogni pagina e `sitemap.md`: per un sito di 68 pagine `llms.txt` basta, e nessuno le ha chieste.
- Data di nascita completa: in pagina c'è solo l'anno.
- Immagine negli Event: non ci sono foto delle singole performance, e una foto generica sarebbe fuorviante.
- Formato dei cataloghi (rilegato o brossura): non lo sappiamo.

## Collaudo locale

Build: `npx astro build`, 68 pagine, nessun errore. La build avvisa che il dominio è ancora un segnaposto, ed è un avviso voluto.

Verifica su `dist/` con `seo/verifica-seo.py` (da `sito/`: `python ../seo/verifica-seo.py dist https://il-dominio`), lanciato due volte:
1. **Primo giro:** sette description sopra i 170 caratteri e una sotto i 50 (Modrić). Le ho corrette.
2. **Secondo giro:** nessun errore.
   - 68 pagine HTML e 68 URL in sitemap: coincidono.
   - Ogni pagina ha title, description di 50–170 caratteri, canonical uguale al proprio URL, `og:url`, `og:image` assoluta, un solo H1 e un solo JSON-LD valido.
   - Nessun campo vuoto e nessun `@id` citato senza definizione.
   - Nessun title e nessuna description ripetuti.
   - Nodi: WebSite 68, Person 68, BreadcrumbList 60, VisualArtwork 48, ItemPage 48, CollectionPage 12, Event 5, Book 3, ProfilePage 1, FAQPage 1, ContactPage 1.

Nel browser (Playwright, 1440×900 e 390×844):
- `/stampa/`: i loghi sono leggibili; al passaggio del mouse passano all'inchiostro; a 390 px stanno su due colonne, senza scroll orizzontale.
- `/studio/`: biografia e domande frequenti sono leggibili sul fondo d'erba.

**Non verificato:** Rich Results Test e Schema Validator di Google (servono URL pubblici); il comportamento reale dei crawler.

## Come tornare indietro
- **Loghi:** ripristinare `TESTATE_IN_EVIDENZA` in `stampa.ts` e la lista di testo in `stampa.astro`, poi cancellare `public/stampa/`.
- **SEO:** togliere da `Base.astro` le props `immagine`, `pagina`, `schema` e `briciole` e i tag aggiunti. Cancellare:
  - `src/data/seo.ts`;
  - `robots.txt.ts`;
  - `llms.txt.ts`;
  - l'integrazione `sitemap` in `astro.config.mjs`.
- Le pagine tornano a passare solo `titolo` e `tema`.
