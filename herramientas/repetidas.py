# Página «Qué ha caído»: documentos repetidos, autores que vuelven y asuntos frecuentes.
#   python3 herramientas/repetidas.py   → que-ha-caido.html, y las pestañas de frecuencias.html y practicas-por-comunidad.html
# Los repetidos y los artistas salen de data/repetidas.js; los autores de textos y los asuntos se anotan aquí.
import html, json, re, subprocess, unicodedata
from pathlib import Path
from colores import rotulo

RAIZ = Path(__file__).resolve().parent.parent
GUION = "const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);for(const f of['territorios','practicas','examenes','repetidas'])vm.runInContext(fs.readFileSync(`data/${f}.js`,'utf8').replace(/^const (\\w+)/mg,'globalThis.$1'),c);console.log(JSON.stringify({p:c.practicas,e:c.examenes,r:c.repetidas,a:c.artistas}))"
D = json.loads(subprocess.run(["node", "-e", GUION], cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
P = {p["id"]: p for p in D["p"]}; E = {e["id"]: e for e in D["e"] if "id" in e}
LUGAR = {"an": "Andalucía", "ar": "Aragón", "as": "Asturias", "cb": "Cantabria", "cl": "Castilla y León", "cm": "Castilla-La Mancha", "ct": "Cataluña", "vc": "C. Valenciana", "ex": "Extremadura", "ga": "Galicia", "ib": "Illes Balears", "cn": "Canarias", "ri": "La Rioja", "md": "Madrid", "mc": "Murcia", "nc": "Navarra", "pv": "País Vasco", "ce": "Ceuta", "ml": "Melilla"}
LLANO = lambda s: re.sub(r"\s+", " ", unicodedata.normalize("NFD", s or "").encode("ascii", "ignore").decode().lower())
DISC = {"Geografía": "geografia", "Historia": "historia", "Historia del Arte": "arte"}
H, G, A = "-historia", "-geografia", "-arte"
def codigo(corto, fin):   # «ga-2026-b» + disciplina → identificador real de la práctica
    for i in (corto + fin, re.sub(r"^(ce-2025)-(\d)$", rf"\1{fin}-\2", corto), corto):
        if i in P: return i
    raise KeyError(corto + fin)

# Autores de textos que han caído en más de un examen.
AUTORES = [
    ("Conde-duque de Olivares", "md-2021-ap ml-2021-a ib-2021-e-b ce-2018-1b pv-2016-1"), ("Tucídides (discurso de Pericles)", "ga-2026-b as-2025 cm-2025"),
    ("Bartolomé de las Casas", "pv-2021 ar-2014-a1 cl-2026-fm"), ("Francisco Franco", "ex-2021-c ib-2026-m-a"), ("Joaquín Costa", "ib-2019-n-b ce-2018-1a"), ("Luis Ortiz", "cb-2018-a1 ga-2014-a1"),
    ("Victoria Kent", "cb-2026-b cl-2024-t12"), ("Manuel Azaña", "md-2018 cb-2021-b"), ("Martín Lutero", "as-2021 ga-2017-a2"), ("Gaspar Melchor de Jovellanos", "cl-2021-t12 an-2021-1a"),
    ("Carlos V", "ga-2016-a1 ga-2017-a2"), ("Eulàlia Duran", "ib-2021-m-a ib-2019-m-a"),
]
# Asuntos que vuelven, aunque el documento cambie: (nombre, prácticas).
ASUNTOS = {"Historia": [
    ("Conquista de América y trato a los indios", "cl-2026-fm ex-2025-a pv-2021 ib-2024-e-a ar-2014-a1 vc-2025"), ("Decretos de Nueva Planta", "vc-2025-acceso pv-2016-1 cb-2024-a cb-2021-a"),
    ("Crisis de 1936 y guerra civil", "an-2025-a an-2016-1a cb-2024-b ex-2021-c md-2018 nc-2025 as-2016-4 ib-2023-a"), ("Cortes de la Segunda República", "cl-2024-t12 cb-2026-b cb-2021-b"),
    ("Franquismo", "ib-2026-m-a ga-2006 ib-2022-m-b ib-2021-m-b"), ("Transición", "ex-2025-b nc-2021-b ib-2026-e-a ex-2023-a cl-2024-t12"), ("Sexenio Democrático (1868-1874)", "md-2023-r ex-2021-a mc-2023 ib-2021-n-a"),
    ("España en el norte de África y Guinea", "as-2021-time cb-2026-a ga-2026-a cm-2006"), ("Reforma protestante y Contrarreforma", "cl-2021-covid as-2021 ga-2017-a2 ri-2025 ib-2019-e-a"),
    ("Revolución francesa e Ilustración", "ex-2023-b as-2018-1 ml-2018-1a vc-2019"), ("Revolución rusa de 1917", "ib-2018-e-a ib-2021-e-a ib-2026-m-b"), ("Guerra Fría y su final", "cl-2024-t5 ga-2016-a2 ex-2018-2a cl-2021-t5 ex-2021-b ri-2023"),
    ("Reparto y descolonización de África y Asia", "ml-2018-1b ce-2021-a ml-2021-b cb-2016-a md-2021"), ("Oriente Próximo: promesas, mandatos y conflicto", "ib-2024-n-a as-2016-1 mc-2018 ib-2019-n-a"), ("Balcanes y Yugoslavia", "cl-2015-1 ga-2018-b"),
    ("Propiedad de la tierra y desamortización", "cl-2021-t12 md-2025 ce-2018-1a ib-2019-n-b"), ("Pactos de hospitalidad en bronce", "ga-2019-a cl-2015-2"), ("Roma en Hispania", "an-2014-1a ib-2022-m-a ce-2025-1"), ("Aborígenes y conquista de Canarias", "cn-2021-1 cn-2016-3 cn-2018-2")],
 "Geografía": [
    ("Climogramas", "cl-2021-covid nc-2021-a cb-2021-b ex-2021-a ex-2018-2c an-2018-2b cb-2016-f mc-2015-1 ib-2026-e-b ib-2022-m-b ib-2019-e-a cl-2006 cm-2021"), ("Mapas del tiempo", "cl-2024-t5 md-2016-2 ce-2025-2 cb-2024-b"),
    ("Hidrogramas y regímenes fluviales", "md-2023-e ex-2021-b mc-2023 ce-2018-2b"), ("Cliseries y pisos de vegetación", "cl-2018 ga-2022-b cb-2026-a pv-2016-2 ce-2025-1 cn-2021-3"), ("Pirámides de población", "ex-2023-b ce-2021-b an-2018-2a ib-2021-n-a mc-2021 ib-2024-e-a"),
    ("Transición demográfica", "ga-2014-b1 ib-2022-m-a"), ("Migraciones", "ga-2024-a ib-2018-m-a pv-2021 ga-2017-b1"), ("Modelado kárstico", "ib-2024-n-a cb-2024-a ce-2021-a cl-2018 cl-2024-t12 ar-2025-b2"), ("Modelado granítico", "cl-2024-t12 cb-2026-b"),
    ("Relieve apalachense y jurásico", "cb-2018-b2 ar-2014-b1 ga-2014-b2"), ("Cortes del relieve", "md-2025 ri-2015-1b ga-2016-b2 ib-2021-e-b"), ("Mapas litológicos de España", "cl-2024-t12 ex-2025-b cb-2021-a"), ("Desertificación y paisajes áridos", "ga-2024-b mc-2025 ib-2019-m-a an-2023-a an-2014-2a"),
    ("Agua: recursos, demanda y consumo", "ga-2018-a as-2016-2 ib-2022-e-b ib-2019-n-a cn-2025-6"), ("Climas de Köppen en el mundo", "an-2016-2a ml-2016-2"), ("Turismo", "ga-2016-b1 ib-2018-e-b ib-2026-e-a cn-2025-6 ib-2019-m-b"), ("Un lugar antes y después", "ga-2026-a ib-2018-e-a ib-2024-e-b ib-2019-m-b"),
    ("Sistema urbano europeo", "an-2025-b ml-2021-a"), ("Modelos y planos de ciudad", "ar-2018-b1 cm-2018 cm-2025 nc-2021-b an-2021-2b"), ("Barrios que cambian: gentrificación", "ib-2024-n-b ib-2023-a"), ("Poblados de nueva planta", "as-2025-plano as-2018-2 ex-2015-g"), ("Red ferroviaria española", "ex-2023-a ex-2018-1b"), ("Espacios protegidos", "as-2025-espacios ib-2026-m-a vc-2016-1")],
 "Historia del Arte": [
    ("Judit y Holofernes", "cl-2026-fm ib-2021-m-a ga-2006-1 ib-2021-n-b"), ("David", "ib-2022-e-b ib-2018-m-b cl-2018 ga-2017-c1"), ("Fusilamientos", "cl-2024-t5 ib-2022-e-a as-2006-2"), ("Escultura griega", "ga-2021-a ml-2025-a ml-2021-a ml-2018-3b as-2006-1 ce-2021 nc-2025 ml-2025-b"),
    ("Retrato y poder en Roma", "as-2018-4 ib-2023-b cl-2015-6 an-2004-1 ib-2019-e-b"), ("Prerrománico español", "cl-2021-covid ex-2025-b mc-2018 cb-2021-b cb-2024-b"), ("Catedrales españolas", "md-2021 nc-2021-a cn-2021-2 ib-2019-m-b ib-2019-n-b"), ("Arte prehistórico", "pv-2018 mc-2015-3b ib-2019-n-a ex-2018-1a ml-2025-b"),
    ("Arte islámico", "ce-2021 ga-2025-a ce-2016-3b"), ("Vivienda del Movimiento Moderno", "cl-2021-t12 cb-2018-a3a ib-2024-n-b ga-2016-c ib-2018-e-b as-2021-arquitectura ib-2022-m-a"), ("Sepulcros", "as-2021-sepulcro vc-2015-3b vc-2015-3a"), ("Maternidad e infancia", "ml-2018-3a cb-2018-b3 ib-2018-e-a")]}
EXTRA = [["La misma obra", ["cl-2024-t5-arte", "ib-2022-e-a-arte"], "Goya, _El 3 de mayo en Madrid_"], ["La misma obra, en dos versiones", ["ex-2018-1c-arte", "ex-2006-arte"], "Luis de Morales, _La Piedad_"]]

esc = lambda s: re.sub(r"_([^_]+)_", r"<em>\1</em>", html.escape(s, quote=False))
donde = lambda i: f'{LUGAR[i[:2]]} {E[P[i]["examen"]]["ano"]}'
ano = lambda i: int(E[P[i]["examen"]]["ano"])
veces = lambda n: f"{n} veces"
def doc(i, clave=""):   # el documento que interesa: el que nombra la obra o al autor; si no, el primero con imagen
    docs = P[i]["documentos"]
    return next((x for x in docs if clave and clave in LLANO(x.get("solucion", "").replace("_", ""))), None) or next((x for x in docs if x.get("imagen")), docs[0])
def foto(i, x):
    if x.get("imagen"): return f'<img src="{x["imagen"]}" alt="{html.escape(x.get("alt", ""))}" loading="lazy">'
    t = x.get("lectura") or x.get("texto") or ""; t = " ".join(t) if isinstance(t, list) else t; t = re.sub(r"<[^>]+>|[_*]", "", t)
    t = re.sub(r"\s+", " ", t).strip(); return f'<span class="caido-cita">{html.escape(t[:150].rsplit(" ", 1)[0])}…</span>' if t else f'<span class="caido-cita">{html.escape(P[i]["titulo"])}</span>'
ficha = lambda i: f'<a class="exam-chip rotulo" href="compartir/{i}.html">{rotulo(E[P[i]["examen"]])}</a>'
def corta(s): return esc(re.split(r"(?<=[^ .][^ .])\. ", s)[0].rstrip("."))
def pieza(i, clave="", titulo=True):
    x = doc(i, clave); s = x.get("solucion", "")
    return f'<li><a href="compartir/{i}.html">{foto(i, x)}<strong>{corta(s) if s and len(s) < 190 and clave else html.escape(P[i]["titulo"])}</strong><b class="rotulo">{rotulo(E[P[i]["examen"]])}</b></a></li>'

iguales = []
for que, ids, nombre in [*D["r"], *EXTRA]:
    clave = LLANO(re.search(r"_(.+?)_", nombre)[1]) if "_" in nombre and ids[0].endswith(A) else LLANO(nombre.split(",")[-1].strip()) if ids[0].endswith(A) else ""
    iguales.append((que, sorted(ids, key=ano, reverse=True), nombre, clave))
iguales.sort(key=lambda r: (-len(r[1]), r[2]))
def tarjeta(r):
    que, ids, nombre, clave = r; con = next((i for i in ids if doc(i, clave).get("imagen")), ids[0])
    return f'<li class="caido" data-disciplina="{DISC[P[ids[0]]["disciplina"]]}"><a class="caido-foto" href="compartir/{con}.html" tabindex="-1" aria-hidden="true">{foto(con, doc(con, clave))}</a><div><small>{P[ids[0]]["disciplina"]} · {que.strip(",").replace(", con un texto muy parecido", ", texto muy parecido")}</small><h3>{esc(nombre)}</h3><p class="caido-veces">Ha caído {veces(len(ids))}</p><p class="caido-donde">{"".join(map(ficha, ids))}</p></div></li>'
artistas = []
for nombre, clave in D["a"]:
    suyas = [p["id"] for p in D["p"] if p["disciplina"] == "Historia del Arte" and any(clave in LLANO(s if s.startswith("_") else s.split("_")[0]) and not re.search("según|círculo de", s.split("_")[0]) for s in (x.get("solucion", "") for x in p["documentos"]))]
    if len(suyas) > 1: artistas.append((nombre, sorted(suyas, key=ano, reverse=True), clave, "arte"))
textos = [(n, sorted((codigo(i, H) for i in ids.split()), key=ano, reverse=True), "", "historia") for n, ids in AUTORES]
autores = sorted(artistas + textos, key=lambda a: (-len(a[1]), a[0]))
def piezas(ids, clave):   # la misma obra en varios exámenes va en una sola tarjeta, con la mejor imagen y un enlace por examen
    salida, hechas = [], set()
    for i in ids:
        if i in hechas: continue
        juntas = next(([j for j in ids if j in r[1]] for r in iguales if clave and r[0] == "La misma obra" and i in r[1] and clave in LLANO(doc(i, r[3]).get("solucion", "").replace("_", ""))), [i])
        if len(juntas) < 2: salida.append(pieza(i, clave)); continue
        hechas.update(juntas)
        mejor = max(juntas, key=lambda j: doc(j, clave).get("ancho", 0) * doc(j, clave).get("alto", 0)); x = doc(mejor, clave)
        salida.append(f'<li class="caido-misma"><a href="compartir/{mejor}.html">{foto(mejor, x)}<strong>{corta(x["solucion"])}</strong></a><small>La misma obra en {len(juntas)} exámenes</small><div class="exam-chips">{"".join(map(ficha, juntas))}</div></li>')
    return "".join(salida)
def desplegable(nombre, ids, clave, disc, rotulo=""):
    banco = f'<p class="caido-banco"><a href="banco.html?repetidas={clave.replace(" ", "+")}">Verlas en el banco →</a></p>' if clave else ""
    return f'<details class="caido-grupo" data-disciplina="{disc}"><summary><strong>{html.escape(nombre)}</strong><small>{rotulo}</small><b>{len(ids)}</b></summary><ul class="caido-piezas">{piezas(ids, clave)}</ul>{banco}</details>'
asuntos = []
for disciplina, lista in ASUNTOS.items():
    fin = {"Historia": H, "Geografía": G, "Historia del Arte": A}[disciplina]
    for n, ids in lista: asuntos.append((n, sorted((codigo(i, fin) for i in ids.split()), key=ano, reverse=True), "", DISC[disciplina], disciplina))
asuntos.sort(key=lambda a: (-len(a[1]), a[0]))
total = len(P); en_iguales = len({i for r in iguales for i in r[1]})

PESTANAS = lambda cual: '<nav class="caido-pestanas" aria-label="Qué ha caído">' + "".join(f'<a href="{u}"{" aria-current=" + chr(34) + "page" + chr(34) if u == cual else ""}>{t}</a>' for u, t in (("que-ha-caido.html", "Prácticas repetidas"), ("frecuencias.html", "Temas del sorteo"), ("practicas-por-comunidad.html", "Por comunidad"))) + "</nav>\n"
for f in ("frecuencias.html", "practicas-por-comunidad.html"):
    t = re.sub(r'      <nav class="caido-pestanas".*?</nav>\n', "", (RAIZ / f).read_text(encoding="utf-8"))
    (RAIZ / f).write_text(t.replace('    <div class="storage-content">\n', '    <div class="storage-content">\n      ' + PESTANAS(f), 1), encoding="utf-8")
plantilla = (RAIZ / "frecuencias.html").read_text(encoding="utf-8")
cabeza, pie = plantilla[:plantilla.index("  <main>")], plantilla[plantilla.index("  </main>"):]
cabeza = cabeza.replace("Frecuencias · OPÓgina GEH", "Qué ha caído · OPÓgina GEH").replace("frecuencias.html", "que-ha-caido.html")
cabeza = re.sub(r'(<meta name="description" content=")[^"]*', rf"\g<1>Las prácticas de Geografía, Historia y Arte que se han repetido en las oposiciones: el mismo documento, el mismo autor o el mismo asunto.", cabeza)
cabeza = re.sub(r'\n  <script src="que-ha-caido\.js[^>]*></script>', "", cabeza).replace("</head>", '  <script src="que-ha-caido.js" defer></script>\n</head>')
mas = iguales[0]
(RAIZ / "que-ha-caido.html").write_text(f'''{cabeza}  <main>
    <section class="storage-hero">
      <div class="storage-hero-inner">
        <h1>Qué ha <em>caído.</em></h1>
      </div>
    </section>
    <div class="storage-content caido-pagina">
      {PESTANAS("que-ha-caido.html")}      <p class="fichas-intro">Los temas salen de un bombo, pero las prácticas las elige una persona, y algunas vuelven. En las {total} prácticas de este archivo hay <strong>{len(iguales)} documentos que han caído más de una vez</strong>, {len(autores)} autores que repiten y {len(asuntos)} asuntos que regresan con otro documento.</p>
      <div class="caido-filtro" role="group" aria-label="Disciplina" hidden><button type="button" data-filtro="" aria-pressed="true">Todas</button><button type="button" data-filtro="historia" aria-pressed="false">Historia</button><button type="button" data-filtro="geografia" aria-pressed="false">Geografía</button><button type="button" data-filtro="arte" aria-pressed="false">Historia del Arte</button></div>
      <section id="iguales"><h2>El mismo documento</h2><p>Se repite tal cual: la misma obra, el mismo texto o el mismo mapa. El que más, el <em>Gran Memorial</em> de Olivares, con {len(mas[1])} apariciones. A veces cambian el fragmento o las preguntas: míralas todas.</p>
        <ul class="caido-lista">{"".join(map(tarjeta, iguales))}</ul></section>
      <section id="autores"><h2>El mismo autor</h2><p>Artistas y autores de textos que han salido en más de un examen, con obras iguales o distintas. Ábrelos para verlas.</p>
        {"".join(desplegable(*a, "Textos" if a[3] == "historia" else "Obras") for a in autores)}</section>
      <section id="asuntos"><h2>El mismo asunto</h2><p>Aquí cambia el documento, pero lo que hay que saber es casi lo mismo. Preparar uno de estos asuntos sirve para varias prácticas.</p>
        {"".join(desplegable(*a) for a in asuntos)}</section>
      <section class="ficha"><h2>Cómo usarlo</h2><p class="consejo">Empieza por los asuntos con más apariciones que aún no controles. No memorices un comentario entero: quédate con el contexto, el vocabulario y dos ideas que puedas aplicar a otro documento.</p>
        <p class="nota"><strong>Cómo se ha contado.</strong> Solo entran los exámenes de este archivo, y faltan muchos. Los repetidos y los autores están comprobados uno a uno; los asuntos son una agrupación nuestra, y una práctica puede estar en varios. Que algo haya caído varias veces no asegura que vuelva a caer.</p></section>
    </div>
{pie.replace("PRÁCTICAS POR COMUNIDAD", "QUÉ HA CAÍDO").replace("TEMAS DEL SORTEO", "QUÉ HA CAÍDO")}''', encoding="utf-8")
print(f"Qué ha caído: {len(iguales)} documentos ({en_iguales} prácticas), {len(autores)} autores, {len(asuntos)} asuntos")
