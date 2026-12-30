from comun import *; import pandas as pd
def keeling():
    q=[(int(l.split()[0]),float(l.split()[1])) for l in open(D+'keeling.txt') if l.strip() and l[0]!='#']; print(q[0],q[-1]); x0,x1,y0,y1=80,880,60,430; fx=lambda y:x0+(y-1960)/67*(x1-x0); fy=lambda v:y1-(v-300)/140*(y1-y0); b=ejes(x0,y0,x1,y1,range(1960,2021,10),range(300,441,40),fx,fy)
    b+=linea([(x0,fy(300)),(x1,fy(300))],'#777',1.2)+tx(20,34,'Partes por millón (ppm)',21,V,w=700)+linea([(fx(y),fy(v)) for y,v in q],R,6)+tx(x1+6,fy(q[-1][1])+8,round(q[-1][1]),26,R,w=700)
    for y,t,dy in((1972,'Estocolmo',-44),(1992,'Cumbre de Río',-54),(1997,'Protocolo de Kioto',40),(2015,'Acuerdo de París',46)):
        v=dict(q)[y]; X,Y=fx(y),fy(v); b+=f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="7" fill="{V}" stroke="#fff" stroke-width="2"/>'+linea([(X,Y+(8 if dy>0 else -8)),(X,Y+dy*.6)],'#8fa6b0',1.5)+tx(X+(0 if dy<0 else 10),Y+dy+(0 if dy<0 else 8),f'{y}: {t}',19,V,'middle' if dy<0 else 'start',700)
    guarda('5-co2',1000,476,b,'Concentración de CO2 en Mauna Loa, 1959-2025')
def paisesco2():
    c=pd.read_csv(D+'co2.csv'); c=c[c.year==2025]; mundo('5-emisiones',{a:b for a,b in zip(c.iso_code,c.co2_per_capita) if isinstance(a,str) and b==b},[1,2.5,5,8,12],['#f5efd2','#f6d58e','#f0a860','#dd6b3f','#ad2f2b','#5e1224'],['Menos de 1','1 a 2,5','2,5 a 5','5 a 8','8 a 12','Más de 12'],'Emisiones de CO2 por habitante','Toneladas de CO₂ por habitante, 2025')
def historia():
    c=pd.read_csv(D+'co2.csv'); x0,x1,y0,y1=70,790,60,430; fx=lambda y:x0+(y-1900)/125*(x1-x0); fy=lambda v:y1-v/13*(y1-y0); b=ejes(x0,y0,x1,y1,range(1900,2021,20),range(0,13,3),fx,fy)+tx(20,34,'Miles de millones de toneladas de CO₂ al año',21,V,w=700)
    for p,n,co,dy in(('China','China','#c62828',0),('United States','Estados Unidos',A,0),('India','India','#d9862a',-6),('European Union (27)','Unión Europea',V,14)):
        q=c[(c.country==p)&(c.year>=1900)]; Q=[(fx(y),fy(v/1000)) for y,v in zip(q.year,q.co2) if v==v]; b+=linea(Q,co,5)+tx(x1+12,Q[-1][1]+7+dy,n,21,co,w=700)
    guarda('5-historia',1000,476,b,'Emisiones de CO2 desde 1900')
if __name__=='__main__': keeling(); paisesco2(); historia()
