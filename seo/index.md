# SEO, AEO e GEO: indice di lavoro

| Documento | Contenuto | Stato |
|---|---|---|
| [implementazione.md](implementazione.md) | Loghi stampa; base SEO; dati strutturati; biografia; sitemap, robots.txt e llms.txt. Collaudo locale e modo per tornare indietro | Fatto, collaudato in locale |
| [search-console.md](search-console.md) | Dominio, pubblicazione, verifica della proprietà, invio della sitemap, richiesta d'indicizzazione, Bing, leve fuori dal sito | Da fare dopo la pubblicazione |
| [verifica-seo.py](verifica-seo.py) | Controllo automatico della build: meta, canonical, H1, JSON-LD, duplicati, sitemap | Strumento |
| [verifica-link.py](verifica-link.py) | Ogni link, immagine e file interno della build esiste e sta sotto la base del sito (`/` o `/marcoadamo/`) | Strumento |

Indirizzo temporaneo, una volta attivato GitHub Pages: https://koba27k.github.io/marcoadamo/, con `noindex`.

Cosa blocca ancora il lavoro:
- Il dominio di produzione, da scrivere in `sito/astro.config.mjs`.
- La pubblicazione del sito.
- L'accesso a Search Console con l'account Google del proprietario.
