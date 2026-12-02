// Rassegna stampa, da ../../rassegna-stampa.md (raccolta del 2 dicembre 2026).
// verificare: titolo o autore da controllare sull'originale; queste voci non vanno in pagina.
export type Articolo = {
  data: string; // AAAA-MM-GG, o AAAA-MM se il giorno manca
  testata: string;
  titolo: string;
  autore?: string;
  url: string;
  verificare?: true;
};

// Testate con il logo in testa alla pagina Stampa; il logo porta al loro articolo più recente.
// I loghi sono in public/stampa/{logo}.webp: sagome nere alte 120 px, ricavate dai file di Wikimedia Commons
// (la Repubblica, Corriere dello Sport, Il Tempo, La Nazione, Adnkronos) e dai siti delle testate (gli altri).
// [larghezza, altezza] dei file, per dare a ogni logo lo stesso peso visivo.
export const LOGHI: { testata: string; logo: string; formato: [number, number] }[] = [
  { testata: "la Repubblica", logo: "repubblica", formato: [580, 120] },
  { testata: "Corriere dello Sport", logo: "corriere-dello-sport", formato: [725, 120] },
  { testata: "Il Tempo", logo: "il-tempo", formato: [621, 120] },
  { testata: "La Nazione", logo: "la-nazione", formato: [1105, 120] },
  { testata: "Corriere di Bologna", logo: "corriere-di-bologna", formato: [1498, 120] },
  { testata: "Corriere del Veneto", logo: "corriere-del-veneto", formato: [1544, 120] },
  { testata: "Adnkronos", logo: "adnkronos", formato: [433, 120] },
  { testata: "Exibart", logo: "exibart", formato: [530, 120] },
  { testata: "ArtsLife", logo: "artslife", formato: [377, 120] },
  { testata: "Gazzetta di Napoli", logo: "gazzetta-di-napoli", formato: [544, 120] },
];

export const articoli: Articolo[] = [
  { data: "2026-11-25", testata: "Gazzetta di Napoli", titolo: "Passione e Identità di Marco Adamo dal 4 dicembre a Caivano", autore: "Redazione", url: "https://www.gazzettadinapoli.it/cultura-societa/passione-e-identita-di-marco-adamo-dal-4-dicembre-a-caivano/" },
  { data: "2026-11-20", testata: "Il Tempo", titolo: "L'arte conquista la Nuvola", autore: "Raffaella Falciani", url: "https://teldil.it/2026/11/20/il-tempo-larte-conquista-la-nuvola/" },
  { data: "2026-11-09", testata: "ArtsLife", titolo: "Arte e sport. Marco Adamo allo Yacht Club di Como", autore: "Daniela Izzi", url: "https://artslife.com/2026/11/09/arte-e-sport-marco-adamo-allo-yacht-club-di-como/" },
  { data: "2026-11-02", testata: "Como Calcio News", titolo: "Como e Venezia protagoniste allo Yacht Club: in mostra le opere dell'ex calciatore Marco Adamo", autore: "Guido Lorenzelli", url: "https://www.continiarte.com/press/393-como-e-venezia-protagoniste-allo-yacht-club-in/" },
  { data: "2026-10-29", testata: "Milano Luxury Life", titolo: "Andy Warhol arriva sul Lago di Como: arte e design allo Yacht Club per Como-Venezia", autore: "Francesco Russo", url: "https://www.continiarte.com/press/392-andy-warhol-comes-to-lake-como-art-and/", verificare: true },
  { data: "2026-10-05", testata: "la Repubblica", titolo: "Marco Adamo, l'artista che dipinge con il pallone: “Calcio la pace contro la guerra”", autore: "Niccolò Maurelli", url: "https://roma.repubblica.it/cronaca/2026/10/05/news/marco_adamo_artista_dipinge_con_il_pallone_calcio_pace_guerra_roma-425627600/" },
  { data: "2026-04-10", testata: "Exibart", titolo: "L'estetica del pallone: il calcio diventa traccia pittorica con Marco Adamo", autore: "Letizia Cigoli", url: "https://www.exibart.com/mostre/lestetica-del-pallone-il-calcio-diventa-traccia-pittorica-con-marco-adamo/" },
  { data: "2026-03", testata: "Exibart", titolo: "Marco Adamo. Open Field, dal 10 marzo al 4 aprile 2026 alla SimonBart Gallery di Bologna", autore: "Federico Pazzagli", url: "https://www.exibart.com/exibart-segnala/marco-adamo-open-field-dal-10-marzo-al-4-aprile-2026-la-nuova-mostra-alla-simonbart-gallery-di-bologna/" },
  { data: "2026-03-12", testata: "Corriere di Bologna", titolo: "I rossoblù dipingono a pallonate: De Silvestri, Orsolini e Bernardeschi «pittori» a Bologna con Marco Adamo", url: "https://corrieredibologna.corriere.it/notizie/cronaca/26_marzo_12/i-rossoblu-dipingono-a-pallonate-de-silvestri-orsolini-e-bernardeschi-pittori-a-bologna-con-marco-adamo-0f9b30ac-8a84-4031-9e2b-92037e15dxlk.shtml" }, // autore da verificare: Melchioni o Meschini
  { data: "2026-03-12", testata: "Corriere dello Sport", titolo: "Orso–Berna–Lollo: pallonate a colori", autore: "Chiara Zucchelli", url: "https://www.simonbart.com/press/23-orsobernalollo-colorful-shots/", verificare: true },
  { data: "2026-03-11", testata: "Corriere dello Sport", titolo: "Marco Adamo e le “pallonate” dei giocatori del Bologna: quando lo sport si fa arte", autore: "Chiara Zucchelli", url: "https://www.corrieredellosport.it/news/calcio/serie-a/bologna/2026/03/11-147209394/marco_adamo_e_le_pallonate_dei_giocatori_del_bologna_quando_lo_sport_si_fa_arte" },
  { data: "2026", testata: "Codex", titolo: "The Aesthetics of the Ball: Soccer Becomes a Pictorial Trace", url: "https://codex.vasari.art/news/story/49012" },
  { data: "2025-03-01", testata: "Il Notiziario di Cortina", titolo: "Alla Galleria d'Arte Contini Marco Adamo: l'Arte nel Pallone", url: "https://www.continiarte.com/press/237-alla-galleria-d-arte-contini-marco-adamo-l-arte-nel/" },
  { data: "2025-02-06", testata: "Meer", titolo: "L'arte nel Pallone", autore: "Redazione", url: "https://www.meer.com/en/87413-larte-nel-pallone" },
  { data: "2025-01-01", testata: "Arte", titolo: "Nelle performance di Marco Adamo tutti i colori del calcio", autore: "Elisabetta Castellari", url: "https://www.continiarte.com/press/228-nelle-performance-di-marco-adamo-tutti-i-colori/" },
  { data: "2024-12-28", testata: "Corriere del Veneto", titolo: "L'arte nel pallone", autore: "Veronica Tuzii", url: "https://www.continiarte.com/press/222-l-arte-nel-pallone/" },
  { data: "2024-12-27", testata: "Il Tempo", titolo: "Con “l'Arte nel Pallone”, dialogo fra pittura e calcio", autore: "Gabriele Simongini", url: "https://www.continiarte.com/press/221-con-l-arte-nel-pallone-dialogo-fra-pittura-e/" },
  { data: "2024-12-27", testata: "Il Notiziario di Cortina", titolo: "Alla Galleria Contini apertura ufficiale della mostra “l'Arte nel Pallone”", url: "https://www.continiarte.com/usr/documents/press/download_url/220/il-notiziario-di-cortina-27-dicembre-2024.pdf" },
  { data: "2024-12-11", testata: "Fidest", titolo: "Marco Adamo: l'Arte nel Pallone", url: "https://www.continiarte.com/press/206-marco-adamo-larte-nel-pallone/" },
  { data: "2024-12-05", testata: "Arte.it", titolo: "Marco Adamo: l'Arte nel Pallone", url: "http://www.arte.it/calendario-arte/belluno/mostra-marco-adamo-l-arte-nel-pallone-100023" },
  { data: "2024-12-05", testata: "ArtAround", titolo: "Marco Adamo - l'Arte nel Pallone", url: "https://www.continiarte.com/press/209-marco-adamo-l-arte-nel-pallone/" },
  { data: "2024-12-02", testata: "Area Arte", titolo: "Marco Adamo: l'Arte nel Pallone", url: "https://www.areaarte.it/events/marco-adamo-larte-nel-pallone/" },
  { data: "2024-12-01", testata: "Cortina Magazine", titolo: "Dal campo alla tela", url: "https://www.continiarte.com/press/210-from-the-field-to-the-canvas/", verificare: true },
  { data: "2024-07-29", testata: "Adnkronos", titolo: "Tele “dipinte” da un pallone, le opere di Marco Adamo a Viareggio", url: "https://lagazzettatorinese.it/tele-dipinte-da-un-pallone-le-opere-di-marco-adamo-a-viareggio/" },
  { data: "2024-06-20", testata: "Corriere dello Sport", titolo: "“Che Palle La Guerra”: con Adamo il calcio si fa opera", autore: "Pietro Piccioli", url: "https://www.continiarte.com/press/225-che-palle-la-guerra-con-adamo-il-calcio/" },
  { data: "2024-06-19", testata: "il Giornale", titolo: "L'arte arriva in Versilia in globi di colore e sculture", autore: "Mimmo Di Marzio", url: "https://www.continiarte.com/press/215-art-comes-to-versilia-in-globes-of-colour/", verificare: true },
  { data: "2024-06-17", testata: "Tec Artisti", titolo: "L'arte è proprio nel pallone", autore: "Elisa Fontana", url: "https://www.continiarte.com/press/223-larte-e-proprio-nel-pallone/" },
  { data: "2024-06-14", testata: "La Nazione", titolo: "Un cuore colorato sul molo. I palloni di Marco Adamo", autore: "Francesca Navari", url: "https://www.lanazione.it/viareggio/cronaca/un-cuore-colorato-sul-molo-i-palloni-di-marco-adamo-63db5d4e" },
  { data: "2024-02-28", testata: "Viareggio Cup", titolo: "Una tela presa a… pallonate per la squadra vincitrice del Torneo", url: "https://www.continiarte.com/press/219-una-tela-presa-apallonate-per-la-squadra-vincitrice/" },
  { data: "2024-02-27", testata: "Corriere dello Sport", titolo: "Le pallonate d'arte di Marco Adamo alla Viareggio Cup", autore: "Pietro Piccioli", url: "https://www.continiarte.com/press/212-le-pallonate-d-arte-di-marco-adamo-alla-viareggio/" },
  { data: "2024-02-23", testata: "La Nazione", titolo: "Viareggio Cup. Pallonate d'arte firmate da Adamo", autore: "Francesca Navari", url: "https://www.continiarte.com/press/216-viareggio-cup.-pallonate-darte-firmate-da-adamo/" },
  { data: "2022-04-09", testata: "RacaleCam", titolo: "Dal calcio all'arte, così è cambiata la vita di Marco Adamo", autore: "Valentino Interlandi", url: "https://www.continiarte.com/press/213-dal-calcio-allarte-cosi-e-cambiata-la-vita/" },
];
