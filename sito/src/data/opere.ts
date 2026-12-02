import { percorso } from "./sito";

// Serie e opere. Titoli, anni, tecniche, misure e foto vengono dalle schede di Galleria d'Arte Contini e SimonBart
// (dicembre 2026). Le foto sono delle gallerie: uso provvisorio, da sostituire con quelle dello studio.
// I raggruppamenti in serie sono nostri e vanno confermati con Marco (CONCEPT.md).
export type Opera = {
  slug: string;
  titolo: string;
  anno?: number;
  tecnica?: string;
  misure?: number[]; // altezza × larghezza (× profondità) in cm, come nelle schede delle gallerie
  foto?: string; // /opere/{serie}/{opera}.webp, 1600 px di larghezza; accanto c'è la versione -700.webp
  galleria?: string; // nome come in archivio.ts
  link?: string; // scheda dell'opera sul sito della galleria
};
export type Serie = { slug: string; nome: string; anni?: string; testo?: string; inHome: boolean; opere: Opera[] };

const slug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const opere = (...titoli: (string | Omit<Opera, "slug">)[]): Opera[] =>
  titoli.map((t) => (typeof t === "string" ? { slug: slug(t), titolo: t } : { slug: slug(t.titolo), ...t }));

const GALLERIE = {
  C: ["Galleria d'Arte Contini", "https://www.continiarte.com/it/artists/164-marco-adamo/works/"],
  S: ["SimonBart Gallery", "https://www.simonbart.com/it/artists/112-marco-adamo/works/"],
} as const;
// Un'opera presa dalla scheda di una galleria: g = galleria, scheda = id-slug della pagina dell'opera.
const da = (g: keyof typeof GALLERIE, scheda: string, titolo: string, anno: number, misure: number[], tecnica?: string) => ({
  titolo, anno, misure, tecnica, galleria: GALLERIE[g][0], link: `${GALLERIE[g][1]}${scheda}/`,
});
const ACRILICO = "Acrilico su tela";
const FLUO = "Acrilico fluorescente su tela";
const MISTA = "Tecnica mista su tela";

const elenco: Serie[] = [
  {
    slug: "pallonate-su-tela",
    nome: "Pallonate su tela",
    inHome: true,
    opere: opere(
      da("S", "1177-marco-adamo-america-2025", "America", 2025, [150, 200], ACRILICO),
      da("S", "1174-marco-adamo-1871-2025", "1871", 2025, [120, 100], ACRILICO),
      da("S", "1173-marco-adamo-budapest-26-2025", "Budapest 26", 2025, [100, 150], ACRILICO),
      da("S", "1179-marco-adamo-moissanite-2025", "Moissanite", 2025, [100, 120], ACRILICO),
      da("S", "1176-marco-adamo-polvere-di-stelle-2025", "Polvere di Stelle", 2025, [80, 120], ACRILICO),
      da("S", "1181-marco-adamo-sogno-blu-2025", "Sogno Blu", 2025, [80, 120], ACRILICO),
      da("S", "1201-marco-adamo-strada-maestra-2024", "Strada Maestra", 2024, [200, 200], ACRILICO),
      da("S", "1184-marco-adamo-il-bel-paese-2024", "Il Bel Paese", 2024, [150, 150], ACRILICO),
      da("S", "1190-marco-adamo-ascensione-2024", "Ascensione", 2024, [150, 200], ACRILICO),
      da("C", "2802-marco-adamo-incantesimo-2024", "Incantesimo", 2024, [140, 150], ACRILICO),
      da("S", "1169-marco-adamo-musica-2024", "Musica", 2024, [150, 200], ACRILICO),
      da("S", "1168-marco-adamo-trinacria-2024", "Trinacria", 2024, [150, 150], ACRILICO),
      da("S", "1189-marco-adamo-terra-calma-2024", "Terra Calma", 2024, [150, 150], ACRILICO),
      da("S", "1185-marco-adamo-toni-blu-2024", "Toni Blu", 2024, [150, 150], ACRILICO),
      da("S", "1199-marco-adamo-multi-2024", "Multi", 2024, [150, 100], ACRILICO),
      da("S", "1183-marco-adamo-soqquadro-2024", "Soqquadro", 2024, [150, 150], ACRILICO),
      da("S", "1186-marco-adamo-sentiero-tracciato-2024", "Sentiero Tracciato", 2024, [150, 150], ACRILICO),
      da("S", "1191-marco-adamo-immersione-2024", "Immersione", 2024, [100, 150], ACRILICO),
      da("C", "2803-marco-adamo-inverno-2021", "Inverno", 2021, [150, 200], ACRILICO),
      da("C", "2815-marco-adamo-riccioli-2021", "Riccioli", 2021, [150, 200], ACRILICO),
    ),
  },
  {
    slug: "natura",
    nome: "Natura",
    inHome: true,
    opere: opere(
      da("S", "1188-marco-adamo-paracheirodon-innesi-2024", "Paracheirodon Innesi", 2024, [150, 150], ACRILICO),
      da("S", "1200-marco-adamo-colibri-2024", "Colibrì", 2024, [150, 150], ACRILICO),
      da("S", "1182-marco-adamo-chirottero-2024", "Chirottero", 2024, [150, 150], ACRILICO),
      da("C", "2796-marco-adamo-pavone-reale-2024", "Pavone Reale", 2024, [150, 200], ACRILICO),
      da("S", "1196-marco-adamo-anfesibena-2024", "Anfesibena", 2024, [150, 100], ACRILICO),
      da("C", "2786-marco-adamo-angeli-danzanti-2024", "Angeli Danzanti", 2024, [200, 245], ACRILICO),
      da("C", "2794-marco-adamo-cielo-e-mare-2024", "Cielo e Mare", 2024, [150, 200], ACRILICO),
    ),
  },
  {
    slug: "numeri",
    nome: "Numeri",
    inHome: true,
    opere: opere(
      da("S", "1194-marco-adamo-1-2024", "#1", 2024, [70, 50], ACRILICO),
      da("S", "1198-marco-adamo-4-2024", "#4", 2024, [70, 50], ACRILICO),
      da("S", "1178-marco-adamo-6-2024", "#6", 2024, [70, 50], ACRILICO),
      da("S", "1175-marco-adamo-10-2024", "#10", 2024, [40, 60], FLUO),
      da("S", "1180-marco-adamo-13-2024", "#13", 2024, [50, 70], ACRILICO),
    ),
  },
  {
    slug: "fluorescenti",
    nome: "Fluorescenti",
    inHome: true,
    opere: opere(
      da("S", "1172-marco-adamo-2.2-2024", "2.2", 2024, [150, 150], FLUO),
      da("S", "1101-marco-adamo-aurora-australe-2024", "Aurora Australe", 2024, [100, 150], FLUO),
    ),
  },
  {
    slug: "arte-nel-pallone",
    nome: "L'Arte nel Pallone",
    inHome: true,
    opere: opere(
      da("C", "3139-marco-adamo-l-arte-nel-pallone-a-firenze-2024", "L'Arte nel Pallone a Firenze", 2024, [150, 150], ACRILICO),
      da("C", "3151-marco-adamo-l-arte-nel-pallone-a-verona-2024", "L'Arte nel Pallone a Verona", 2024, [150, 150], ACRILICO),
      da("S", "1166-marco-adamo-l-arte-nel-pallone-a-bologna-2024", "L'Arte nel Pallone a Bologna", 2024, [150, 150], ACRILICO),
      da("S", "1167-marco-adamo-l-arte-nel-pallone-a-torino-g.-2024", "L'Arte nel Pallone a Torino G.", 2024, [150, 150], ACRILICO),
      "L'Arte nel Pallone a Lecce",
    ),
  },
  {
    slug: "sculture",
    nome: "Sculture",
    inHome: true,
    opere: opere(
      da("S", "1202-marco-adamo-urus-2025", "Urus", 2025, [57, 43, 43], "Resina dipinta"),
      // la scheda della galleria riporta "resina dipinta" anche per la versione in bronzo: tecnica da chiedere a Marco
      da("S", "1204-marco-adamo-urus-bronzo-2025", "Urus (Bronzo)", 2025, [57, 39, 39]),
      { titolo: "Che palle la guerra", anno: 2024, tecnica: "42 palloni in bronzo" },
    ),
  },
  // Gli omaggi ai club restano una serie a parte e non vanno mai in homepage.
  {
    slug: "omaggi",
    nome: "Omaggi",
    inHome: false,
    opere: opere(
      da("C", "3170-marco-adamo-omaggio-all-inter-2024", "Omaggio all'Inter", 2024, [150, 200], MISTA),
      da("C", "3159-marco-adamo-omaggio-al-lazio-calcio-2024", "Omaggio al Lazio Calcio", 2024, [150, 200], MISTA),
      da("C", "3167-marco-adamo-omaggio-al-verona-calcio-2024", "Omaggio al Verona Calcio", 2024, [150, 200], MISTA),
      da("S", "1102-marco-adamo-omaggio-al-bologna-calcio-2024", "Omaggio al Bologna Calcio", 2024, [150, 200], MISTA),
      da("S", "1197-marco-adamo-bvb-2024", "BVB", 2024, [150, 150], ACRILICO),
      "Modrić",
    ),
  },
];

// Le opere prese da una galleria hanno la foto in public/opere/{serie}/{opera}.webp (scaricate il 2 dicembre 2026).
export const serie: Serie[] = elenco.map((s) => ({
  ...s,
  opere: s.opere.map((o) => (o.link ? { ...o, foto: percorso(`/opere/${s.slug}/${o.slug}.webp`) } : o)),
}));

// Gli URL sono /opere/{serie}/{opera}: titoli uguali in serie diverse non si scontrano.
export const tutteLeOpere = serie.flatMap((s) => s.opere.map((o) => ({ ...o, serie: s })));
export type OperaInSerie = (typeof tutteLeOpere)[number];
export const urlOpera = (o: OperaInSerie) => percorso(`/opere/${o.serie.slug}/${o.slug}/`);
// Le due larghezze di ogni foto, per srcset.
export const srcset = (foto: string) => `${foto.replace(/\.webp$/, "-700.webp")} 700w, ${foto} 1600w`;

// shortcut: le opere senza misure (quelle senza scheda in galleria) hanno un formato stimato e stabile.
// Serve solo a impaginare (griglia, muro in scala): non viene mai mostrato come dato.
const FORMATI: [number, number][] = [[100, 100], [80, 100], [100, 80], [100, 150], [150, 100], [70, 70], [60, 80], [120, 120]];
// Larghezza × altezza, per impaginare.
export const formato = (o: Opera): [number, number] =>
  o.misure ? [o.misure[1], o.misure[0]] : FORMATI[[...o.slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FORMATI.length];
