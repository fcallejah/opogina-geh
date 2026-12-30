# Piezas comunes de las figuras de geografía: mapamundi por países, climogramas, líneas, barras y pirámides. Todo sale en SVG.
import json,math,re
D='/home/claude/figs/datos/'; S='/home/claude/opogina-geh/assets/figuras/'
V,A,R,G,L,T='#123d34','#4a86c5','#c62828','#d9a441','#c9d3cd','#26352f'
esc=lambda t:str(t).replace('&','&amp;').replace('<','&lt;')
def tx(x,y,t,s=22,c=T,a='start',w=400,extra=''): return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{s}" fill="{c}" text-anchor="{a}"'+(f' font-weight="{w}"' if w!=400 else '')+f'{extra}>{esc(t)}</text>'
def es(v,d=0): return (f'{v:,.{d}f}').replace(',',' ').replace('.',',').replace(' ',' ') if abs(v)>=10000 else (f'{v:.{d}f}').replace('.',',')
def linea(p,c=R,w=4,x='',f='none'): return f'<polyline points="{" ".join(f"{a:.1f},{b:.1f}" for a,b in p)}" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"{x}/>'
def rect(x,y,w,h,c,e=''): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{max(0,w):.1f}" height="{max(0,h):.1f}" fill="{c}"{e}/>'
def guarda(n,w,h,cuerpo,titulo):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" font-family="Inter,Arial,sans-serif"><title>{esc(titulo)}</title><rect width="{w}" height="{h}" fill="#fff"/>{cuerpo}</svg>'
    open(S+n+'.svg','w',encoding='utf8').write(s); print(n,w,h,len(s)//1024,'KB')
# Equal Earth: proyección equivalente (Šavrič, Patterson y Jenny, 2018)
def ee(lo,la,k=1):
    A1,A2,A3,A4=1.340264,-.081106,.000893,.003796; M=math.sqrt(3)/2; t=math.asin(M*math.sin(math.radians(la))); q=t*t; r=q**3
    return math.radians(lo)*math.cos(t)/(M*(A1+3*A2*q+r*(7*A3+9*A4*q))),-t*(A1+A2*q+r*(A3+A4*q))
def paises(res='110m'):
    o=[]
    for f in json.load(open(D+f'ne_{res}_admin_0_countries.geojson'))['features']:
        if f['properties']['ADM0_A3']=='FRA' and f['geometry']['type']=='MultiPolygon':   # la Guayana Francesa va aparte
            P=f['geometry']['coordinates']; g=[p for p in P if p[0][0][0]<-40]; f={**f,'geometry':{'type':'MultiPolygon','coordinates':[p for p in P if p not in g]}}
            o.append({'properties':{**f['properties'],'ADM0_A3':'GUF','ISO_A3_EH':'GUF'},'geometry':{'type':'MultiPolygon','coordinates':g}})
        o.append(f)
    return o
def iso(p): return p['ISO_A3_EH'] if p.get('ISO_A3_EH','-99')!='-99' else p['ADM0_A3']
def camino(g,f):
    P=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']; o=''
    for p in P:
        for r in p:
            q=[f(*c[:2]) for c in r]; u=None; s=[]
            for x,y in q:
                z=(round(x,1),round(y,1))
                if z!=u: s.append(z); u=z
            if len(s)>2: o+='M'+'L'.join(f'{x:g} {y:g}' for x,y in s)+'z'
    return o
W0=1000; E0=W0/(2*ee(180,0)[0]); 
def fmundo(lo,la,dx=0,dy=0): x,y=ee(lo,la); return W0/2+x*E0*.985+dx,246+y*E0*.985+dy
def oceano(c='#e6eff4'):
    q=[fmundo(180,l) for l in range(-60,86,3)]+[fmundo(-180,l) for l in range(85,-61,-3)]; return f'<path d="M{"L".join(f"{x:.1f} {y:.1f}" for x,y in q)}z" fill="{c}"/>'
def reticula():
    o=''
    for la,n in((0,'Ecuador'),(23.44,'Trópico de Cáncer'),(-23.44,'Trópico de Capricornio')):
        o+=linea([fmundo(l,la) for l in(-180,180)],'#8fa6b0',1.2,' stroke-dasharray="6 5"')
    return o
def mundo(n,datos,cortes,col,etq,titulo,leyenda,sin='#d8d8d2',extra=''):
    """datos: ISO3→valor. cortes: límites superiores de cada clase menos la última."""
    b=''
    for f in paises():
        p=f['properties']
        if p['ADM0_A3']=='ATA': continue
        v=datos.get(iso(p)); c=sin if v is None else col[sum(v>=k for k in cortes)]
        b+=f'<path d="{camino(f["geometry"],fmundo)}" fill="{c}"/>'
    b=oceano()+reticula()+f'<g stroke="#fff" stroke-width=".7" stroke-linejoin="round">{b}</g>'+extra
    y=506; b+=tx(20,y,leyenda,24,V,w=700); n_=len(col); w=(W0-40)/(n_+1)
    for i,(c,e) in enumerate(list(zip(col,etq))+[(sin,'Sin datos')]): x=20+i*w; b+=rect(x,y+16,w-8,24,c)+tx(x,y+66,e,21)
    guarda(n,W0,592,b,titulo)
def ultimo(k):
    d={}
    for x in json.load(open(D+f'wb_{k}.json'))[1]:
        if x['value'] is not None and x['countryiso3code'] and x['date']>d.get(x['countryiso3code'],('',0))[0]: d[x['countryiso3code']]=(x['date'],x['value'])
    return {a:b[1] for a,b in d.items()}
def climo(x,y,w,h,nom,sub,T_,P_,pmax,tmin=0,c=None):
    """Climograma de Walter-Gaussen: P = 2T. El eje va de tmin a pmax/2 grados."""
    x0,x1,y0,y1=x+46,x+w-54,y+70,y+h-34; tm=pmax/2; f=lambda t:y1-(t-tmin)/(tm-tmin)*(y1-y0); m=(x1-x0)/12; o=rect(x,y,w,h,'#fff',f' stroke="{L}"')
    o+=tx(x+w/2,y+29,nom,22,V,'middle',700)+tx(x+w/2,y+53,sub,17,'#4a5a54','middle')
    paso=10 if tm-tmin<=62 else 20 if tm-tmin<=80 else 25
    for t in range(int(tmin),int(tm)+1,paso):
        o+=linea([(x0,f(t)),(x1,f(t))],L if t else '#666',1 if t else 1.6)+tx(x0-7,f(t)+6,t,16,R,'end')
        if t>=0: o+=tx(x1+7,f(t)+6,2*t,16,'#2b67a3')
    for i in range(12):
        a=max(0,min(P_[i],pmax)); o+=rect(x0+i*m+m*.14,f(a/2),m*.72,f(0)-f(a/2),A)
        if P_[i]>pmax: o+=tx(x0+i*m+m/2,f(tm)-4,P_[i],13,'#2b67a3','middle')
        o+=tx(x0+i*m+m/2,y1+21,'EFMAMJJASOND'[i],15,T,'middle')
    q=[(x0+i*m+m/2,f(t)) for i,t in enumerate(T_)]; o+=linea(q,R,3.2)
    return o+tx(x0-8,y0-9,'°C',15,R,'end')+tx(x1+8,y0-9,'mm',15,'#2b67a3')
def ejes(x0,y0,x1,y1,xs,ys,fx,fy,ex=str,ey=str):
    o=''
    for v in ys: o+=linea([(x0,fy(v)),(x1,fy(v))],L if v else '#777',1.2)+tx(x0-10,fy(v)+7,ey(v),20,T,'end')
    for v in xs: o+=tx(fx(v),y1+30,ex(v),20,T,'middle')
    return o
def piramide(x,y,w,h,nom,H,M,tope,paso):
    """H y M: % de la población total por grupos de 5 años, de abajo arriba."""
    c=x+w/2; hue=26; k=(w/2-hue-14)/tope; n=len(H); y0,y1=y+62,y+h-40; b=(y1-y0)/n; o=rect(x,y,w,h,'#fff',f' stroke="{L}"')+tx(c,y+32,nom,24,V,'middle',700)+tx(x+16,y+56,'Hombres',18,A,w=700)+tx(x+w-16,y+56,'Mujeres',18,R,'end',700)
    v=paso
    while v<=tope:
        for s in(-1,1): X=c+s*(hue+v*k); o+=linea([(X,y0),(X,y1)],L,1)+tx(X,y1+24,es(v)+' %',16,T,'middle')
        v+=paso
    for i in range(n):
        Y=y1-(i+1)*b; o+=rect(c-hue-H[i]*k,Y+1,H[i]*k,b-2,A)+rect(c+hue,Y+1,M[i]*k,b-2,R)
        if i%2==0: o+=tx(c,Y+b/2+6,f'{i*5}' if i<n-1 else f'{i*5}+',16,T,'middle')
    return o
