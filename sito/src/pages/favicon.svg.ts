// Favicon generato dalla stessa geometria del logo, con tratti più spessi perché si legga a 16 px.
import { CERCHIO, P, CUCITURE, LETTERE, RITAGLIO } from "../logo/geometria";

export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${RITAGLIO}" fill="none" stroke-linecap="round">
<style>*{stroke:#1c1e1f}.l{fill:#1c1e1f;stroke:none}@media (prefers-color-scheme:dark){*{stroke:#fff}.l{fill:#fff}}</style>
<path d="${CERCHIO}" stroke-width="34"/>
${CUCITURE.map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke-width="24"/>`).join("")}
${LETTERE.map((l) => `<path class="l" d="${l.contorni.join("")}" fill-rule="evenodd"/>`).join("")}
</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
