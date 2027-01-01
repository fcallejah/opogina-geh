"""Gráfico y tablas de examen rehechos con sus mismos números: Murcia 2021, Comunitat Valenciana 2021 y Baleares 2019.
Uso, desde la raíz: python3 herramientas/figuras/tablas_examen.py"""
S = "assets/practicas/"
E = "Inter,Arial,sans-serif"

def t(x, y, s, n=22, ancla="start", w=400, c="#1b2926"):
    return f'<text x="{x:g}" y="{y:g}" font-size="{n}" text-anchor="{ancla}" font-weight="{w}" fill="{c}">{s}</text>'

def r(x, y, w, h, c, borde=""):
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" fill="{c}"{f""" stroke="{borde}" stroke-width="1.5" """ if borde else ""}/>'

def guarda(n, w, h, b):
    open(S + n + ".svg", "w", encoding="utf8").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="{E}"><rect width="{w}" height="{h}" fill="#fff"/>{b}</svg>')

def piramide():
    edad = ["100 o más"] + [f"{a}-{a + 4}" for a in range(95, -1, -5)]
    H = [0, .1, .3, .8, 1.1, 1.7, 2.2, 2.4, 2.9, 3.5, 3.9, 4.2, 4.4, 3.7, 2.9, 2.6, 2.5, 2.4, 2.7, 2.6, 2.2]
    M = [0, .2, .7, 1.4, 1.6, 2.1, 2.5, 2.6, 3.1, 3.6, 3.8, 4.1, 4.3, 3.7, 2.9, 2.5, 2.4, 2.3, 2.6, 2.4, 2.1]
    k, a, x0, y0 = 78, 35, 610, 74  # píxeles por punto y por barra: la misma proporción que en el examen
    f = y0 + a * 21
    num = lambda v: f"{v:.1f}".replace(".", ",") + " %"
    b = "".join(f'<path d="M{x0 + s * i * k} {y0}V{f}" stroke="#dfe3df"/>' for i in (1, 2, 3, 4, 5, 6) for s in (-1, 1))
    for i, (e, h, m) in enumerate(zip(edad, H, M)):
        y = y0 + i * a
        b += r(x0 - h * k, y + 1, h * k, a - 2, "#3f7fb5") + r(x0, y + 1, m * k, a - 2, "#e9758a")
        b += t(x0 - h * k - 8, y + 25, num(h), 19, "end") + t(x0 + m * k + 8, y + 25, num(m), 19) + t(126, y + 25, e, 19, "end")
    b += f'<path d="M{x0 - 6 * k} {y0}V{f}H{x0 + 6 * k}M{x0} {y0}V{f}" fill="none" stroke="#1b2926" stroke-width="1.8"/>'
    b += "".join(t(x0 + i * k, f + 30, f"{abs(i)} %", 19, "middle") for i in range(-6, 7, 2))
    b += t(x0 - 2.9 * k, 44, "Hombres", 28, "middle", 700, "#2c6596") + t(x0 + 2.9 * k, 44, "Mujeres", 28, "middle", 700, "#b93f58") + t(126, 44, "Edad", 21, "end", 700)
    guarda("mc-2021-geografia-1", 1100, f + 50, b)

def municipios():
    F = [("Menos de 101 habitantes", "1286", "74 943"), ("Entre 101 y 500 habitantes", "2652", "663 286"), ("Entre 501 y 1000 habitantes", "1017", "727 784"), ("Entre 1001 y 5000 habitantes", "1870", "4 328 044"),
         ("Entre 5001 y 10 000 habitantes", "551", "3 869 029"), ("Entre 10 001 y 20 000 habitantes", "347", "4 914 991"), ("Entre 20 001 y 50 000 habitantes", "259", "7 668 118"), ("Más de 50 001 habitantes", "143", "5 854 053")]
    b = r(0, 0, 1000, 56, "#3d4a86") + t(20, 37, "Distribución de la población española según el tamaño de los municipios", 24, w=700, c="#fff")
    b += r(0, 56, 1000, 56, "#f3c08e") + t(700, 92, "N.º de municipios", 23, "end", 700) + t(976, 92, "Población", 23, "end", 700)
    for i, (n, m, p) in enumerate(F):
        y = 112 + i * 54
        b += r(0, y, 1000, 54, "#eaf1e3" if i % 2 == 0 else "#f6e4e4") + t(20, y + 35, n, 23) + t(700, y + 35, m, 23, "end") + t(976, y + 35, p.replace(" ", "\u00a0"), 23, "end") + f'<path d="M0 {y + 54}H1000" stroke="#55615d"/>'
    b += '<path d="M470 56V544M724 56V544" stroke="#55615d"/>'
    guarda("vc-2021-geografia-1", 1000, 546, b)

def secundario():
    F = [(2001, 40, 70), (2002, 39, 71), (2003, 41, 69), (2004, 41, 75), (2005, 41, 77), (2006, 42, 78), (2007, 49, 81), (2008, 43, 79), (2009, 39, 75), (2010, 38, 52)]
    b = r(1, 1, 798, 104, "#dfeae0", "#1b2926") + t(400, 44, "Población activa ocupada", 27, "middle", 700) + t(400, 80, "en el sector secundario (Illes Balears)", 27, "middle", 700)
    b += r(1, 105, 198, 112, "#fbf6cf", "#1b2926") + t(100, 170, "Años", 25, "middle", 700) + r(199, 105, 600, 56, "#8cc0ee", "#1b2926") + t(499, 142, "Subsectores", 25, "middle", 700)
    b += r(199, 161, 300, 56, "#cfe4f7", "#1b2926") + t(349, 198, "Industria", 25, "middle", 700) + r(499, 161, 300, 56, "#cfe4f7", "#1b2926") + t(649, 198, "Construcción", 25, "middle", 700)
    for i, (a, n, c) in enumerate(F):
        y = 217 + i * 50
        b += r(1, y, 198, 50, "#fff", "#1b2926") + r(199, y, 300, 50, "#fff", "#1b2926") + r(499, y, 300, 50, "#fff", "#1b2926") + t(100, y + 34, a, 24, "middle") + t(349, y + 34, f"{n}\u00a0000", 24, "middle") + t(649, y + 34, f"{c}\u00a0000", 24, "middle")
    guarda("ib-2019-e-b-geografia-1", 800, 719, b)

def agua(n, titulo, tope, paso, sub, des, total, consumo):
    """Alturas leídas en la fotocopia, en hectómetros cúbicos."""
    x0, y0, W, H = 86, 84, 960, 440; u = W / 16; y = lambda v: y0 + H - v / tope * H
    b = t(x0, 36, titulo, 25, w=700) + t(x0 - 10, 72, "hm³", 19, "end")
    for v in range(0, tope + 1, paso): b += f'<path d="M{x0} {y(v):.1f}H{x0 + W}" stroke="{"#1b2926" if v == 0 else "#d5dad6"}"/>' + t(x0 - 10, y(v) + 7, v, 19, "end")
    for i in range(16):
        x = x0 + i * u + 8; a = 21 if des else 32
        b += r(x + (0 if des else 6), y(sub[i]), a, y(0) - y(sub[i]), "#7db3d8") + (r(x + 22, y(des[i]), 21, y(0) - y(des[i]), "#1f4e79") if des else "") + t(x + 22, y0 + H + 27, 2000 + i, 17, "middle")
    for s, c in ((total, "#c0392b"), (consumo, "#2e7d4f")):
        b += f'<polyline points="{" ".join(f"{x0 + (i + .5) * u:.1f},{y(v):.1f}" for i, v in enumerate(s))}" fill="none" stroke="#fff" stroke-width="7"/><polyline points="{" ".join(f"{x0 + (i + .5) * u:.1f},{y(v):.1f}" for i, v in enumerate(s))}" fill="none" stroke="{c}" stroke-width="3.500" stroke-linejoin="round"/>'
    X, Y = x0, y0 + H + 62
    for c, s, barra in (("#7db3d8", "Subterránea", 1), *((("#1f4e79", "Desalinizada", 1),) if des else ()), ("#c0392b", "Total suministrado", 0), ("#2e7d4f", "Consumo", 0)):
        b += (r(X, Y - 15, 26, 18, c) if barra else f'<path d="M{X} {Y - 6}h26" stroke="{c}" stroke-width="4"/>') + t(X + 35, Y, s, 20); X += 62 + len(s) * 11.5
    guarda(n, 1070, Y + 22, b)

def aguas():
    lee = lambda ys, a, c, k: [(a + c * i / 15 - q) / k for i, q in enumerate(ys)]
    i = lambda *q: lee(q, 747, 9, 26.36); m = lambda *q: lee(q, 1598, 8, 42.4)
    agua("ib-2019-n-a-geografia-1", "Ibiza", 20, 5, i(459,438,438,422,450,437,430,419,441,453,471,481,466,467,456,458), i(645,645,644,640,630,627,620,624,620,592,595,586,578,575,564,548), i(355,335,333,312,328,312,298,289,309,291,313,311,289,286,262,249), i(484,464,467,455,456,457,445,451,435,444,451,428,422,421,420,415))
    s = m(1080,1084,1080,1057,1059,1054,1030,1047,1046,1068,1098,1095,1099,1120,1119,1114)
    agua("ib-2019-n-a-geografia-2", "Menorca", 16, 2, s, None, s, m(1225,1229,1225,1211,1216,1217,1206,1212,1217,1220,1245,1247,1242,1257,1254,1250))

def climograma():
    P = [40, 33, 35, 33, 27, 15, 3, 20, 48, 75, 61, 53]; T = [10.9, 10.9, 12.8, 14.9, 18.2, 21.8, 24.5, 25.1, 23.4, 19.3, 15.1, 12.8]
    x0, y0, W, H = 80, 90, 820, 500; u = W / 12; y = lambda g: y0 + H - g / 40 * H
    b = t(x0, 34, "Altitud: 2 m", 20) + t(x0 + 260, 34, "Clima: BSk", 20) + t(x0 + 500, 34, "17,4 °C", 20, c="#b3261e") + t(x0 + 690, 34, "443 mm", 20, c="#1f5f9a")
    b += t(x0 - 12, 72, "°C", 19, "end", 700, "#b3261e") + t(x0 + W + 12, 72, "mm", 19, w=700, c="#1f5f9a")
    for g in range(0, 41, 10): b += f'<path d="M{x0} {y(g)}H{x0 + W}" stroke="{"#1b2926" if g == 0 else "#dfe3df"}"/>' + t(x0 - 12, y(g) + 7, g, 19, "end", c="#b3261e") + t(x0 + W + 12, y(g) + 7, g * 2, 19, c="#1f5f9a")
    for i, v in enumerate(P): b += r(x0 + i * u + 16, y(v / 2), u - 32, y(0) - y(v / 2), "#2a6fb0") + t(x0 + (i + .5) * u, y0 + H + 29, f"{i + 1:02}", 19, "middle")
    pts = " ".join(f"{x0 + (i + .5) * u:.1f},{y(g):.1f}" for i, g in enumerate(T)); b += f'<polyline points="{pts}" fill="none" stroke="#fff" stroke-width="8"/><polyline points="{pts}" fill="none" stroke="#d0342c" stroke-width="4" stroke-linejoin="round"/>'
    guarda("ib-2019-e-a-geografia-1", 970, 636, b)

piramide(); municipios(); secundario(); aguas(); climograma()
