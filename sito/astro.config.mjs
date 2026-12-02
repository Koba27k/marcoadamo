// @ts-check
import { defineConfig } from "astro/config";
import { writeFile } from "node:fs/promises";

// Dominio di produzione: canonical, Open Graph, dati strutturati, sitemap.xml, robots.txt e llms.txt lo leggono da qui.
// shortcut: .example è un dominio riservato (RFC 2606), quindi un segnaposto che non punta a nessuno;
// va sostituito con il dominio vero prima della pubblicazione, altrimenti la build lo segnala.
const SITO = "https://marcoadamo.example";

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
        .map((p) => new URL(p, SITO).href)
        .sort();
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${url.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`;
      await writeFile(new URL("sitemap.xml", dir), xml);
      logger.info(`sitemap.xml: ${url.length} pagine`);
      if (SITO.endsWith(".example")) logger.warn(`Dominio segnaposto (${SITO}): impostare SITO in astro.config.mjs prima di pubblicare.`);
    },
  },
};

export default defineConfig({ site: SITO, integrations: [sitemap] });
