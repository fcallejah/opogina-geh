"""Mapas y esquemas de examen rehechos en limpio a partir de la copia: Andalucía 2014, Castilla y León 2015 y Castilla-La Mancha 2018.
Uso: python3 mapas_examen.py CARPETA_DE_COPIAS SALIDA   (con los datos de Natural Earth en figs/datos)"""
import base64, io, json, math, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from shapely.geometry import shape, Polygon, LineString, box
from shapely.ops import unary_union
from shapely import transform as mueve
transform = lambda f, g: mueve(g, lambda a: np.stack(f(a[:, 0], a[:, 1]), -1))
from playwright.sync_api import sync_playwright

ORI, SAL = sys.argv[1] + "/", sys.argv[2] + "/"
NE = "/home/claude/figs/datos/"
cargar = lambda f: json.load(open(NE + f + ".geojson"))["features"]

def t(x, y, s, n=24, c="#1b2926", ancla="middle", w=500, halo="", giro=0, esp=0, it=False):
    h = f' stroke="{halo}" stroke-width="{n * .2:.1f}" paint-order="stroke" stroke-linejoin="round"' if halo else ""
    g = f' transform="rotate({giro} {x:g} {y:g})"' if giro else ""
    l = "".join(f'<tspan x="{x:g}" dy="{0 if i == 0 else n * 1.12:g}">{q}</tspan>' for i, q in enumerate(s.split("|")))
    return f'<text x="{x:g}" y="{y:g}" font-size="{n}" text-anchor="{ancla}" font-weight="{w}" fill="{c}"{h}{g}{f""" letter-spacing="{esp}" """ if esp else ""}{" font-style=" + chr(34) + "italic" + chr(34) if it else ""}>{l}</text>'

punto = lambda x, y, r=5: f'<circle cx="{x:g}" cy="{y:g}" r="{r}" fill="#1b2926"/>'
def d(g):
    o = ""
    for p in getattr(g, "geoms", [g]):
        if p.geom_type == "Polygon":
            for a in [p.exterior, *p.interiors]: o += "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in a.coords) + "z"
        elif p.geom_type == "LineString": o += "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in p.coords)
    return o
def forma(g, c="none", borde="", w=1.5, extra=""):
    return f'<path d="{d(g)}" fill="{c}" stroke="{borde or "none"}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'
def rayas(i, fondo, c, w=9, horizontal=False):
    return f'<pattern id="{i}" width="{w}" height="{w}" patternUnits="userSpaceOnUse"><rect width="{w}" height="{w}" fill="{fondo}"/><path d="{"M0 2H9" if horizontal else "M2 0V9"}" stroke="{c}" stroke-width="2.4"/></pattern>'
SALEN = []
def guarda(n, w, h, b):
    SALEN.append((n, w, h, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="Inter,Arial,sans-serif"><rect width="{w}" height="{h}" fill="#fff"/>{b}</svg>'))
incrusta = lambda im: "data:image/png;base64," + base64.b64encode((lambda q: (im.save(q, "PNG"), q.getvalue())[1])(io.BytesIO())).decode()

def alisa(L, k, s, clases):
    """Amplía k veces un mapa de clases y redondea los límites, que siguen siendo comunes."""
    mejor, quien = None, None
    for c in range(clases):
        m = nd.gaussian_filter(nd.zoom((L == c).astype(np.float32), k, order=1), s * k)
        if mejor is None: mejor, quien = m, np.zeros(m.shape, np.uint8)
        else:
            q = m > mejor; quien[q] = c; mejor[q] = m[q]
    return quien
def pinta(Q, colores, sin_linea=(), linea="#3a3f3d"):
    """Colorea las clases, dibuja los límites y suaviza los bordes."""
    I = np.array([[int(h[i:i + 2], 16) for i in (1, 3, 5)] for h in colores], np.uint8)[Q]
    b = np.zeros(Q.shape, bool)
    for dy, dx in ((0, 1), (1, 0)):
        a, c = Q[:Q.shape[0] - dy, :Q.shape[1] - dx], Q[dy:, dx:]
        b[:a.shape[0], :a.shape[1]] |= (a != c) & ~np.isin(a * 50 + c, [p * 50 + q for p, q in sin_linea])
    I[nd.binary_dilation(b, iterations=3)] = [int(linea[i:i + 2], 16) for i in (1, 3, 5)]
    im = Image.fromarray(I)
    return im.resize((im.width // 2, im.height // 2), Image.LANCZOS)

def hispania():
    a = np.array(Image.open(ORI + "an-2014-1a-historia-1.jpg").convert("RGB")).astype(float)
    co = np.array([(253, 253, 253), (255, 189, 56), (162, 128, 200), (78, 142, 165), (217, 215, 226), (228, 208, 228)], float)
    L = ((a[:, :, None] - co) ** 2).sum(-1).argmin(-1)
    for c in range(6):  # fuera letras y motas
        m, n = nd.label(L == c); tam = nd.sum(L == c, m, range(1, n + 1))
        for i, s in enumerate(tam, 1):
            if s < (60 if c == 1 else 900): L[m == i] = -1
    i = nd.distance_transform_edt(L < 0, return_distances=False, return_indices=True); L = L[tuple(i)]
    L = nd.median_filter(L, 5)
    Q = alisa(L, 4, 1.1, 6); im = pinta(Q, ["#eaf3f8", "#f6b94a", "#a888cc", "#4f91a8", "#dcdde0", "#dcdde0"])
    w, h = im.size
    k = w / 1000
    b = f'<image width="{w}" height="{h}" href="{incrusta(im)}"/>' + t(512 * k, 278 * k, "Tarraconensis", 60, "#fff", w=700) + t(238 * k, 360 * k, "Lusitania", 54, "#fff", w=700) + t(340 * k, 504 * k, "Baetica", 54, "#fff", w=700)
    guarda("an-2014-1a-historia-1", w, h, b)

def dibuja_todo():
    with sync_playwright() as p:
        nav = p.chromium.launch()
        for n, w, h, s in SALEN:
            k = min(1, 1700 / w); g = nav.new_page(viewport={"width": round(w * k), "height": round(h * k)})
            g.set_content(f'<style>body{{margin:0}}svg{{display:block;width:{w * k:.0f}px;height:auto}}</style>' + s); g.wait_for_timeout(400); g.screenshot(path=SAL + n + ".png"); g.close(); print(n, round(w * k), round(h * k))

# ---------- Andalucía 2014: la península en 1080, calcada a mano sobre la copia ampliada
def taifas():
    K = 2; P = lambda s: [(float(a) * K, float(b) * K) for a, b in (q.split(",") for q in s.split())]
    rojo1 = "159,301 197,320 212,318 230,304 242,312 260,315 268,320 272,334 282,341 298,341 310,332 318,320 334,311 343,315 350,309 380,304 410,294 430,282 450,265 465,260 478,264 483,272"
    rojo2 = "493,272 501,262 498,252 487,243 487,232 495,225 512,213 532,214 552,198 565,192 578,199 590,211 602,209 613,218 625,208 645,204 650,212 660,222 668,234 682,235 692,245 690,287"
    trozo = lambda s, a, b: s[s.index(a):s.index(b) + len(b)]; inv = lambda s: " ".join(reversed(s.split()))
    leon_nav = "433,107 434,120 440,129 448,133 446,140 439,144 437,158 427,163 428,172 446,181 448,194 467,206 477,207 495,225"
    tol_zar = "493,272 508,277 515,283 532,290 534,303 538,308"; alb_o = "538,308 532,310 533,318 527,330 530,337 542,341 550,354 562,358"; val_o = "558,367 555,372 556,388 564,397 566,412 578,420 579,430 587,441"
    alb_z = "538,308 548,300 552,289 561,286 566,290 565,314 579,326"; alb_a = "579,326 573,333 564,345 562,358"; alp_z = "579,326 590,343 597,361 600,367"; val_d = "616,414 605,426 595,439 587,441"
    tol_s = "587,441 575,441 562,437 550,441 540,439 528,435 515,438 502,435 492,440 479,456 462,450 440,450 426,453 405,451 385,445 370,432 350,422 345,428 336,429"; tol_b = "336,429 328,417 312,406 310,390 317,380 314,362 309,350 310,332"
    bad_s = "147,456 165,454 182,440 200,438 222,438 240,432 265,433 278,440 290,440 302,443 315,441 325,434 336,429"
    mal_o = "344,580 344,567 355,545 365,524 380,524 389,519"; gra_n = "389,519 391,512 402,508 403,498 418,500 420,510 436,505 440,497 449,497 456,503 463,503 470,498 476,502 481,509"; alm_n = "481,509 502,510 517,527 526,535"
    mal_g = "389,519 396,522 402,540 415,550 418,565"; gra_a = "481,509 475,520 479,532 470,540 465,555 461,570"; den_s = "587,441 586,470 592,473"
    fr_nav = "545,128 556,137 554,146 582,154 592,150 594,157 588,162"; nav_ar = "588,162 583,169 566,178 565,192"; ar_con = "675,178 669,192 664,203 660,222"; fr_ar = "594,157 597,163 612,165 628,172 645,173 675,178"; fr_con = "675,178 676,170 690,173 702,177 716,182 735,178 755,177 770,163 782,163 798,172"
    R = {
     "fr": ("#fbfbfa", "545,127 556,125 561,95 581,0 834,0 834,145 812,151 " + inv(fr_con) + " " + inv(fr_ar) + " " + inv(fr_nav)),
     "leon": ("#dfeefa", "159,301 182,240 182,178 201,163 192,158 192,143 199,134 183,140 186,123 174,120 176,105 200,92 235,92 227,76 260,60 286,90 " + leon_nav + " " + inv(trozo(rojo2, "493,272", "495,225")) + " " + inv(rojo1)),
     "nav": ("#fbf7ea", "433,107 463,107 489,129 494,115 526,128 " + fr_nav + " " + nav_ar + " " + inv(trozo(rojo2, "495,225", "565,192")) + " " + inv(leon_nav)),
     "ar": ("#cfe3f6", "588,162 " + fr_ar + " " + ar_con + " " + inv(trozo(rojo2, "565,192", "660,222")) + " " + inv(nav_ar)),
     "con": ("#f3ebf9", fr_con + " 795,190 793,215 797,237 741,267 736,278 690,287 " + inv(trozo(rojo2, "660,222", "690,287")) + " " + inv(ar_con)),
     "zar": ("#8ecb6a", rojo2 + " 677,289 667,301 667,316 650,325 612,367 600,367 " + inv(alp_z) + " " + inv(alb_z) + " " + inv(tol_zar)),
     "alb": ("#d3e9df", alb_z + " " + alb_a + " " + inv(alb_o)), "alp": ("#e8ec9a", alp_z + " 558,367 " + inv(alb_a)),
     "val": ("url(#v)", "600,367 612,367 613,385 614,400 " + val_d + " " + inv(val_o)), "den": ("#8ecb6a", "616,414 622,427 637,442 618,452 600,462 592,473 586,470 " + inv(val_d)),
     "tol": ("#eaf0a2", trozo(rojo1, "310,332", "483,272") + " " + tol_zar + " " + alb_o + " " + val_o + " " + tol_s + " " + tol_b),
     "bad": ("#cfe9e0", trozo(rojo1, "159,301", "310,332") + " " + inv(tol_b) + " " + inv(bad_s) + " 144,445 149,430 147,412 131,415 131,395 120,394 128,380 134,345 147,345"),
     "sev": ("#d5df9a", bad_s + " " + inv(tol_s) + " " + den_s + " 586,480 586,498 579,504 586,515 549,515 545,528 " + inv(alm_n) + " " + inv(gra_n) + " " + inv(mal_o) + " 328,585 323,604 307,609 275,572 279,568 279,556 265,556 265,538 242,515 215,512 189,529 178,517 170,511 146,508 131,515 140,495 147,470"),
     "mal": ("#b9dfe2", mal_o + " " + mal_g + " 398,558 385,562 380,577 356,584"), "gra": ("#e3f1ea", gra_n + " " + gra_a + " 446,565 428,571 " + inv(mal_g)), "alm": ("#f3f3d3", alm_n + " 518,550 501,574 496,576 488,562 478,560 467,574 " + inv(gra_a))}
    b = "<defs>" + rayas("v", "#8ecb6a", "#274a2a", 9, True) + '</defs><rect width="1668" height="1318" fill="#8fa9dd"/>'
    b += "".join(forma(Polygon(P(s)), c, "#2b2f33", 3) for c, s in R.values())
    for s in (rojo1, rojo2): b += forma(LineString(P(s)), borde="#e0383a", w=11)
    for s_, x, y, n in (("Francia",705,77,54),("León",325,232,62),("(*)",334,303,48),("Navarra",503,171,32),("Aragón",616,191,30),("Condados|Catalanes",733,203,32),("Zaragoza",580,265,40),("Badajoz",253,390,42),("Toledo",414,375,44),("Sevilla",300,492,44)): b += t(x * K, y * K, s_, n, w=700)
    for s_, x, y in (("Granada",437,541),("Málaga",385,600),("Almería",498,596),("Albarracín",522,352),("Alpuente",530,384),("Valencia",643,394),("Denia",660,447),("Tudela",538,231),("Huesca",600,231),("Lérida",657,257),("Tortosa",640,308),("Medinaceli",500,290)): b += t(x * K, y * K, s_, 24, w=600, halo="#ffffffaa")
    b += t(745 * K, 388 * K, "Baleares", 42, w=700, halo="#dfe8fa") + t(390 * K, 293 * K, "1080", 30, "#d0262a", w=700, giro=-13)
    for x, y in ((579,244),(258,405),(415,348),(299,508),(417,525),(379,557),(488,555),(555,329),(579,354),(607,388)): b += punto(x * K, y * K, 6)
    guarda("an-2014-1b-historia-1", 1668, 1318, b)

# ---------- Castilla-La Mancha 2018: lugares centrales de Christaller
def christaller():
    w, X, Y = 230, 660, 640; v = w * math.sqrt(3) / 2; r = w / math.sqrt(3)
    hexa = lambda x, y, r_: Polygon([(x + r_ * math.sin(math.pi * k / 3), y - r_ * math.cos(math.pi * k / 3)) for k in range(6)])
    b = ""
    peq = [(-4, -1, 1, .5), (-3, -.75, 1.75, .5), (-2, -1, 1.5, .5), (0, 1, 2.5, .5), (1, .75, 2.25, .5), (2, 1, 1.5, .5)]
    C = [(a + i * s, j) for j, a, z, s in peq for i in range(round((z - a) / s) + 1)] + [(q, -1) for q in (-.75, .25, .75, 1.25, 1.75)]
    P = [(X + a * w, Y + j * v / 2) for a, j in C]
    b += "".join(forma(hexa(x, y, r / 2), borde="#555", w=1.3, extra='stroke-dasharray="3 3"') for x, y in P)
    grandes = [(x, f) for f, xs in ((-2, (-1, 0, 1)), (-1, (-1.5, -.5, .5, 1.5)), (0, (-2, -1, 0, 1, 2)), (1, (-1.5, -.5, .5, 1.5)), (2, (-1, 0, 1))) for x in xs]
    b += "".join(forma(hexa(X + a * w, Y + f * v, r), borde="#1b1b1b", w=2.6) for a, f in grandes + [(1, -1 - 0), (1.75, .5)][1:])
    b += forma(hexa(X + w, Y - v, r), borde="#1b1b1b", w=2.6)
    dianas = [(0, -2), (1.5, -1), (1.5, 1), (0, 2), (-1.5, 1), (-1.5, -1)]
    verde = lambda a, f: Polygon([(X + a * w + w * math.cos(math.pi * k / 3), Y + f * v + w * math.sin(math.pi * k / 3)) for k in range(6)])
    b += "".join(forma(verde(a, f), borde="#8cc21f", w=5) for a, f in dianas) + forma(Polygon([(X + a * w, Y + f * v) for a, f in dianas]), borde="#e30613", w=9)
    V = np.array([q for x, y in P for q in hexa(x, y, r / 2).exterior.coords])
    for x, y in ((665,442),(461,562),(668,548),(872,550),(356,610),(566,616),(774,604),(972,602),(150,722),(362,720),(566,715),(774,710),(976,715),(256,772),(466,772),(672,765),(873,765),(262,880),(466,872),(674,874),(873,880),(366,930),(772,926)):
        q = np.array([X + (x - 670) / 412 * w, Y + (y - 980) / 412 * 1.098 * w]); k = ((V - q) ** 2).sum(1).argmin(); b += punto(*V[k], 6)
    nodos = {(round(x, 1), round(y, 1)) for a, f in dianas for x, y in verde(a, f).exterior.coords}
    b += "".join(f'<circle cx="{x}" cy="{y}" r="15" fill="#fff" stroke="#111" stroke-width="5"/><circle cx="{x}" cy="{y}" r="4.500" fill="#8cc21f"/>' for x, y in nodos)
    b += "".join(f'<circle cx="{X + a * w}" cy="{Y + f * v}" r="25" fill="#fff" stroke="#8cc21f" stroke-width="9"/><circle cx="{X + a * w}" cy="{Y + f * v}" r="10" fill="#8cc21f"/>' for a, f in dianas)
    b += f'<circle cx="{X}" cy="{Y}" r="32" fill="#fff" stroke="#e30613" stroke-width="27"/><circle cx="{X}" cy="{Y}" r="10" fill="#e30613"/>'
    guarda("cm-2018-geografia-1", 1320, 1280, b)

# ---------- Castilla y León 2015: Yugoslavia, y Serbia y Montenegro
def merc(x0, y0, k):
    f = lambda lo, la: ((math.radians(lo)) * k - x0, y0 - math.log(math.tan(math.pi / 4 + math.radians(la) / 2)) * k)
    return f, lambda g: transform(lambda x, y, z=None: (np.radians(np.asarray(x)) * k - x0, y0 - np.log(np.tan(np.pi / 4 + np.radians(np.asarray(y)) / 2)) * k), g)
def marco(l, b, r, a, ancho):
    k = ancho / math.radians(r - l); y = lambda la: math.log(math.tan(math.pi / 4 + math.radians(la) / 2)) * k
    f, g = merc(math.radians(l) * k, y(a), k); return f, g, round(y(a) - y(b))
VOIV = ('Severno-Backi', 'Južno-Backi', 'Zapadno-Backi', 'Severno-Banatski', 'Srednje-Banatski', 'Južno-Banatski', 'Sremski')
def yugoslavia():
    PA = {q["properties"]["ADM0_A3"]: shape(q["geometry"]) for q in cargar("ne_10m_admin_0_countries") if q["properties"]["ADM0_A3"] in "SVN HRV BIH SRB KOS MNE MKD".split()}
    voi = unary_union([shape(q["geometry"]) for q in cargar("ne_10m_admin_1_states_provinces") if q["properties"]["adm0_a3"] == "SRB" and q["properties"]["name"] in VOIV])
    print("Voivodina", round(voi.area, 2))
    f, g, h = marco(13, 40.6, 23.3, 47.1, 1300); b = ""
    for p in PA.values(): b += forma(g(p.simplify(.004)), "#e9c27c")
    unido = unary_union([PA["SRB"].buffer(.002), PA["KOS"].buffer(.002)])
    dentro = lambda u, v: u.buffer(.004).intersection(v.boundary)
    for p in [PA[c] for c in ("SVN", "HRV", "BIH", "MNE", "MKD")] + [unido]: b += forma(g(p.simplify(.004)), borde="#5b6266", w=3)
    for u, v in ((PA["KOS"], PA["SRB"]), (voi, PA["SRB"].difference(voi))):
        b += forma(g(v.buffer(.006).intersection(u.boundary)), borde="#5b6266", w=3, extra='stroke-dasharray="7 7"')
    for n, lo, la in (("6", 14.8, 46.1), ("2", 16.6, 45.55), ("1", 17.8, 44.2), ("5b", 20.1, 45.45), ("5", 20.9, 43.95), ("4", 19.2, 42.8), ("5a", 20.9, 42.55), ("3", 21.6, 41.5)): x, y = f(lo, la); b += t(x, y + 14, n, 44, w=600)
    guarda("cl-2015-1-historia-2", 1300, h, b); return PA, voi
def serbia(PA, voi):
    l, s, r, n = 17.75, 41.68, 23.75, 46.35; f, g, h = marco(l, s, r, n, 1300); caja = box(l, s, r, n); b = f'<rect width="1300" height="{h}" fill="#8fd0ee"/>'
    col = {"HUN": "#b3a8d6", "HRV": "#b5d6a7", "BIH": "#b3a8d6", "ROU": "#b5d6a7", "BGR": "#b3a8d6", "MKD": "#b5d6a7", "ALB": "#b3a8d6"}
    for q in cargar("ne_10m_admin_0_countries"):
        c = q["properties"]["ADM0_A3"]
        if c in col: b += forma(g(shape(q["geometry"]).intersection(caja)), col[c], "#8b8f95", 1.5)
    sr = PA["SRB"]; b += forma(g(sr), "#f8b968") + forma(g(voi), "#fdf7cf") + forma(g(PA["KOS"]), "#fdf7cf") + forma(g(PA["MNE"]), "#fbf08a")
    vistos = set()
    for q in cargar("ne_10m_rivers_lake_centerlines"):
        u = shape(q["geometry"]) if q["geometry"] else None
        if u is not None and u.intersects(caja) and q["properties"]["scalerank"] <= 9: b += forma(g(u.intersection(caja)), borde="#4d9fd0", w=2.2); vistos.add(q["properties"]["name"])
    print(vistos)
    todo = unary_union([sr.buffer(.002), PA["KOS"].buffer(.002), PA["MNE"].buffer(.002)]); b += forma(g(todo), borde="#a32a1e", w=4) + forma(g(PA["MNE"].buffer(.004).intersection(sr.union(PA["KOS"]).boundary)), borde="#a32a1e", w=2)
    for u, v in ((PA["KOS"], sr), (voi, sr.difference(voi))): b += forma(g(v.buffer(.006).intersection(u.boundary)), borde="#333", w=2, extra='stroke-dasharray="9 5"')
    for q, e in ((18, ""), (20, ""), (22, "")): x = f(q, s)[0]; b += f'<path d="M{x:.0f} 0V{h}" stroke="#00000022"/>' + t(x, h - 10, f"{q}°", 19, "#444")
    for q in (42, 44, 46): y = f(l, q)[1]; b += f'<path d="M0 {y:.0f}H1300" stroke="#00000022"/>' + t(1290, y - 6, f"{q}°", 19, "#444", "end")
    for s_, lo, la, n_ in (("Hungría", 18.6, 46.16, 30), ("Croacia", 18.35, 45.45, 30), ("Bosnia y|Herzegovina", 18.5, 44.6, 30), ("Rumanía", 22.4, 45.3, 32), ("Bulgaria", 23.35, 43.4, 30), ("Macedonia", 21.9, 41.95, 30), ("Albania", 19.85, 41.95, 30)): b += t(*f(lo, la), s_, n_)
    b += t(*f(20.55, 43.93), "Serbia", 46, w=700) + t(*f(19.15, 42.93), "Montenegro", 36, w=700) + t(*f(19.6, 45.52), "Voivodina", 29, w=600) + t(*f(20.8, 42.52), "Kosovo", 29, w=600) + t(*f(18.25, 42.0), "Mar|Adriático", 28, "#1f5f86", it=True)
    for s_, lo, la, e, dx, dy in (("Subotica",19.67,46.1,"start",10,7),("Sombor",19.11,45.77,"start",10,7),("Novi Sad",19.84,45.25,"start",10,-6),("Ruma",19.82,45.01,"end",-10,-4),("Vršac",21.3,45.12,"end",-10,7),("Pančevo",20.64,44.87,"start",10,-3),("Belgrado",20.46,44.81,"start",-62,32),("Šabac",19.69,44.75,"start",10,8),("Smederevo",20.93,44.66,"start",10,10),("Valjevo",19.89,44.27,"start",10,7),("Bor",22.1,44.07,"start",10,7),("Negotin",22.53,44.23,"end",-10,7),("Zaječar",22.28,43.9,"end",-10,7),("Kraljevo",20.69,43.72,"start",10,7),("Kruševac",21.33,43.58,"end",-10,7),("Niš",21.9,43.32,"start",10,7),("Pirot",22.59,43.16,"end",-10,7),("Leskovac",21.95,43.0,"start",10,7),("Novi Pazar",20.51,43.14,"end",-10,3),("Mitrovica",20.87,42.89,"start",10,7),("Peć",20.29,42.66,"start",10,7),("Pristina",21.17,42.66,"start",10,7),("Prizren",20.74,42.21,"start",10,7),("Vranje",21.9,42.55,"start",10,7),("Podgorica",19.26,42.44,"end",-10,-6),("Sarajevo",18.41,43.86,"middle",0,30),("Skopie",21.43,42.0,"end",-12,7),("Sofía",23.32,42.7,"middle",0,30)):
        x, y = f(lo, la); b += punto(x, y, 7 if s_ in ("Belgrado", "Sarajevo", "Skopie", "Sofía") else 4.5) + t(x + dx, y + dy, s_, 24 if s_ in ("Belgrado", "Sarajevo", "Skopie", "Sofía") else 20, ancla=e, halo="#ffffff88")
    for s_, lo, la, g_ in (("Danubio", 18.98, 45.95, 78), ("Danubio", 23.0, 43.77, 0), ("Tisza", 20.17, 45.7, 80), ("Sava", 19.3, 44.92, 0), ("Drina", 19.28, 44.15, 70)): b += t(*f(lo, la), s_, 18, "#1f6f9f", it=True, giro=g_)
    x, y = f(22.55, 46.15); km = 75 / (111.32 * math.cos(math.radians(44))) * 1300 / (r - l); b += f'<path d="M{x:.0f} {y - 8:.0f}v8h{km:.0f}v-8" fill="none" stroke="#222" stroke-width="2"/>' + t(x + km / 2, y - 12, "75 km", 19)
    guarda("cl-2015-1-historia-3", 1300, h, b)

# ---------- Castilla y León 2015: los Balcanes, 1878-1908. Costas de Natural Earth ajustadas a la copia; fronteras, calcadas
def balcanes():
    K = 2.9; S = 2.139
    G = [(243,42,16.37,48.21),(361,110,19.04,47.5),(437,298,20.46,44.82),(720,311,26.1,44.43),(903,156,30.72,46.48),(319,347,18.41,43.86),(576,438,23.32,42.7),(733,502,26.56,41.68),(860,540,28.98,41.01),(778,745,27.14,38.42),(603,782,23.73,37.98),(116,566,14.25,40.85),(1085,262,33.75,44.39),(850,873,28.23,36.45),(570,893,22.48,36.39),(332,655,18.52,40.14),(115,287,13.9,44.77),(1196,880,34.59,35.69)]
    A = lambda lo, la: np.stack([np.ones_like(lo), lo, la, lo * la, lo ** 2, la ** 2], -1)
    G = np.array(G, float); lo, la = (G[:, 2] - 22) / 10, (G[:, 3] - 42) / 10; c, *_ = np.linalg.lstsq(A(lo, la), G[:, :2] / S, rcond=None)
    print("desajuste px", np.abs(A(lo, la) @ c - G[:, :2] / S).max(0).round(1), np.abs(A(lo, la) @ c - G[:, :2] / S).mean(0).round(1))
    def pr(x, y, z=None): q = A((np.asarray(x) - 22) / 10, (np.asarray(y) - 42) / 10) @ c; return q[:, 0] * K, q[:, 1] * K
    zona = box(8, 33.5, 40, 51); tierra = transform(pr, unary_union([shape(q["geometry"]).intersection(zona) for q in cargar("ne_10m_land")]).segmentize(.2).simplify(.008))
    W, H = 561 * K, 462 * K; hoja = box(0, 0, W, H); tierra = tierra.buffer(0).intersection(hoja)
    L = lambda s: [(float(a) * K, float(b) * K) for a, b in (q.split(",") for q in s.split())]
    def suave(p, cerrado=True):
        for _ in range(2):
            q = []; n = len(p)
            for i in range(n if cerrado else n - 1): a, b_ = p[i], p[(i + 1) % n]; q += [(a[0] * .78 + b_[0] * .22, a[1] * .78 + b_[1] * .22), (a[0] * .22 + b_[0] * .78, a[1] * .22 + b_[1] * .78)]
            p = q if cerrado else [p[0]] + q + [p[-1]]
        return p
    Z = lambda s: Polygon(suave(L(s))).buffer(0).intersection(tierra)
    bos = "100,127 100,121 105,119 110,127 116,126 124,121 128,126 138,126 142,130 148,126 152,129 160,129 165,134 176,135 177,150 185,154 184,160 177,163 174,167 172,175 170,183 172,191 163,189 160,196 158,205 156,213 147,207 135,198 124,186 117,172 112,160 108,145 103,133"
    ser = "176,135 180,132 186,136 191,141 198,142 204,137 208,137 213,142 220,138 226,136 233,142 240,142 243,147 248,141 254,145 250,152 257,157 258,163 248,167 245,170 248,178 251,187 260,193 258,196 250,200 247,208 245,216 234,216 230,210 226,202 220,193 212,190 205,186 198,182 190,175 183,168 180,163 184,160 185,154 177,150"
    ser78 = "204,187 210,182 213,176 226,175 240,173 247,173 251,187 260,193 258,196 250,200 247,208 245,216 234,216 230,210 226,202 220,193 212,190"
    nov = "177,163 180,163 183,168 190,175 198,182 211,183 207,189 200,192 192,198 191,206 184,201 178,197 172,191 170,183 172,173 174,167"
    mon = "163,189 172,191 178,197 184,201 191,206 181,209 180,218 176,228 180,238 175,246 166,236 160,222 150,214 158,205 160,196"
    rum = "248,141 249,133 251,125 258,121 264,120 269,123 271,115 278,118 283,114 303,113 313,120 319,115 323,119 332,113 334,105 331,92 326,84 323,73 316,62 310,55 302,50 293,48 296,42 303,38 309,40 314,36 317,40 324,38 322,30 323,18 334,16 341,20 345,31 352,41 359,52 365,56 369,66 369,85 371,101 376,110 384,112 388,109 395,105 401,105 410,109 425,112 425,135 405,161 395,161 386,160 373,158 366,154 352,153 345,156 334,159 326,168 318,172 300,171 290,173 275,171 260,170 259,163 257,157 250,152 254,145"
    bul = "260,170 275,171 290,173 300,171 318,172 326,168 334,159 345,156 352,153 366,154 373,158 386,160 395,161 410,165 400,213 372,214 358,219 350,229 343,230 340,227 334,237 328,241 322,235 308,235 302,240 300,232 297,231 293,240 288,235 280,236 279,226 275,225 268,229 258,232 250,231 245,226 247,219 245,216 247,208 250,200 258,196 260,193 251,187 248,178 245,170 248,167 258,163"
    gre = "211,327 215,316 219,308 226,306 234,308 241,312 247,308 247,300 253,294 268,300 290,318 318,345 335,370 345,395 345,432 262,436 200,430 165,400 165,320 176,298 190,299 200,318"
    tes = "211,327 215,316 219,308 226,306 234,308 241,312 247,308 247,300 253,294 265,300 275,321 262,322 250,329 243,331 236,325 228,324 221,329 213,328"
    ah = Polygon(L("0,0 325,0 327,10 330,17 348,45 345,125 262,132 256,152 220,160 160,180 158,213 145,222 90,207 70,172 44,145 42,97 42,68 20,65 8,58 0,58")).buffer(0).intersection(tierra)
    rus = Polygon(L("325,0 561,0 561,150 440,150 425,130 380,122 365,101 369,85 369,66 352,41 341,20 334,16 330,17 327,10")).buffer(0).intersection(tierra)
    ita = Polygon(L("0,58 8,58 20,65 42,68 42,97 44,145 70,172 90,207 145,222 175,290 175,330 120,462 0,462")).intersection(tierra); chi = box(495 * K, 395 * K, W, H).intersection(tierra)
    chi = unary_union([q for q in getattr(chi, "geoms", [chi]) if q.bounds[1] > 405 * K])
    b = "<defs>" + rayas("bo", "#d9bfe0", "#9a7fa8") + rayas("se", "#9c5068", "#6a2f45") + rayas("no", "#f9dcd3", "#d8a79a") + rayas("mo", "#d99a50", "#a86a28") + rayas("te", "#f4f2be", "#b9b67a") + f'<clipPath id="h"><rect width="{W:.0f}" height="{H:.0f}"/></clipPath></defs><g clip-path="url(#h)"><rect width="{W:.0f}" height="{H:.0f}" fill="#cbe6f5"/>'
    ln = dict(borde="#4f4f52", w=2.4)
    b += forma(tierra, "#fbc85a", "#7fa9bf", 1.3)
    for g_, co in ((ita, "#c9bb9d"), (ah, "#d9bfe0"), (rus, "#fbe9c4")): b += forma(g_.buffer(.8), co, **ln)
    for s_, co in ((bul, "#b3a0d6"), (rum, "#93ad95"), (bos, "url(#bo)"), (nov, "url(#no)"), (ser, "#9c5068"), (mon, "url(#mo)"), (gre, "#f4f2be")): b += forma(Z(s_), co, **(ln if s_ != gre else dict(borde="#8d8b5c", w=1.6)))
    b += forma(Z(ser78), "url(#se)") + forma(Z(tes), "url(#te)", "#8d8b5c", 1.8) + forma(chi, "url(#mo)", "#8a5a22", 1.5)
    for q in cargar("ne_10m_rivers_lake_centerlines"):
        u = shape(q["geometry"]) if q["geometry"] else None
        if u is not None and q["properties"]["scalerank"] <= 6 and u.intersects(zona): b += forma(transform(pr, u.intersection(zona)).intersection(tierra), borde="#7db6d6", w=1.6)
    b += forma(tierra, borde="#5f93ad", w=1.5)
    rl = lambda s_: forma(LineString(suave(L(s_), False)), borde="#e0431f", w=4.5)
    b += forma(LineString(suave(L("280,236 281,225 284,213 290,206 300,202 312,200 318,202 330,199 343,197 355,192 366,194 378,193"), False)), borde="#6f5f96", w=2.2)
    b += rl("244,177 243,190 238,194 233,200 229,212 229,220 222,228 218,233 209,238 206,244 202,250 204,258 201,265 200,277 203,284 212,285 219,288 225,283 230,275 240,274 252,273 262,271 272,272 280,268 290,270 298,265 307,264 310,258 300,252 293,247 292,241 297,231") + rl("380,227 368,229 357,232 355,240 350,246 345,244 346,236 352,230") + rl("350,153 360,152 368,147 380,142 388,142")
    T = lambda x, y, s_, n=30, **k: t(x / S * K, y / S * K, s_, n, **k); az = dict(c="#23648c", it=True)
    b += T(350,68,"IMPERIO",30,esp=9,w=600)+T(355,184,"AUSTRO-HÚNGARO",30,esp=7,w=600)+T(610,194,"TRANSILVANIA",26)+T(193,221,"CROACIA",25)+T(128,250,"ISTRIA",22)+T(190,364,"DALMACIA",22,halo="#ffffff99")+T(303,314,"BOSNIA",25,halo="#ffffffaa",w=600)+T(306,380,"(HERZEGOVINA)",23,halo="#ffffffaa",w=600)+T(462,354,"SERBIA|(1878)",27,c="#fff",w=700,esp=2)+T(424,414,"NOVI PAZAR",21,halo="#ffffffcc")+T(318,474,"MONTENEGRO",24,halo="#ffffffcc")
    b += T(712,284,"RUMANÍA|(1878)",29,w=700,esp=3)+T(577,300,"VALAQUIA",22)+T(718,155,"MOLDAVIA",25,giro=72)+T(798,120,"BESARABIA",25,giro=55)+T(813,283,"DOBRUJA",19,giro=-68)+T(960,50,"IMPERIO RUSO",30,esp=6,w=600)+T(1085,198,"CRIMEA",25)
    b += T(680,414,"BULGARIA",32,w=700,esp=8)+T(706,459,"RUMELIA ORIENTAL|(1885)",21)+T(540,540,"MACEDONIA",25)+T(672,537,"TRACIA",25)+T(403,580,"ALBANIA",25,giro=72)+T(466,641,"EPIRO",25)+T(508,686,"TESALIA",20,halo="#ffffffcc")+T(526,806,"GRECIA",28,w=700)+T(200,581,"ITALIA",29,w=600,esp=3)+T(1060,611,"ANATOLIA",26)
    b += T(600,590,"IMPERIO",29,w=700,esp=18,halo="#fbc85a") + T(935,715,"OTOMANO",34,w=700,esp=22)
    b += T(1045,336,"MAR NEGRO",32,esp=10,**az)+T(1165,108,"MAR|DE AZOV",22,**az)+T(210,432,"MAR",26,esp=4,**az)+T(300,524,"ADRIÁTICO",25,esp=4,**az)+T(330,600,"Estrecho de Otranto",21,giro=55,**az)+T(677,690,"MAR|EGEO",24,esp=3,**az)+T(425,810,"I. Jónicas",21,giro=62,**az)+T(480,940,"MAR JÓNICO",26,esp=4,**az)+T(840,578,"MÁRMARA",19,giro=-10,**az)+T(660,896,"I. Cícladas",21,**az)+T(752,858,"Dodecaneso",21,giro=48,**az)+T(868,920,"Rodas",21,**az)+T(1130,902,"Chipre",23,halo="#cbe6f5",**az)+T(708,958,"Creta (Grecia, 1908)",22,halo="#cbe6f5",**az)
    for n, x, y, e, dx, dy in (("Viena",243,42,"end",-12,18),("Budapest",361,110,"end",-12,7),("Belgrado",437,298,"start",8,24),("Bucarest",720,311,"end",-12,22),("Odesa",903,156,"start",4,-12),("Sarajevo",319,347,"end",-12,7),("Sofía",576,438,"middle",-8,28),("Adrianópolis",733,502,"start",12,8),("Estambul",860,540,"end",-12,-8),("Esmirna",778,745,"start",12,8),("Atenas",603,782,"end",-10,-10),("Nápoles",116,566,"start",-4,-12)):
        X, Y = x / S * K, y / S * K; b += punto(X, Y, 6) + t(X + dx, Y + dy, n, 21, ancla=e, c="#fff" if n == "Belgrado" else "#1b2926", halo="" if n == "Belgrado" else "#ffffff88")
    x, y, dh = 0, 680 / S * K, 47; b += f'<rect x="-2" y="{y:.0f}" width="520" height="{H - y + 4:.0f}" fill="#fff" stroke="#777" stroke-width="1.5"/>'
    for i, (co, s_) in enumerate(((None, "Límites de Bulgaria, tratado de San Stefano"), ("url(#te)", "Adquisiciones de Grecia en 1878"), ("#93ad95", "Adquisiciones de Rumanía en 1878"), ("url(#mo)", "Protectorado del Reino Unido en 1878"), ("url(#se)", "Adquisiciones de Serbia en 1878"), ("url(#bo)", "Administración austriaca desde 1878"), ("url(#no)", "Ocupado por Austria en 1878|y devuelto a Turquía en 1908"))):
        Y = y + 14 + i * dh; b += (f'<rect x="18" y="{Y:.0f}" width="54" height="30" fill="{co}" stroke="#555"/>' if co else f'<path d="M18 {Y + 16:.0f}h54" stroke="#e0431f" stroke-width="4.500"/>') + t(86, Y + (22 if "|" not in s_ else 14), s_, 19.5, ancla="start")
    guarda("cl-2015-1-historia-1", round(W), round(H), b + "</g>" + f'<rect x="1" y="1" width="{W - 2:.0f}" height="{H - 2:.0f}" fill="none" stroke="#777" stroke-width="2"/>')

if __name__ == "__main__":
    hispania(); taifas(); christaller(); PA, voi = yugoslavia(); serbia(PA, voi); balcanes(); dibuja_todo()
