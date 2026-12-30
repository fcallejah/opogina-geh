from region import *; from t04 import K
KN=lambda: Reg(-97,50,7000,.86)
def relieve():
    s=KN(); b=s.relieve(4,15)+s.paises(lambda p:'none','#4a3a2a',1)+s.rio(['Mississippi','Missouri','Saint Lawrence','St. Lawrence','Mackenzie','Colorado','Ohio','Rio Grande','Yukon','Columbia'])
    for l in json.load(open(D+'ne_50m_lakes.geojson'))['features']:
        if l['properties'].get('scalerank',9)<=1: b+=f'<path d="{s.geo(shape(l["geometry"]).buffer(0))}" fill="#a9cbe0" stroke="#5d8fae" stroke-width=".8"/>'
    for a in((-113.5,48.5,'Montañas Rocosas',22,62),(-98,41.3,'Grandes|Llanuras',21,0),(-79.5,38.0,'Apalaches',19,-48),(-89.5,51.5,'Escudo Canadiense',22,0),(-117,40,'Gran|Cuenca',15,0),(-122.5,43.6,'Cadenas|costeras',15,0),(-90,33.2,'Llanura costera',16,0),(-84.5,60,'Bahía de Hudson',18,0),(-152,65.3,'Alaska',19,0),(-75,69.8,'Ártico canadiense',17,0),(-86,45.9,'Grandes Lagos',15,0)): b+=s.rot(*a[:4],a=a[4],c='#1c4f86' if 'Bah' in a[2] or 'Lagos' in a[2] else '#2b1a10')
    x,y=s.f(-151,63.07); b+=f'<path d="M{x-8:.0f} {y+6:.0f}h16l-8 -14z" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+tx(x+12,y+8,'Denali 6 190 m',15,'#7c1414','start',700,halo); guarda('15-relieve',1000,s.h+58,b+escala(s.h+18),'Relieve de Canadá y Estados Unidos')
def ciudades():
    s=Reg(-98,44.5,6100,.68); b=rect(0,0,1000,s.h,'#e6eff4')+s.paises(lambda p:{'USA':'#f4efdd','CAN':'#eaf0e2'}.get(p['ADM0_A3'],'#dedcd3'))
    zo=[('Boswash',[(-71.1,42.4),(-74,40.7),(-75.2,39.95),(-77,38.9)],(-68.3,35.6)),('Grandes Lagos',[(-87.7,41.9),(-83,42.4),(-81.7,41.5),(-79.4,43.7)],(-87,47.2)),('San-San',[(-122.4,37.8),(-121.3,36.4),(-118.3,34),(-117.1,32.7)],(-126.5,33.0)),('Quebec-Windsor',[(-79.4,43.7),(-75.7,45.4),(-73.6,45.5),(-71.2,46.8)],(-66,49.4))]
    for n,p,(lo,la) in zo: b+=linea([s.f(*c) for c in p],'#ffb52e',30,' stroke-opacity=".5"')
    T_={'New York':('Nueva York',12,16,'start'),'Los Angeles':('Los Ángeles',-12,14,'end'),'Chicago':('Chicago',-12,0,'end'),'Toronto':('Toronto',4,-16,'middle'),'Montréal':('Montreal',8,-12,'start'),'Montreal':('Montreal',8,-12,'start'),'Vancouver':('Vancouver',-10,-10,'middle'),'Houston':('Houston',0,30,'middle'),'Dallas':('Dallas',0,-16,'middle'),'Miami':('Miami',12,4,'start'),'Atlanta':('Atlanta',0,28,'middle'),'San Francisco':('San Francisco',-12,2,'end'),'Seattle':('Seattle',12,6,'start'),'Denver':('Denver',0,-14,'middle'),'Phoenix':('Phoenix',10,18,'start'),'Calgary':('Calgary',0,-12,'middle'),'Washington, D.C.':('Washington',12,16,'start')}; z=''
    for f in sorted(json.load(open(D+'ne_10m_populated_places_simple.geojson'))['features'],key=lambda f:-f['properties']['pop_max']):
        p=f['properties']
        if p['adm0_a3'] in('USA','CAN') and p['pop_max']>=600000 and p['longitude']>-140:
            x,y=s.f(*f['geometry']['coordinates']); b+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{math.sqrt(p["pop_max"]/1e6)*4.6:.1f}" fill="#c62828" fill-opacity=".6" stroke="#fff"/>'
            if p['name'] in T_: n,dx,dy,al=T_[p['name']]; z+=tx(x+dx,y+dy,n,17,'#4a1010',al,700,halo)
    b+=z+''.join(s.rot(lo,la,n,21,'#8a5200') for n,p,(lo,la) in zo)+linea([s.f(l,37) for l in range(-120,-75,3)],V,3,' stroke-dasharray="12 8"')+s.rot(-101.5,36.2,'Sunbelt, al sur de esta línea',18,V,dy=14)
    y=s.h+16
    for i,(q,t) in enumerate(((1,'1 millón'),(5,'5 millones'),(18,'18 millones'))): r=math.sqrt(q)*4.6; b+=f'<circle cx="{420+i*190}" cy="{y+22}" r="{r:.1f}" fill="#c62828" fill-opacity=".6"/>'+tx(420+i*190+r+9,y+29,t,19)
    b+=rect(16,y+12,40,20,'#ffb52e',' fill-opacity=".6"')+tx(66,y+29,'Grandes ejes urbanos',19); guarda('15-ciudades',1000,y+56,b,'Ciudades y ejes urbanos')
def climas():
    s=KN(); N={n:c for n,c in K.values()}; b=s.clima({v:c for v,(n,c) in K.items()})+s.paises(lambda p:'none','#ffffff',1.6); guarda('15-climas',1000,s.h+130,b+leyenda(s.h+14,[(N[k],t) for k,t in(('Cfa','Subtropical húmedo'),('Cfb','Oceánico'),('Cs','Mediterráneo'),('BSk','Estepa fría'),('BWk','Desierto frío'),('BWh','Desierto cálido'),('Da, Db','Continental'),('Dc, Dd','Boreal'),('ET','Tundra'),('EF','Hielo'),('Aw','Tropical'))]),'Climas de América del Norte')
if __name__=='__main__': relieve(); climas(); ciudades()
