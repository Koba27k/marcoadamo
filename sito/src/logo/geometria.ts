// Geometria del logo MA, in coordinate del PNG originale (1217×1293).
// Stessi dati e stessa logica dell'animazione Remotion in ../animazione-logo/src/LogoGenesi.tsx.
import { letteraA, letteraM } from "./lettere";

export type Pt = [number, number];
export const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const lerp = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

// Inquadratura quadrata centrata sul pallone, con margine; RITAGLIO è stretto sul pallone (header).
export const VIEWBOX = "-70 -39 1350 1350";
export const RITAGLIO = "200 220 810 832";

export const CERCHIO = "M628.2 232.7A392 404 0 0 0 581.8 1039.3A392 404 0 0 0 628.2 232.7";
// Le estremità sul bordo (1, 3, 7, 8, 11, 12, 17, 18, 20, 21, 23) sono proiettate sull'ellisse.
export const P: Record<number, Pt> = {
  1: [327.7, 350.5], 2: [528, 345], 3: [628.2, 232.7], 4: [590, 475],
  5: [757, 503], 6: [840, 432], 7: [821.2, 299], 8: [977.4, 509.9],
  9: [812, 673], 10: [915, 735], 11: [996.9, 627.9], 12: [905.5, 895.4],
  13: [713, 785], 14: [570, 780], 15: [483, 632], 16: [327, 632],
  17: [242.1, 483.4], 18: [243.1, 791.2], 19: [497, 928], 20: [342.2, 935.7],
  21: [620, 1040], 22: [762, 925], 23: [863.5, 939.7],
};
export const CUCITURE: [number, number][] = [
  [4, 5], [5, 9], [9, 13], [13, 14], [14, 15], [15, 4], [4, 2], [15, 16],
  [14, 19], [13, 22], [9, 10], [5, 6], [2, 1], [2, 3], [6, 7], [6, 8],
  [10, 11], [10, 12], [22, 23], [22, 21], [19, 21], [19, 20], [16, 17],
  [16, 18],
];
// Il reticolo parte dal punto in cui il cerchio si chiude, in alto.
const ORIGINE = 3;
// Sulla cucitura P15–P16, sulla verticale tra la V della M e l'apice della A.
export const ASSE: Pt = [414.7, 632];

export const LETTERE = [
  { id: "M", contorni: letteraM },
  { id: "A", contorni: letteraA },
];

// Distanza di ogni nodo dall'origine lungo le cuciture: la penna avanza a velocità
// costante e si ramifica a ogni nodo.
export const D: Record<number, number> = {};
for (const k in P) D[k] = Infinity;
D[ORIGINE] = 0;
const daVisitare = new Set(Object.keys(P).map(Number));
while (daVisitare.size) {
  const u = [...daVisitare].reduce((a, b) => (D[b] < D[a] ? b : a));
  daVisitare.delete(u);
  for (const [a, b] of CUCITURE) {
    const v = a === u ? b : b === u ? a : 0;
    if (v && D[u] + dist(P[u], P[v]) < D[v]) D[v] = D[u] + dist(P[u], P[v]);
  }
}
// Su ogni cucitura i due fronti si incontrano a "incontro" unità da a.
export const SPIGOLI = CUCITURE.map(([a, b]) => {
  const len = dist(P[a], P[b]);
  const incontro = Math.min(len, Math.max(0, (D[b] + len - D[a]) / 2));
  return { a, b, len, incontro };
});
export const spigolo = (s: (typeof SPIGOLI)[number], budget: number) => ({
  daA: Math.min(s.incontro, Math.max(0, budget - D[s.a])),
  daB: Math.min(s.len - s.incontro, Math.max(0, budget - D[s.b])),
});
export const D_MAX = Math.max(
  ...SPIGOLI.map((s) => Math.max(D[s.a] + s.incontro, D[s.b] + s.len - s.incontro)),
);
// Controllo: a fine reticolo ogni cucitura è disegnata per intero, senza sovrapposizioni.
for (const s of SPIGOLI) {
  const { daA, daB } = spigolo(s, D_MAX);
  if (Math.abs(daA + daB - s.len) > 1e-6) throw new Error(`cucitura ${s.a}-${s.b} incompleta`);
}
export const D_ASSE = Math.min(D[15] + dist(P[15], ASSE), D[16] + dist(P[16], ASSE));
