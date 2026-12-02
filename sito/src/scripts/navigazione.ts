// Cambio pagina con la tenda, menu, comparse allo scorrimento.
// Meccanismi e tempi di RZ (SMONTAGGIO-RZ.md §3), riscritti senza librerie.
import { parallasse } from "./movimento";

const html = document.documentElement;
const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- Pagina pronta: il logo ha finito di disegnarsi, oppure la tenda si sta ritirando ---

function pronta() {
  html.classList.add("pronta");
  dispatchEvent(new Event("ma:pronta"));
  rivelazioni();
}

if (html.dataset.logo !== "visto") {
  addEventListener("ma:logo-fine", pronta, { once: true });
} else {
  // La tenda aspetta i caratteri (al massimo 800 ms), così la pagina non si ridispone mentre si scopre.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(() =>
    requestAnimationFrame(() => {
      if (html.classList.contains("coperto")) {
        html.classList.add("in-entrata");
        html.classList.remove("coperto");
        setTimeout(() => html.classList.remove("in-entrata"), 550);
      }
      pronta();
    }),
  );
}

// --- Tenda: entra già del colore della pagina d'arrivo, poi la pagina si ricarica ---

function esci(href: string, tema?: string) {
  if (html.classList.contains("in-uscita")) return;
  html.dataset.prossimo = tema === "scuro" || tema === "chiaro" ? tema : html.dataset.tema;
  html.classList.remove("in-entrata", "coperto");
  html.classList.add("in-uscita");
  try {
    sessionStorage.setItem("ma-tenda", "1");
  } catch {}
  setTimeout(() => location.assign(href), lento ? 0 : 600);
}

document.addEventListener("click", (e) => {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  // Ctrl, Cmd, Maiusc e clic centrale aprono in una nuova scheda come sempre, su ogni sistema.
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin) return;
  if (url.hash && url.pathname === location.pathname && url.search === location.search) return;
  e.preventDefault();
  esci(url.href, a.dataset.temaLink);
});

// Col tasto Indietro il browser può ridare la pagina com'era, tenda compresa: la togliamo.
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  html.classList.remove("in-uscita", "coperto");
  delete html.dataset.prossimo;
  try {
    sessionStorage.removeItem("ma-tenda");
  } catch {}
});

// --- Menu ---

const bottone = document.querySelector<HTMLButtonElement>("[data-apri-menu]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const sotto = [...document.querySelectorAll<HTMLElement>("main, .piede")];
let chiusura = 0;

function menuAperto(si: boolean) {
  if (!bottone || !menu) return;
  clearTimeout(chiusura);
  bottone.setAttribute("aria-expanded", String(si));
  bottone.querySelector(".visually-hidden")!.textContent = si ? "Chiudi il menu" : "Menu";
  sotto.forEach((el) => (el.inert = si));
  if (si) {
    html.style.setProperty("--barra", `${innerWidth - html.clientWidth}px`);
    menu.hidden = false;
    void menu.offsetWidth; // la tenda del menu deve partire da larghezza zero
    html.classList.add("menu-aperto");
  } else {
    html.classList.remove("menu-aperto");
    chiusura = window.setTimeout(() => (menu.hidden = true), 600);
  }
}

bottone?.addEventListener("click", () => menuAperto(bottone.getAttribute("aria-expanded") !== "true"));
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && html.classList.contains("menu-aperto")) {
    menuAperto(false);
    bottone?.focus();
  }
});

// --- Comparse allo scorrimento: i blocchi che arrivano insieme entrano a 80 ms l'uno dall'altro ---

function rivelazioni() {
  const io = new IntersectionObserver(
    (voci) => {
      let n = 0;
      for (const v of voci) {
        if (!v.isIntersecting) continue;
        const el = v.target as HTMLElement;
        el.style.transitionDelay = `${n++ * 80}ms`;
        el.classList.add("arrivato");
        el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll(".rivela, .maschera").forEach((el) => io.observe(el));
  document.querySelectorAll<HTMLElement>("[data-parallasse]").forEach((el) => parallasse(el, Number(el.dataset.parallasse)));
}
