# Página de frecuencias: cuántas veces ha salido cada tema en los sorteos que conocemos.
#   python3 herramientas/frecuencias.py   → frecuencias.html y las cifras de la portada
# Cada línea: año, comunidad, aviso y bolas. Solo entran los sorteos que se conocen enteros.
import html
import json
import re
import subprocess
from collections import Counter
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SORTEOS = """
2026 Cantabria|10 31 32 62
2026 Castilla y León|15 37 59 60
2026 Castilla y León, fuerza mayor|5 29 42 44
2026 Galicia|5 8 47 56
2025 Canarias|8 23 51 55
2025 Castilla-La Mancha|19 35 54 66
2025 Ceuta|4 8 22 36
2025 La Rioja|14 15 52 53
2025 Melilla|15 33 62 63
2025 País Vasco|25 39 42 64
2024 Canarias, estabilización|22 30 45 53 72
2024 Castilla y León|21 26 28 58
2024 Castilla y León, fuerza mayor|21 22 45 62
2024 Extremadura, estabilización|6 23 53 62 72
2024 La Rioja y Navarra, estabilización|19 25 41 65 71
2023 Andalucía, tribunal 35 (Málaga)|30 39 49 53
2023 Aragón, estabilización|3 33 39 45 57
2023 Asturias, estabilización|39 53 58 65 70
2023 Cantabria, estabilización|1 14 28 38 49
2023 Castilla y León, estabilización|2 14 31 53 56
2023 Castilla-La Mancha, estabilización|13 30 52 55 69
2023 Ceuta, estabilización|9 12 25 27 58
2023 La Rioja|14 29 47 71
2023 Madrid, reposición|34 45 49 72
2023 Madrid, estabilización|4 15 17 24 48
2023 Melilla, estabilización|10 15 35 36 58
2023 Murcia, estabilización|15 20 25 45 61
2023 País Vasco|3 12 49 68
2022 Galicia|19 42 61 63
2021 Asturias|19 22 31 35 48
2021 Castilla y León|21 35 40 42 72
2021 Castilla y León, turno covid|9 15 31 36 58
2021 Castilla y León, turno 5|1 3 28 65 67
2021 Castilla-La Mancha|1 26 30 44 47
2021 Ceuta|21 28 37 41 55
2021 Extremadura|10 33 48 59 65
2021 Galicia|3 16 34 52 64
2021 Madrid|5 12 42 69 72
2021 Melilla|3 4 7 45 63
2021 Murcia|27 28 48 54 66
2021 País Vasco|14 34 41 48 56
2019 Galicia|8 38 62 69 71
2018 Aragón|12 21 49 52 62
2018 Asturias|17 26 34 52 53
2018 Cantabria|4 15 23 26 52
2018 Castilla y León|7 20 24 35 51
2018 Castilla-La Mancha|7 21 34 48 67
2018 Ceuta|11 16 32 36 40
2018 Extremadura|18 19 47 56 60
2018 Galicia|28 34 36 39 63
2018 Madrid|5 12 19 50 71
2018 Melilla|13 14 21 42 54
2018 Murcia|5 11 41 53 65
2017 Galicia|4 16 25 41
2016 Asturias|16 32 56 71
2016 Cantabria|3 14 31 38
2016 Ceuta|7 27 47 71
2016 Galicia|6 25 29 57
2016 Madrid|5 23 35 44
2016 Melilla|28 35 55 70
2016 País Vasco|1 10 41 72
2015 Castilla y León|31 50 51 71
2015 Castilla-La Mancha|18 27 30 57
2015 Extremadura|5 16 36 41
2015 La Rioja|1 7 21 61
2015 Madrid|15 38 59 63
2015 Murcia|19 44 60 62
"""
sorteos = [(nombre, [int(n) for n in bolas.split()]) for nombre, bolas in (linea.split("|") for linea in SORTEOS.strip().splitlines())]
for nombre, bolas in sorteos:
    assert len(bolas) in (4, 5) and len(set(bolas)) == len(bolas) and all(0 < n < 73 for n in bolas), nombre
salidas = Counter(n for _, bolas in sorteos for n in bolas)
donde = {n: [nombre for nombre, bolas in sorteos if n in bolas] for n in range(1, 73)}
total = sum(salidas.values())
maximo = max(salidas.values())
biblioteca = (RAIZ / "apuntes/index.html").read_text(encoding="utf-8")
titulos = {n: re.search(rf'<h3><a href="tema-{n}\.html">(.*?)</a>', biblioteca)[1] for n in range(1, 73)}
unir = lambda lista: ", ".join(lista[:-1]) + (" y " if len(lista) > 1 else "") + lista[-1]
coma = lambda x: f"{x:.1f}".replace(".", ",")
veces = lambda n: "1 vez" if n == 1 else f"{n} veces"


def fila(n):
    nombre = f'<span><a href="apuntes/tema-{n}.html">{n}. {titulos[n]}</a></span><i aria-hidden="true"><b style="width:{round(100 * salidas[n] / maximo)}%"></b></i><strong>{salidas[n]}</strong>'
    return f'<li>{nombre}</li>' if not salidas[n] else f'<li>{nombre}<small>{html.escape(" · ".join(donde[n]))}</small></li>'


bloques = ""
for clave, rotulo, desde, hasta in (("geografia", "Geografía", 1, 19), ("historia", "Historia", 20, 54), ("arte", "Historia del Arte", 55, 65), ("actualidad", "Mundo actual", 66, 72)):
    suyas = sum(salidas[n] for n in range(desde, hasta + 1))
    bloques += f'''
      <details class="ficha frecuencia" id="{clave}"><summary><h2>{rotulo}</h2><span>{suyas} bolas de {total}; por azar tocarían unas {round(total * (hasta - desde + 1) / 72)}</span></summary>
        <ul class="recuento">{"".join(fila(n) for n in range(desde, hasta + 1))}</ul>
      </details>'''
mas = sorted(range(1, 73), key=lambda n: (-salidas[n], n))
top = [n for n in mas if salidas[n] >= salidas[mas[4]]]
nunca = [str(n) for n in range(1, 73) if not salidas[n]]
plantilla = (RAIZ / "practicas-por-comunidad.html").read_text(encoding="utf-8")
cabecera, pie = plantilla[:plantilla.index("  <main>")], plantilla[plantilla.index("  </main>"):]
cabecera = cabecera.replace("Prácticas por comunidad · OPÓgina GEH", "Frecuencias · OPÓgina GEH").replace("practicas-por-comunidad.html", "frecuencias.html")
cabecera = re.sub(r'(<meta name="description" content=")[^"]*', rf"\g<1>Cuántas veces ha salido cada tema de Geografía e Historia en {len(sorteos)} sorteos, y qué se puede deducir de ello.", cabecera)
pagina = f'''{cabecera}  <main>
    <section class="storage-hero">
      <div class="storage-hero-inner">
        <a class="back-link" href="almacen.html">← Volver al almacén</a>
        <h1>Qué temas han <em>salido.</em></h1>
      </div>
    </section>
    <div class="storage-content">
      <p class="fichas-intro">Hemos contado {len(sorteos)} sorteos, de 2015 a 2026: {total} bolas en total. La conclusión es sencilla: <strong>los temas salen al azar</strong>. Que uno haya salido mucho, o nada, no dice si saldrá el tuyo.</p>
      <section class="ficha" id="resumen">
        <h2>En resumen</h2>
        <div class="ficha-tipos">
          <div><h3>Lo que tocaría a cada tema</h3><p class="cifra">{coma(total / 72)}</p><p>veces, si todas las bolas valen lo mismo.</p></div>
          <div><h3>Los que más han salido</h3><p class="cifra">{maximo}</p><p>veces el que más. Son los temas {unir([str(n) for n in top])}, con {salidas[top[-1]]} o más.</p></div>
          <div><h3>Los que no han salido</h3><p class="cifra">{len(nunca)}</p><p>en esta muestra: {"el tema " if len(nunca) == 1 else "los temas "}{unir(nunca)}.</p></div>
        </div>
        <p>¿Son diferencias raras? No. Hemos imitado estos mismos sorteos miles de veces con un ordenador. En casi todos, algún tema sale ocho veces o más, y lo normal es que uno se quede sin salir. Nuestro recuento encaja con eso.</p>
        <p class="consejo"><strong>Qué hacer con esto.</strong> No descartes un tema porque «ya salió» ni apuestes por otro porque «le toca»: las bolas no tienen memoria. Lo que sí cuenta es cuántos llevas. En <a href="empieza.html#temas">Empieza aquí</a> puedes calcular la probabilidad de que salga uno de los tuyos.</p>
      </section>
      <h2 class="guide-types-title">Tema a tema</h2>{bloques}
      <section class="ficha" id="practicas">
        <h2>En las prácticas sí hay costumbres</h2>
        <p>Las prácticas las elige cada tribunal o cada administración, no un bombo. Por eso se repiten formas de preguntar. Está contado en <a href="practicas-por-comunidad.html">Prácticas por comunidad</a>.</p>
        <p class="nota"><strong>Cómo se ha contado.</strong> Solo entran los sorteos que conocemos enteros, por documentos oficiales o por lo que han publicado preparadores y academias. La Rioja y Navarra compartieron temas en 2024 y cuentan una vez. Faltan muchos sorteos: en varias comunidades cada tribunal saca sus bolas.</p>
      </section>
    </div>
{pie.replace("PRÁCTICAS POR COMUNIDAD", "TEMAS DEL SORTEO")}'''
(RAIZ / "frecuencias.html").write_text(pagina, encoding="utf-8")

# Cifras de la portada: <b data-cuenta="…">
guion = "const fs=require('fs'),vm=require('vm'),c={};vm.createContext(c);for(const f of['practicas','examenes'])vm.runInContext(fs.readFileSync(`data/${f}.js`,'utf8').replace(/^const (\\w+)/mg,'globalThis.$1'),c);console.log(JSON.stringify({practicas:c.practicas.length,examenes:c.examenes.filter(x=>x.tipo!=='Rúbricas').length}))"
cuentas = json.loads(subprocess.run(["node", "-e", guion], cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
portada = (RAIZ / "index.html").read_text(encoding="utf-8")
for clave, cifra in cuentas.items():
    portada = re.sub(rf'(<b data-cuenta="{clave}">)\d*', rf"\g<1>{cifra}", portada)
(RAIZ / "index.html").write_text(portada, encoding="utf-8")
print(f"Frecuencias: {len(sorteos)} sorteos, {total} bolas; portada: {cuentas}")
