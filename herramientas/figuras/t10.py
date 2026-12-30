from comun import *
def urbana(): mundo('10-urbana',ultimo('urbana'),[30,45,60,75,90],['#f5efd2','#f6d58e','#eda85a','#d0633a','#9c2b2e','#4e1226'],['Menos de 30','30 a 45','45 a 60','60 a 75','75 a 90','Más de 90'],'Población urbana por países','% de la población que vive en ciudades')
def ciudades():
    b=oceano()+reticula()+'<g stroke="#fff" stroke-width=".7">'+''.join(f'<path d="{camino(f["geometry"],fmundo)}" fill="#dcdfd6"/>' for f in paises() if f['properties']['ADM0_A3']!='ATA')+'</g>'; q=sorted([f for f in json.load(open(D+'ne_10m_populated_places_simple.geojson'))['features'] if f['properties']['pop_max']>=5e6],key=lambda f:-f['properties']['pop_max']); print(len(q),sum(f['properties']['pop_max']>=1e7 for f in q))
    for f in q: p=f['properties']; x,y=fmundo(*f['geometry']['coordinates']); g=p['pop_max']>=1e7; b+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{math.sqrt(p["pop_max"]/1e6)*2.7:.1f}" fill="{R if g else "#e39a3b"}" fill-opacity=".62" stroke="#fff"/>'
    H=' paint-order="stroke" stroke="#fff" stroke-width="4"'
    for n,lo,la,dx,dy,al in(('Tokio',139.7,35.7,14,-6,'start'),('Delhi',77.2,28.6,0,-18,'middle'),('Shanghái',121.5,31.2,16,8,'start'),('Bombay',72.9,19,-14,8,'end'),('Yakarta',106.8,-6.2,0,26,'middle'),('Lagos',3.4,6.5,-10,20,'end'),('El Cairo',31.2,30,-10,-12,'end'),('Kinsasa',15.3,-4.3,-14,8,'end'),('México',-99.1,19.4,-16,6,'end'),('Nueva York',-74,40.7,16,0,'start'),('São Paulo',-46.6,-23.5,16,10,'start'),('Buenos Aires',-58.4,-34.6,14,10,'start'),('París',2.35,48.9,-8,-12,'end'),('Estambul',29,41,12,-8,'start'),('Manila',121,14.6,14,8,'start')): x,y=fmundo(lo,la); b+=tx(x+dx,y+dy,n,15,'#222',al,700,H)
    y=528; b+=f'<circle cx="36" cy="{y-7}" r="13" fill="{R}" fill-opacity=".62"/>'+tx(60,y,'Más de 10 millones',21)+f'<circle cx="330" cy="{y-7}" r="8" fill="#e39a3b" fill-opacity=".7"/>'+tx(350,y,'De 5 a 10 millones',21); guarda('10-megaciudades',W0,552,b,'Grandes ciudades del mundo')
def modelos():
    C={'c':'#c62828','i':'#8a7f76','o':'#e39a3b','m':'#f2d98a','r':'#8fc0a0'}; b=''
    for i,(t,s) in enumerate((('Anillos','Burgess, 1925'),('Sectores','Hoyt, 1939'),('Núcleos múltiples','Harris y Ullman, 1945'))): b+=tx(170+i*330,34,t,25,V,'middle',700)+tx(170+i*330,62,s,20,T,'middle')
    for r,k in((140,'r'),(108,'m'),(76,'o'),(46,'i'),(22,'c')): b+=f'<circle cx="170" cy="220" r="{r}" fill="{C[k]}" stroke="#fff" stroke-width="2.5"/>'
    s=lambda cx,cy,r,a,z,c:f'<path d="M{cx} {cy}L{cx+r*math.cos(math.radians(a)):.1f} {cy+r*math.sin(math.radians(a)):.1f}A{r} {r} 0 {int(z-a>180)} 1 {cx+r*math.cos(math.radians(z)):.1f} {cy+r*math.sin(math.radians(z)):.1f}z" fill="{c}" stroke="#fff" stroke-width="2.5"/>'
    for a,z,k in((-20,25,'i'),(25,70,'o'),(70,130,'m'),(130,175,'o'),(175,215,'i'),(215,262,'o'),(262,300,'r'),(300,340,'m')): b+=s(500,220,140,a,z,C[k])
    b+=f'<circle cx="500" cy="220" r="26" fill="{C["c"]}" stroke="#fff" stroke-width="2.5"/>'
    for d,k in (('M690 90h150v90h-150z','r'),('M840 90h140v130h-140z','m'),('M690 180h90v170h-90z','o'),('M780 180h60v40h140v60h-200z','o'),('M780 280h120v70h-120z','i'),('M900 280h80v70h-80z','r')): b+=f'<path d="{d}" fill="{C[k]}" stroke="#fff" stroke-width="2.5"/>'
    for x,y,r in((800,226,24),(925,190,13),(740,300,11)): b+=f'<circle cx="{x}" cy="{y}" r="{r}" fill="{C["c"]}" stroke="#fff" stroke-width="2.5"/>'
    for i,(k,n) in enumerate((('c','Centro de negocios'),('i','Industria y transporte'),('o','Vivienda obrera'),('m','Clase media'),('r','Clase alta'))): x=16+(i%3)*330; y=396+(i//3)*38; b+=rect(x,y,32,24,C[k])+tx(x+42,y+20,n,21)
    guarda('10-modelos',1000,474,b,'Tres modelos de ciudad')
def evolucion():
    d={}; p={}
    import csv
    for x in json.load(open(D+'wb_urb_h.json'))[1]:
        if x['country']['value']=='World' and x['value']: d[int(x['date'])]=x['value']
    for r in csv.DictReader(open(D+'pob.csv')):
        if r['Entity']=='World' and int(r['Year']) in d: p[int(r['Year'])]=float(r['Population'] or r['Population (Projected)'])/1e9
    ys=sorted(p); u=[p[y]*d[y]/100 for y in ys]; ru=[p[y]-v for y,v in zip(ys,u)]; k=next(y for y,a,b_ in zip(ys,u,ru) if a>b_); print(k,ys[-1],u[-1],ru[-1]); x0,x1,y0,y1=70,830,60,430; fx=lambda y:x0+(y-1960)/65*(x1-x0); fy=lambda v:y1-v/5*(y1-y0); b=ejes(x0,y0,x1,y1,range(1960,2021,10),range(0,6),fx,fy)+tx(20,34,'Miles de millones de personas',21,V,w=700)+linea([(fx(y),fy(v)) for y,v in zip(ys,ru)],'#2f7d46',5)+linea([(fx(y),fy(v)) for y,v in zip(ys,u)],R,5)+tx(x1+10,fy(u[-1])+7,'Urbana',23,R,w=700)+tx(x1+10,fy(ru[-1])+7,'Rural',23,'#2f7d46',w=700); v=u[ys.index(k)]; b+=linea([(fx(k),fy(v)),(fx(k),y1)],'#8fa6b0',1.6,' stroke-dasharray="6 5"')+tx(fx(k)-10,y1-14,f'{k}: más gente en la ciudad que en el campo',20,V,'end',700); guarda('10-evolucion',1000,476,b,'Población urbana y rural del mundo')
if __name__=='__main__': urbana(); modelos(); evolucion()
