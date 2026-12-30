"""Redibuja en SVG los climogramas e hidrogramas del banco, con los datos y las escalas del examen.
Uso: python3 herramientas/climogramas.py"""
from pathlib import Path

SALIDA = Path(__file__).resolve().parent.parent / "assets/practicas"
MES = "EFMAMJJASOND"
NOMBRE = "Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre".split()
AZUL, ROJO, TINTA, REJA = "#4a86c5", "#c62828", "#1d1d1d", "#d5dbd7"
num = lambda v: str(v).replace(".", ",")


def texto(x, y, t, tam=20, ancla="middle", color=TINTA, peso=400, extra=""):
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{tam}" text-anchor="{ancla}" fill="{color}" font-weight="{peso}"{extra}>{t}</text>'


def linea(x1, y1, x2, y2, color=REJA, grosor=1.2):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{grosor}"/>'


def guarda(nombre, titulo, alto, partes):
    (SALIDA / f"{nombre}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 {alto}" width="760" height="{alto}" role="img" font-family="Inter,Arial,sans-serif">'
        f'<title>{titulo}</title><rect width="760" height="{alto}" fill="#fff"/>{"".join(partes)}</svg>', encoding="utf8")
    print(nombre, f"760x{alto}")


def climograma(nombre, titulo, t, p, tmax, paso, cabecera=None, lluvia_izquierda=False, tabla=False, rotulos=("Temperatura (°C)", "Precipitación (mm)")):
    """La escala de precipitación es siempre el doble que la de temperatura."""
    x0, x1, y0 = 84, 676, 34 + (46 if cabecera else 0)
    y1 = y0 + 390
    Y = lambda v: y1 - v / tmax * (y1 - y0)
    a = (x1 - x0) / 12
    o = [texto(380, 44, cabecera, 21, peso=700)] if cabecera else []
    for v in range(0, tmax + 1, paso):
        o.append(linea(x0, Y(v), x1, Y(v)))
        izq, der = (2 * v, v) if lluvia_izquierda else (v, 2 * v)
        ci, cd = (AZUL, ROJO) if lluvia_izquierda else (ROJO, AZUL)
        o += [texto(x0 - 10, Y(v) + 7, izq, 19, "end", ci), texto(x1 + 10, Y(v) + 7, der, 19, "start", cd)]
    for i in range(12):
        o.append(f'<rect x="{x0 + a * i + 6:.1f}" y="{Y(p[i] / 2):.1f}" width="{a - 12:.1f}" height="{y1 - Y(p[i] / 2):.1f}" fill="{AZUL}"/>')
        o.append(texto(x0 + a * (i + .5), y1 + 28, MES[i], 20, peso=600))
    pts = [(x0 + a * (i + .5), Y(t[i])) for i in range(12)]
    o.append(f'<polyline points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="none" stroke="{ROJO}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>')
    o += [f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5.5" fill="{ROJO}" stroke="#fff" stroke-width="1.5"/>' for x, y in pts]
    o.append(linea(x0, y1, x1, y1, "#444", 1.8))
    m, (rt, rp) = (y0 + y1) / 2, rotulos
    ri, rd, ci, cd = (rp, rt, AZUL, ROJO) if lluvia_izquierda else (rt, rp, ROJO, AZUL)
    o += [texto(24, m, ri, 19, color=ci, peso=700, extra=f' transform="rotate(-90 24 {m})"'),
          texto(742, m, rd, 19, color=cd, peso=700, extra=f' transform="rotate(-90 742 {m})"')]
    alto = y1 + 48
    if tabla:   # dos columnas de seis meses: se lee bien en el móvil
        f, y = 38, alto + 16
        for c in (0, 1):
            x = 24 + c * 364
            o.append(f'<rect x="{x}" y="{y}" width="348" height="{f}" fill="#e6eee9"/>')
            o += [texto(x + 210, y + 26, "T (°C)", 20, "end", ROJO, 700), texto(x + 332, y + 26, "P (mm)", 20, "end", AZUL, 700)]
            for i in range(6):
                k, yy = c * 6 + i, y + f * (i + 1)
                o += [texto(x + 12, yy + 26, NOMBRE[k], 21, "start"), texto(x + 210, yy + 26, num(t[k]), 21, "end"),
                      texto(x + 332, yy + 26, num(p[k]), 21, "end"), linea(x, yy + f, x + 348, yy + f)]
        alto = y + f * 7 + 20
    guarda(nombre, titulo, alto, o)


def hidrograma(nombre, rio, k, kmax, roja, modulo, relativo, cuenca):
    x0, x1, y0, y1 = 48, 744, 128, 448
    Y = lambda v: y1 - v / kmax * (y1 - y0)
    a = (x1 - x0) / 12
    o = [texto(x0, 38, rio, 25, "start", peso=700),
         texto(x0, 70, f"Módulo: {modulo} m³/s · Módulo relativo: {relativo} l/s/km²", 20, "start"),
         texto(x0, 98, f"Superficie de la cuenca: {cuenca} km²", 20, "start"), texto(24, y0 - 10, "K", 20, peso=700)]
    for j in range(int(kmax * 2) + 1):
        o.append(linea(x0, Y(j / 2), x1, Y(j / 2)))
        if j % 2 == 0: o.append(texto(x0 - 12, Y(j / 2) + 7, j // 2, 20, "end"))
    pts = [(x0 + a * (i + .5), Y(k[i])) for i in range(12)]
    o += [linea(x, y0, x, y1) for x, _ in pts]
    o.append(linea(x0, Y(roja), x1, Y(roja), ROJO, 3))
    o.append(f'<polyline points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="none" stroke="#1f3f9a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>')
    o.append(linea(x0, y1, x1, y1, "#444", 1.8))
    o.append(f'<rect x="{x0}" y="{y1 + 38}" width="{x1 - x0}" height="38" fill="#e3edf5"/>')
    for i in range(12):
        x = x0 + a * (i + .5)
        o += [texto(x, y1 + 28, MES[i], 20, peso=600), texto(x, y1 + 64, f"{k[i]:.2f}".replace(".", ","), 20)]
    guarda(nombre, f"Coeficientes mensuales de caudal: {rio}", y1 + 92, o)


climograma("nc-2021-a-geografia-1", "Climograma y tabla de datos mensuales",
           [22.2, 21.8, 20.3, 16.7, 12.8, 9.8, 9, 10.4, 12.2, 14.9, 18, 20.5], [3, 5, 9, 29, 65, 105, 87, 84, 62, 44, 17, 7], 55, 5, tabla=True)
climograma("cb-2021-b-geografia-1", "Climograma de la ciudad 1",
           [11.4, 12.7, 14.6, 16, 18.8, 22.2, 25.4, 25.5, 23.5, 19.4, 15.3, 12.6], [73, 43, 36, 46, 30, 9, 3, 4, 21, 56, 74, 95], 50, 5,
           "Altitud: 19 m · P total: 490 mm · T media: 18,1 °C · Amplitud: 14,1 °C")
climograma("cb-2021-b-geografia-2", "Climograma de la ciudad 2",
           [6.9, 8, 10, 11.8, 15.8, 19.6, 22.9, 22.9, 19.8, 15.3, 10.4, 7.8], [65, 44, 53, 67, 80, 66, 30, 48, 68, 83, 70, 63], 50, 5,
           "Altitud: 76 m · P total: 737 mm · T media: 14,3 °C · Amplitud: 16 °C")
# Este gráfico no traía tabla: los valores se han leído sobre la imagen.
climograma("cm-2021-geografia-1", "Climograma",
           [20.3, 20.3, 19, 16.8, 14.3, 12.4, 11.8, 12.4, 13.7, 15.6, 17.8, 19.4], [14, 16, 21, 41, 68, 93, 83, 77, 41, 31, 16, 17], 55, 5, lluvia_izquierda=True)
climograma("an-2018-2b-geografia-1", "Climograma y tabla de datos mensuales",
           [12.5, 13.2, 14.7, 16.4, 19.1, 22.7, 25.7, 26.4, 24, 20, 16.2, 13.7], [23, 21, 15, 20, 14, 10, 1, 1, 12, 28, 28, 23], 40, 5, lluvia_izquierda=True, tabla=True)
climograma("cb-2016-f-geografia-1", "Climograma",
           [10, 12, 15, 20, 22, 25, 28, 28, 27, 20, 15, 10], [110, 90, 87, 90, 130, 150, 122, 110, 150, 110, 118, 121], 90, 10,
           "Precipitación total: 1388 mm · Temperatura media: 19,3 °C", lluvia_izquierda=True)
climograma("mc-2015-1-geografia-1", "Climograma y tabla de datos mensuales",
           [14.1, 16.9, 22.4, 28.6, 32.9, 33.8, 31, 29.8, 29.2, 26, 20.3, 15.4], [22.7, 20.1, 14.5, 10.1, 15, 67.9, 200.4, 200.3, 122.5, 18.5, 3, 10], 110, 10, lluvia_izquierda=True, tabla=True)
hidrograma("mc-2023-rios-1", "Luchena en Valdeinfierno", [1.26, .31, .48, 1.74, 1.10, 1.74, .15, .31, 3.48, .95, .15, .31], 4, 2, "1,05", "2,45", "429")
hidrograma("mc-2023-rios-2", "Narcea en Corias", [1.69, 1.55, 1.49, 1.36, 1.09, .67, .38, .27, .29, .57, 1.06, 1.57], 2, 1, "15,3", "28,81", "531")
hidrograma("mc-2023-rios-3", "Tormes en Puente Congosto", [1.46, 1.15, 1.53, 1.58, 1.22, .57, .10, .01, .10, 1.21, 1.40, 1.68], 2, 1, "26,92", "3,71", "7257")


def tabla_hidrica(nombre, titulo, columnas, datos, total):
    """Tabla mensual del balance hídrico: un mes por fila, para que se lea en el móvil."""
    xs, f, y = (330, 480, 610, 745), 42, 20
    o = [f'<rect x="10" y="{y}" width="740" height="62" fill="#e6eee9"/>']
    for x, (a, b) in zip(xs, columnas):
        o += [texto(x, y + 26, a, 19, "end", peso=700), texto(x, y + 50, b, 19, "end", peso=700)]
    y += 62
    for mes, fila in [*zip(NOMBRE, datos), ("Total", total)]:
        peso = 700 if mes == "Total" else 400
        o.append(texto(20, y + 28, mes, 21, "start", peso=peso))
        o += [texto(x, y + 28, "–" if v is None else f"{v:.2f}".replace(".", ","), 21, "end", peso=peso) for x, v in zip(xs, fila)]
        o.append(linea(10, y + f, 750, y + f))
        y += f
    guarda(nombre, titulo, y + 20, o)


tabla_hidrica("ri-2015-1a-geografia-2", "Balance hídrico mensual, en milímetros",
              (("Precipitación", "efectiva (mm)"), ("Evapotransp.", "(mm)"), ("Exceso", "(mm)"), ("Deficiencia", "(mm)")),
              ((1.72, 114.75, None, 113.03), (1.27, 142.80, None, 141.53), (4.85, 145.35, None, 140.50), (30.47, 147.90, None, 117.43),
               (83.28, 119.85, None, 36.57), (178.42, 96.90, 81.52, None), (100.96, 104.55, None, 3.57), (120.76, 99.45, 21.31, None),
               (144.15, 102.00, 42.15, None), (83.60, 96.90, None, 13.30), (16.57, 89.25, None, 72.58), (2.00, 86.70, None, 84.70)),
              (768.14, 1345.40, 144.97, 723.24))
