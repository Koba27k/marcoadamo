// @ts-check
import { defineConfig } from "astro/config";
import { writeFile } from "node:fs/promises";

// Dove vive il sito: canonical, Open Graph, dati strutturati, sitemap.xml, robots.txt e llms.txt lo leggono da qui.
// La GitHub Action (.github/workflows/pages.yml) passa SITO e BASE di GitHub Pages: https://koba27k.github.io + /marcoadamo.
// shortcut: senza variabili vale il segnaposto .example (dominio riservato, RFC 2606); con il dominio vero
// basta scriverlo qui al posto del segnaposto e togliere SITO e BASE dalla Action.
const SITO = process.env.SITO ?? "https://marcoadamo.example";
const BASE = process.env.BASE ?? "/";

// sitemap.xml con tutte le pagine HTML generate: nuove pagine entrano da sole, endpoint come favicon e robots no.
// Niente lastmod: senza una data di modifica vera per pagina, Google lo ignorerebbe.
const sitemap = {
  name: "sitemap",
  hooks: {
    /** @param {{ dir: URL, pages: { pathname: string }[], logger: any }} opzioni */
    "astro:build:done": async ({ dir, pages, logger }) => {
      const url = pages
        .map((p) => p.pathname)
        .filter((p) => p === "" || p.endsWith("/"))
        .map((p) => new URL(BASE.replace(/\/?$/, "/") + p, SITO).href)
        .sort();
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${url.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`;
      await writeFile(new URL("sitemap.xml", dir), xml);
      logger.info(`sitemap.xml: ${url.length} pagine`);
      if (!/\.(example|github\.io)$/.test(new URL(SITO).hostname)) return;
      logger.warn(`${SITO} non è il dominio definitivo: le pagine escono con noindex e robots.txt blocca tutto.`);
    },
  },
};

export default defineConfig({ site: SITO, base: BASE, integrations: [sitemap] });
