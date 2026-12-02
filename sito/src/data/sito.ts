// Voci del menu, con il tema della pagina di arrivo: la transizione si colora prima che la pagina carichi.
export type Tema = "scuro" | "chiaro";

export const MENU: { href: string; voce: string; tema: Tema }[] = [
  { href: "/", voce: "Home", tema: "scuro" },
  { href: "/opere/", voce: "Opere", tema: "chiaro" },
  { href: "/performance/", voce: "Performance", tema: "scuro" },
  { href: "/mostre/", voce: "Mostre", tema: "chiaro" },
  { href: "/studio/", voce: "Studio", tema: "scuro" },
  { href: "/stampa/", voce: "Stampa", tema: "chiaro" },
  { href: "/pubblicazioni/", voce: "Pubblicazioni", tema: "chiaro" },
  { href: "/contatti/", voce: "Contatti", tema: "chiaro" },
];

export const NOME = "Marco Adamo";
export const DESCRIZIONE =
  "Marco Adamo dipinge con il pallone: lo calcia contro la tela, e l'impatto lascia la traccia. Vive e lavora a Roma.";
// shortcut: email dello studio non ancora fornita; finché è vuota il sito mostra solo Instagram e le gallerie.
export const EMAIL = "";
