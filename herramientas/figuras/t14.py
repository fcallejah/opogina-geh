from region import *; from t04 import K
def relieve():
    s=Reg(17.5,1.5,8300,.98); b=s.relieve(4,18,[(0,'#9fc78f'),(200,'#c7dc9c'),(500,'#eee3a8'),(1000,'#dcb476'),(2000,'#b98350'),(3500,'#8f5c3a'),(5000,'#f4f0ec')])+s.paises(lambda p:'none','#6a5a4a',.6)+s.rio(['Nile','Niger','Congo','Zambezi','Orange','Lualaba','White Nile','Blue Nile','Bahr el Jebel','El Bahr el Abyad','Abay','Limpopo','Sénégal'])
    for a in((10,24.5,'Sahara',28,0),(-3,33.3,'Atlas',20,-28),(5,15.6,'Sahel',21,0),(23,-1.5,'Cuenca|del Congo',21,0),(39.8,9.2,'Macizo|etíope',18,0),(22,-23.2,'Kalahari',19,0),(29.4,-31.6,'Drakensberg',15,-45),(15,-23.5,'Namib',15,-70),(5.6,23.2,'Hoggar',15,0),(18,20.6,'Tibesti',15,0),(35.6,-5.6,'Gran Valle|del Rift',17,0),(47.0,-20,'Madagascar',14,-68),(31.4,24.8,'Nilo',16,-70),(-1,17.6,'Níger',15,0)): b+=s.rot(*a[:4],a=a[4],c='#1c4f86' if a[2] in('Nilo','Níger') else '#2b1a10')
    x,y=s.f(37.35,-3.07); b+=f'<path d="M{x-8:.0f} {y+6:.0f}h16l-8 -14z" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+tx(x+12,y+4,'Kilimanjaro 5 895 m',16,'#7c1414','start',700,halo); guarda('14-relieve',1000,s.h+58,b+escala(s.h+18),'Relieve de África')
def climas():
    s=Reg(17.5,1.5,8300,.98); C={v:c for v,(n,c) in K.items()}; b=s.clima(C)+s.paises(lambda p:'none','#ffffff',.9); N={n:c for n,c in K.values()}
    for la in(23.44,0,-23.44): b+=linea([s.f(l,la) for l in range(-25,61,5)],'#444',1.6,' stroke-dasharray="8 6"')
    b+=s.rot(-10,0,'Ecuador',17,V,dy=-8)+s.rot(-22,23.44,'Trópico de Cáncer',16,V,dy=-10,dx=64); guarda('14-climas',1000,s.h+100,b+leyenda(s.h+16,[(N[k],t) for k,t in(('Af','Ecuatorial'),('Am','Monzónico'),('Aw','Sabana'),('BSh','Estepa cálida'),('BWh','Desierto cálido'),('BWk','Desierto frío'),('Cs','Mediterráneo'),('Cw','Templado de altura'))]),'Climas de África')
def renta():
    v=ultimo('pibppa'); s=Reg(17.5,1.5,8300,.98); cor,col=[2500,5000,10000,15000],['#8e1b1b','#e07b4f','#f3d9a0','#8fc0a0','#1f6b57']; a={iso(p) for p,g in P50() if p['CONTINENT']=='Africa'}; q=sorted((round(v[k]),k) for k in a if k in v); print(q[:4],q[-6:])
    b=rect(0,0,1000,s.h,'#e6eff4')+s.paises(lambda p:'#e4e2da' if p['CONTINENT']!='Africa' else col[sum(v[iso(p)]>=c for c in cor)] if iso(p) in v else '#bdbdb8'); y=s.h+16
    guarda('14-renta',1000,y+80,b+tx(16,y+18,'PIB por habitante, en dólares con igual poder de compra',21,V,w=700)+leyenda(y+34,list(zip(col,['< 2 500','2 500-5 000','5 000-10 000','10 000-15 000','> 15 000']))+[('#bdbdb8','Sin datos')],6,17),'PIB por habitante en África')
if __name__=='__main__': relieve(); climas(); renta()
