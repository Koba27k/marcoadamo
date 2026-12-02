# Smontaggio di rzcollection.com

Analisi del 2 dicembre 2026 su tutto il codice del sito: l'HTML di 13 pagine, il CSS (88 KB) e il JavaScript (457 KB, di cui 115 KB scritti a mano). Per ogni parte: come funziona da RZ, e cosa ne facciamo nel sito di Marco.

Il codice di Marco è riscritto da zero, in `sito/`. Da RZ prendiamo i meccanismi, i tempi e le proporzioni, non i file: il loro codice, i caratteri e le immagini sono protetti, e una copia renderebbe il sito di Marco un clone riconoscibile.

## 1. Com'è fatto

- **Tecnica**: pagine generate dal server, jQuery 3.2, GSAP 1.20, Swiper 3.4. Niente framework, niente navigazione AJAX: ogni cambio pagina è un ricaricamento vero, nascosto da una tenda colorata.
- **Moduli che si parlano solo per eventi** (`presenter:slideChangeStart` → `imgscope:panTo` → `zoomer:open`). La coreografia della home sta tutta in un punto.
- **Due temi**: pagine scure per le persone e i racconti (home, artisti, about), chiare per gli oggetti e i documenti (collezione, opera, blog, contatti). Ogni link dichiara il tema della pagina d'arrivo.

## 2. Sistema visivo

| | RZ | Marco |
|---|---|---|
| Caratteri | Due caratteri commerciali rinominati: uno light per titoli e menu, un grottesco per i testi | Geist (libero, ospitato in casa) in 300 per titoli e menu, 400 per i testi, 600 per le etichette. Cormorant Garamond corsivo per i titoli delle opere e delle mostre: è il carattere più vicino alle lettere del logo |
| Inchiostro | `#3a3d3f` | uguale |
| Grigio dei testi secondari | `#a0a4a7` | uguale |
| Filetti | `#c8cbcc` | uguale |
| Fondo scuro | `#1c1e1f` | uguale (è l'antracite del concept) |
| Fondo chiaro | bianco `#fff` | bianco gesso `#f6f4ef`, più caldo |
| Accento | viola `#4d2df5` su hover, selezione, focus | **nessuno**: gli hover passano dal grigio all'inchiostro. Il colore lo portano solo le opere |
| Titoli | 80 / 60 / 44 / 30 px, che scendono a 40 / 29 / 26 / 22 su telefono. Peso 300, nessuna spaziatura | stessa scala |
| Testo | 17 px, interlinea 1,7 nei paragrafi | uguale |
| Etichette | 14 px, peso 600, +0,04 em, maiuscolo, grigio | uguale |
| Margini | 8vw ai lati (30 px su telefono), massimo 2100 px; testata a 3vw | uguale |
| Rientro | 60 px (25 px su tablet): il "passo" del sito, usato per rientri, hover e didascalie | uguale |
| Spazi verticali | 6 · 12 · 20 · 30 · 40 · 60 · 80 · 100 · 130 · 180 | uguale |
| Punti di rottura | 550 · 650 · 760 · 980 · 1440 | uguale |

Una cosa da non copiare: RZ blocca lo zoom sul telefono (`user-scalable=no`). È un problema di accessibilità.

## 3. Movimento

| Elemento | RZ | Marco |
|---|---|---|
| Apertura | Il logo RZ si traccia in due passate (grigio e nero, 0,7 s ciascuna), poi il pannello bianco si ritira verso destra | L'animazione "Genesi" disegnata dal vivo in SVG. Alla fine il logo vola nell'angolo della testata. Una volta per sessione; si salta con un clic |
| Cambio pagina | Una tenda già del colore della pagina d'arrivo entra da sinistra (0,5 s, `cubic-bezier(.52,.01,.16,1)`); dopo 600 ms la pagina si ricarica e la tenda esce a destra | Uguale, in 60 righe senza librerie. In più: Ctrl-clic e clic centrale aprono in una nuova scheda (RZ li gestisce solo su Mac), e il tasto Indietro non trova mai la pagina coperta |
| Menu | Pannello bianco che si apre come una tenda (larghezza da 0 a 100%, 0,6 s). Le tre barre dell'hamburger escono a sinistra una dopo l'altra (0,08 / 0,16 / 0,24 s) e al loro posto si disegna una croce | Uguale. Le voci al passaggio del mouse vengono ricoperte da sinistra a destra da una copia in inchiostro, invece che in viola |
| Muro della home | Le miniature delle opere in colonne, al 25% di luminosità su fondo quasi nero. Il muro scorre per centrare l'opera di turno (2 s). Poi la miniatura cresce fino a riempire lo schermo (0,6 s), e intanto le altre si ricompongono a raggiera, 35 ms l'una dall'altra | Uguale, con una variante di Marco: le miniature sono in **scala reale**, cioè ogni opera è grande in proporzione alle sue misure vere |
| Scorrimento della home | Rotella e tastiera bloccate per 1,3 s a ogni cambio. Il pannello bianco del testo entra dopo 2 s, in 0,8 s; il titolo si scopre da sinistra a destra | Uguale |
| Scorrimento delle pagine | Scorrimento finto (pagina bloccata e spostata in JS) con parallasse casuale sulle opere | Scorrimento normale del browser, con una parallasse leggera solo sulle opere. Le loro pagine finte creano problemi su trackpad, tastiera e lettori di schermo |
| Comparsa dei blocchi | Le immagini salgono di 80 px con un'inclinazione 3D di 12° (0,6 s) | Uguale, con `IntersectionObserver` invece di controlli continui |
| Bottoni | Filetto grigio; al passaggio si disegna un contorno viola lato per lato, e il testo lascia il posto a una freccia | Uguale, con contorno e freccia in inchiostro |
| "Please Scroll" | Un lampo bianco attraversa la scritta ogni 4 s | "Scorri", uguale |
| Linee di sfondo | Linee verticali sottili che si spezzano a zig-zag e si deformano | Linee verticali dritte, senza zig-zag: lo zig-zag è il segno di RZ |

## 4. Pagine

| RZ | Marco |
|---|---|
| Home: slide in evidenza sul muro di opere | Home: 01 *Passione e Identità* (Caivano), 02 *Open Field* al Dall'Ara, 03 *l'Arte nel Pallone* (Contini), 04 la stampa, ∞ tutte le opere |
| Collection: griglia sfalsata a 3 colonne (scarti di 0 / 100 / 50 px), immagini mai tagliate | Opere: indice delle serie in caratteri grandi (al passaggio compare un'opera della serie), poi la griglia sfalsata di tutte le opere |
| Artista: ritratto e biografia, poi le sue opere | Serie: testo della serie, poi le sue opere |
| Opera: immagine a sinistra con zoom, a destra titolo, Anno / Materiale / Misure; poi precedente e successiva, "Altre opere dell'artista" | Opera: uguale, con Serie, Anno, Tecnica, Misure in cm e pollici, e il bottone *Richiedi disponibilità* verso la galleria |
| Blog ed eventi: righe con immagine alternata a destra e sinistra, data o autore | Performance (scura) con una pagina per ogni performance. Mostre in elenco di solo testo. Stampa per anno |
| About: righe a zig-zag testo / immagine con parallasse | Studio (scura): stessa struttura, con la biografia e la cronologia |
| Contatti: email e modulo | Contatti: le tre gallerie e Instagram. Nessun modulo finché non c'è un'email dello studio |
| In fondo a ogni pagina, un invito grande alla pagina successiva | Uguale |

## 5. Cosa manca per finire

- **Le foto delle opere**: ora il sito mostra segnaposto. Il muro della home e la scala reale funzionano solo con foto e misure vere.
- L'email dello studio, i nomi delle serie confermati, i testi di Marco per performance e serie.
- La versione inglese.
