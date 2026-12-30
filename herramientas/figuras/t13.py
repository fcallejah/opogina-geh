from region import *; from t06 import edades
def relieve():
    s=Reg(137.5,37.6,2100,.95); b=s.relieve(6,7)+s.paises(lambda p:'none','#4a3a2a',.8)
    cor=[(139.9,35.75),(138.4,34.98),(136.9,35.15),(135.5,34.68),(133.9,34.6),(132.45,34.38),(130.9,33.88),(130.4,33.6)]; b+=linea([s.f(*c) for c in cor],'#ffcf33',20,' stroke-opacity=".62"')
    for lo,la,t,dx,dy,al in((139.75,35.68,'Tokio',12,4,'start'),(136.9,35.17,'Nagoya',4,26,'start'),(135.5,34.69,'Osaka',-2,28,'middle'),(130.4,33.59,'Fukuoka',-10,2,'end'),(141.35,43.06,'Sapporo',10,4,'start'),(132.46,34.39,'Hiroshima',-4,-12,'middle'),(140.87,38.27,'Sendai',10,6,'start')): b+=s.punto(lo,la,t,z=18,dx=dx,dy=dy,al=al)
    for a in((142.8,43.8,'Hokkaido',21),(139.2,37.9,'Honshu',21),(133.5,32.55,'Shikoku',17),(131.2,31.05,'Kyushu',19),(134.8,40,'Mar del Japón',22),(145.5,36.2,'Océano|Pacífico',22),(127.6,37.6,'Corea|del Sur',17)): b+=s.rot(*a[:4],c='#1c4f86' if 'Mar' in a[2] or 'Oc' in a[2] else '#2b1a10')
    x,y=s.f(138.73,35.36); b+=f'<path d="M{x-8:.0f} {y+6:.0f}h16l-8 -14z" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+tx(x-10,y-10,'Fuji 3 776 m',15,'#7c1414','end',700,halo)
    b+=rect(16,24,40,20,'#ffcf33',' fill-opacity=".8"')+tx(66,42,'Corredor del Pacífico',21,V,w=700); guarda('13-japon',1000,s.h+58,b+escala(s.h+18,[(0,RA[0][1]),(200,RA[1][1]),(500,RA[2][1]),(1000,RA[3][1]),(2000,RA[4][1])]),'Relieve de Japón y corredor del Pacífico')
def renta():
    d={}
    for x in json.load(open(D+'wb_pibreal.json'))[1]:
        if x['value']: d.setdefault(x['countryiso3code'],{})[int(x['date'])]=x['value']
    x0,x1,y0,y1=90,800,50,470; L_=lambda v:math.log10(v); fx=lambda y:x0+(y-1960)/65*(x1-x0); fy=lambda v:y1-(L_(v)-L_(150))/(L_(80000)-L_(150))*(y1-y0); b=ejes(x0,y0,x1,y1,range(1960,2026,10),[200,1000,5000,20000,50000],fx,fy,ey=lambda v:f'{v//1000} 000' if v>=1000 else v)+tx(20,30,'Dólares por habitante (constantes, escala logarítmica)',21,V,w=700)
    for k,c,n,dy in(('SGP','#8a5a9c','Singapur',-2),('JPN',R,'Japón',-10),('KOR','#d9862a','Corea del Sur',18),('CHN','#8e1b1b','China',0),('IDN','#2f7d46','Indonesia',-6),('VNM',A,'Vietnam',18)):
        q=sorted(d[k].items()); b+=linea([(fx(y),fy(v)) for y,v in q],c,4.5)+tx(x1+12,fy(q[-1][1])+7+dy,n,21,c,w=700); print(n,q[0],q[-1])
    guarda('13-renta',1000,516,b,'PIB por habitante en Asia oriental')
def piramides():
    b=''
    for i,y in enumerate((1970,2025)): H,M=edades('JPN',y); print(y,round(sum(H[13:]+M[13:]),1)); b+=piramide(10+i*495,10,485,500,f'Japón, {y}',H,M,8,4)
    guarda('13-piramides',1000,520,b,'Pirámides de población de Japón')
if __name__=='__main__': relieve(); renta(); piramides()
