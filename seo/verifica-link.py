# Ogni riferimento interno della build (href, src, srcset, url() in style e CSS, meta con URL) deve puntare
# a un file che esiste in dist/ e stare sotto la base. Uso: python verifica-link.py dist https://koba27k.github.io /marcoadamo/
import pathlib, re, sys
from urllib.parse import urlparse, unquote

dist, sito, base = pathlib.Path(sys.argv[1]), sys.argv[2].rstrip("/"), sys.argv[3]
host = urlparse(sito).netloc
RIF = re.compile(r'''(?:href|src|content)="([^"#]+)|srcset="([^"]+)"|url\(["']?([^"')]+)''')

errori, visti = [], 0
for f in sorted(list(dist.rglob("*.html")) + list(dist.rglob("*.css"))):
    testo = f.read_text(encoding="utf-8")
    for m in RIF.finditer(testo):
        valori = [m.group(1) or m.group(3)] if not m.group(2) else [v.strip().split(" ")[0] for v in m.group(2).split(",")]
        for v in valori:
            v = v.replace("&amp;", "&")
            u = urlparse(v)
            if u.scheme in ("mailto", "data", "tel") or (u.netloc and u.netloc != host) or not (v.startswith("/") or u.netloc == host):
                continue
            visti += 1
            p = unquote(u.path)
            if not p.startswith(base):
                errori.append(f"{f.relative_to(dist)}: {v} fuori dalla base"); continue
            dentro = dist / p[len(base):]
            if not (dentro.is_file() or (dentro / "index.html").is_file()):
                errori.append(f"{f.relative_to(dist)}: {v} non esiste")

print(f"{visti} riferimenti interni controllati")
print("\n".join(sorted(set(errori))[:40]) or "nessun errore")
