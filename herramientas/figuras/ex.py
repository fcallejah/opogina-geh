# Mapas de examen redibujados por OPÓgina
from region import *; import t19,random,sys; from shapely.geometry import Point
import comun
OUT='/tmp/f/ex/'; import os; os.makedirs(OUT,exist_ok=True)
def guarda(n,w,h,cuerpo,titulo): open(OUT+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="Inter,Arial,sans-serif"><rect width="{w}" height="{h}" fill="#fff"/>{cuerpo}</svg>'); print(n,w,h)
# ---------- África
IC={'C':('Construcción','<path d="M-7 8v-16h14v16zM-3 -4h2M2 -4h2M-3 1h2M2 1h2" fill="#c0392b" stroke="#fff" stroke-width="1.6"/>'),
'P':('Petróleo','<path d="M-6 9L-1.5 -9h3L6 9M-4 2h8M-5 6h10M-3 -3h6" fill="none" stroke="#222" stroke-width="1.8"/>'),
'R':('Refinería','<path d="M-7 8v-13h4v13zM-1.500 8v-15h4v15zM4 8v-10h4v10z" fill="#5f97c9"/>'),
'M':('Minería','<path d="M-7 7L6 -6M7 7L-6 -6M-8 -3L-3 -8M8 -3L3 -8" fill="none" stroke="#222" stroke-width="2.2"/>'),
'B':('Bosques','<path d="M0 -10L6 5h-4.500v4h-3v-4H-6z" fill="#2f7d46"/>'),
'T':('Textil','<path d="M-8 -5l4 -3h8l4 3 -2 4 -2 -1v10h-8v-10l-2 1z" fill="#e0a92e" stroke="#94700f"/>'),
'I':('Industria','<path d="M-8 8v-9l5 3v-3l5 3v-10h4v16z" fill="#8a7f76"/>'),
'L':('Telecomunicaciones','<path d="M-7 -2a8 8 0 0 0 9 9zM-2.500 2.500L4 -4M2 -8a6 6 0 0 1 6 6" fill="none" stroke="#222" stroke-width="2"/>'),
'$':('Comercio','<text y="7" font-size="20" font-weight="700" text-anchor="middle" fill="#7b1f7b">$</text>'),
'A':('Agricultura y pesca','<path d="M0 9V-3M0 -3q-7 0 -7 -6q7 0 7 6q7 0 7 -6q-7 0 -7 6M0 4q-5 0 -6 -5M0 4q5 0 6 -5" fill="none" stroke="#5c8a1f" stroke-width="2"/>')}
def ic(x,y,k): return f'<g transform="translate({x:.1f} {y:.1f})"><circle r="15" fill="#fff" stroke="#444" stroke-width="1.4"/>{IC[k][1]}</g>'
def africa():
    s=Reg(17,2,8100,1.03); G={**dict.fromkeys('NGA ZAF'.split(),0),**dict.fromkeys('DZA SDN COD AGO MDG'.split(),1),**dict.fromkeys('SEN GHA CMR GNQ GAB COG ETH ZMB ZWE MOZ'.split(),2),**dict.fromkeys('LBY EGY NER TCD LBR CIV UGA KEN TZA'.split(),3)}; co=['#8f4a3a','#e2673f','#ee9a2e','#f6cf57','#fdf6c4']; h=s.h
    af={iso(p) for p,g in P50() if p['CONTINENT']=='Africa'}
    b=rect(0,0,1000,h,'#dceaf1')+s.paises(lambda p:co[G.get(iso(p),4)] if iso(p) in af else '#e4e2da','#7a6f5a',.9)
    Q=[(-7,33.2,'Marruecos','C'),(3,29,'Argelia','CPR'),(9.6,35.2,'','C'),(17.5,28.4,'Libia','P'),(29.5,28.2,'Egipto','CPL'),(-10.5,21.5,'Mauritania','P'),(-1.5,19.5,'Malí','MP'),(9,19,'Níger','PCMT'),(18.5,16.6,'Chad','PT'),(30,17,'Sudán','PC'),(-14.8,15,'Senegal','MR'),(-11,11.4,'Guinea','MC'),(8,11.6,'Nigeria','PRIC$'),(-6.6,8.2,'Costa de|Marfil','T'),(-.6,8.9,'Ghana','T'),(12.8,6.6,'Camerún','BCT$'),(39.4,9.6,'Etiopía','CPL'),(4.2,-1.6,'Gabón','CPB'),(15.4,.6,'Congo','PB$'),(24,.4,'R. D. del Congo','CPLM'),(37.6,1.8,'Kenia','MPAI'),(35,-5,'Tanzania','LA'),(17.5,-11.2,'Angola','CPI'),(26.5,-13.2,'Zambia','CM$'),(29.8,-18.5,'Zimbabue','CA'),(38.2,-14.6,'Mozambique','MCB'),(46.8,-19.6,'Madagascar','P'),(23.6,-30.6,'Sudáfrica','LI$')]
    for lo,la,n,t in Q:
        x,y=s.f(lo,la); w=31; fil=[t] if len(t)<4 else [t[:3],t[3:]] if len(t)==5 else [t[:2],t[2:]]
        if n=='Marruecos': x+=0
        for j,q in enumerate(fil): b+=''.join(ic(x+(i-(len(q)-1)/2)*w,y+j*w,k) for i,k in enumerate(q))
        b+=''.join(tx(x,y+31+(len(fil)-1)*w+i*17,l,17,'#222','middle',700,halo) for i,l in enumerate(n.split('|'))) if n else ''
    b+=tx(*s.f(12.2,37.9),'Túnez',16,'#222','middle',700,halo)+s.rot(46.5,5.6,'Somalia',17,'#222')+s.rot(17.3,-22.6,'Namibia',17,'#222')+s.rot(24,-22,'Botsuana',17,'#222')+s.rot(20.8,6.6,'R. Centroafricana',16,'#222')+s.rot(-13,25,'Sáhara Occ.',15,'#222')+s.rot(-12,-10,'Océano|Atlántico',24,'#2b6cb0')+s.rot(47.5,-7,'Océano|Índico',20,'#2b6cb0')
    y=h+34; b+=tx(20,y,'Población china en cada país',22,V,w=700)
    for i,(c,t) in enumerate(zip(co,['Más de 50 000','De 10 001 a 50 000','De 3 000 a 10 000','De 2 000 a 3 000','Menos de 2 000'])): b+=rect(20,y+16+i*34,40,25,c,' stroke="#777"')+tx(72,y+36+i*34,t,20)
    b+=tx(400,y,'Principales actividades',22,V,w=700)
    for i,(k,(t,_)) in enumerate(IC.items()): b+=ic(418+(i//5)*300,y+30+(i%5)*34,k)+tx(444+(i//5)*300,y+37+(i%5)*34,t,20)
    guarda('ga-2019-a-geografia-1',1000,h+228,b,'')
# ---------- España
L0,B0,L1,B1=-9.7,35.0,4.6,44.1; KX=math.cos(math.radians(40)); S=1000/((L1-L0)*KX); HE=(B1-B0)*S; f=lambda lo,la:((lo-L0)*KX*S,(B1-la)*S); fc=lambda lo,la:(20+(lo+18.3)*KX*S*.8,HE-140+(29.4-la)*S*.8)
def base(tierra='#fff',otro='#d5d8d3',mar='#eef2f2',lin='#8a8a8a',can=True):
    o,_=t19.provincias(); b=rect(0,0,1000,HE,mar)
    for p,g in P50():
        if p['ADM0_A3'] in('PRT','FRA','MAR','DZA','AND'):
            for q in getattr(g.intersection(box(L0,B0,L1,B1)),'geoms',[g.intersection(box(L0,B0,L1,B1))]):
                if q.geom_type=='Polygon': b+=f'<path d="{camino({"type":"Polygon","coordinates":[q.exterior.coords]},f)}" fill="{otro}" stroke="#555"/>'
    if can: b+=rect(8,HE-152,285,146,mar,' stroke="#445" stroke-width="1.5"')
    u=[]
    for n,g,_ in o:
        ca=any(z in n for z in('Palmas','Tenerife'))
        if ca and not can: continue
        if not ca: u.append(g)
        s=g.simplify(.008); b+=f'<path d="{"".join(camino({"type":"Polygon","coordinates":[p.exterior.coords]},fc if ca else f) for p in getattr(s,"geoms",[s]) if p.area>.0006)}" fill="{tierra}" stroke="{lin}" stroke-width=".9"/>'
    return b,unary_union([g.buffer(.004) for g in u]),{n:g for n,g,_ in o}
def esparce(z,paso,forma,seed=3):
    """símbolos en malla con un pequeño desorden dentro del polígono"""
    random.seed(seed); b=''; x0,y0,x1,y1=z.bounds; y=y0+paso*.4; i=0
    while y<y1:
        x=x0+paso*(.6 if i%2 else 0)
        while x<x1:
            q=Point(x+random.uniform(-.12,.12)*paso,y+random.uniform(-.12,.12)*paso)
            if z.contains(q): X,Y=f(q.x,q.y); b+=forma(X,Y)
            x+=paso*1.25
        y+=paso; i+=1
    return b
L=lambda *q,c,w=8,x='':linea([f(*p) for p in q],c,w,x)
def industria():
    b,E,P=base(); Pz=lambda *n:unary_union([g for k_,g in P.items() if any(a in k_ for a in n)]); pt=lambda X,Y:f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="5.500" fill="#d92525"/>'; ro=lambda X,Y:f'<path d="M{X:.1f} {Y-9:.1f}l9 9l-9 9l-9 -9z" fill="#777"/>'
    b+=esparce(Pz('Valladolid','Palencia','Burgos').buffer(-.18),.3,pt)+esparce(Pz('Zaragoza').buffer(-.2),.3,pt,5)+esparce(Pz('Sevilla','Córdoba','Málaga','Jaén').buffer(-.16),.33,pt)
    b+=esparce(Pz('Cáceres','Badajoz','Toledo','Cuenca','Albacete').buffer(-.16),.46,ro)
    for lo,la in((2.6,39.6),(3.1,39.7),(1.4,39)): b+=ro(*f(lo,la))
    for lo,la in((-16.6,28.25),(-15.6,27.95),(-14,28.35),(-13.65,29.03)): b+=ro(*fc(lo,la))
    g='#b9a9a4'; m='#b8622c'
    b+=L((-2.93,43.2),(-2.6,42.6),(-1.7,42.15),(-.88,41.65),(0,41.15),(.6,40.8),c=g)+L((3.05,42.2),(2.15,41.4),(1.2,41.1),(.6,40.8),(-.05,39.95),(-.35,39.45),(-.3,38.8),(-.6,38.2),(-1.2,37.65),c=g)
    b+=L((-6.6,43.52),(-5.3,43.45),(-4.6,43.3),(-3.4,43.33),c=m)+L((-2.4,43.38),(-1.8,43.3),(-2.2,42.95),(-2.8,42.78),(-3.2,43.1),c=m)+L((-6.95,37.25),(-6.4,36.95),(-6.25,36.55),(-5.5,36.1),c=m)
    for lo,la in((-8.1,43.45),(-6.6,42.6),(-4.1,38.72)): X,Y=f(lo,la); b+=f'<path d="M{X-13:.1f} {Y+14:.1f}h26l-13 -30z" fill="{m}"/>'
    b+='<defs><marker id="q" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>'+L((-3.4,40.5),(-2.2,40.85),c='#111',w=7,x=' marker-end="url(#q)"')+L((-3.75,40.1),(-3.95,39.2),c='#111',w=7,x=' marker-end="url(#q)"')
    for lo,la,c in((-3.7,40.42,'#7ccf57'),(2.15,41.4,'#7ccf57'),(-2.93,43.26,'#fff')): X,Y=f(lo,la); b+=f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="17" fill="{c}" stroke="{g}" stroke-width="11"/><circle cx="{X:.1f}" cy="{Y:.1f}" r="11.500" fill="none" stroke="#777"/>'
    guarda('mc-2018-geografia-1',1000,round(HE),b,'')
def agrario():
    b,E,P=base('#fff','#fff','#fff'); Pz=lambda *n:unary_union([g for k_,g in P.items() if any(a in k_ for a in n)]); pol=lambda *q:Polygon(q)
    oce=E.intersection(unary_union([Pz('Coruña','Lugo','Pontevedra','Asturias','Cantabria','Bizkaia','Gipuzkoa'),pol((-8.9,42.3),(-7.6,42.25),(-7.1,42.4),(-6.9,42.9),(-9,43)),pol((-3,43.2),(-3,42.75),(-1.2,42.8),(-1.2,43.4),(-3,43.4))]))
    mon=E.intersection(unary_union([LineString(q).buffer(r) for q,r in (([(-6.9,42.2),(-6.4,42.5),(-5.9,43.05),(-4.8,43.05),(-3.9,43.0)],.13),([(-1.2,42.95),(0,42.72),(1,42.6),(2,42.4),(3.1,42.45)],.14),([(1.9,42.3),(2.1,42.05)],.08),([(-6.5,40.35),(-5.8,40.3),(-5.1,40.3)],.09),([(-4.6,40.6),(-3.5,41.2)],.11),([(-3.1,42.15),(-2.6,41.95)],.09),([(-2.1,40.6),(-1.5,40.35)],.1),([(-3.6,37.05),(-2.9,37.1)],.09),([(-5.4,36.6),(-5.2,36.75)],.12))])).difference(oce)
    lit=E.intersection(unary_union([pol((3.5,42.4),(2.6,42.1),(1.2,41.5),(.4,41.05),(-.3,40),(-.75,39.4),(-1,38.6),(-1.6,37.9),(-2.4,37.1),(-3.6,36.98),(-4.6,37),(-3.7,37.8),(-3.6,38.05),(-4.9,38.0),(-6,37.75),(-7.6,37.7),(-7.6,36),(5,35.5),(5,42.4))])).difference(unary_union([oce,mon]))
    con=E.difference(unary_union([oce,mon,lit]))
    pa=lambda g,rell:f'<path d="{"".join(camino({"type":"Polygon","coordinates":[p.exterior.coords]+[i.coords for i in p.interiors]},f) for p in getattr(g.simplify(.008),"geoms",[g.simplify(.008)]) if p.geom_type=="Polygon" and p.area>.002)}" fill="{rell}" fill-rule="evenodd" stroke="#333" stroke-width="1"/>'
    b+='<defs><pattern id="h" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><path d="M0 4.500h9" stroke="#444" stroke-width="2"/></pattern><pattern id="v" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><path d="M4.500 0v9" stroke="#444" stroke-width="2"/></pattern></defs>'+pa(con,'url(#h)')+pa(lit,'url(#v)')+pa(oce,'#a3a09d')+pa(mon,'#4c4846')
    for n in('Palmas','Tenerife'):
        g=Pz(n).simplify(.008); b+=f'<path d="{"".join(camino({"type":"Polygon","coordinates":[p.exterior.coords]},fc) for p in g.geoms if p.area>.0006)}" fill="#c9cbc7" stroke="#333"/>'
    b+=rect(8,8,285,66,'#fff',' stroke="#445"')+tx(20,36,'PAISAJES AGRARIOS',22,'#111',w=700)+tx(20,62,'DE ESPAÑA',22,'#111',w=700); guarda('mc-2018-geografia-2',1000,round(HE),b,'')
CI=dict(l.split(':') for l in '''A Coruña:-8.41,43.36;Santiago:-8.54,42.88;Vigo:-8.72,42.24;Pontevedra:-8.64,42.43;Ourense:-7.86,42.34;Lugo:-7.55,43.01;Zamora:-5.75,41.5;León:-5.57,42.6;Oviedo:-5.85,43.36;Gijón:-5.66,43.54;Palencia:-4.53,42.01;Valladolid:-4.72,41.65;Santander:-3.81,43.46;Burgos:-3.7,42.35;Bilbao:-2.93,43.26;San Sebastián:-1.98,43.32;Vitoria:-2.67,42.85;Pamplona:-1.64,42.81;Logroño:-2.45,42.46;Zaragoza:-.88,41.65;Huesca:-.41,42.14;Lleida:.62,41.61;Tarragona:1.25,41.12;Barcelona:2.17,41.39;Girona:2.82,41.98;Figueres:2.96,42.27;Segovia:-4.12,40.95;Salamanca:-5.66,40.97;Ávila:-4.7,40.66;Madrid:-3.7,40.42;Guadalajara:-3.17,40.63;Toledo:-4.03,39.86;Cuenca:-2.13,40.07;Teruel:-1.1,40.35;Castelló:-.04,39.99;València:-.38,39.47;Albacete:-1.86,38.99;Alicante:-.48,38.35;Murcia:-1.13,37.98;Cartagena:-.98,37.6;Ciudad Real:-3.93,38.99;Cáceres:-6.37,39.47;Mérida:-6.34,38.92;Badajoz:-6.97,38.88;Córdoba:-4.78,37.88;Sevilla:-5.98,37.39;Huelva:-6.95,37.26;Cádiz:-6.29,36.53;Jaén:-3.79,37.77;Granada:-3.6,37.18;Antequera:-4.56,37.02;Málaga:-4.42,36.72;Almería:-2.46,36.84;Algeciras:-5.45,36.13'''.split(';')); CI={k.strip():tuple(map(float,v.split(','))) for k,v in CI.items()}
def tren():
    b,E,P=base('#f3efe6','#e2e2dc','#e6eff4','#d5cfc0',can=False); q=lambda t,c,w:''.join(L(*[CI[n.strip()] for n in l.split('-')],c=c,w=w) for l in t.split(';'))
    b+=q('A Coruña-Lugo-León-Palencia;Vigo-Ourense-Zamora-Madrid;Santiago-Pontevedra-Vigo;León-Oviedo-Gijón;Palencia-Santander;Valladolid-Burgos-Vitoria-San Sebastián;Burgos-Bilbao;Zaragoza-Logroño-Bilbao;Zaragoza-Pamplona-Vitoria;Madrid-Ávila-Salamanca;Barcelona-Tarragona-Castelló-València-Alicante-Murcia-Cartagena;Albacete-Murcia;Madrid-Cáceres-Mérida-Badajoz;Ciudad Real-Mérida;Sevilla-Huelva;Sevilla-Cádiz;Madrid-Jaén;Antequera-Granada;Antequera-Algeciras;Madrid-Almería;Zaragoza-Teruel-València;Ourense-León','#55606a',3)
    b+=q('A Coruña-Santiago-Ourense;Madrid-Segovia-Valladolid-Palencia-León;Madrid-Guadalajara-Zaragoza-Lleida-Tarragona-Barcelona-Girona-Figueres;Zaragoza-Huesca;Madrid-Cuenca-València;Cuenca-Albacete-Alicante;Madrid-Toledo;Madrid-Ciudad Real-Córdoba-Sevilla;Córdoba-Antequera-Málaga','#d62828',7)
    PO={'Pontevedra':(10,-4,'start'),'Vigo':(8,22,'start'),'Figueres':(4,-12,'end'),'Girona':(-11,8,'end'),'Tarragona':(6,22,'start'),'Barcelona':(4,24,'start'),'Mérida':(2,24,'start'),'Badajoz':(4,-12,'start'),'Madrid':(-2,34,'end'),'Guadalajara':(4,-11,'end'),'Gijón':(10,2,'start'),'Oviedo':(-10,10,'end'),'Bilbao':(2,-10,'middle'),'Vitoria':(10,16,'start'),'Pamplona':(10,4,'start'),'Lleida':(-4,-12,'middle'),'Santander':(-9,16,'end'),'Santiago':(11,4,'start'),'Jaén':(10,14,'start')}
    for n in 'A Coruña;Huelva;Cádiz;Zamora;Segovia;Ávila;Salamanca;Toledo;Ciudad Real'.split(';'): PO.setdefault(n,(-11,6,'end'))
    PO['A Coruña']=(11,-4,'start')
    for n,p in CI.items(): X,Y=f(*p); dx,dy,al=PO.get(n,(11,6,'start')); b+=f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="{9 if n=="Madrid" else 5}" fill="#fff" stroke="#222" stroke-width="2.200"/>'+tx(X+dx,Y+dy,n,21 if n=='Madrid' else 16.5,'#222',al,700 if n=='Madrid' else 500,halo)
    y=HE+20; b+=linea([(20,y+10),(80,y+10)],'#d62828',7)+tx(92,y+17,'Alta velocidad (AVE, Avant)',21)+linea([(500,y+10),(560,y+10)],'#55606a',3)+tx(572,y+17,'Larga distancia por vía convencional o mixta',20); guarda('ex-2018-1b-geografia-1',1000,round(HE+50),b,'')
# ---------- Roma
def roma():
    s=Reg(16,41,5000,.72,dy=60); tie=unary_union([g for p,g in P50()]); pol=lambda *q:Polygon(q)
    # contorno del Imperio hacia 300: Muro de Adriano, Rin, Danubio, Éufrates y borde del desierto
    IMP=pol((-12,48.3),(-6.4,49.8),(-5.6,52),(-5.2,54.9),(-3,55),(-1.2,55.1),(2.5,53),(4.3,52.2),(6,51.9),(7,50.9),(7.6,50.3),(8.3,49.9),(8.3,49),(7.6,47.7),(9.4,47.6),(10.2,48.3),(12,48.95),(13.5,48.6),(15,48.3),(16.8,48.15),(18.8,47.8),(19.05,47.3),(18.85,46),(19.4,45.2),(20.5,44.9),(22.5,44.5),(23,43.85),(25,43.7),(27,44.1),(28,45.3),(29.8,45.3),(32,43),(38,42.5),(41.6,41.6),(41.8,40.2),(42.2,38.5),(42.5,37.2),(41,36),(40.3,34.8),(38,32.8),(36.4,31),(35.3,29.2),(33,26.5),(33,23.9),(32.6,23.9),(31,27),(29.5,29.2),(26,30.5),(20,30.6),(16,30.8),(11,31.2),(9,33),(6,34.6),(1,35),(-2,34.7),(-4.5,34.2),(-7,33.6),(-12,34))
    tet={'Galia, Britania e Hispania (Constancio, césar)':('#4f9a68',[('Britannia',pol((-7,49.7),(-4,49.6),(0,50.6),(2.4,51.4),(3,56),(-7,56))),('Gallia',pol((-5.5,49.5),(-1,47.2),(3,47),(5.2,45.9),(6.8,45.9),(8.6,47.4),(9,52.5),(3,52.5),(1.5,51),(-4.5,49.3))),('Viennensis',pol((-2.6,47.4),(-1,47.2),(3,47),(5.2,45.9),(6.8,45.9),(7.3,43.7),(5,42.6),(3.1,42.45),(-1.9,43.35),(-3,45))),('Hispania',pol((-11,44.5),(-1.9,43.35),(3.1,42.45),(5,40.5),(2,38),(-1.8,36),(-1.8,33),(-11,33)))]),
         'Italia y África (Maximiano, augusto)':('#e3b73e',[('Italia',pol((6.8,45.9),(8.6,47.4),(9,49),(12.8,49.3),(13,47),(13.9,45.7),(14.5,43.5),(19.2,40.2),(16,37),(12.5,36.3),(7.5,38.5),(7.3,43.7))),('Africa',pol((-1.8,36),(2,37.6),(9,38),(12.3,36),(12,33.500),(19,32),(19,29),(-1.8,29)))]),
         'Iliria (Galerio, césar)':('#d07a3c',[('Pannonia',pol((12.8,49.3),(20,48.5),(19.6,45),(19.5,42.2),(17,42),(14.5,44),(13.9,45.7),(13,47))),('Moesia',pol((19.6,45),(23,44.6),(23.6,43),(23.8,41),(25,40.3),(26.5,38),(26.500,34.2),(19,34),(18.600,40.5),(19.5,42.2)))]),
         'Oriente (Diocleciano, augusto)':('#d98aa5',[('Thracia',pol((23,44.6),(28.5,46),(31,45),(29,41.3),(26.5,40.2),(25,40.3),(23.8,41),(23.6,43))),('Asiana',pol((26.5,40.2),(29,40.4),(30.5,39.2),(32.5,38),(32.5,35.8),(29,34.8),(26.500,35.5))),('Pontica',pol((29,40.4),(29,42.5),(43,42.5),(43,39),(38,38.3),(32.5,38),(30.5,39.2))),('Oriens',pol((32.5,38),(38,38.3),(43,39),(43,36),(36,23),(20,29),(19,33.3),(30,33.5),(32,34),(32.500,35.8)))])}
    b=rect(0,0,1000,s.h,'#d6e6ef')+f'<path d="{"".join(s.geo(g) for g in [tie.simplify(.02)])}" fill="#f1ead8"/>'; I=IMP.intersection(tie).buffer(0); no=set(); lab=''
    R_={'Britannia':(-1.4,52.6),'Gallia':(2,48.7),'Viennensis':(2,44.5),'Hispania':(-4,40),'Italia':(12.6,42.6),'Africa':(6.5,34.9),'Pannonia':(16.600,46),'Moesia':(21.500,41.4),'Thracia':(26.1,42.4),'Asiana':(29.4,38),'Pontica':(37.6,40.2),'Oriens':(38,35.2)}
    for t,(c,D_) in tet.items():
        for n,p in D_: b+=f'<path d="{s.geo(I.intersection(p.buffer(.03)))}" fill="{c}" stroke="#fff" stroke-width="1.6" stroke-dasharray="6 4"/>'; lab+=s.rot(*R_[n],n,18,'#1c1c1c')
    b+=s.paises(lambda p:'none','none',0)
    lim=I.boundary.intersection(IMP.boundary.buffer(.05)); 
    for l in getattr(lim,'geoms',[lim]):
        if l.geom_type=='LineString' and l.length>.4: b+=linea([s.f(*q) for q in l.coords],'#b3202a',3.5)
    x0,x1=s.f(19.3,42.3),s.f(19.3,30); lab+=linea([s.f(19.3,la) for la in range(43,30,-1)],'#333',2,' stroke-dasharray="10 7"')
    for lo,la,n,al,dx in((6.64,49.75,'Tréveris','start',10),(9.19,45.46,'Milán','start',-4),(19.6,44.97,'Sirmio','start',10),(29.9,40.77,'Nicomedia','start',6)): X,Y=s.f(lo,la); lab+=f'<path d="M{X:.0f} {Y-13:.0f}l4 9h9l-7 6 3 9 -9 -6 -9 6 3 -9 -7 -6h9z" fill="#fff" stroke="#222" stroke-width="1.6"/>'+tx(X+dx,Y+(-16 if n!='Milán' else 27),n,16.5,'#5a1010',al,700,halo)
    lab+=s.punto(12.5,41.9,'Roma',5,'#222',15,'end',-8,4)
    for lo,la,t,a in((9.6,53.3,'Sajones',0),(9.4,51.4,'Francos',0),(10.4,49.8,'Alamanes',0),(17,49.9,'Marcomanos|y cuados',0),(21,47.2,'Sármatas',0),(26.5,47.6,'Godos',0),(43,47,'Alanos',0),(46.6,35.5,'Persas',0),(-7.6,53,'Escotos',0),(-4,56.7,'Pictos',0),(1.500,31.5,'Bereberes',0),(40.4,30.2,'Árabes',0)): lab+=s.rot(lo,la,t,16,'#6b5a3a',a,w=500)
    y=s.h+18
    for i,(t,(c,_)) in enumerate(tet.items()): b+=rect(16+(i%2)*500,y+(i//2)*36,34,24,c)+tx(60+(i%2)*500,y+19+(i//2)*36,t,18.5)
    y+=76; b+=linea([(16,y+10),(50,y+10)],'#b3202a',4)+tx(60,y+17,'Límite del Imperio',18.5)+linea([(290,y+10),(330,y+10)],'#333',2,' stroke-dasharray="10 7"')+tx(340,y+17,'División de 395',18.5)+tx(540,y+17,'★ Residencia imperial',18.5)
    guarda('an-2016-1b-historia-1',1000,s.h+126,b+lab,'')
# ---------- Topográfico del Sil
def sil():
    from rel import mosaico,pinta,merc; from skimage import measure; from scipy.ndimage import gaussian_filter,zoom
    a=(-7.665,42.365,-7.535,42.435); z=13; M,x0,y0=mosaico(*a,z); M=gaussian_filter(zoom(M,3,order=3),2.2); H_,W_=M.shape; e=1000/W_; h=round(H_*e); print(M.shape,M.min(),M.max())
    I=pinta(M,[(180,'#cfe0b8'),(350,'#e3e6bd'),(500,'#eee2b4'),(650,'#e9cf9e'),(800,'#ddb98a')],k=1.3,cell=5); q=io.BytesIO(); Image.fromarray(I).save(q,'JPEG',quality=82); b=f'<image width="1000" height="{h}" preserveAspectRatio="none" href="data:image/jpeg;base64,{base64.b64encode(q.getvalue()).decode()}"/>'
    m=int(M.min()); lam=M<np.percentile(M,1)+6; 
    lab=''
    for c in range((m//20+1)*20,int(M.max()),20):
        g=c%100==0
        for l in measure.find_contours(M,c):
            if len(l)<60: continue
            p=[(x*e,y*e) for y,x in l[::4]]; b+=linea(p,'#9a5b2c',2 if g else .7)
            if g and len(l)>500: k=len(p)//3; lab+=tx(*p[k],c,15,'#7a3f14','middle',700,halo)
    # el embalse: la lámina de agua
    from skimage.measure import label; nivel=float(np.percentile(M,1.2)); A_=label(M<nivel+9); t=np.bincount(A_.ravel()); t[0]=0; ag=(A_==t.argmax()).astype(float); ag=gaussian_filter(ag,1.5)
    for l in measure.find_contours(np.pad(ag,1),.5):
        if len(l)>80: b+='<path d="M'+'L'.join(f'{x*e:.1f} {y*e:.1f}' for y,x in l[::3])+'z" fill="#8cbfe0" stroke="#2b6cb0" stroke-width="1.6"/>'
    km=1000/((a[2]-a[0])*111.32*math.cos(math.radians(42.4))); b+=lab+rect(16,h-52,km+30,40,'#fff',' fill-opacity=".85"')+linea([(30,h-22),(30+km,h-22)],'#222',5)+tx(30+km/2,h-30,'1 km',18,'#222','middle',700)+tx(16,h+30,'Curvas de nivel cada 20 metros; las gruesas, cada 100.',20)
    guarda('ga-2019-b-geografia-2',1000,h+46,b,'')
# ---------- Unión Europea
def ue():
    v={}
    for r in json.load(open(D+'wb_crec.json'))[1]:
        if r['value'] is not None: v.setdefault(r['countryiso3code'],[]).append(r['value'])
    v={k:(math.prod(1+x/100 for x in q)**(1/len(q))-1)*100 for k,q in v.items()}; EU='AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE'.split(); co=['#fbf0b2','#f6d25a','#f0a35e','#dd5a4a','#8f1626']; cor=[2,3,4,6]; print(sorted((round(v[k],1),k) for k in EU))
    s=Reg(13,52,4300,.98,dy=20); b=rect(0,0,1000,s.h,'#dfe9f2')+s.paises(lambda p:co[sum(v[iso(p)]>=c for c in cor)] if iso(p) in EU else '#dcdcd8','#fff',1.4)
    MA='Lisbon Madrid Barcelona Valencia Bilbao Seville Porto Paris Lyon Marseille Toulouse Bordeaux Lille London Birmingham Manchester Glasgow Edinburgh Dublin Brussels Antwerp Amsterdam Rotterdam Luxembourg Cologne Frankfurt Munich Stuttgart Hamburg Berlin Copenhagen Stockholm Göteborg Helsinki Tallinn Riga Vilnius Warsaw Kraków Prague Vienna Budapest Bratislava Ljubljana Milan Rome Naples Turin Genoa Athens Bucharest Sofia Valletta'.split(' ')
    M_,G_='',''; vis=0
    for x in sorted([x for x in json.load(open(D+'ne_10m_populated_places_simple.geojson'))['features'] if x['properties']['adm0_a3'] in EU],key=lambda x:x['properties']['pop_max']):
        p=x['properties']; X,Y=s.f(*x['geometry']['coordinates']); 
        if not(0<X<1000 and 0<Y<s.h): continue
        if p['name'] in MA and (p['pop_max']>2e5 or p['name'] in('Luxembourg','Valletta','Bratislava','Ljubljana')): M_+=rect(X-8,Y-8,16,16,'#1f6fb2',' stroke="#fff" stroke-width="1.6"'); vis+=1
        elif p['pop_max']>=250000: G_+=rect(X-4.5,Y-4.5,9,9,'#c62828',' stroke="#fff" stroke-width="1"')
        elif p['pop_max']>=80000: G_=f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="2.600" fill="#7a5a16"/>'+G_
    print('metrópolis',vis); b+=G_+M_
    for n,lo,la,dx,dy,al in(('Madrid',-3.7,40.4,12,6,'start'),('Lisboa',-9.14,38.7,-10,28,'start'),('Londres',-.1,51.5,-12,-8,'end'),('París',2.35,48.86,-12,6,'end'),('Berlín',13.4,52.5,0,-14,'middle'),('Varsovia',21,52.2,12,6,'start'),('Roma',12.5,41.9,-12,6,'end'),('Atenas',23.7,38,-12,4,'end'),('Bucarest',26.1,44.4,0,-14,'middle'),('Estocolmo',18.07,59.3,-12,-6,'end'),('Helsinki',24.9,60.2,0,-14,'middle'),('Dublín',-6.26,53.35,0,-14,'middle'),('Riga',24.1,56.95,12,6,'start'),('Viena',16.37,48.2,-12,-6,'end'),('Milán',9.19,45.46,-12,-10,'end'),('Barcelona',2.17,41.4,12,8,'start')): X,Y=s.f(lo,la); b+=tx(X+dx,Y+dy,n,17,'#222',al,700,halo)
    y=s.h+30; b+=tx(16,y,'Crecimiento anual medio del PIB, 1995-2003',21,V,w=700)
    for i,(c,t) in enumerate(zip(co,['Menos del 2 %','2 a 3 %','3 a 4 %','4 a 6 %','Más del 6 %'])): b+=rect(16+i*196,y+14,34,24,c,' stroke="#888"')+tx(58+i*196,y+33,t,18)
    y+=68; b+=rect(16,y-8,16,16,'#1f6fb2')+tx(42,y+7,'Metrópolis europeas',19)+rect(330,y-5,10,10,'#c62828')+tx(350,y+7,'Ciudades transnacionales',19)+f'<circle cx="684" cy="{y}" r="4" fill="#7a5a16"/>'+tx(698,y+7,'Ciudades regionales',19); guarda('ml-2021-a-geografia-1',1000,round(y+24),b,'')
# ---------- Comunitat Valenciana
def valencia():
    from rel import mosaico,pinta; L_,Bb,R_,Tt=-1.75,37.78,.68,40.84; M,x0,y0=mosaico(L_,Bb,R_,Tt,9); H_,W_=M.shape; k_=1000/W_*.8; o,_=t19.provincias(); g=unary_union([g for n,g,_ in o if any(a in n for a in('Alicante','Castellón','Valencia'))]); Wm=W_*k_; h=round(H_*k_)
    from rel import merc
    F=lambda lo,la:((merc(lo,la,9)[0]-x0)*k_+190,(merc(lo,la,9)[1]-y0)*k_); I=pinta(M,[(0,'#dcd8d0'),(500,'#c8c2b8'),(1800,'#a59d92')],k=2.2,cell=230); q=io.BytesIO(); Image.fromarray(I).save(q,'JPEG',quality=84)
    d="".join(camino({"type":"Polygon","coordinates":[p.exterior.coords]},F) for p in getattr(g.simplify(.003),'geoms',[g.simplify(.003)]) if p.area>.0005)
    b=rect(0,0,1000,h,'#eaf1f4')+f'<defs><clipPath id="c"><path d="{d}"/></clipPath></defs><g clip-path="url(#c)"><image x="190" width="{Wm:.0f}" height="{h}" preserveAspectRatio="none" href="data:image/jpeg;base64,{base64.b64encode(q.getvalue()).decode()}"/></g><path d="{d}" fill="none" stroke="#6b6257" stroke-width="1.5"/>'
    C=[('#d8452a',15,'Castelló:-.04,39.99;València:-.38,39.47;Alicante:-.48,38.35;Elx:-.7,38.27'),('#d8452a',10,'Vila-real:-.1,39.94;Llíria:-.6,39.63;Paterna:-.44,39.5;Torrent:-.47,39.44;Sant Vicent:-.52,38.4'),
    ('#4c9a3c',12,'Vinaròs:.47,40.47;Sagunt:-.27,39.68;Requena:-1.1,39.49;Alzira:-.44,39.15;Xàtiva:-.52,38.99;Gandia:-.18,38.97;Ontinyent:-.61,38.82;Alcoi:-.47,38.7;Dénia:.11,38.84;Benidorm:-.13,38.54;Elda:-.79,38.48;Orihuela:-.94,38.085;Torrevieja:-.68,37.98'),
    ('#4c9a3c',8,'Utiel:-1.21,39.57;Chiva:-.72,39.47;La Vall d’Uixó:-.23,39.82;Algemesí:-.44,39.19;Sueca:-.31,39.2;Tavernes:-.27,39.07;Oliva:-.12,38.92;Villena:-.87,38.64;Ibi:-.57,38.63;Xàbia:.17,38.79;Calp:.045,38.645;La Vila Joiosa:-.23,38.51;Novelda:-.77,38.38;Almoradí:-.79,38.11'),
    ('#2f64ad',11,'Morella:-.1,40.62;Ademuz:-1.29,40.06;Segorbe:-.49,39.85;L’Alcora:-.21,40.07;Onda:-.26,39.96;Buñol:-.79,39.42;Ayora:-1.06,39.06;Albaida:-.52,38.84;Pego:-.12,38.84;Callosa:-.12,38.65'),
    ('#2f64ad',7,'Vilafranca:-.26,40.43;Albocàsser:.02,40.36;Sant Mateu:.18,40.46;Les Coves:.08,40.31;Montanejos:-.52,40.07;Jérica:-.57,39.91;Chelva:-1,39.75;Villar:-.83,39.74;Xixona:-.51,38.54')]
    nom='Castelló València Alicante Elx Vinaròs Sagunt Requena Alzira Xàtiva Gandia Ontinyent Alcoi Dénia Benidorm Elda Orihuela Torrevieja Morella Ademuz Segorbe Onda Ayora'.split(); pts='';lab=''
    for c,r,t in C[::-1]:
        for a in t.split(';'):
            n,p=a.rsplit(':',1); X,Y=F(*map(float,p.split(','))); pts+=f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="{r}" fill="{c}" stroke="#fff" stroke-width="1.8"/>'
            if n in nom: e='end' if n in('Vinaròs','Requena','Elda','Orihuela','Ontinyent','Xàtiva','Ayora','Segorbe','Onda','Ademuz','Alcoi') else 'start'; lab+=tx(X+(-(r+6) if e=='end' else r+6),Y+6,n,18,'#222',e,700,halo)
    b+=pts+lab
    for i,(t,c,rr) in enumerate((('Sistema metropolitano','#d8452a',(15,10)),('Sistema de ciudades medias','#4c9a3c',(12,8)),('Sistema rural','#2f64ad',(11,7)))):
        y=h-190+i*62; b+=f'<circle cx="36" cy="{y}" r="{rr[0]}" fill="{c}"/><circle cx="66" cy="{y}" r="{rr[1]}" fill="{c}"/>'+tx(86,y+7,t,20)
    guarda('vc-2015-1-geografia-1',1000,h,b,'')
# ---------- Corte geológico: bloque en perspectiva, calcado de la copia del examen
def corte():
    for nombres in (0,1): bloque(nombres)
def bloque(nombres):
    from scipy.ndimage import gaussian_filter,gaussian_filter1d
    E=1.5; KX,KY=105,118; X0,X1,YB=138,1320,545; PROF=300.  # escala, fuga de la profundidad, límites del corte
    N_=lambda s,n,k:(lambda r:gaussian_filter(r.standard_normal(n),k,mode='nearest'))(np.random.default_rng(s))
    # perfil del terreno en la cara del corte
    px=[138,192,252,292,316,356,376,391.9,392,400,532,539.9,540,572,600,628,656,684,736,772,800,838,860,940,1100]; py=[214,174,126,112,120,166,204,230,236,238,238,238,214,180,168,170,196,220,262,288,300,314,317,319,321]
    nx,nt=int((X1-X0)*E)+1,420; x=np.linspace(X0,X1,nx); t=np.linspace(0,1,nt)[:,None]; sm=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1))
    ent=sm(0,.12,t); ond=lambda s,k:(lambda q:(q-q[0])/np.abs(q-q[0]).max())(gaussian_filter1d(np.random.default_rng(s).standard_normal(nt),k))[:,None]
    P=lambda v:np.interp(v,px,py)
    # las crestas y el pie de la sierra serpentean hacia el fondo; la fosa y la cuenca, no
    w1=np.exp(-((x-300)/70)**2); w2=np.exp(-((x-650)/95)**2); z=P(x+ond(3,45)*18*w1+ond(8,45)*20*w2)
    fosa=(x>392)&(x<540); lim=np.minimum(sm(392,356,x)+sm(540,575,x),1)
    # barrancos: bajan por las laderas
    sub=np.clip((300-z)/120,0,1); pend=np.abs(np.gradient(P(x),x)); pend=gaussian_filter1d(pend,22); W=N_(5,(nt,nx),(16,34)); W/=np.abs(W).max()
    rid=sum(a*np.abs(np.sin(np.pi*(f*t+fa+W*1.1*f/9+.0006*f*np.abs(x-c)))) for a,f,fa,c in((1,7,.2,300),(.45,15,.6,640)))
    A=np.where(x<392,1,np.where(x>540,1,0))*np.clip(pend*1.5,.12,1)*np.minimum(sub*2.2,1); z=z+ent*A*(rid-.55)*17*np.where(x<392,sm(392,372,x),sm(540,562,x))
    f=N_(9,(nt,nx),(5,6)); z=z+ent*f/np.abs(f).max()*5*np.minimum(sub*2,1)*~fosa
    # la fosa: fondo llano con laderas al pie y un río con meandros
    rio=466+34*np.sin(t*9.5+.4)*(.55+.45*(1-t)); dr=np.abs(x-rio); z=np.where(fosa,238-13*np.exp(-(x-392)/13)*ent-16*np.exp(-(540-x)/15)*ent,z)
    # el páramo: cornisa con entrantes sobre la campiña
    esc=1128+ent*(ond(21,13)*15+ond(4,50)*16); cap=sm(-15,0,x-esc); tal=sm(-46,-10,x-esc); z=z-9*tal-17*cap; z=np.where(x>esc,295,z)
    PF=z[0].copy()
    # color: roca aclarada, sombreado y manchas de la cubierta
    col=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],float)
    C=np.empty((nt,nx,3)); C[:]=col('#e9bdb0'); foot=ond(31,30)*9*ent
    C[(x>688+foot)]=col('#cfa5bb'); cre=(x>774+foot)&(x<=842+foot); C[cre]=col('#a9cd8c'); C[x>842+foot]=col('#f2dc9c'); C[x>940+foot*1.4]=col('#e2d3b0'); C[x>esc-12]=col('#aebbc3'); C[x>esc]=col('#dfe3da')
    C[np.broadcast_to(fosa,(nt,nx))]=col('#b9d3a6'); m=fosa&(z>232); C[m]=col('#cfe6d2')
    gx=np.gradient(z,x,axis=1); gt=np.gradient(z,axis=0)*(nt-1)/PROF; n=np.sqrt(gx**2+gt**2+1); luz=np.array([-.62,.30,.72]); luz/=np.linalg.norm(luz)
    s=(gx*luz[0]+gt*-luz[1]+luz[2])/n; s=gaussian_filter(s,(.8,1)); C=C*(np.clip(.52+.68*s,.56,1.1))[...,None]
    C[np.broadcast_to(fosa,(nt,nx))&(dr<4.2)]=col('#3f86b5')
    Wp,Hp=int((X1-X0+KX)*E)+2,int((YB-15)*E); I=np.zeros((Hp,Wp,4),np.uint8); filas=np.arange(Hp)[:,None]; C=np.clip(C,0,255).astype(np.uint8)
    F=1400
    for k in np.linspace(nt-1,0,F).round().astype(int):   # del fondo al frente
        dx=int(round(KX*t[k,0]*E)); top=((z[k]-KY*t[k,0]*.62-15)*E).round().astype(int); sl=slice(dx,dx+nx); M=(filas>=top)&(filas<top+60); I[:,sl][M]=np.concatenate([np.broadcast_to(C[k],(Hp,nx,3))[M],np.full((M.sum(),1),255,np.uint8)],1)
    dy=KY*.62; op=I[...,3]>0; cie=[(X0+c/E,15+op[:,c].argmax()/E) for c in range(0,Wp,4) if op[:,c].any()]   # la línea del horizonte
    # la imagen empieza en y=15; se dibuja todo con 1 unidad = 1 píxel del examen
    q=io.BytesIO(); Image.fromarray(I).save(q,'PNG'); ox,oy=-118,-8
    def pat(i,bg,d,w=26,h=20): return f'<pattern id="{i}" width="{w}" height="{h}" patternUnits="userSpaceOnUse"><rect width="{w}" height="{h}" fill="{bg}"/>{d}</pattern>'
    b='<defs>'+pat('gr','#c98aa8','<path d="M6 3v8M2 7h8M19 12v7M15.500 15.500h7" stroke="#5a2a45" stroke-width="1.4"/>')+pat('gn','#e7a79b','<path d="M2 6q3 -4 6 0t6 0M13 15q3 -4 6 0t6 0" fill="none" stroke="#8a3f36" stroke-width="1.4"/>')+pat('cr','#8cb96a','<path d="M0 3h22M0 11h22M7 3v8M18 11v5M18 0v3" stroke="#3f6b2a" stroke-width="1.1"/>',22,16)+pat('de','#f0cf7a','<circle cx="6" cy="6" r="2.200" fill="#94700f"/><circle cx="18" cy="14" r="3" fill="#94700f"/>')+pat('ev','#e8b9d6','<path d="M3 9l3.500 -6l3.500 6M15 18l3.500 -6l3.500 6" fill="none" stroke="#8a4a78" stroke-width="1.3"/>')+pat('ar','#dcc7a2','<path d="M2 5h9M14 5h6M6 14h9M19 14h6" stroke="#7a6238" stroke-width="1.5"/>')+pat('pa','#cfd8dd','<path d="M0 .5h24M0 8.500h24M6 0v8M18 8v8" stroke="#55656e" stroke-width="1.2"/>',24,16)+pat('al','#9fc6de','<circle cx="4" cy="3" r="1.400" fill="#2b5f80"/><circle cx="11" cy="8" r="1.400" fill="#2b5f80"/><circle cx="18" cy="3" r="1.400" fill="#2b5f80"/>',20,11)+'</defs>'
    pun=lambda p:'L'.join(f'{a:.1f} {c:.1f}' for a,c in p); ter=lambda a,c:[(u,v) for u,v in zip(x[::3],PF[::3]) if a<u<c]; Pf=lambda a:(a,float(np.interp(a,x,PF)))
    def P_(p,c): return f'<path d="M{pun(p)}z" fill="url(#{c})" stroke="#333" stroke-width="1.8" stroke-linejoin="round"/>'
    L=lambda p,w=2:f'<path d="M{pun(p)}" fill="none" stroke="#222" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
    ct=[(892,438),(940,444),(980,459),(1020,471),(1072,463),(1120,441),(1160,436),(1220,446),(1292,459),(X1,464)]; cb=[(a,c+27) for a,c in ct]; cb[0]=(881,466)
    d5=[(940,319),(956,344),(976,361)]; d4=d5+[(980,374),(996,396),(1028,414),(1068,429),(1128,439)]; e5=[(976,361),(1028,381),(1120,399),(1220,411),(X1,420)]
    cara=P_([(X0,YB)]+[Pf(X0)]+ter(X0,X1)+[Pf(X1),(X1,YB)],'gr')
    cara+=P_([Pf(X0)]+ter(X0,357)+[Pf(357),(296,312),(262,314),(208,321),(190,334),(X0,362)],'gn')+P_([Pf(357)]+ter(357,391.5)+[(392,238),(392,272),(345,273),(316,276)],'gn')
    cara+=P_([(392,268),(440,276),(540,282),(540,364),(500,345),(470,346),(440,354),(396,347),(392,346)],'gn')+P_([(392,249),(540,249),(540,282),(440,276),(392,268)],'cr')+P_([(392,238),(540,238),(540,249),(392,249)],'al')
    cara+=P_([(540,214)]+ter(540.5,687)+[Pf(687),(652,302),(600,318),(592,310),(544,338),(540,340)],'gn')
    cara+=P_([Pf(842),Pf(842)]+ter(842,940)+[(940,319)]+d4[1:]+[(1120,441),(1072,463),(1020,471),(980,459),(940,444),(892,438),(908,397),(839,364),(853,334)],'de')
    cara+=P_([Pf(774)]+ter(774,842)+[Pf(842),(853,334),(842,356),(768,306)],'cr')+P_([(839,364),(908,397),(898,423),(829,389)],'cr')+P_(ct+cb[::-1],'cr')
    cara+=P_(d4[2:]+[(1160,436),(1220,446),(1292,459),(X1,464)]+e5[::-1],'ev')
    cb5=[Pf(1113),(X1,318)]; cara+=P_([(940,319)]+ter(940,1113)+cb5+[(X1,420)]+e5[::-1][1:]+d5[::-1],'ar')+P_([Pf(1113)]+ter(1113,X1)+[Pf(X1),(X1,318)],'pa')
    for p in ([(357,168),(268,388)],[(392,232),(392,420)],[(540,216),(540,424)],[(687,222),(616,408)],[(756,277),(712,424)],[(853,334),(842,358),(786,492)],[(908,397),(892,438),(852,538)],[(960,482),(956,540)],[(1104,476),(1100,540)],[(1224,475),(1208,540)]): cara+=L(p,2.6)
    # cara lateral: las mismas capas, hacia el fondo
    k=[295,318,420,464,491,YB]; lado=''
    for a,c,p in zip(k,k[1:],('pa','ar','ev','cr','gr')): lado+=P_([(X1,a),(X1+KX,a-dy),(X1+KX,c-dy),(X1,c)],p)
    lado+=f'<path d="M{X1} 295L{X1+KX} {295-dy:.1f}V{YB-dy:.1f}L{X1} {YB}z" fill="#1d2730" fill-opacity=".26"/>'
    perfil=L(cie,1.8)
    im=f'<image x="{X0}" y="15" width="{Wp/E:.1f}" height="{Hp/E:.1f}" href="data:image/png;base64,{base64.b64encode(q.getvalue()).decode()}"/>'
    g=im+perfil+lado+cara
    for X,Y,n_ in((330,300,'1'),(922,362,'3'),(1122,360,'5'),(1265,436,'4'),(1290,307,'6'),(1290,473,'2')): g+=f'<circle cx="{X}" cy="{Y}" r="{13 if n_=="5" else 11.5}" fill="#fff" stroke="#222" stroke-width="1.6"/>'+tx(X,Y+6,n_,17,'#222','middle',700)
    T=92 if nombres else 0   # el examen de Madrid de 2025 trae los nombres; el de La Rioja de 2015, no
    if nombres:
        for X,Y,n_,p in((300,-22,'Montes Carpetanos',(352,38)),(500,20,'Río Lozoya',(498,212)),(700,-22,'Cuerda Larga',(692,90)),(822,70,'Paramera',(786,178)),(892,140,'Cuesta',(872,258)),(985,112,'Pedimento',(968,276)),(1085,140,'Madrid',(1075,284)),(1218,112,'Arganda',(1206,246))): g+=linea([(X,Y+6),p],'#222',1.5)+tx(X,Y,n_,18,'#222','middle',600)
        g+=tx(500,-30,'Graben intramontano',18,'#222','middle',600)+tx(500,-9,'de El Paular',18,'#222','middle',600)+linea([(215,-44),(215,-56),(775,-56),(775,-44)],'#222',1.5)+tx(495,-63,'SIERRA DE GUADARRAMA',18,'#222','middle',700)
    YB+=T; oy+=T; W_=X1+KX-X0+40; b+=rect(0,0,W_,YB+3,'#f4f8fa')+f'<g transform="translate({ox},{oy})">{g}</g>'
    for i,(p,s_) in enumerate((('gr','1. Granito'),('gn','1. Gneis'),('cr','2. Cretácico'),('de','3. Mioceno detrítico'),('ev','4. Evaporitas'),('ar','5. Arcillas y margas'),('pa','6. Caliza del páramo'),('al','Aluvial'))): X=20+(i%4)*330; Y=YB+14+(i//4)*52; b+=rect(X,Y,54,36,f'url(#{p})',' stroke="#333"')+tx(X+66,Y+26,s_,24)
    guarda('md-2025-geografia-1' if nombres else 'ri-2015-1b-geografia-1',W_,YB+112,b,'')
if __name__=='__main__':
    for n in sys.argv[1:] or 'africa industria agrario tren roma sil ue valencia corte'.split():
        globals()[n]()
