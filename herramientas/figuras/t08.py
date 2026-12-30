from comun import *; import pandas as pd
E_=pd.read_csv(D+'energia.csv')
def areas(n,q,cols,x0,x1,y0,y1,xs,ys,esc,tit,ey=str):
    pass
def pila(n,d,L_,a0,a1,tope,paso,rotulo,titulo,div):
    x0,x1,y0,y1=80,760,60,440; fx=lambda y:x0+(y-a0)/(a1-a0)*(x1-x0); fy=lambda v:y1-v/tope*(y1-y0); ys=[y for y in d.year if a0<=y<=a1]; ac=[0]*len(ys); b=''; et=[]
    d=d.set_index('year')
    for c,no,co in L_:
        v=[sum(max(0,float(d.loc[y,k])) if d.loc[y,k]==d.loc[y,k] else 0 for k in c.split('+'))/div for y in ys]; nu=[a+b_ for a,b_ in zip(ac,v)]
        b+='<path d="M'+'L'.join(f'{fx(y):.1f} {fy(t):.1f}' for y,t in zip(ys,nu))+'L'+'L'.join(f'{fx(y):.1f} {fy(t):.1f}' for y,t in list(zip(ys,ac))[::-1])+f'z" fill="{co}" stroke="#fff" stroke-width=".8"/>'; et.append([fy((ac[-1]+nu[-1])/2),no,co,v[-1]]); ac=nu
    T_=ac[-1]
    for i in range(1,len(et)): et[i][0]=min(et[i][0],et[i-1][0]-27)
    b+=''.join(tx(x1+12,y+7,f'{no}: {es(v/T_*100)} %',19,co if co not in('#e8c33a','#f2cf4a') else '#94760c',w=700) for y,no,co,v in et); print(n,ys[-1],[(no,round(v/T_*100,1)) for _,no,_,v in et])
    guarda(n,1000,486,ejes(x0,y0,x1,y1,[y for y in range(a0,a1+1,20 if a1-a0>60 else 10 if a1-a0>30 else 5)],range(0,tope+1,paso),fx,fy)+b+tx(20,34,rotulo,21,V,w=700),titulo)
def mundial(): pila('8-energia',E_[E_.country=='World'],[('coal_consumption','Carbón','#4b4640'),('oil_consumption','Petróleo','#8a5a33'),('gas_consumption','Gas','#c98d4a'),('nuclear_consumption','Nuclear','#8a5a9c'),('hydro_consumption','Hidráulica','#2b6cb0'),('wind_consumption+solar_consumption','Eólica y solar','#3f9d6b'),('biofuel_consumption+other_renewable_consumption','Otras renov.','#9ccb7a')],1965,2024,200,50,'Miles de teravatios hora al año','Consumo mundial de energía primaria',1000)
def espana(): pila('8-electricidad',E_[E_.country=='Spain'],[('coal_electricity','Carbón','#4b4640'),('oil_electricity','Petróleo','#8a5a33'),('gas_electricity','Gas','#c98d4a'),('nuclear_electricity','Nuclear','#8a5a9c'),('hydro_electricity','Hidráulica','#2b6cb0'),('biofuel_electricity+other_renewable_exc_biofuel_electricity','Otras renov.','#9ccb7a'),('wind_electricity','Eólica','#3f9d6b'),('solar_electricity','Solar','#f2cf4a')],1990,2025,300,100,'Teravatios hora al año','Electricidad producida en España por fuentes',1)
def fabricas():
    x=json.load(open(D+'wbreg.json'))[1]; pa={a['id'] for a in x if a['region']['value']!='Aggregates'}; u={}
    for r in json.load(open(D+'wb_manu.json'))[1]:
        if r['value'] and r['countryiso3code'] in pa and r['date']=='2024': u[r['countryiso3code']]=r['value']/1e9
    NO={'CHN':'China','USA':'Estados Unidos','JPN':'Japón','DEU':'Alemania','IND':'India','KOR':'Corea del Sur','ITA':'Italia','MEX':'México','RUS':'Rusia','FRA':'Francia','GBR':'Reino Unido','BRA':'Brasil','IDN':'Indonesia','ESP':'España','TUR':'Turquía'}; q=sorted(u.items(),key=lambda t:-t[1])[:12]; print(q); b=tx(20,34,'Valor añadido por las fábricas en 2024, en miles de millones de dólares',21,V,w=700)
    for i,(k,v) in enumerate(q): y=56+i*37; w=v/q[0][1]*640; b+=tx(205,y+23,NO[k],20,T,'end')+rect(215,y,w,29,R if k=='CHN' else A)+tx(223+w,y+22,es(v).replace(' ',' ') if v<1000 else f'{int(v)//1000} {int(v)%1000:03d}',19,T,w=700)
    guarda('8-paises',1000,56+12*37+12,b,'Países con más industria')
def weber():
    b='<defs><marker id="f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5b6b73"/></marker></defs>'
    for k,(X,t,p,s1,s2) in enumerate(((20,'La materia pierde peso','M','Siderurgia, azúcar, serrería:','la fábrica va hacia la mina'),(515,'El producto gana peso','C','Cerveza, refrescos, pan:','la fábrica va hacia el mercado'))):
        A1,A2,C=(X+80,390),(X+300,420),(X+330,130); F=(X+160,350) if p=='M' else (X+296,190); b+=rect(X,14,465,520,'#fff',f' stroke="{L}"')+tx(X+232,52,t,24,V,'middle',700)+f'<path d="M{A1[0]} {A1[1]}L{A2[0]} {A2[1]}L{C[0]} {C[1]}z" fill="#eef2ef" stroke="#9aa8a1" stroke-width="2"/>'
        for a,b_ in((A1,F),(A2,F),(F,C)): d=math.hypot(b_[0]-a[0],b_[1]-a[1]); u=((b_[0]-a[0])/d,(b_[1]-a[1])/d); b+=linea([(a[0]+u[0]*20,a[1]+u[1]*20),(b_[0]-u[0]*24,b_[1]-u[1]*24)],'#5b6b73',4,' marker-end="url(#f)"')
        for (x,y),n,c,dx,dy,al in((A1,'Materia prima 1','#8a5a33',0,36,'middle'),(A2,'Materia prima 2','#8a5a33',6,36,'middle'),(C,'Mercado','#2b67a3',0,-24,'middle')): b+=f'<circle cx="{x}" cy="{y}" r="15" fill="{c}"/>'+tx(x+dx,y+dy,n,19,c,al,700)
        b+=rect(F[0]-17,F[1]-17,34,34,R)+tx(F[0]-26,F[1]-12 if p=='M' else F[1]+6,'Fábrica',21,R,'end' ,700)+tx(X+232,488,s1,20,T,'middle')+tx(X+232,514,s2,20,T,'middle')
    guarda('8-weber',1000,548,b,'Localización industrial según Weber')
if __name__=='__main__': mundial(); espana(); fabricas(); weber()
