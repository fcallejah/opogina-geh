from comun import *
VE=['#f3f0d7','#cfe0a8','#93c47d','#4f9d69','#1f6b57','#123d34']; RO=['#2b6cb0','#8fbfe0','#f6e3b4','#f0a860','#d9592f','#8e1b1b']
def densidad(): mundo('6-densidad',ultimo('densidad'),[10,50,100,250,500],['#f5efd2','#f6d58e','#f0a860','#dd6b3f','#ad2f2b','#5e1224'],['Menos de 10','10 a 50','50 a 100','100 a 250','250 a 500','Más de 500'],'Densidad de población por países','Habitantes por km²')
def fecundidad(): mundo('6-fecundidad',ultimo('fecundidad'),[1.5,2.1,3,4,5],RO,['Menos de 1,5','1,5 a 2,1','2,1 a 3','3 a 4','4 a 5','Más de 5'],'Fecundidad por países','Hijos por mujer')
def crecimiento():
    d={}
    import csv
    for r in csv.DictReader(open(D+'pob.csv')):
        n={'World':'Mundo','Africa':'África','Asia':'Asia','Europe':'Europa','Africa (UN)':'África','Asia (UN)':'Asia','Europe (UN)':'Europa','Latin America and the Caribbean (UN)':'Iberoamérica y Caribe','Northern America (UN)':'América del Norte'}.get(r['Entity'])
        if n:
            v=r['Population'] or r['Population (Projected)']
            if v: d.setdefault(n,{})[int(r['Year'])]=(float(v)/1e9,bool(r['Population']))
    print({k:len(v) for k,v in d.items()}); m=d['Mundo']; print(max(m.items(),key=lambda t:t[1][0]),m[2100],m[2026])
    x0,x1,y0,y1=70,830,50,450; fx=lambda y:x0+(y-1950)/150*(x1-x0); fy=lambda v:y1-v/11*(y1-y0); b=ejes(x0,y0,x1,y1,range(1950,2101,25),range(0,11,2),fx,fy)
    hoy=max(y for y,v in m.items() if v[1]); b+=rect(fx(hoy),y0,x1-fx(hoy),y1-y0,'#eef2ef')+tx(fx(hoy)+12,y0+26,'Proyección',20,'#4a5a54')+tx(20,30,'Miles de millones de personas',21,V,w=700)
    for n,c in(('Mundo',V),('Asia','#d9592f'),('África','#8a5a9c'),('Europa',A)):
        if n in d:
            q=sorted(d[n].items()); b+=linea([(fx(y),fy(v)) for y,(v,o) in q if o],c,5)+linea([(fx(y),fy(v)) for y,(v,o) in q if y>=hoy],c,4,' stroke-dasharray="3 9"')+tx(x1+10,fy(d[n][2100][0])+7,f'{n}: {es(d[n][2100][0],1)}',20,c,w=700)
    guarda('6-crecimiento',1000,500,b,'Población mundial, 1950-2100')
def transicion():
    import math as m
    F=['1. Antigua','2. Baja la|mortalidad','3. Baja la|natalidad','4. Moderna','5. Regresiva']; x0,x1,y0,y1=80,980,86,430; w=(x1-x0)/5; b=''
    for i,t in enumerate(F):
        b+=rect(x0+i*w,y0-60,w,y1-y0+60,['#f6f2e4','#e6efe4','#d9e9e2','#e4ecf3','#efe6ee'][i]); [0 for _ in [0]]
        for j,l in enumerate(t.split('|')): b+=tx(x0+i*w+w/2,y0-32+j*25,l,21,V,'middle',700)
    fy=lambda v:y1-v/50*(y1-y0)
    s=lambda t,a,z,c,k:z+(a-z)/(1+m.exp((t-c)*k))
    na=lambda t:s(t,41,10.5,2.45,3.6)-(3.2*(t-3.7) if t>3.7 else 0)*.9+(m.sin(t*9)*.8 if t<1 else 0)
    mo=lambda t:s(t,38,9,1.35,4)+(5.2*m.exp(-((t%.34-.17)/.05)**2) if t<1.02 else 0)+(2.2*(t-3.9) if t>3.9 else 0)
    T_=[i/200*5 for i in range(201)]; X=lambda t:x0+t*w; N_=[(X(t),fy(na(t))) for t in T_]; O=[(X(t),fy(mo(t))) for t in T_]
    k=next(i for i,t in enumerate(T_) if t>1 and na(t)<mo(t)); b+='<path d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in N_[36:k]+O[36:k][::-1])+'z" fill="#d9a441" fill-opacity=".35"/>'
    b+=linea(N_,'#2f7d46',5)+linea(O,R,5)+''.join(tx(x0-10,fy(v)+7,v,20,T,'end') for v in range(0,41,10))+linea([(x0,y1),(x1,y1)],'#777',1.5)+tx(20,18,'‰',20,V,w=700)
    b+=tx(X(2.02),fy(43),'Natalidad',22,'#2f7d46',w=700)+tx(X(.98),fy(12),'Mortalidad',22,R,w=700,a='middle')+tx(X(2.02),fy(22),'Crecimiento',21,'#8a5f12','middle',700)
    e=[('Hasta el XVIII','en Europa'),('Níger, Chad','y Somalia'),('Pakistán','y Kenia'),('Estados Unidos','e Irlanda'),('Japón, Italia','y España')]
    for i,(p,q) in enumerate(e): b+=tx(x0+i*w+w/2,y1+30,p,18,T,'middle')+tx(x0+i*w+w/2,y1+53,q,18,T,'middle')
    guarda('6-transicion',1000,500,b,'Modelo de la transición demográfica')
G5=['0004','0509','1014','1519','2024','2529','3034','3539','4044','4549','5054','5559','6064','6569','7074','7579','80UP']
def edades(pais,ano):
    o=[]
    for s in('MA','FE'): o.append([next(x['value'] for x in json.load(open(D+f'edad_{g}_{s}.json'))[1] if x['countryiso3code']==pais and x['date']==str(ano)) for g in G5])
    t=sum(o[0])+sum(o[1]); return [[v/t*100 for v in q] for q in o]
def piramides():
    b=''
    for i,(p,n) in enumerate((('NER','Níger, 2024'),('ITA','Italia, 2024'))): H,M=edades(p,2024); print(n,round(sum(H[:3])+sum(M[:3]),1),round(sum(H[13:])+sum(M[13:]),1)); b+=piramide(10+i*495,10,485,500,n,H,M,10,5)
    guarda('6-piramides',1000,520,b,'Dos pirámides de población')
if __name__=='__main__': densidad(); fecundidad(); crecimiento(); transicion(); piramides()
