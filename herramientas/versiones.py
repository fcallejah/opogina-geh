# Añade a los enlaces de .js, .css y portadas una versión (?v=...) sacada de su contenido.
# Así el navegador no mezcla archivos nuevos con otros guardados. Hay que ejecutarlo antes de cada publicación:
#   python3 herramientas/versiones.py
import hashlib
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ENLACE = re.compile(r'(\b(?:src|href)=")((?![a-z]+:|//|#)[^"?#]+\.(?:js|css|webp|jpg))(?:\?v=[0-9a-f]+)?(")')
huellas = {}


def huella(ruta):
    if ruta not in huellas:
        huellas[ruta] = hashlib.sha1(ruta.read_bytes()).hexdigest()[:8]
    return huellas[ruta]


cambiadas = 0
paginas = [*RAIZ.glob("*.html"), *RAIZ.glob("guias/*.html"), *RAIZ.glob("apuntes/*.html")]
for pagina in paginas:
    texto = pagina.read_text(encoding="utf-8")

    def poner(partes):
        archivo = (pagina.parent / partes[2]).resolve()
        if archivo.suffix in (".webp", ".jpg") and "portadas" not in archivo.parts:
            return partes[0]
        if not archivo.is_file():
            raise SystemExit(f"{pagina.name}: no existe {partes[2]}")
        return f"{partes[1]}{partes[2]}?v={huella(archivo)}{partes[3]}"

    nuevo = ENLACE.sub(poner, texto)
    if nuevo != texto:
        pagina.write_text(nuevo, encoding="utf-8")
        cambiadas += 1
print(f"{cambiadas} de {len(paginas)} páginas actualizadas")
