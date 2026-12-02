// Dati strutturati schema.org (JSON-LD). Ogni pagina porta il sito e Marco come entità con @id stabili;
// le pagine aggiungono i propri nodi (opera, evento, articoli) e li legano a Marco per @id.
// I fatti sono quelli già visibili nel sito: niente in questi nodi che la pagina non dica.
import { NOME, percorso } from "./sito";
import { INSTAGRAM, gallerie } from "./archivio";

// site e base di astro.config.mjs
export const assoluto = (p: string) => new URL(percorso(p), import.meta.env.SITE).href;
// Si indicizza solo il dominio definitivo: il segnaposto e gli indirizzi temporanei (GitHub Pages) restano fuori da Google.
export const INDICIZZABILE = !/\.(example|github\.io)$/.test(new URL(import.meta.env.SITE).hostname);
export const ID_PERSONA = assoluto("/#persona");
export const ID_SITO = assoluto("/#sito");
export const persona = { "@id": ID_PERSONA };

// "a, b e c"
export const elenco = (voci: string[]) => new Intl.ListFormat("it").format(voci);
export const elencoGallerie = elenco(gallerie.map((g) => g.nome));

// Una riga che risponde a "chi è Marco Adamo": la stessa in apertura della biografia, nei dati strutturati e in llms.txt.
export const CHI_E = `${NOME} (Gallipoli, 1990) è un artista italiano che dipinge con il pallone da calcio: ex calciatore di Serie D, intinge il pallone nel colore e lo calcia contro la tela. Si definisce Football Action Painter. Vive e lavora a Roma, a Trastevere, ed è rappresentato da ${elencoGallerie}.`;

export const nodoPersona = {
  "@type": "Person",
  "@id": ID_PERSONA,
  name: NOME,
  url: assoluto("/"),
  image: assoluto("/studio/il-gesto.webp"),
  description: CHI_E,
  jobTitle: "Artista",
  birthDate: "1990",
  birthPlace: { "@type": "Place", name: "Gallipoli", address: { "@type": "PostalAddress", addressLocality: "Gallipoli", addressRegion: "LE", addressCountry: "IT" } },
  nationality: { "@type": "Country", name: "Italia" },
  workLocation: { "@type": "Place", name: "Trastevere, Roma", address: { "@type": "PostalAddress", addressLocality: "Roma", addressCountry: "IT" } },
  knowsAbout: ["Action painting", "Pittura", "Arte contemporanea", "Calcio"],
  // profili che parlano di lui: Instagram e le schede artista delle gallerie
  sameAs: [
    INSTAGRAM,
    "https://www.continiarte.com/it/artists/164-marco-adamo/",
    "https://www.simonbart.com/it/artists/112-marco-adamo/",
  ],
};

export const nodoSito = {
  "@type": "WebSite",
  "@id": ID_SITO,
  url: assoluto("/"),
  name: NOME,
  inLanguage: "it-IT",
  about: persona,
  publisher: persona,
};

// Data ISO anche parziale (AAAA, AAAA-MM): schema.org la accetta così.
export const luogo = (nome: string, citta?: string) => ({
  "@type": "Place",
  name: nome,
  address: { "@type": "PostalAddress", ...(citta && { addressLocality: citta }), addressCountry: "IT" },
});
