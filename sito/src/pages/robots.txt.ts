// Tutto il sito è pubblico: motori di ricerca e assistenti AI (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…)
// possono leggerlo. È una scelta voluta: Marco vuole essere trovato e citato anche nelle risposte generate.
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site)}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
