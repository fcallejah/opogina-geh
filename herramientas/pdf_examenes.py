# Guarda en examenes/ una copia en PDF de cada examen de Google Drive y apunta su dirección en data/examenes.js (campo «pdf»).
# Solo baja lo que falta o lo que ha cambiado de documento. Se ejecuta antes de cada publicación:
#   python3 herramientas/pdf_examenes.py [carpeta con copias ya bajadas, con el identificador de Drive como nombre]
import json
import re
import shutil
import sys
import time
import unicodedata
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DATOS, CARPETA = RAIZ / "data/examenes.js", RAIZ / "examenes"
ORIGEN = CARPETA / "origen.json"  # nombre del PDF → documento de Drive del que salió
SIGLAS = {"AN": "andalucia", "AR": "aragon", "AS": "asturias", "IB": "illes-balears", "CN": "canarias", "CB": "cantabria", "CL": "castilla-y-leon", "CM": "castilla-la-mancha", "CT": "cataluna", "VC": "comunitat-valenciana", "EX": "extremadura", "GA": "galicia", "MD": "madrid", "MC": "murcia", "NC": "navarra", "PV": "pais-vasco", "RI": "la-rioja", "CE": "ceuta", "ML": "melilla"}
CARPETA.mkdir(exist_ok=True)
origen = json.loads(ORIGEN.read_text()) if ORIGEN.exists() else {}
copias = Path(sys.argv[1]) if len(sys.argv) > 1 else None
usados, bajados = set(), 0


def llano(texto):
    texto = unicodedata.normalize("NFD", texto).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", texto).strip("-")


def bajar(ident, destino):
    global bajados
    if copias and (copias / ident).exists():
        shutil.copy(copias / ident, destino)
    else:
        with urllib.request.urlopen(f"https://drive.usercontent.google.com/download?id={ident}&export=download&confirm=t", timeout=120) as r:
            contenido = r.read()
        if not contenido.startswith(b"%PDF"):
            raise SystemExit(f"Drive no ha dado un PDF para {ident}")
        destino.write_bytes(contenido)
        time.sleep(1)
    bajados += 1


def ficha(partes):
    bloque = partes[0]
    enlace = re.search(r'\n( +)drive: "https://drive\.google\.com/file/d/([^/"]+)/[^"]*",', bloque)
    if not enlace:  # Sin copia en Drive: el PDF se ha puesto a mano en examenes/
        usados.update(re.findall(r'pdf: "examenes/([^"]+)"', bloque))
        return bloque
    ident = enlace[2]
    previo = re.search(r'pdf: "examenes/([^"]+)"', bloque)
    if previo:
        nombre = previo[1]
    else:
        campo = lambda c: (re.search(rf'\b{c}: (?:"([^"]*)"|(\d+))', bloque) or [""]).group(0).split(": ", 1)[1].strip('"')
        base = "-".join(x for x in (campo("ano"), SIGLAS[campo("ccaa")[3:]], llano(campo("titulo").replace("Primera prueba:", ""))[:50].strip("-")) if x)
        n, nombre = 1, f"{base}.pdf"
        while nombre in usados or nombre in origen:
            n += 1
            nombre = f"{base}-{n}.pdf"
        bloque = bloque.replace(enlace[0], f'{enlace[0]}\n{enlace[1]}pdf: "examenes/{nombre}",')
    usados.add(nombre)
    if origen.get(nombre) != ident or not (CARPETA / nombre).exists():
        bajar(ident, CARPETA / nombre)
        origen[nombre] = ident
    return bloque


texto = DATOS.read_text(encoding="utf-8")
nuevo = re.sub(r"\n  \{\n.*?\n  \}", ficha, texto, flags=re.S)
if nuevo != texto:
    DATOS.write_text(nuevo, encoding="utf-8")
for sobra in {p.name for p in CARPETA.glob("*.pdf")} - usados:
    (CARPETA / sobra).unlink()
    origen.pop(sobra, None)
ORIGEN.write_text(json.dumps(origen, indent=1, sort_keys=True) + "\n")
print(f"{len(usados)} exámenes en PDF, {bajados} nuevos")
