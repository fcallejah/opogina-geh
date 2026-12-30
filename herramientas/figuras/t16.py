from region import *
KL=lambda: Reg(-73,-13,8900,1.12)
IB='MEX GTM HND SLV NIC CRI PAN CUB DOM COL VEN ECU PER BOL PRY URY ARG CHL BRA'.split()
def relieve():
    s=KL(); b=s.relieve(4,18)+s.paises(lambda p:'none','#4a3a2a',.8)+s.rio(['Amazonas','Amazon','Orinoco','Paraná','Paraguay','São Francisco','Magdalena','Madeira','Negro','Solimões','Uruguay'])
    for a in((-62,-4.6,'Amazonia',25,0),(-73.5,-12.6,'Cordillera de los Andes',22,52),(-47,-14.5,'Macizo|Brasileño',20,0),(-62,4.2,'Macizo de|las Guayanas',16,0),(-69,-47,'Patagonia',18,-70),(-62.5,-34.8,'Pampa',19,0),(-60.5,-23,'Chaco',17,0),(-69.5,-24.2,'Atacama',14,-78),(-102.5,22.6,'Altiplano|mexicano',16,0),(-69.5,8.0,'Llanos',15,0),(-75,14.8,'Mar Caribe',17,0)): b+=s.rot(*a[:4],a=a[4],c='#1c4f86' if 'Mar' in a[2] else '#2b1a10')
    x,y=s.f(-70.01,-32.65); b+=f'<path d="M{x-8:.0f} {y+6:.0f}h16l-8 -14z" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+tx(x-14,y+6,'Aconcagua 6 961 m',16,'#7c1414','end',700,halo); guarda('16-relieve',1000,s.h+58,b+escala(s.h+18),'Relieve de Iberoamérica')
def tema(n,v,cor,col,etq,t,ley):
    s=KL(); q={k:v[k] for k in IB if k in v}; print(n,sorted((round(b,1),a) for a,b in q.items())); b=rect(0,0,1000,s.h,'#e6eff4')+s.paises(lambda p:'#e4e2da' if iso(p) not in IB else col[sum(q[iso(p)]>=c for c in cor)] if iso(p) in q else '#bdbdb8'); y=s.h+16
    guarda(n,1000,y+80,b+tx(16,y+18,ley,21,V,w=700)+leyenda(y+34,list(zip(col,etq))+[('#bdbdb8','Sin datos')],6,18),t)
def urbana():
    d={}
    for x in json.load(open(D+'wb_urb_h.json'))[1]:
        if x['value']: d.setdefault(x['countryiso3code'] or x['country']['id'],{})[int(x['date'])]=x['value']
    x0,x1,y0,y1=70,740,50,440; fx=lambda y:x0+(y-1960)/65*(x1-x0); fy=lambda v:y1-v/100*(y1-y0); b=ejes(x0,y0,x1,y1,range(1960,2026,10),range(0,101,25),fx,fy)+tx(20,30,'% de población urbana',21,V,w=700)
    for k,c,n in(('NAC','#5b6b73','América del Norte'),('LCN','#d9592f','América Latina'),('EUU',A,'Unión Europea'),('EAS','#8a5a9c','Asia oriental'),('SSF','#2f7d46','África subsahariana'),('SAS','#b98a1f','Asia meridional')):
        q=sorted(d[k].items()); print(n,q[0],q[-1]); dy={'EUU':14,'NAC':10,'LCN':-14,'SSF':-4,'SAS':12}.get(k,0); b+=linea([(fx(y),fy(v)) for y,v in q],c,6 if k=='LCN' else 3.5)+tx(x1+12,fy(q[-1][1])+7+dy,n,21,c,w=700)
    guarda('16-urbana',1000,486,b,'Población urbana por regiones')
if __name__=='__main__':
    relieve(); tema('16-gini',ultimo('gini'),[40,44,48,52],['#1f6b57','#8fc0a0','#f3d9a0','#e07b4f','#8e1b1b'],['Menos de 40','40 a 44','44 a 48','48 a 52','Más de 52'],'Desigualdad en Iberoamérica','Índice de Gini: 0 es igualdad total y 100, desigualdad total'); urbana()
