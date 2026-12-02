// Voci del menu, con il tema della pagina di arrivo: la transizione si colora prima che la pagina carichi.
export type Tema = "scuro" | "chiaro";

// Percorso interno con la base del sito: "/" con un dominio proprio, "/marcoadamo/" su GitHub Pages (astro.config.mjs).
// Si può applicare due volte e lascia stare gli URL esterni, così dati e template lo usano senza coordinarsi.
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const percorso = (p: string) => (!p.startsWith("/") || p.startsWith(BASE) ? p : BASE + p.slice(1));

export const MENU: { href: string; voce: string; tema: Tema }[] = [
  { href: percorso("/"), voce: "Home", tema: "scuro" },
  { href: percorso("/opere/"), voce: "Opere", tema: "chiaro" },
  { href: percorso("/performance/"), voce: "Performance", tema: "scuro" },
  { href: percorso("/mostre/"), voce: "Mostre", tema: "chiaro" },
  { href: percorso("/studio/"), voce: "Studio", tema: "scuro" },
  { href: percorso("/stampa/"), voce: "Stampa", tema: "chiaro" },
  { href: percorso("/pubblicazioni/"), voce: "Pubblicazioni", tema: "chiaro" },
  { href: percorso("/contatti/"), voce: "Contatti", tema: "chiaro" },
];

export const NOME = "Marco Adamo";
export const DESCRIZIONE =
  "Marco Adamo dipinge con il pallone: lo calcia contro la tela, e l'impatto lascia la traccia. Vive e lavora a Roma.";
// shortcut: email dello studio non ancora fornita; finché è vuota il sito mostra solo Instagram e le gallerie.
export const EMAIL = "";
