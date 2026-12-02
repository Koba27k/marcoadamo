// Coreografia della home, sui tempi di RZ (SMONTAGGIO-RZ.md §3):
// il pannello esce, l'opera torna nel muro che si ricompone a raggiera, il muro scorre fino all'opera successiva (2 s),
// l'opera cresce fino a coprire lo schermo (0,6 s), il pannello rientra e l'opera si sposta nella parte libera (1,5 s).
// Rotella e tastiera sono bloccate 1,3 s a ogni cambio; un nuovo cambio interrompe quello in corso da dove si trova.

const html = document.documentElement;
const presenter = document.querySelector<HTMLElement>("[data-presenter]");
if (presenter) avvia(presenter);

function avvia(presenter: HTMLElement) {
  const muro = presenter.querySelector<HTMLElement>("[data-muro]")!;
  const tessere = [...muro.querySelectorAll<HTMLElement>(".muro_opera")];
  const zoom = presenter.querySelector<HTMLElement>("[data-zoom]")!;
  const spostamento = zoom.firstElementChild as HTMLElement;
  const quadro = spostamento.firstElementChild as HTMLElement;
  const pannello = presenter.querySelector<HTMLElement>("[data-pannello]")!;
  const slide = [...pannello.querySelectorAll<HTMLElement>("[data-slide]")];
  const voci = [...presenter.querySelectorAll<HTMLAnchorElement>("[data-vai]")];
  const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const largo = matchMedia("(min-width: 981px)");
  const T = (ms: number) => (lento ? 0 : ms);
  const SINE = "cubic-bezier(0.37, 0, 0.63, 1)";
  const ZOOM = "cubic-bezier(0.65, 0, 0.35, 1)";
  const RIPOSO = "scale(1.06) translate(-1.5%, -1%)";

  // Animazioni interrompibili: ferma() le blocca dove sono, e il passo successivo riparte da lì.
  const inCorso = new Set<Animation>();
  function anima(el: HTMLElement, fotogrammi: Keyframe[], durata: number, easing = "ease"): Promise<boolean> {
    const a = el.animate(fotogrammi, { duration: T(durata), easing, fill: "forwards" });
    inCorso.add(a);
    return a.finished.then(
      () => {
        a.commitStyles();
        a.cancel();
        inCorso.delete(a);
        return true;
      },
      () => false,
    );
  }
  function continua(el: HTMLElement, fotogrammi: Keyframe[], durata: number) {
    if (!lento) inCorso.add(el.animate(fotogrammi, { duration: durata, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }));
  }
  function ferma() {
    for (const a of inCorso) {
      try {
        a.commitStyles();
      } catch {}
      a.cancel();
    }
    inCorso.clear();
  }
  const attesa = (ms: number) => new Promise((r) => setTimeout(r, T(ms)));

  const centro = (t: HTMLElement) => [t.offsetLeft + t.offsetWidth / 2, t.offsetTop + t.offsetHeight / 2];
  const limita = (v: number, min: number, max: number) => (min > max ? (min + max) / 2 : Math.min(max, Math.max(min, v)));

  // Il muro scorre per mettere l'opera al centro, senza scoprire più di 120 px di vuoto ai bordi.
  function vaiA(t: HTMLElement, durata: number) {
    const [cx, cy] = centro(t);
    const x = limita(innerWidth / 2 - cx, innerWidth - muro.offsetWidth - 120, 120);
    const y = limita(innerHeight / 2 - cy, innerHeight - muro.offsetHeight - 120, 120);
    return anima(muro, [{ translate: `${x}px ${y}px` }], durata, SINE);
  }

  // Le opere rientrano nel muro dalla più vicina alla più lontana, 35 ms l'una dall'altra, scendendo dallo spettatore.
  function ricomponi(da: HTMLElement) {
    if (lento) return;
    const [cx, cy] = centro(da);
    tessere
      .map((t) => {
        const [x, y] = centro(t);
        return { t, dx: x - cx, dy: y - cy };
      })
      .sort((a, b) => Math.hypot(a.dx, a.dy) - Math.hypot(b.dx, b.dy))
      .forEach(({ t, dx, dy }, i) =>
        t.animate(
          [
            { opacity: 0, transform: `translate3d(${-dx / 16}px, ${-dy / 16}px, 180px)` },
            { opacity: 1, transform: "none" },
          ],
          { duration: 600, delay: Math.min(i, 60) * 35, easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)", fill: "backwards" },
        ),
      );
  }

  let inPrimoPiano: HTMLElement | null = null;
  const rettangolo = (r: DOMRect) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });

  function apri(t: HTMLElement) {
    quadro.replaceChildren(...[...t.children].map((c) => c.cloneNode(true)));
    // sul muro c'è la miniatura da 700 px; in primo piano serve la foto grande, che la sostituisce appena è carica
    const img = quadro.querySelector("img");
    if (img) img.src = img.src.replace("-700.webp", ".webp");
    quadro.style.transform = "";
    spostamento.style.translate = "";
    Object.assign(zoom.style, rettangolo(t.getBoundingClientRect()), { opacity: "1" });
    zoom.hidden = false;
    t.style.visibility = "hidden";
    inPrimoPiano = t;
    anima(muro, [{ opacity: 0 }], 600);
    return anima(zoom, [{ left: "0px", top: "0px", width: "100%", height: "100%", opacity: 1 }], 600, ZOOM);
  }

  async function chiudi() {
    const t = inPrimoPiano;
    if (!t) return true;
    anima(spostamento, [{ translate: "0px 0px" }], 600, ZOOM);
    anima(quadro, [{ transform: RIPOSO }], 600, ZOOM);
    if (!(await anima(zoom, [{ ...rettangolo(t.getBoundingClientRect()), opacity: 1 }], 600, ZOOM))) return false;
    zoom.hidden = true;
    t.style.visibility = "";
    inPrimoPiano = null;
    muro.style.opacity = "1";
    ricomponi(t);
    return true;
  }

  // Ultima diapositiva: niente primo piano, il muro vaga lentamente avanti e indietro.
  async function vaga(mio: number) {
    const sx = Math.min(0, innerWidth - muro.offsetWidth);
    const sy = Math.min(0, innerHeight - muro.offsetHeight);
    const A = `${sx}px ${sy * 0.25}px`;
    const B = `0px ${sy * 0.75}px`;
    if (!(await anima(muro, [{ translate: A }], 9000, "ease-in-out")) || mio !== giro) return;
    continua(muro, [{ translate: A }, { translate: B }], 18000);
  }

  let attiva = -1;
  let giro = 0;
  let bloccoFino = 0;

  async function mostra(i: number, primo = false) {
    i = Math.max(0, Math.min(slide.length - 1, i));
    if (i === attiva) return;
    const mio = ++giro;
    const vivo = () => mio === giro;
    attiva = i;
    bloccoFino = Date.now() + 1300;
    voci.forEach((v, k) => v.setAttribute("aria-current", k === i ? "step" : "false"));

    ferma();
    pannello.classList.remove("aperto");
    html.classList.remove("pannello-aperto");
    presenter.classList.remove("libero");
    if (!primo) {
      await attesa(350);
      if (!vivo() || !(await chiudi()) || !vivo()) return;
    }
    slide.forEach((s, k) => {
      s.classList.toggle("attiva", k === i);
      s.inert = k !== i;
    });

    const chiave = slide[i].dataset.opera;
    const t = chiave ? tessere.find((x) => x.dataset.chiave === chiave) : undefined;
    if (t) {
      if (primo) {
        // Prima apertura: il muro si compone attorno all'opera, poi l'opera viene avanti.
        await vaiA(t, 0);
        muro.style.opacity = "1";
        ricomponi(t);
        await attesa(800);
      } else if (!(await vaiA(t, 2000))) return;
      if (!vivo() || !(await apri(t)) || !vivo()) return;
      // l'opera si centra nella parte di schermo che il pannello lascia libera: a destra, o in alto sul telefono
      const sposta = largo.matches ? `${pannello.offsetWidth / 2}px 0px` : `0px ${-pannello.offsetHeight / 2}px`;
      anima(spostamento, [{ translate: sposta }], 1500, "cubic-bezier(0.45, 0, 0.2, 1)");
      continua(quadro, [{ transform: RIPOSO }, { transform: "scale(1.06) translate(1.5%, 1%)" }], 22000);
    } else {
      if (primo) {
        // Prima apertura sul muro libero: si compone attorno all'opera più vicina al centro, poi comincia a vagare.
        const distanza = (x: HTMLElement) => Math.hypot(centro(x)[0] - muro.offsetWidth / 2, centro(x)[1] - muro.offsetHeight / 2);
        const c = tessere.reduce((a, b) => (distanza(b) < distanza(a) ? b : a));
        await vaiA(c, 0);
        ricomponi(c);
      }
      muro.style.opacity = "1";
      presenter.classList.add("libero");
      vaga(mio);
    }
    pannello.classList.add("aperto");
    html.classList.add("pannello-aperto");
  }

  // --- Comandi ---

  const passo = (d: number) => {
    if (Date.now() < bloccoFino || html.classList.contains("menu-aperto")) return;
    mostra(attiva + d);
  };
  addEventListener("wheel", (e) => Math.abs(e.deltaY) > 4 && passo(Math.sign(e.deltaY)), { passive: true });
  addEventListener("keydown", (e) => {
    if (html.classList.contains("menu-aperto")) return;
    if (e.key === " " && (e.target as Element).closest("a, button")) return;
    const d = ({ ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 } as Record<string, number>)[e.key];
    if (d) {
      e.preventDefault();
      passo(d);
    } else if (e.key === "Home") mostra(0);
    else if (e.key === "End") mostra(slide.length - 1);
  });
  let y0: number | null = null;
  addEventListener("touchstart", (e) => (y0 = e.touches[0].clientY), { passive: true });
  addEventListener("touchend", (e) => {
    if (y0 === null) return;
    const dy = y0 - e.changedTouches[0].clientY;
    y0 = null;
    if (Math.abs(dy) > 50) passo(Math.sign(dy));
  }, { passive: true });
  // L'indice è anche il menu: un clic apre la diapositiva della sezione, un secondo clic porta alla sezione.
  voci.forEach((v, k) =>
    v.addEventListener("click", (e) => {
      if (k === attiva || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      mostra(k);
    }),
  );
  presenter.querySelectorAll<HTMLElement>("[data-passo]").forEach((b) => b.addEventListener("click", () => mostra(attiva + Number(b.dataset.passo))));

  // Al ridimensionamento il primo piano torna a coprire lo schermo e il muro si ricentra.
  let ridimensiona = 0;
  addEventListener("resize", () => {
    clearTimeout(ridimensiona);
    ridimensiona = window.setTimeout(() => {
      if (inCorso.size > 2) return; // a metà di un cambio: ci pensa il passo successivo
      if (inPrimoPiano) {
        Object.assign(zoom.style, { left: "0px", top: "0px", width: "100%", height: "100%" });
        vaiA(inPrimoPiano, 0);
      }
    }, 200);
  });

  const parti = () => mostra(0, true);
  if (html.classList.contains("pronta")) parti();
  else addEventListener("ma:pronta", parti, { once: true });
}
