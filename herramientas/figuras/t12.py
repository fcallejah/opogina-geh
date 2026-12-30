from region import *; from t06 import edades
KC=lambda: Reg(104,36,6000,.78)
def relieve():
    s=KC(); b=s.relieve(4,13)+s.paises(lambda p:'none','#4a3a2a',1)+s.rio(['Huang','Huang (Yellow)','Yangtze','Chang Jiang (Yangtze)','Chang Jiang','Xi','Xi Jiang','Zhu'])
    for a in((88,32.6,'Meseta del Tíbet',23,0),(83,39,'Cuenca del Tarim',17,0),(86.5,28.4,'Himalaya',18,14),(104,42.8,'Gobi',19,0),(105.3,30.6,'Cuenca de|Sichuán',16,0),(116.5,35.2,'Gran Llanura|del Norte',17,0),(125,45.8,'Manchuria',18,0),(86,44.9,'Zungaria',15,0),(109,36.6,'Meseta|de loess',15,0),(85,42.4,'Tian Shan',17,-4)): b+=s.rot(*a[:4],a=a[4])
    b+=s.punto(116.4,39.9,'Pekín')+s.punto(121.47,31.23,'Shanghái')+s.punto(113.26,23.13,'Cantón',dx=-9,al='end')+s.rot(97,36.0,'Río Amarillo',14,'#1c4f86',dx=30,dy=-4)+s.rot(112,29.2,'Yangtsé',14,'#1c4f86')
    guarda('12-relieve',1000,s.h+58,b+escala(s.h+18),'Relieve de China')
def ciudades():
    s=KC(); b=rect(0,0,1000,s.h,'#e6eff4')+s.paises(lambda p:'#f4efdd' if p['ADM0_A3'] in('CHN',) else '#dedcd3'); n=[0,0]; v=0
    P=[(f['properties'],f['geometry']['coordinates']) for f in json.load(open(D+'ne_10m_populated_places_simple.geojson'))['features'] if f['properties']['adm0_a3']=='CHN' and f['properties']['pop_max']>=300000]
    H=((127.5,50.25),(98.5,24.98)); lado=lambda lo,la:(H[1][0]-H[0][0])*(la-H[0][1])-(H[1][1]-H[0][1])*(lo-H[0][0])
    for p,(lo,la) in sorted(P,key=lambda t:-t[0]['pop_max']): x,y=s.f(lo,la); r=math.sqrt(p['pop_max']/1e6)*4.2; e=lado(lo,la)>0; n[e]+=1; b+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#c62828" fill-opacity=".55" stroke="#fff" stroke-width=".8"/>'
    print('ciudades por lado',n); b+=linea([s.f(H[0][0]+(H[1][0]-H[0][0])*t/20,H[0][1]+(H[1][1]-H[0][1])*t/20) for t in range(21)],V,5,' stroke-dasharray="14 9"')
    b+=s.rot(120.4,46.9,'Heihe',17,V,dx=66,dy=-46)+s.rot(98.5,24.98,'Tengchong',17,V,dx=-52,dy=14)+s.rot(90,37.5,'Noroeste:|57 % del territorio,|6 % de la población',23,V)+s.rot(126.5,27.6,'Sureste:|43 % del territorio,|94 % de la población',22,V)
    y=s.h+16
    for i,(q,t) in enumerate(((.5,'500 000'),(5,'5 millones'),(20,'20 millones'))): r=math.sqrt(q)*4.2; b+=f'<circle cx="{260+i*220}" cy="{y+22}" r="{r:.1f}" fill="#c62828" fill-opacity=".55"/>'+tx(260+i*220+r+10,y+29,t,20)
    b+=tx(16,y+29,'Habitantes',21,V,w=700); guarda('12-hu',1000,y+56,b,'La línea de Hu y las grandes ciudades chinas')
def piramides():
    b=''
    for i,y in enumerate((1980,2025)): H,M=edades('CHN',y); print(y,round(sum(H[:3]+M[:3]),1),round(sum(H[13:]+M[13:]),1)); b+=piramide(10+i*495,10,485,500,f'China, {y}',H,M,8,4)
    guarda('12-piramides',1000,520,b,'Pirámides de población de China')
def sectores(p='CHN',n='12-sectores',t='PIB de China por sectores'):
    d={k:{int(x['date']):x['value'] for x in json.load(open(D+f'wb_sec_{k}.json'))[1] if x['countryiso3code']==p and x['value'] is not None} for k in('agr','ind','srv')}; ys=[y for y in range(1970,2026) if all(y in d[k] for k in d)]; print(ys[-1],[round(d[k][ys[-1]],1) for k in d])
    x0,x1,y0,y1=70,820,50,420; fx=lambda y:x0+(y-1970)/(ys[-1]-1970)*(x1-x0); fy=lambda v:y1-v/65*(y1-y0); b=ejes(x0,y0,x1,y1,range(1970,ys[-1]+1,10),range(0,61,20),fx,fy)+tx(20,30,'% del PIB',21,V,w=700)
    for k,c,l in(('agr','#2f7d46','Agricultura'),('ind','#6f6a63','Industria'),('srv','#d9592f','Servicios')): b+=linea([(fx(y),fy(d[k][y])) for y in ys],c,5)+tx(x1+12,fy(d[k][ys[-1]])+7,l,22,c,w=700)
    guarda(n,1000,466,b,t)
if __name__=='__main__': relieve(); ciudades(); piramides(); sectores()
