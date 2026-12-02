// /llms.txt (formato llmstxt.org): chi è Marco e dove trovare cosa, in Markdown, per gli assistenti AI.
// Si genera dagli stessi dati delle pagine, così non diverge dal sito.
import type { APIRoute } from "astro";
import { NOME } from "../data/sito";
import { serie, tutteLeOpere } from "../data/opere";
import { mostre, performance, gallerie, INSTAGRAM } from "../data/archivio";
import { articoli, LOGHI } from "../data/stampa";
import { CHI_E } from "../data/seo";
import { periodo } from "../scripts/date";

export const GET: APIRoute = ({ site }) => {
  const u = (percorso: string) => new URL(percorso, site).href;
  const pubblici = articoli.filter((a) => !a.verificare).sort((a, b) => b.data.localeCompare(a.data));
  const righe = [
    `# ${NOME}`,
    "",
    `> ${CHI_E}`,
    "",
    "Fatti: nato a Gallipoli nel 1990, cresciuto ad Alliste (Lecce). Calciatore in Serie D dal 2010 al 2015, poi si trasferisce a Roma. Nel 2018 dipinge la prima Pallonata su tela. Studio a Roma, Trastevere.",
    "",
    "## Pagine",
    `- [Biografia e studio](${u("/studio/")}): biografia, cronologia e domande frequenti`,
    `- [Opere](${u("/opere/")}): ${tutteLeOpere.length} opere in ${serie.length} serie, con anno, tecnica, misure e galleria`,
    `- [Performance](${u("/performance/")}): le performance dal vivo con il pallone`,
    `- [Mostre](${u("/mostre/")}): mostre personali, collettive e fiere`,
    `- [Stampa](${u("/stampa/")}): rassegna stampa con i link agli articoli`,
    `- [Pubblicazioni](${u("/pubblicazioni/")}): i cataloghi delle mostre personali`,
    `- [Gallerie e contatti](${u("/contatti/")}): le gallerie che lo rappresentano`,
    "",
    "## Serie",
    ...serie.map((s) => `- [${s.nome}](${u(`/opere/${s.slug}/`)}): ${s.opere.length} opere`),
    "",
    "## Mostre",
    ...mostre.map((m) => `- ${m.titolo}, ${[m.luogo, m.citta].filter(Boolean).join(", ")}, ${periodo(m.inizio, m.fine)} (${m.tipo.toLowerCase()})`),
    "",
    "## Performance",
    ...performance.map((p) => `- [${p.titolo}](${u(`/performance/${p.slug}/`)}): ${p.descrittore}, ${periodo(p.data, p.fine)}`),
    "",
    "## Stampa (selezione)",
    ...LOGHI.map((l) => pubblici.find((a) => a.testata === l.testata)!).map((a) => `- [${a.titolo}](${a.url}): ${a.testata}, ${periodo(a.data)}`),
    "",
    "## Gallerie",
    ...gallerie.map((g) => `- [${g.nome}](${g.url}): ${g.citta}${g.indirizzo ? `, ${g.indirizzo}` : ""}`),
    "",
    "## Profili",
    `- [Instagram @marcoadamoart](${INSTAGRAM})`,
    "",
  ];
  return new Response(righe.join("\n"), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
