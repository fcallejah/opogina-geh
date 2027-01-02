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

# Índice del buscador general (buscar.js): páginas de la web, exámenes y prácticas.
#   → buscador.json  {"paginas": [[título, dirección, apartado, texto]], "examenes": [[título, dirección, texto]], "practicas": [[id, título, examen, texto]]}
import subprocess

PAGINAS = {
    "empieza.html": ("Empieza aquí", "qué estudiar probabilidad primeros pasos elegir temas bolas"),
    "apuntes/index.html": ("Apuntes: los 72 temas", "biblioteca temario"),
    "almacen.html": ("Almacén de exámenes", "exámenes por comunidad y año mapa descargar PDF enunciados"),
    "banco.html": ("Banco de prácticas", "supuestos prácticos comentarios"),
    "simulacro.html": ("Simulacro de examen", "sorteo azar dado bombo bolas"),
    "que-ha-caido.html": ("Qué ha caído", "prácticas repetidas estadísticas frecuencias autores artistas mismo documento"),
    "frecuencias.html": ("Qué temas han salido", "frecuencias históricas sorteos temas que más salen estadística probabilidad"),
    "practicas-por-comunidad.html": ("Prácticas por comunidad", "cómo pregunta cada comunidad qué cae estadística frecuencias"),
    "programacion.html": ("Programación y unidad didáctica", "situación de aprendizaje normativa requisitos páginas criterios saberes competencias currículo LOMLOE"),
    "escuchar.html": ("Escuchar los temas", "audiolibros pódcast podcast coche Android Auto voz"),
    "guias.html": ("Cómo comentar prácticas", "guías de comentario"),
    "guias/comentario-historia.html": ("Comentario histórico", ""),
    "guias/comentario-arte.html": ("Comentario de arte", ""),
    "guias/comentario-geografia.html": ("Comentario de geografía", ""),
    "guias/ejemplos.html": ("Comentarios resueltos", "ejemplos"),
    "guias/mujeres-artistas.html": ("Mujeres artistas", "feminismo Roldana"),
    "guias/redactar-tema.html": ("Cómo redactar un tema", ""),
    "aviso-legal.html": ("Aviso legal y privacidad", "derechos licencia copyright cookies datos contacto"),
    "creditos-portadas.html": ("Créditos de las portadas", "imágenes licencias"),
}
paginas = []
for ruta, (titulo, claves) in PAGINAS.items():
    texto = (RAIZ / ruta).read_text(encoding="utf-8")
    texto = re.sub(r"<(script|style|svg|nav)\b.*?</\1>", "", texto[texto.index("<main"):texto.index("</main>")], flags=re.S)
    url = ruta.replace("index.html", "")
    paginas.append([titulo, url, "", claves])
    if not ruta.startswith("guias/") and ruta not in ("frecuencias.html", "practicas-por-comunidad.html", "escuchar.html", "empieza.html"):
        continue
    ancla, apartado, trozos = "", "", []

    def guardar():
        if apartado and (junto := " ".join(trozos).strip()):
            paginas.append([titulo, url + (f"#{ancla.removeprefix('paso-')}" if ancla else ""), apartado, junto])

    for m in re.finditer(r'<(?:section|article|details|div)\b[^>]*\bid="([^"]+)"|<(h2|h3|p|li|td|th|dt|dd|summary)\b([^>]*)>(.*?)</\2>', texto, re.S):
        if m[1]:
            guardar()
            ancla, trozos = m[1], []
            apartado = ""
        elif m[2] == "h2" or m[2] == "h3" and ruta.startswith("guias/"):
            guardar()
            trozos, apartado = [], llano(m[4])
            if propia := re.search(r'\bid="([^"]+)"', m[3]):
                ancla = propia[1]
        else:
            trozos.append(llano(m[4]))
    guardar()

guion = "const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);for(const f of['territorios','practicas','examenes'])vm.runInContext(fs.readFileSync(`data/${f}.js`,'utf8').replace(/^const (\\w+)/mg,'globalThis.$1'),c);console.log(JSON.stringify({t:c.territorios,p:c.practicas,e:c.examenes}))"
datos = json.loads(subprocess.run(["node", "-e", guion], cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
lugar = {t[0]: t[1] for t in datos["t"]}
por_id = {e["id"]: e for e in datos["e"] if e.get("id")}
grupos = {}
for e in datos["e"]:
    grupos.setdefault((lugar[e["ccaa"]], e["ano"], e["ccaa"]), []).append(" ".join(filter(None, [e["titulo"], e.get("convocatoria"), e["tipo"]])))
examenes = [[f"{nombre} {ano}", f"almacen.html?ccaa={ccaa}&ano={ano}", " ".join(textos)] for (nombre, ano, ccaa), textos in sorted(grupos.items(), key=lambda g: (-g[0][1], g[0][0]))]
practicas = []
for p in datos["p"]:
    e = por_id[p["examen"]]
    texto = " ".join(filter(None, [p["disciplina"]] + [d.get(c, "") for d in p["documentos"] for c in ("tipo", "nombre", "solucion", "texto", "alt")])).replace("_", "")
    practicas.append([p["id"], p["titulo"], f"{lugar[e['ccaa']]} {e['ano']} · {p['disciplina']}", texto])
salida = RAIZ / "buscador.json"
salida.write_text(json.dumps({"paginas": paginas, "examenes": examenes, "practicas": practicas}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"Buscador general: {len(paginas)} apartados, {len(examenes)} exámenes y {len(practicas)} prácticas, {salida.stat().st_size // 1024} kB")
