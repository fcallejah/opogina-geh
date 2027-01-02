"""Obras que se abren al tocarlas en los temas de arte. Escribe data/obras.json y pone los enlaces en apuntes/tema-N.html.
Uso, desde la raíz: python3 herramientas/obras.py   (se puede repetir: primero quita los enlaces que hubiera)"""
import html, json, pathlib, re, subprocess

RAIZ = pathlib.Path(__file__).resolve().parent.parent
LEER = """const fs=require("fs"),v=require("vm");const c=v.createContext({});
for(const f of ["territorios","examenes","practicas"])v.runInContext(fs.readFileSync("data/"+f+".js","utf8").replace(/^const /gm,"var "),c);
console.log(JSON.stringify({t:c.territorios,e:c.examenes,p:c.practicas}))"""
datos = json.loads(subprocess.check_output(["node", "-e", LEER], cwd=RAIZ))
lugar = {t[0]: t[1] for t in datos["t"]}; examen = {e["id"]: e for e in datos["e"] if "id" in e}; practica = {p["id"]: p for p in datos["p"]}

# clave: (práctica, número de documento) o la figura de un tema
OBRAS = {
    "bernini-david": ("ib-2018-m-b-arte", 1), "bernini-proserpina": ("ga-2021-a-arte", 3), "bernini-ludovica": ("ce-2018-3d-arte", 1), "bernini-alma": ("cl-2026-t5-arte", 1), "bernini-costanza": ("cl-2021-t12-arte", 3),
    "bernini-apolo": "61-apol", "bernini-plaza": "61-plaza", "sant-ivo": ("an-2004-2-arte", 1), "guarini": ("cl-2006-1-arte", 1),
    "caravaggio-mateo": "61-voca", "caravaggio-tomas": ("nc-2021-b-arte", 1), "caravaggio-pablo": ("cm-2006-arte", 1), "caravaggio-judit": ("ib-2021-n-b-arte", 1),
    "artemisia-judit": ("ib-2021-m-a-arte", 1), "artemisia-laud": ("ib-2026-m-b-arte", 1), "latour-magdalena": ("ce-2021-arte", 6), "latour-pulga": ("cb-2016-c1-arte", 1),
    "versalles": "61-vers", "rubens-cristo": ("ri-2025-arte", 1), "rubens-magos": ("ib-2024-e-a-arte", 2), "rembrandt-ronda": "61-rond", "rembrandt-tormenta": ("ib-2021-e-a-arte", 1),
    "vermeer-delft": ("ib-2023-a-arte", 1), "vermeer-carta": ("ar-2018-c2-arte", 1), "peeters": ("cb-2026-a-arte", 2), "obradoiro": "61-obra", "mena": "61-mena",
    "roldana-ecce": ("cm-2021-arte", 1), "roldana-desposorios": ("an-2023-a-arte", 1), "salzillo": ("vc-2019-arte", 2), "zurbaran-cacharros": ("cb-2026-a-arte", 1), "zurbaran-virgen": ("ex-2021-a-arte", 1),
    "velazquez-meninas": "55-meninas", "velazquez-breda": "62-bred", "velazquez-inocencio": ("an-2006-1-arte", 1), "velazquez-medici": ("as-2025-arte", 1), "murillo": ("ml-2025-a-arte", 3), "valdes-leal": ("cl-2026-t12-arte", 3),
    "tiziano-urbino": ("cl-2024-t12-arte", 3), "tiziano-amor": ("ce-2025-arte-1", 1), "tiziano-muhlberg": "60-muhl",
}
BERNINI = "bernini-apolo bernini-proserpina bernini-david bernini-ludovica bernini-alma bernini-costanza"
CARAVAGGIO = "caravaggio-mateo caravaggio-tomas caravaggio-pablo caravaggio-judit"
# tema: [(frase tal como está en el HTML, claves, palabras que se enlazan)]; se enlaza la primera vez que sale la frase
TEMAS = {61: [
    ("diseñó la plaza (1656-1667)", "bernini-plaza", "la plaza"), ("en Sant’Ivo alla Sapienza", "sant-ivo", "Sant’Ivo alla Sapienza"), ("Guarino Guarini en Turín", "guarini", "Guarino Guarini"),
    ("Bernini fue también el gran escultor", BERNINI, "Bernini"), ("En <em>Apolo y Dafne</em> (1622", "bernini-apolo", "Apolo y Dafne"), ("volvieron a Tiziano", "tiziano-urbino tiziano-amor tiziano-muhlberg", "Tiziano"),
    ("<strong>Caravaggio</strong>", CARAVAGGIO, "Caravaggio"), ("<em>La vocación de san Mateo</em> (1599", "caravaggio-mateo", "La vocación de san Mateo"), ("<strong>Artemisia Gentileschi</strong>", "artemisia-judit artemisia-laud", "Artemisia Gentileschi"),
    ("Georges de La Tour y los", "latour-magdalena latour-pulga", "Georges de La Tour"), ("Galería de los Espejos. Más", "versalles", "Galería de los Espejos"),
    ("<strong>Rubens</strong>", "rubens-magos rubens-cristo", "Rubens"), ("<strong>Rembrandt</strong> dio", "rembrandt-ronda rembrandt-tormenta", "Rembrandt"), ("<em>La ronda de noche</em> (1642", "rembrandt-ronda", "La ronda de noche"),
    ("<strong>Vermeer</strong>", "vermeer-delft vermeer-carta", "Vermeer"), ("<em>Bodegón con flores, copa de plata dorada…</em>", "peeters", "Bodegón con flores, copa de plata dorada…"),
    ("fachada del Obradoiro. El", "obradoiro", "fachada del Obradoiro"), ("<em>Magdalena penitente</em> (1664)", "mena", "Magdalena penitente"), ("<strong>Luisa Roldán</strong>", "roldana-desposorios roldana-ecce", "Luisa Roldán"),
    ("Francisco Salzillo suavizó", "salzillo", "Francisco Salzillo"), ("<strong>Zurbarán</strong>", "zurbaran-cacharros zurbaran-virgen", "Zurbarán"), ("<strong>Velázquez</strong>", "velazquez-meninas velazquez-breda velazquez-inocencio velazquez-medici", "Velázquez"),
    ("<strong>Murillo</strong>", "murillo", "Murillo"), ("<em>Jeroglíficos de las postrimerías</em>", "valdes-leal", "Jeroglíficos de las postrimerías"),
    ("<td>Bernini</td>", BERNINI, "Bernini"), ("; <em>Apolo y Dafne</em>;", "bernini-apolo", "Apolo y Dafne"), ("Fontane; Sant’Ivo alla Sapienza", "sant-ivo", "Sant’Ivo alla Sapienza"), ("<td>Caravaggio</td>", CARAVAGGIO, "Caravaggio"),
    ("<td><em>La vocación de san Mateo</em>,", "caravaggio-mateo", "La vocación de san Mateo"), ("<td><em>Judit y Holofernes</em>", "artemisia-judit", "Judit y Holofernes"), ("Poussin; La Tour", "latour-magdalena latour-pulga", "La Tour"), ("<td>Rubens, <em>", "rubens-magos rubens-cristo", "Rubens"),
    (" y <em>La ronda de noche</em>; Vermeer", "rembrandt-ronda", "La ronda de noche"), ("; Vermeer; Frans", "vermeer-delft vermeer-carta", "Vermeer"), ("Casas Novoa, el Obradoiro", "obradoiro", "el Obradoiro"),
    ("Pedro de Mena, la Roldana, Salzillo</td>", "mena", "Pedro de Mena"), (", la Roldana, Salzillo</td>", "roldana-desposorios roldana-ecce", "la Roldana"), (", Salzillo</td>", "salzillo", "Salzillo"),
    ("Ribera, Zurbarán, Velázquez, Murillo, Valdés Leal, Claudio Coello", "zurbaran-cacharros zurbaran-virgen", "Zurbarán"), (", Velázquez, Murillo, Valdés", "velazquez-meninas velazquez-breda velazquez-inocencio velazquez-medici", "Velázquez"), (", Murillo, Valdés", "murillo", "Murillo"), (", Valdés Leal, Claudio", "valdes-leal", "Valdés Leal"),
]}

figuras = {}
for f in (RAIZ / "apuntes").glob("tema-*.html"):
    for m in re.finditer(r'<img src="\.\./assets/figuras/([^".]+)\.(\w+)"[^>]*alt="([^"]*)"[^>]*>\s*<figcaption><strong>(.*?)</strong>.*?(?:<small>(.*?)</small>)?</figcaption>', f.read_text(), re.S):
        figuras[m[1]] = {"imagen": f"assets/figuras/{m[1]}.{m[2]}", "alt": html.unescape(m[3]), "pie": m[4], "credito": re.sub(r"<[^>]+>", "", m[5] or "")}
cursiva = lambda s: re.sub(r"_([^_]+)_", r"<em>\1</em>", html.escape(s, quote=False))
salida = {}
for clave, de in OBRAS.items():
    if isinstance(de, str):
        salida[clave] = figuras[de]; continue
    p = practica[de[0]]; x = p["documentos"][de[1] - 1]; e = examen[p["examen"]]
    salida[clave] = {"imagen": x["imagen"], "alt": x["alt"], "pie": cursiva(x["solucion"]), "credito": x.get("credito", "").replace("_", ""), "practica": p["id"], "donde": f'{lugar[e["ccaa"]]}, {e["ano"]}'}
# Todos los exámenes en que ha caído cada obra: se compara el apellido del autor y el título.
import unicodedata
llano = lambda s: re.sub(r"[^a-z0-9 ]+", " ", unicodedata.normalize("NFD", re.sub(r"</?strong>", "", s)).encode("ascii", "ignore").decode().lower()).split()
def firma(pie):
    m = re.match(r"(.*?)(?:<em>|_)(.+?)(?:</em>|_)", pie)
    return m and llano(m[1])[-1:] + llano(m[2])
caidas = {}
for p in practica.values():
    for x in p["documentos"]:
        if p["disciplina"] == "Historia del Arte" and x.get("solucion") and (f := firma(x["solucion"])):
            caidas.setdefault(tuple(f), {})[p["id"]] = f'{lugar[examen[p["examen"]]["ccaa"]]}, {examen[p["examen"]]["ano"]}'
for x in salida.values():
    otras = dict(caidas.get(tuple(firma(x["pie"]) or ()), {}))
    if x.get("practica"): otras[x["practica"]] = x["donde"]
    x.pop("practica", 0); x.pop("donde", 0)
    if otras: x["caidas"] = sorted(([i, d] for i, d in otras.items()), key=lambda c: -int(c[1][-4:]))
from PIL import Image  # las medidas permiten repartir el mosaico antes de que carguen las imágenes
for x in salida.values():
    x["ancho"], x["alto"] = Image.open(RAIZ / x["imagen"]).size
(RAIZ / "data/obras.json").write_text(json.dumps(salida, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

for n, frases in TEMAS.items():
    f = RAIZ / f"apuntes/tema-{n}.html"; t = re.sub(r'<a class="work-link"[^>]*>(.*?)</a>', r"\1", f.read_text(encoding="utf-8"))
    for frase, claves, palabras in frases:
        for c in claves.split(): assert c in salida, c
        plano = re.sub(r'<a class="work-link"[^>]*>|</a>', "", frase)
        # La frase puede llevar ya un enlace dentro: se busca sin contar esas etiquetas.
        patron = r'(?:<a class="work-link"[^>]*>|</a>)?'.join(re.escape(c) for c in re.split(r"(?=[ <,;.])", plano))
        m = re.search(patron, t); assert m, (n, frase)
        i = t.index(palabras, m.start()); assert i < m.end(), (n, palabras)
        t = f'{t[:i]}<a class="work-link" href="../{salida[claves.split()[0]]["imagen"]}" data-obras="{claves}">{palabras}</a>{t[i + len(palabras):]}'
    f.write_text(t, encoding="utf-8")
    print(f"tema {n}: {len(frases)} enlaces")
print(len(salida), "obras")
