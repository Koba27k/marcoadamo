// Date in italiano da stringhe ISO parziali: "2026", "2026-03", "2026-03-10".
const MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

const parti = (iso: string) => iso.split("-").map(Number) as [number, number?, number?];

export const data = (iso: string) => {
  const [a, m, g] = parti(iso);
  return [g, m && MESI[m - 1], a].filter(Boolean).join(" ");
};

// "10 mar — 4 apr 2026"; l'anno compare una volta sola se è lo stesso.
export const periodo = (inizio: string, fine?: string) => {
  if (!fine) return data(inizio);
  const [a1] = parti(inizio), [a2] = parti(fine);
  const primo = a1 === a2 ? data(inizio).replace(` ${a1}`, "") : data(inizio);
  return `${primo} — ${data(fine)}`;
};

export const anno = (iso: string) => parti(iso)[0];
