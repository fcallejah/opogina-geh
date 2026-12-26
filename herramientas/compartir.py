"""Crea compartir/<práctica>.html y su miniatura de 1200 × 630 para WhatsApp y redes.
Uso, desde la raíz del repositorio y tras cambiar data/practicas.js: python3 herramientas/compartir.py
Necesita Node.js y Playwright para Python con Chromium."""
import html, json, pathlib, subprocess
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
WEB = "https://fcallejah.github.io/opogina-geh/"
TONOS = {"Geografía": "#7ea588", "Historia": "#bd985d", "Historia del Arte": "#9a7bad"}
LEER = """const fs=require("fs"),v=require("vm");const c=v.createContext({});
for(const f of ["territorios","examenes","practicas"])v.runInContext(fs.readFileSync("data/"+f+".js","utf8").replace(/^const /gm,"var "),c);
console.log(JSON.stringify({t:c.territorios,e:c.examenes,p:c.practicas}))"""
datos = json.loads(subprocess.check_output(["node", "-e", LEER], cwd=RAIZ))
lugares = {t[0]: t[1] for t in datos["t"]}
examenes = {e["id"]: e for e in datos["e"] if "id" in e}
e = html.escape

def cuerpo(p):
    imagenes = [d for d in p["documentos"] if d.get("imagen")][:3]
    lectura = next((d["lectura"] for d in p["documentos"] if d.get("lectura")), None)
    if imagenes:
        return '<div class="i">' + "".join(f'<img src="{(RAIZ / d["imagen"]).as_uri()}">' for d in imagenes) + "</div>"
    if lectura:
        return '<div class="l">' + "".join(f"<p>{e(x)}</p>" for x in lectura) + "</div>"
    return '<ul class="d">' + "".join(f'<li><b>{e(d["tipo"])}.</b> {e(d["texto"])}</li>' for d in p["documentos"][:4]) + "</ul>"

def miniatura(p, linea):
    return f"""<!doctype html><meta charset="utf-8"><style>
*{{box-sizing:border-box}}body{{margin:0;width:1200px;height:630px;padding:36px 44px 26px;display:flex;flex-direction:column;background:#fcfbf7;color:#162c26;font-family:Inter,Arial,sans-serif;border-top:12px solid {TONOS[p["disciplina"]]}}}
h1{{margin:0 0 22px;font:400 46px/1.12 Georgia,"Liberation Serif",serif;letter-spacing:-.02em}}.c{{flex:1;min-height:0;position:relative}}
.i{{height:100%;display:flex;gap:22px;justify-content:center}}.i img{{min-width:0;height:100%;max-width:100%;object-fit:contain;flex:0 1 auto}}
.l{{height:100%;overflow:hidden;padding:0 26px;border-left:5px solid {TONOS[p["disciplina"]]};font:28px/1.5 Georgia,"Liberation Serif",serif;mask-image:linear-gradient(#000 65%,transparent)}}.l p{{margin:0 0 14px}}
.d{{margin:0;padding-left:28px;font-size:27px;line-height:1.4}}.d li{{margin-bottom:14px}}
footer{{display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:2px solid #d6dbd2;font-size:22px;color:#123d34}}</style>
<h1>{e(p["titulo"])}</h1><div class="c">{cuerpo(p)}</div><footer><span>{e(linea)}</span><b>OPÓgina GEH</b></footer>"""

def pagina(p, linea):
    url, foto = f'{WEB}compartir/{p["id"]}.html', f'{WEB}assets/compartir/{p["id"]}.jpg'
    destino = f'../banco.html?practica={p["id"]}'
    t = e(p["titulo"], quote=True); d = e(linea, quote=True)
    return f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{t} · OPÓgina GEH</title>
  <meta name="description" content="{d}">
  <link rel="canonical" href="{url}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content="OPÓgina GEH">
  <meta property="og:title" content="{t}">
  <meta property="og:description" content="{d}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{foto}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Vista previa: {t}">
  <meta name="twitter:card" content="summary_large_image">
  <script>location.replace("{destino}");</script>
</head>
<body>
  <h1>{t}</h1>
  <p>{d}</p>
  <p><a href="{destino}">Abrir la práctica</a></p>
</body>
</html>
"""

paginas, fotos = RAIZ / "compartir", RAIZ / "assets/compartir"
for carpeta in (paginas, fotos):
    carpeta.mkdir(parents=True, exist_ok=True)
    for viejo in carpeta.iterdir():
        if viejo.stem not in {p["id"] for p in datos["p"]}: viejo.unlink()
with sync_playwright() as pw:
    navegador = pw.chromium.launch()
    hoja = navegador.new_page(viewport={"width": 1200, "height": 630})
    temporal = fotos / "_miniatura.html"
    for p in datos["p"]:
        examen = examenes[p["examen"]]
        linea = f'{p["disciplina"]} · {lugares[examen["ccaa"]]} {examen["ano"]} · Práctica de oposición'
        temporal.write_text(miniatura(p, linea), encoding="utf-8")
        hoja.goto(temporal.as_uri(), wait_until="load")
        hoja.screenshot(path=fotos / f'{p["id"]}.jpg', type="jpeg", quality=82)
        (paginas / f'{p["id"]}.html').write_text(pagina(p, linea), encoding="utf-8")
    temporal.unlink()
    navegador.close()
print(len(datos["p"]), "prácticas")
