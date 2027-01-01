"""Pone en todas las páginas el pie legal: derechos reservados y enlaces a aviso y créditos. Se puede repetir sin duplicarlo."""
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MARCA = re.compile(r'    <div class="footer-legal">.*?</div>\n', re.S)
FIRMA = re.compile(r'(  <footer class="site-footer">.*?\n    </div>\n)', re.S)
n = 0
for f in [*RAIZ.glob("*.html"), *RAIZ.glob("apuntes/*.html"), *RAIZ.glob("guias/*.html")]:
    t = f.read_text(encoding="utf-8")
    base = "" if f.parent == RAIZ else "../"
    pie = (f'    <div class="footer-legal"><p>© 2026-2027 Francisco Calleja Hidalgo. Derechos reservados. Uso personal y gratuito.</p>'
           f'<p><a href="{base}aviso-legal.html">Aviso legal</a> · <a href="{base}aviso-legal.html#privacidad">Privacidad</a> · '
           f'<a href="{base}creditos-portadas.html">Créditos</a></p></div>\n')
    nuevo = FIRMA.sub(lambda m: m[1] + pie, MARCA.sub("", t), count=1)
    if "footer-legal" not in nuevo:
        print("sin pie:", f.relative_to(RAIZ))
    if nuevo != t:
        f.write_text(nuevo, encoding="utf-8"); n += 1
print(n, "páginas cambiadas")
