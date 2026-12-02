// Parallasse leggera: l'elemento scorre un po' più lento della pagina. Solo con il mouse e con le animazioni attive.
const voci = new Map<HTMLElement, { quanto: number; ora: number }>();
const attiva = matchMedia("(hover: hover) and (min-width: 761px) and (prefers-reduced-motion: no-preference)");
let richiesta = 0;

function aggiorna() {
  richiesta = 0;
  const h = innerHeight;
  for (const [el, v] of voci) {
    const r = el.getBoundingClientRect();
    const top = r.top - v.ora; // posizione senza la parallasse già applicata
    if (top > h + 200 || top + r.height < -200) continue;
    const p = Math.max(-1, Math.min(1, (top + r.height / 2 - h / 2) / h));
    v.ora = attiva.matches ? Math.round(p * v.quanto * 10) / 10 : 0;
    el.style.translate = v.ora ? `0 ${v.ora}px` : "";
  }
}
const chiedi = () => {
  if (!richiesta) richiesta = requestAnimationFrame(aggiorna);
};
addEventListener("scroll", chiedi, { passive: true });
addEventListener("resize", chiedi);

export function parallasse(el: HTMLElement, quanto: number) {
  const prima = voci.get(el);
  voci.set(el, { quanto, ora: prima?.ora ?? 0 });
  chiedi();
}
