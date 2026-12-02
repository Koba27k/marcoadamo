# Pubblicazione e Google Search Console

Stato: **da fare.** Si fa dopo che il sito è online sul dominio vero. Le operazioni su Search Console le fai tu dal tuo account Google: io non posso accedere al tuo account né inserire credenziali.

## 0. Indirizzo temporaneo: GitHub Pages

Finché non c'è il dominio, il sito è online all'indirizzo https://koba27k.github.io/marcoadamo/. Lo pubblica la GitHub Action `.github/workflows/pages.yml` a ogni push su `main`.

Su quell'indirizzo ogni pagina esce con `noindex`, e il `robots.txt` blocca tutto. Così Google non indicizza l'indirizzo temporaneo e non bisogna migrare niente dopo. Non va aggiunto a Search Console.

La prima volta va attivato a mano: nel repository apri Settings → Pages e in "Source" scegli **GitHub Actions**.

## 1. Collegare il dominio (prima della build)

1. In `sito/astro.config.mjs` sostituisci il segnaposto con il dominio vero:
   ```js
   const SITO = process.env.SITO ?? "https://www.ilDominioDiMarco.it";
   ```
   Poi togli le righe `SITO` e `BASE` dalla Action.

   Per tenere GitHub Pages con il dominio vero: in Settings → Pages → "Custom domain" scrivi il dominio. Il sito passa alla radice, e `noindex` e il blocco in `robots.txt` spariscono da soli.
2. Lancia `npx astro build` da `sito/`. L'avviso "non è il dominio definitivo" deve sparire.
3. Lancia `python ../seo/verifica-seo.py dist https://www.ilDominioDiMarco.it` e `python ../seo/verifica-link.py dist https://www.ilDominioDiMarco.it /`. Tutti e due devono rispondere "nessun errore".
4. Pubblica la cartella `sito/dist/` sull'hosting. Scegli una sola versione del dominio, con o senza `www`, e reindirizza l'altra con un 301.

## 2. Controllare che il sito risponda

Apri questi indirizzi nel browser. Ognuno deve rispondere con il contenuto giusto:
- `https://dominio/robots.txt` deve contenere la riga `Sitemap: https://dominio/sitemap.xml`.
- `https://dominio/sitemap.xml` deve elencare 68 URL, tutti sul dominio giusto.
- `https://dominio/llms.txt` deve mostrare il profilo di Marco in Markdown.
- In una pagina qualsiasi, apri "Visualizza sorgente" e cerca `rel="canonical"`. L'indirizzo deve essere sul dominio giusto.

## 3. Search Console: verificare la proprietà

1. Vai su https://search.google.com/search-console e accedi con il tuo account Google.
2. Clicca su "Aggiungi proprietà" e scegli **Dominio**. Copre insieme http, https, www e senza www.
3. Google ti dà un record **TXT**. Aggiungilo nel pannello DNS del registrar (Aruba, Register, Cloudflare…), poi clicca su "Verifica".
   La propagazione può richiedere da qualche minuto a qualche ora.
4. Se non puoi toccare i DNS, scegli invece "Prefisso URL" e il metodo "Tag HTML". Mandami il codice `google-site-verification` e lo aggiungo all'head del sito.

## 4. Inviare la sitemap

1. In Search Console apri "Sitemap".
2. Inserisci `sitemap.xml` e clicca su "Invia".
3. Lo stato deve diventare "Riuscito", con 68 URL rilevati.

## 5. Chiedere l'indicizzazione delle pagine principali

In "Controllo URL", incolla un indirizzo e clicca su "Richiedi indicizzazione". Google ne accetta una decina al giorno. Fallo in questo ordine:
1. `https://dominio/`
2. `https://dominio/studio/` (la biografia)
3. `https://dominio/opere/`
4. `https://dominio/stampa/`
5. `https://dominio/performance/`
6. `https://dominio/mostre/`
7. `https://dominio/contatti/`
8. `https://dominio/pubblicazioni/`

Il resto, cioè le schede delle opere e le singole performance, Google lo trova dalla sitemap.

La richiesta mette le pagine in coda: non garantisce né i tempi né l'indicizzazione.

## 6. Bing (conta per ChatGPT e Copilot)

Su https://www.bing.com/webmasters scegli "Importa da Google Search Console": proprietà e sitemap passano in un clic. Molti assistenti AI cercano anche sull'indice di Bing.

## 7. Dopo 3–7 giorni

- In Search Console apri "Pagine": le pagine indicizzate dovrebbero crescere verso 68.
- In "Miglioramenti" controlla la voce "Breadcrumb" e le altre voci dei dati strutturati.
- Prova una scheda opera e la pagina `/studio/` su https://search.google.com/test/rich-results.
- Prendi nota del punto di partenza: impressioni e clic per la query "marco adamo". Servirà per misurare i risultati.

## Fuori dal sito: le leve più forti per il GEO

Gli assistenti AI e il Knowledge Graph di Google si fidano delle fonti che si confermano a vicenda. Le azioni utili:
- Chiedere a Contini, SimonBart e Teldil di linkare il sito ufficiale dalla scheda artista.
- Mettere il link al sito nella bio di Instagram.
- Fare in modo che le prossime uscite stampa citino il dominio.
- Valutare una voce Wikidata per Marco Adamo, con il sito ufficiale e le fonti di stampa.
