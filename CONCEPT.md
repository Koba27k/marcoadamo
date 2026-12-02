# Marco Adamo: concept del sito, v1

## L'idea in una frase

Il sito è una sala bianca: l'interfaccia resta muta e il colore lo portano solo le opere. Il calcio c'è, ma come gesto, non come merchandising.

## Posizionamento

- Marco è un pittore d'azione e il pallone è il suo pennello: lascia l'impronta, è coautore dell'opera. Questa è la prima cosa che il sito deve far capire.
- La storia dell'ex calciatore (Serie D dal 2010, lo stop nel 2015, il trasferimento a Roma, la prima *Pallonata su tela* nel 2018) va raccontata una volta sola, nella biografia, con tono asciutto. In homepage non compare.
- Parole da usare: impatto, traccia, gesto, campo, impronta. Da evitare: "geniale", "unico al mondo", emoji, stemmi delle squadre nelle aperture.
- Il messaggio di fondo che la stampa riprende sempre (la pallonata contro l'odio, la violenza e la guerra) entra nei testi critici e nella biografia, non negli slogan.

## Il segno grafico: il logo MA

Il logo è un pallone disegnato a linea con le iniziali M e A dentro due esagoni (originale in `Logo Marco Adamo.png`). È l'unico motivo grafico del sito: favicon, caricamento, header. Nessun'altra icona decorativa.

### L'animazione d'apertura

**Direzione scelta: "Genesi"** (progetto Remotion in `animazione-logo/`, video in `animazione-logo/out/logo-genesi.mp4`, 6 secondi). Nessun elemento compare dal nulla: tutto nasce da un unico tratto.

1. La circonferenza si disegna partendo dall'alto, in senso antiorario.
2. Dove si chiude, la penna non si stacca: entra nel pallone e diventa la prima cucitura. Il tratto si divide a ogni incrocio, a velocità costante, finché il reticolo è completo.
3. Quando il reticolo raggiunge la cucitura tra i due esagoni di sinistra, M e A nascono dal vuoto dei loro esagoni, senza fili: la M dal vertice della V, la A dall'apice.
4. Il contorno di ogni lettera si disegna nei due sensi a partire da quel punto. Poi l'inchiostro riempie la lettera dall'interno, e le lettere restano negli esagoni, come nel logo.

Approvata dal cliente come animazione di caricamento del sito (2 dicembre 2026).

Nel sito, alla fine il logo si rimpicciolisce e si sposta in alto a destra, dove diventa il logo dell'header (a sinistra c'è il menu, come su RZ: vedi `SMONTAGGIO-RZ.md`).

Le varianti precedenti (A, A2, B, C in `prototipi/logo-animazione.html`) sono superate: le lettere comparivano dal nulla.

L'animazione parte solo alla prima apertura della sessione. Chi ha disattivato le animazioni nel sistema vede subito il logo fermo nell'header.

Il logo esiste solo come PNG. Nell'animazione M e A sono vettorializzate dal PNG (`animazione-logo/src/lettere.ts`), e le linee del pallone sono ricalcate a mano dallo stesso file. Per stampa e header a grandi dimensioni conviene ridisegnare il logo in vettoriale pulito; quando ci sarà, si sostituiscono quei tracciati.

## Mappa del sito (bilingue IT / EN)

Home · Opere · Performance · Mostre · Studio · Stampa · Pubblicazioni · Gallerie e contatti

### Home (sulla struttura di rzcollection.com)

Schermate verticali a tutta pagina. Un indice numerato fisso a sinistra (01, 02, 03, 04, ∞) con le frecce su e giù, e il menu dietro l'icona in alto.

- **01 · Apertura**: l'animazione del logo su bianco. Il pannello poi si apre su un muro scuro di opere sparse in penombra, che si illuminano al passaggio del mouse. In alternativa al muro, il video muto in slow motion del pallone che colpisce la tela.
- **02 · Ora**: la mostra in corso o il prossimo evento, a schermo diviso con il testo a sinistra e la foto a tutta altezza a destra. Per esempio *Passione e Identità*, Caivano, 4.12.2026.
- **03 · Performance**: lo stesso schermo diviso, con il video del Dall'Ara.
- **04 · Stampa**: una citazione critica breve, con autore e testata, e il link alla rassegna.
- **∞ · Tutte le opere**: l'invito a esplorare l'archivio.
- **Piede**: le tre gallerie con la città, Instagram, contatti e il cambio lingua IT/EN.

Su telefono lo scorrimento resta quello normale, senza salti forzati da una schermata all'altra.

### Opere

**Indice per serie.** I nomi sono una mia proposta, da confermare con Marco:

| Serie | Esempi trovati online |
|---|---|
| Pallonate su tela (2018–2021) | Inverno, Riccioli |
| Natura | Paracheirodon Innesi, Colibrì, Chirottero, Pavone Reale, Anfesibena, Angeli Danzanti, Cielo e Mare |
| Numeri | #1, #4, #6, #10, #13 |
| Fluorescenti | 2.2, #10, Aurora Australe |
| L'Arte nel Pallone a… (città) | Firenze, Verona, Bologna, Torino, Lecce |
| Omaggi (club e campioni) | Inter, Lazio, Verona, Bologna, BVB, Modrić |
| Sculture | Urus (resina dipinta, 2025), *Che palle la guerra* (42 palloni in bronzo, molo di Viareggio, 2024) |

**Idea distintiva, la "scala reale":** nell'indice ogni opera è disegnata in proporzione alle sue misure vere, così un 200×200 accanto a un 40×60 si vede per quello che è. Costa pochissimo, perché le misure le abbiamo già.

**Scheda opera:** immagine grande su fondo neutro, titolo in corsivo, anno, tecnica, misure in cm e in pollici, serie. C'è un solo bottone, *Richiedi disponibilità*, che apre una mail alla galleria che ha l'opera. Il sito non vende e non mostra prezzi, per tutelare il rapporto con le gallerie.

**Omaggi ai club:** contano molto commercialmente, ma rischiano di abbassare il tono. Vanno in una serie a parte e non compaiono mai in homepage.

### Performance

È una sezione a sé ed è l'unica su fondo scuro, come uno stadio di sera. Qui il calcio entra in scena apertamente. Per ogni performance si indicano luogo, data, chi ha calciato e l'opera che ne è nata, con il video prima del testo.

- Viareggio Cup, febbraio 2024
- Molo di Viareggio, giugno 2024: *Che palle la guerra*
- Stadio Renato Dall'Ara, 5 marzo 2026, con De Silvestri, Orsolini e Bernardeschi (Bologna FC)
- Como Yacht Club, novembre 2026, in occasione di Como–Venezia
- Caivano, centro sportivo "Pino Daniele", 4 dicembre 2026: *Passione e Identità* (progetto Arte e Rinascita, patrocinio SSC Napoli)

### Mostre

Elenco cronologico in solo testo, con personali e collettive separate. Ogni mostra può avere le viste d'allestimento e il link alla galleria. La bozza è in fondo a questo documento.

### Studio

- Una bio breve (circa 60 parole) e una bio estesa.
- Una cronologia essenziale: Gallipoli 1990, Alliste, il calcio, Roma, il 2018, le gallerie.
- Le foto dello studio a Trastevere.
- Il CV scaricabile in IT e EN. Contini ne ha già uno, da aggiornare.

### Stampa: la sezione "dove parlano di lui"

Sì, va messa: nei siti d'artista è la norma. La forma giusta però non è una bacheca di complimenti, ma un indice editoriale.

- **In alto**: sei o sette testate scritte nel carattere del sito, per esempio la Repubblica, Corriere dello Sport, Il Tempo, Exibart, Corriere del Veneto, il Giornale e ArtsLife. Niente loghi colorati, perché romperebbero la palette.
- **Sotto**: l'elenco completo per anno, con data, testata, titolo e autore, e il link all'originale (o al PDF se l'articolo è a pagamento o solo cartaceo).
- **Testi critici**: una pagina separata per i saggi dei cataloghi e i pezzi dei critici, come Gabriele Simongini su Il Tempo e Letizia Cigoli su Exibart. Testi da leggere sul sito, non solo link.
- **Citazioni**: brevi, sempre con autore e testata, e solo con il permesso della testata quando servono estratti lunghi.

Ho già raccolto 35 articoli: sono in `rassegna-stampa.md`.

### Pubblicazioni

Tre cataloghi, fotografati come oggetti:

- *Palla al Centro*, Federico Contini Arte, 2024, 157 pp., Poligrafici Il Borgo
- *l'Arte nel Pallone*, Galleria d'Arte Contini, 2024, 96 pp., Poligrafici Il Borgo
- *Open Field*, SimonBart Gallery, 2026, 96 pp., ISBN 979-12-986003-2-4

### Gallerie e contatti

- **Galleria d'Arte Contini**: Venezia e Cortina d'Ampezzo
- **SimonBart Gallery**: Bologna, Piazza Cavour 6/E
- **Teldil Gallery**: Roma, Corso Vittorio Emanuele II 295
- **Studio**: email e Instagram [@marcoadamoart](https://www.instagram.com/marcoadamoart/). Un press kit scaricabile con bio, CV, 10 immagini HD e un ritratto.

## Direzione visiva: un punto di partenza per le tue reference

- **Reference scelta**: [rzcollection.com](https://rzcollection.com/). Ne prendiamo:
  - l'alternanza di pannelli antracite e bianchi;
  - il logo a linea che si disegna;
  - l'indice numerato fisso;
  - lo schermo diviso testo/foto;
  - i titoli grandi e leggeri, con il corsivo per i nomi delle mostre;
  - i bottoni con filetto sottile e angoli vivi.
- **Colori**: antracite (circa #1C1E1F), bianco gesso caldo e un grigio, senza colore d'accento. Il colore lo portano solo le opere.
- **Caratteri**: un grottesco leggero per tutto il sito (RZ usa Groza, un carattere su misura; per noi qualcosa sul genere di Neue Haas o Suisse in peso light) e un serif solo per i titoli delle opere in corsivo e per le citazioni. Metadati in maiuscoletto piccolo.
- **Griglia**: asimmetrica, con molto vuoto. Le opere non si tagliano mai, le tele si vedono sempre intere.
- **Movimento**: lento, a dissolvenze, senza rimbalzi. L'unico gesto forte è l'impatto in apertura.
- **Fotografia**: è la cosa che conta di più, perché qui il sito sono le foto. Servono:
  - le opere riprese frontalmente, con il colore calibrato;
  - dettagli in macro delle impronte;
  - viste d'allestimento;
  - un ritratto in studio;
  - un video slow motion in 4K dell'impatto.
- **Siti da guardare per il tono**:
  - gerhard-richter.com, per l'archivio delle opere;
  - davidzwirner.com e spruethmagers.com, per la tipografia e il silenzio;
  - massimodecarlo.com, per il contemporaneo italiano.

## Tecnica: ne parliamo quando arriviamo al codice

Sito statico, con i contenuti (opere, mostre, stampa) in file semplici, così si aggiornano senza toccare il codice. Bilingue, immagini ottimizzate, hosting statico. Nessun CMS finché non serve.

## Cosa serve da te

1. Le foto HD delle opere, ognuna con titolo, anno, tecnica, misure e la galleria che la detiene.
2. I video delle performance, soprattutto il Dall'Ara, e un clip slow motion dell'impatto per la home.
3. I testi critici dei tre cataloghi.
4. La conferma o correzione dei nomi delle serie.
5. Il dominio e l'email dello studio.
6. I PDF o le scansioni degli articoli cartacei che avete.

## Domande aperte

- Su Marco esistono pagine anche di **Massimo Lupoli Gallery** e **Caputo Colossi**. Vanno citate tra le gallerie o no?
- I titoli segnati "? titolo IT" in rassegna esistono online solo tradotti in inglese: servono gli originali.

## Appendice: mostre ed eventi trovati online (bozza del CV)

| Periodo | Titolo | Luogo | Tipo |
|---|---|---|---|
| 23–28 feb 2024 | Viareggio Cup | Viareggio | Performance |
| 6–20 mag 2024 | Flowers | Galleria Studio CiCo | Collettiva |
| 15 giu – 15 set 2024 | Palla al Centro | GAMC Lorenzo Viani, Viareggio, e spazi pubblici | Personale |
| 14 giu 2024 | Che palle la guerra | Molo di Viareggio | Scultura pubblica |
| 5 dic 2024 – 20 apr 2025 | l'Arte nel Pallone | Galleria d'Arte Contini, Cortina d'Ampezzo | Personale |
| 1 ago – 7 set 2025 | …tutto ciò che luccica | Galleria d'Arte Contini, Cortina d'Ampezzo | Collettiva |
| 29 nov 2025 – 7 apr 2026 | …tutto ciò che (ri)luccica | Galleria d'Arte Contini, Venezia | Collettiva |
| 5 mar 2026 | Open Field, performance | Stadio Renato Dall'Ara, Bologna | Performance |
| 10 mar – 4 apr 2026 | Open Field | SimonBart Gallery, Bologna | Personale |
| nov 2026 | Sport Events: incontri d'arte e sport | Como Yacht Club | Evento (Contini) |
| nov 2026 | Roma Arte in Nuvola | La Nuvola, Roma | Fiera (Teldil) |
| 4 dic 2026 | Passione e Identità | Centro sportivo "Pino Daniele", Caivano | Performance |
| ? | The Shape of Silence (AMACI) | Studio dell'artista | Studio visit |
