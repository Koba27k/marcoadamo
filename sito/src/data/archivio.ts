// Mostre, performance, pubblicazioni e gallerie, dal CONCEPT.md (bozza del CV raccolta online).
// Date ISO; "fine" assente = evento di un giorno.

export type Mostra = {
  titolo: string;
  luogo: string;
  citta: string;
  inizio: string;
  fine?: string;
  tipo: "Personale" | "Collettiva" | "Fiera" | "Evento";
};

export const mostre: Mostra[] = [
  { titolo: "Roma Arte in Nuvola", luogo: "La Nuvola, con Teldil Gallery", citta: "Roma", inizio: "2026-11", tipo: "Fiera" },
  { titolo: "Sport Events: incontri d'arte e sport", luogo: "Como Yacht Club, con Galleria d'Arte Contini", citta: "Como", inizio: "2026-11", tipo: "Evento" },
  { titolo: "Open Field", luogo: "SimonBart Gallery", citta: "Bologna", inizio: "2026-03-10", fine: "2026-04-04", tipo: "Personale" },
  { titolo: "…tutto ciò che (ri)luccica", luogo: "Galleria d'Arte Contini", citta: "Venezia", inizio: "2025-11-29", fine: "2026-04-07", tipo: "Collettiva" },
  { titolo: "…tutto ciò che luccica", luogo: "Galleria d'Arte Contini", citta: "Cortina d'Ampezzo", inizio: "2025-08-01", fine: "2025-09-07", tipo: "Collettiva" },
  { titolo: "l'Arte nel Pallone", luogo: "Galleria d'Arte Contini", citta: "Cortina d'Ampezzo", inizio: "2024-12-05", fine: "2025-04-20", tipo: "Personale" },
  { titolo: "Palla al Centro", luogo: "GAMC Lorenzo Viani e spazi pubblici", citta: "Viareggio", inizio: "2024-06-15", fine: "2024-09-15", tipo: "Personale" },
  { titolo: "Flowers", luogo: "Galleria Studio CiCo", citta: "", inizio: "2024-05-06", fine: "2024-05-20", tipo: "Collettiva" },
];

export type Performance = {
  slug: string;
  titolo: string;
  descrittore: string;
  luogo: string;
  data: string;
  fine?: string;
  conChi?: string;
  testo: string;
};

// I testi sono descrizioni di servizio costruite dai fatti raccolti: da sostituire con quelli di Marco.
export const performance: Performance[] = [
  {
    slug: "passione-e-identita",
    titolo: "Passione e Identità",
    descrittore: "Performance a Caivano",
    luogo: "Centro sportivo “Pino Daniele”, Caivano",
    data: "2026-12-04",
    conChi: "Progetto Arte e Rinascita, con il patrocinio della SSC Napoli",
    testo: "Una tela, un pallone, il campo del centro sportivo “Pino Daniele”. La performance fa parte del progetto Arte e Rinascita.",
  },
  {
    slug: "como-yacht-club",
    titolo: "Sport Events",
    descrittore: "Performance al Como Yacht Club",
    luogo: "Como Yacht Club, Como",
    data: "2026-11",
    conChi: "In occasione di Como–Venezia, con Galleria d'Arte Contini",
    testo: "In occasione di Como–Venezia, le opere di Marco in mostra allo Yacht Club.",
  },
  {
    slug: "open-field-dall-ara",
    titolo: "Open Field",
    descrittore: "Performance allo Stadio Renato Dall'Ara",
    luogo: "Stadio Renato Dall'Ara, Bologna",
    data: "2026-03-05",
    conChi: "Con Lorenzo De Silvestri, Riccardo Orsolini e Federico Bernardeschi (Bologna FC)",
    testo: "Tre giocatori del Bologna calciano contro la tela sul prato del Dall'Ara. Pochi giorni dopo apre la personale Open Field alla SimonBart Gallery.",
  },
  {
    slug: "che-palle-la-guerra",
    titolo: "Che palle la guerra",
    descrittore: "Installazione sul Molo di Viareggio",
    luogo: "Molo di Viareggio",
    data: "2024-06-14",
    testo: "Quarantadue palloni in bronzo sul molo di Viareggio.",
  },
  {
    slug: "viareggio-cup",
    titolo: "Viareggio Cup",
    descrittore: "Performance al Torneo di Viareggio",
    luogo: "Viareggio",
    data: "2024-02-23",
    fine: "2024-02-28",
    testo: "Una tela presa a pallonate durante il torneo, consegnata alla squadra vincitrice.",
  },
];

export const pubblicazioni = [
  { titolo: "Open Field", editore: "SimonBart Gallery", anno: 2026, pagine: 96, isbn: "979-12-986003-2-4" },
  { titolo: "l'Arte nel Pallone", editore: "Galleria d'Arte Contini", anno: 2024, pagine: 96, stampa: "Poligrafici Il Borgo" },
  { titolo: "Palla al Centro", editore: "Federico Contini Arte", anno: 2024, pagine: 157, stampa: "Poligrafici Il Borgo" },
];

export const gallerie = [
  { nome: "Galleria d'Arte Contini", citta: "Venezia · Cortina d'Ampezzo", url: "https://www.continiarte.com/" },
  { nome: "SimonBart Gallery", citta: "Bologna", indirizzo: "Piazza Cavour 6/E", url: "https://www.simonbart.com/" },
  { nome: "Teldil Gallery", citta: "Roma", indirizzo: "Corso Vittorio Emanuele II 295", url: "https://teldil.it/" },
];

export const INSTAGRAM = "https://www.instagram.com/marcoadamoart/";
