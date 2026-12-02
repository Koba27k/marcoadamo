// Sul dominio definitivo tutto il sito è pubblico: motori di ricerca e assistenti AI (GPTBot, ClaudeBot,
// PerplexityBot, Google-Extended…) possono leggerlo, perché Marco vuole essere trovato e citato.
// Su segnaposto e indirizzi temporanei non si indicizza niente (vedi INDICIZZABILE).
import type { APIRoute } from "astro";
import { assoluto, INDICIZZABILE } from "../data/seo";

export const GET: APIRoute = () =>
  new Response(`User-agent: *\n${INDICIZZABILE ? "Allow: /" : "Disallow: /"}\n\nSitemap: ${assoluto("/sitemap.xml")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
