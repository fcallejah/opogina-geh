# Índice del buscador de apuntes: todo el texto de los 72 temas, por apartados, sin la bibliografía.
#   python3 herramientas/buscador.py   → apuntes/indice.json
# Formato: [[tema, título, [[ancla, apartado, [párrafos]], …]], …]. Hay que ejecutarlo cada vez que cambie un tema.
import html
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BLOQUE = re.compile(r'<section id="([^"]+)"|<(h2|h3|p|li|dt|dd|figcaption|caption|tr)\b[^>]*>(.*?)</\2>', re.S)
biblioteca = (RAIZ / "apuntes/index.html").read_text(encoding="utf-8")


def llano(trozo):
    trozo = re.sub(r"</(?:td|th)>\s*<(?:td|th)[^>]*>", " · ", trozo)
    trozo = re.sub(r"<br\s*/?>|</(?:strong|span|small)>\s+", lambda m: m[0] + " ", trozo)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", trozo)).replace("\u00ad", "")).strip()


temas = []
for n in range(1, 73):
    pagina = (RAIZ / f"apuntes/tema-{n}.html").read_text(encoding="utf-8")
    titulo = llano(re.search(rf'<h3><a href="tema-{n}\.html">(.*?)</a>', biblioteca)[1])
    contenido = pagina[pagina.index('<article class="topic-content">'):pagina.index("</article>")]
    ancla, partes = "", []
    for bloque in BLOQUE.finditer(contenido):
        if bloque[1]:
            ancla = bloque[1]
        elif not ancla or ancla == "fuentes":
            continue
        elif bloque[2] in ("h2", "h3"):
            partes.append([ancla, llano(bloque[3]), []])
        elif partes and (texto := llano(bloque[3])):
            partes[-1][2].append(texto)
    temas.append([n, titulo, [parte for parte in partes if parte[2]]])
salida = RAIZ / "apuntes/indice.json"
salida.write_text(json.dumps(temas, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"Buscador: {len(temas)} temas, {salida.stat().st_size // 1024} kB")
