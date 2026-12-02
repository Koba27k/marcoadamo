# Controllo locale della build: ogni pagina HTML di dist/ ha title, description, canonical, og:image, un H1,
# JSON-LD valido; i title e le description non si ripetono; la sitemap elenca esattamente le pagine HTML.
import json, pathlib, re, sys, collections
from html.parser import HTMLParser

dist = pathlib.Path(sys.argv[1])
SITO = sys.argv[2].rstrip("/")

class Pagina(HTMLParser):
    def __init__(self):
        super().__init__(); self.meta = {}; self.link = {}; self.h1 = 0; self.ld = []; self._ld = False; self.title = ""; self._t = False
    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "meta": self.meta[a.get("name") or a.get("property")] = a.get("content")
        if tag == "link": self.link[a.get("rel")] = a.get("href")
        if tag == "h1": self.h1 += 1
        if tag == "script" and a.get("type") == "application/ld+json": self._ld = True; self.ld.append("")
        if tag == "title": self._t = True
    def handle_endtag(self, tag):
        if tag == "script": self._ld = False
        if tag == "title": self._t = False
    def handle_data(self, d):
        if self._ld: self.ld[-1] += d
        if self._t: self.title += d

errori, titoli, descrizioni, tipi = [], collections.defaultdict(list), collections.defaultdict(list), collections.Counter()
pagine = sorted(dist.rglob("*.html"))
for f in pagine:
    url = SITO + "/" + str(f.relative_to(dist).parent).replace("\\", "/").replace(".", "").strip("/") + "/"
    url = url.replace("//", "/").replace(":/", "://")
    p = Pagina(); p.feed(f.read_text(encoding="utf-8"))
    d = p.meta.get("description") or ""
    if not p.title: errori.append(f"{url}: title mancante")
    if not (50 <= len(d) <= 170): errori.append(f"{url}: description di {len(d)} caratteri")
    if p.link.get("canonical") != url: errori.append(f"{url}: canonical {p.link.get('canonical')}")
    if p.meta.get("og:url") != url: errori.append(f"{url}: og:url")
    if not (p.meta.get("og:image") or "").startswith(SITO): errori.append(f"{url}: og:image")
    if p.h1 != 1: errori.append(f"{url}: {p.h1} h1")
    if len(p.ld) != 1: errori.append(f"{url}: {len(p.ld)} blocchi JSON-LD")
    for blocco in p.ld:
        g = json.loads(blocco)
        for n in g["@graph"]:
            tipi[n["@type"]] += 1
            for k, v in n.items():
                if v in (None, "", [], {}): errori.append(f"{url}: {n['@type']}.{k} vuoto")
        # ogni @id citato deve esistere nel grafo
        ids = {n.get("@id") for n in g["@graph"]}
        for rif in re.findall(r'\{"@id":"([^"]+)"\}', blocco):
            if rif not in ids: errori.append(f"{url}: @id {rif} non definito")
    titoli[p.title].append(url); descrizioni[d].append(url)

for nome, gruppo in (("title", titoli), ("description", descrizioni)):
    for k, v in gruppo.items():
        if len(v) > 1: errori.append(f"{nome} ripetuto in {len(v)} pagine: {k[:60]}")

mappa = re.findall(r"<loc>([^<]+)</loc>", (dist / "sitemap.xml").read_text(encoding="utf-8"))
attese = {SITO + "/" + str(f.relative_to(dist).parent).replace("\\", "/").strip(".").strip("/") for f in pagine}
attese = {u.rstrip("/") + "/" for u in attese}
if set(mappa) != attese: errori.append(f"sitemap: mancano {attese - set(mappa)}, in più {set(mappa) - attese}")

print(f"{len(pagine)} pagine HTML, {len(mappa)} URL in sitemap")
print("nodi JSON-LD:", dict(tipi))
print("\n".join(errori) or "nessun errore")
