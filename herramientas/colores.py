# Un color por comunidad, ciudad autónoma e isla: escribe los de COLORES en styles.css (entre las marcas «colores») y da las etiquetas a las demás herramientas.
#   python3 herramientas/colores.py   → styles.css, y avisa si dos colores se parecen o si un rótulo no se lee bien
# Muchos salen de la bandera; donde varias comparten colores, se ha buscado otro propio para no confundirlas.
import math, re
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
CLARA, OSCURA = "#fff", "#10201b"
COLORES = {  # sigla: nombre corto, color del fondo, color de la letra
    "AN": ("Andalucía", "#00713d", CLARA), "AR": ("Aragón", "#f5a800", OSCURA), "AS": ("Asturias", "#0071c5", CLARA),
    "IB": ("Illes Balears", "#b39ae6", OSCURA), "IB-MA": ("Mallorca", "#b5309b", CLARA), "IB-ME": ("Menorca", "#f6a3c8", OSCURA), "IB-EF": ("Ibiza y Formentera", "#e2c9a0", OSCURA),
    "CN": ("Canarias", "#1c2f8c", CLARA), "CB": ("Cantabria", "#00788a", CLARA), "CL": ("Castilla y León", "#6a329f", CLARA), "CM": ("Castilla-La Mancha", "#9c5221", CLARA),
    "CT": ("Cataluña", "#ffe14a", OSCURA), "VC": ("C. Valenciana", "#ff7a1a", OSCURA), "EX": ("Extremadura", "#6b7075", CLARA), "GA": ("Galicia", "#76c3f2", OSCURA),
    "MD": ("Madrid", "#d3132b", CLARA), "MC": ("Murcia", "#ff8f80", OSCURA), "NC": ("Navarra", "#6e0f1f", CLARA), "PV": ("País Vasco", "#7fd089", OSCURA), "RI": ("La Rioja", "#68701a", CLARA),
    "CE": ("Ceuta", "#1b1b1b", CLARA), "ML": ("Melilla", "#3fd0c4", OSCURA)}
ISLAS = {"IB-MA": "Mallorca", "IB-ME": "Menorca", "IB-EF": "Eivissa|Ibiza"}

def sigla(examen):
    """La comunidad del examen o, si es de una sola isla balear, la isla."""
    c = examen["ccaa"][3:]
    suyas = [i for i, r in ISLAS.items() if re.search(r, examen.get("convocatoria") or "")] if c == "IB" else []
    return suyas[0] if len(suyas) == 1 else c
def rotulo(examen, antes=""):
    c = sigla(examen)
    return f'<span data-sitio="{c}">{antes}{COLORES[c][0]}</span><span class="ano">{examen["ano"]}</span>'

def lineal(h):
    h = h.lstrip("#"); h = "".join(x * 2 for x in h) if len(h) == 3 else h
    return [(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))]
def contraste(a, b):
    x, y = sorted((.2126 * r + .7152 * g + .0722 * z for r, g, z in (lineal(a), lineal(b)))); return (y + .05) / (x + .05)
def oklab(h):
    r, g, b = lineal(h)
    l, m, s = (v ** (1 / 3) for v in (.4122 * r + .5363 * g + .0515 * b, .2119 * r + .6807 * g + .1074 * b, .0883 * r + .2817 * g + .63 * b))
    return .2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s

if __name__ == "__main__":
    for c, (n, f, t) in COLORES.items():
        if contraste(f, t) < 4.5: print(f"Se lee mal: {n} ({contraste(f, t):.1f})")
    pares = sorted((math.dist(oklab(COLORES[a][1]), oklab(COLORES[b][1])), COLORES[a][0], COLORES[b][0]) for a in COLORES for b in COLORES if a < b)
    print("Los más parecidos:", *(f"{a}/{b} {d:.3f}" for d, a, b in pares[:6]), sep="\n  ")
    bloque = "/* colores: los escribe herramientas/colores.py */\n" + "\n".join(f'[data-sitio="{c}"] {{ --sitio: {f}; --sitio-letra: {t}; }}' for c, (_, f, t) in COLORES.items()) + "\n/* fin de colores */"
    hoja = RAIZ / "styles.css"; texto = hoja.read_text(encoding="utf-8")
    hoja.write_text(re.sub(r"/\* colores:.*?/\* fin de colores \*/", lambda _: bloque, texto, flags=re.S) if "/* colores:" in texto else texto.rstrip() + "\n\n" + bloque + "\n", encoding="utf-8")
