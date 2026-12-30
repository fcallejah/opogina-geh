from region import *
KE=lambda: Reg(12,52.5,4900,.86)
UE={1958:'BEL DEU FRA ITA LUX NLD',1973:'DNK IRL',1981:'GRC',1986:'ESP PRT',1995:'AUT FIN SWE',2004:'CYP CZE EST HUN LVA LTU MLT POL SVK SVN',2007:'BGR ROU',2013:'HRV'}
def relieve():
    s=KE(); b=s.relieve(4,16)+s.paises(lambda p:'none','#5a4a3a',.7)
    for a in((23,54.5,'Gran Llanura Europea',23,-8),(9.8,46.35,'Alpes',21,14),(.8,42.55,'Pirineos',17,6),(24.8,47.9,'Cárpatos',19,0),(15.5,62.6,'Macizo|escandinavo',19,-50),(3.0,45.3,'Macizo|Central',15,0),(13.9,43.0,'Apeninos',17,42),(-4.2,40.2,'Meseta',18,0),(19.4,46.8,'Llanura|húngara',15,0),(20.6,42.5,'Balcanes',18,38),(-4.6,57.3,'Montes|escoceses',14,0),(44,55,'Llanura rusa',20,0),(59.5,61,'Urales',18,-70)): b+=s.rot(*a[:4],a=a[4])
    guarda('11-relieve',1000,s.h+58,b+escala(s.h+18),'Relieve de Europa')
def ampliacion():
    s=Reg(11,53,4300,.88); C=dict(zip(UE,['#123d34','#2f7d6a','#6bb39a','#b5d8a8','#f0d878','#eda24d','#d9592f','#8e1b1b'])); d={x:C[y] for y,v in UE.items() for x in v.split()}; d['GBR']='#c9bcd6'
    b=rect(0,0,1000,s.h,'#e6eff4')+s.paises(lambda p:d.get(iso(p),'#dedcd3')); y=s.h+16; b+=leyenda(y,[(C[k],{1958:'1958: fundadores'}.get(k,str(k))) for k in UE]+[('#c9bcd6','Reino Unido, 1973-2020'),('#dedcd3','Fuera de la Unión')],4,17)
    guarda('11-ampliacion',1000,y+116,b,'Ampliaciones de la Unión Europea')
def renta():
    v=ultimo('pibpc'); ue=json.load(open(D+'wb_pibpc.json'))[1]; m=next(x['value'] for x in ue if x['country']['value']=='European Union' and x['value']); T_=' '.join(UE.values()).split(); q={k:v[k]/m*100 for k in T_ if k in v}; print(sorted((round(b),a) for a,b in q.items()))
    cor,col=[75,90,110,130],['#8e1b1b','#e59a78','#f3ecd0','#8fc0a0','#1f6b57']; s=Reg(9,52,4000,.88)
    b=rect(0,0,1000,s.h,'#e6eff4')+s.paises(lambda p:col[sum(q[iso(p)]>=c for c in cor)] if iso(p) in q else '#dedcd3'); y=s.h+16; b+=tx(16,y+18,'PIB por habitante, media de la Unión = 100 (en paridad de poder de compra)',21,V,w=700)+leyenda(y+34,list(zip(col,['Menos de 75','75 a 90','90 a 110','110 a 130','Más de 130']))+[('#dedcd3','Fuera de la UE')],6,18)
    guarda('11-renta',1000,y+76,b,'PIB por habitante en la Unión Europea')
if __name__=='__main__': relieve(); ampliacion(); renta()
