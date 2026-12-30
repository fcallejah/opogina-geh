from comun import *
def servicios(): mundo('9-servicios',ultimo('esrv'),[30,40,50,60,70],['#f5efd2','#cfe0ee','#9cc3e0','#5f97c9','#2b67a3','#143a66'],['Menos de 30','30 a 40','40 a 50','50 a 60','60 a 70','Más de 70'],'Empleo en los servicios','% de los ocupados que trabaja en los servicios')
def triangular():
    a,i,s=ultimo('eagr'),ultimo('eind'),ultimo('esrv'); Ax,Ay,S_=110,560,640; h=S_*math.sqrt(3)/2
    f=lambda g,n,v:(Ax+(n+v/2)/100*S_,Ay-v/100*h)   # base: agricultura (izq.) - industria (der.); arriba, servicios
    b=f'<path d="M{Ax} {Ay}h{S_}l-{S_/2} -{h:.1f}z" fill="#fbfaf4" stroke="#444" stroke-width="2"/>'
    for t in range(20,100,20):
        for p,q in((f(100-t,0,t),f(0,100-t,t)),(f(t,0,100-t),f(t,100-t,0)),(f(100-t,t,0),f(0,t,100-t))): b+=linea([p,q],L,1.3)
        x,y=f(100-t,0,t); b+=tx(x-10,y+5,t,17,'#2b67a3','end')
        x,y=f(t,100-t,0); b+=tx(x+4,y+24,t,17,'#2f7d46','middle')
        x,y=f(0,t,100-t); b+=tx(x+10,y+4,t,17,'#8a5a33')
    b+=tx(Ax-6,Ay-300,'Servicios %',21,'#2b67a3','middle',700,f' transform="rotate(-60 {Ax+90} {Ay-260})"')+tx(Ax+S_/2,Ay+56,'Agricultura %',21,'#2f7d46','middle',700)+tx(Ax+S_-60,Ay-300,'Industria %',21,'#8a5a33','middle',700,f' transform="rotate(60 {Ax+S_-70} {Ay-290})"')
    for k,n,dx,dy,al,c in(('ESP','España',14,0,'start',R),('USA','EE. UU.',-14,-6,'end',A),('CHN','China',14,8,'start',A),('IND','India',14,6,'start',A),('ETH','Etiopía',-14,6,'end',A),('NER','Níger',-14,-2,'end',A),('DEU','Alemania',16,10,'start',A),('BRA','Brasil',-12,8,'end',A),('VNM','Vietnam',14,6,'start',A),('NGA','Nigeria',-14,6,'end',A)):
        T_=a[k]+i[k]+s[k]; x,y=f(a[k]/T_*100,i[k]/T_*100,s[k]/T_*100); b+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="9" fill="{c}" stroke="#fff" stroke-width="2"/>'+tx(x+dx,y+dy,n,20,'#222',al,700,' paint-order="stroke" stroke="#fbfaf4" stroke-width="5"'); print(n,round(a[k],1),round(i[k],1),round(s[k],1))
    b+=tx(790,170,'Cuanto más arriba,',19)+tx(790,196,'más servicios. Con el',19)+tx(790,222,'desarrollo, los países',19)+tx(790,248,'pasan de la esquina',19)+tx(790,274,'izquierda a la cima.',19); guarda('9-triangular',1000,632,b,'Empleo por sectores en diez países')
def christaller():
    b=''; R_=150; cx,cy=310,300; hx=lambda x,y,r,rot=0:'M'+'L'.join(f'{x+r*math.cos(math.radians(60*k+rot)):.1f} {y+r*math.sin(math.radians(60*k+rot)):.1f}' for k in range(6))+'z'
    e=62; pts=[]
    for q in range(-4,5):
        for r in range(-4,5): x,y=cx+e*(q+r/2)*1.0,cy+e*r*math.sqrt(3)/2; pts.append((x,y,q,r))
    dentro=lambda x,y,m:math.hypot(x-cx,y-cy)<=m
    niv=lambda q,r:3 if (q,r)==(0,0) or ((q-r)%3==0 and (q%3==0 and r%3==0)) else 2 if (q-r)%3==0 else 1
    P=[(x,y,niv(q,r)) for x,y,q,r in pts if dentro(x,y,232)]
    for x,y,n in P: b+=f'<path d="{hx(x,y,e/math.sqrt(3),30)}" fill="none" stroke="#c9b98a" stroke-width="1.5"/>'
    for x,y,n in P:
        if n>=2: b+=f'<path d="{hx(x,y,e)}" fill="none" stroke="{A}" stroke-width="2.6"/>'
    b+=f'<path d="{hx(cx,cy,e*math.sqrt(3),30)}" fill="none" stroke="{R}" stroke-width="5"/>'
    for x,y,n in P: b+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{[0,5,10,17][n]}" fill="{["","#8a7a45",A,R][n]}" stroke="#fff" stroke-width="2"/>'
    for i,(r,c,n,t,u) in enumerate(((17,R,'Ciudad grande','Hospital, universidad, ópera.','Alcance largo: hay pocas.'),(10,A,'Ciudad pequeña','Instituto, notaría, supermercado.','Alcance medio.'),(5,'#8a7a45','Pueblo','Panadería, colegio, farmacia.','Alcance corto: hay muchos.'))): y=120+i*130; b+=f'<circle cx="620" cy="{y-6}" r="{r}" fill="{c}"/>'+tx(650,y,n,25,V,w=700)+tx(650,y+29,t,20)+tx(650,y+55,u,20)
    guarda('9-christaller',1000,590,b,'Lugares centrales de Christaller')
if __name__=='__main__': servicios(); triangular(); christaller()
