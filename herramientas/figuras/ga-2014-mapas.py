import cv2,numpy as np,json
from skimage.morphology import skeletonize
exec(open('ajusta.py').read().split('med=cv2')[0]);p=json.load(open('p.json'))
W,H=538,452
from shapely.geometry import Polygon,LineString,box,MultiLineString
from shapely.ops import unary_union,linemerge
caja=box(0,0,W,H)
def d_pol(g): 
    out=''
    for q in (g.geoms if hasattr(g,'geoms') else [g]):
        if q.geom_type!='Polygon' : continue
        for r in [q.exterior,*q.interiors]: out+='M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in r.coords[:-1])+'z'
    return out
DX,DY=2.0,1.5  # la sombra del original desplaza un poco la costa
pr=lambda a:proy(np.asarray(a,float)[:,:2],*p)+[DX,DY]
tierra=unary_union([Polygon(pr(a)).buffer(0) for a in T]).intersection(caja).simplify(.12)
ag=[];
for f in json.load(open('ne_50m_lakes.json'))['features']:
    g=f['geometry']
    for q in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
        a=np.array(q[0]);
        if -15<a[:,0].mean()<35 and 34<a[:,1].mean()<62:
            z=Polygon(pr(a)).buffer(0).intersection(caja)
            if z.area>4: ag.append(z)
rios=''
for f in json.load(open('ne_50m_rivers_lake_centerlines.json'))['features']:
    g=f['geometry']
    if not g or (f['properties'].get('scalerank') or 9)>6: continue
    for l in (g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]):
        a=np.array(l)
        if len(a)<2 or not(-12<a[:,0].mean()<32 and 34<a[:,1].mean()<62): continue
        z=LineString(pr(a)).intersection(caja).intersection(tierra).simplify(.15)
        for q in (z.geoms if hasattr(z,'geoms') else [z]):
            if q.geom_type=='LineString' and q.length>3: rios+='M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in q.coords)
im=cv2.imread('/home/claude/opogina-geh/assets/practicas/ga-2014-a2-historia-1.jpg')
def vias(x0,u=50,k=3,lo=5):
    K=4;q=im[:,x0:x0+540];q=cv2.resize(q,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC).astype(int);B,G,R=q[...,0],q[...,1],q[...,2]
    m=((R-G>u)&(R-B>60)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
    n,l,st,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,n):
        if st[i,4]<K*K*5: m[l==i]=0
    s=skeletonize(m>0);ys,xs=np.where(s);S=set(zip(xs.tolist(),ys.tolist()))
    ve=lambda a:[(a[0]+i,a[1]+j) for i,j in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)) if (a[0]+i,a[1]+j) in S]
    seg=[]
    nodo={a for a in S if len(ve(a))!=2};vis=set()
    for a in nodo:
        for b in ve(a):
            if (a,b) in vis: continue
            L=[a,b];vis.add((a,b))
            while L[-1] not in nodo:
                c=[z for z in ve(L[-1]) if z!=L[-2] and z not in L[-3:]]
                if not c: break
                L.append(c[0])
            vis.add((L[-1],L[-2]));seg.append(L)
    out='';
    gr=[]
    for L in seg:
        a=LineString(L)
        t1=L[0] in nodo and len(ve(L[0]))==1 or L[-1] in nodo and len(ve(L[-1]))==1
        if t1 and a.length<lo: continue
        gr.append(LineString([(x/K,y/K) for x,y in L]).simplify(.45))
    from collections import Counter
    C=Counter(q for a in gr for q in (a.coords[0],a.coords[-1]))
    ex=[(q,i,np.array(q)-np.array(a.coords[1] if q==a.coords[0] else a.coords[-2])) for i,a in enumerate(gr) for q in (a.coords[0],a.coords[-1]) if C[q]==1]
    pares=sorted((np.hypot(u[0][0]-w[0][0],u[0][1]-w[0][1]),a,b) for a,u in enumerate(ex) for b,w in enumerate(ex) if a<b and u[1]!=w[1]);us=set()
    for d,a,b in pares:
        if d>9 or a in us or b in us: continue
        v=np.array(ex[b][0])-np.array(ex[a][0]);c=lambda p,q:float(p@q/(np.hypot(*p)*np.hypot(*q)+1e-6))
        if d<3.5 or (c(ex[a][2],v)>.6 and c(ex[b][2],-v)>.6): us|={a,b};gr.append(LineString([ex[a][0],ex[b][0]]))
    for a in range(len(ex)):
        if a in us: continue
        q=np.array(ex[a][0]);v=ex[a][2]/(np.hypot(*ex[a][2])+1e-6);mejor=LineString([q,q+v*6.5])
        cor=[mejor.intersection(g) for i,g in enumerate(gr) if i!=ex[a][1] and g.intersects(mejor)]
        cor=[k for k in cor if k.geom_type=='Point' and np.hypot(k.x-q[0],k.y-q[1])>.3]
        if cor: k=min(cor,key=lambda k:np.hypot(k.x-q[0],k.y-q[1]));gr.append(LineString([q,(k.x,k.y)]))
    gr=[a for a in gr if a.length>2.2]
    for a in gr: out+='M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in a.coords)
    return out
def panel(x,ano,v):
    return f'<svg x="{x}" y="66" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="#dfeaf3"/><path d="{d_pol(tierra)}" fill="#ecdcc0" stroke="#7fa3bd" stroke-width=".9"/><path d="{"".join(map(d_pol,ag))}" fill="#dfeaf3" stroke="#9bb8cc" stroke-width=".5"/><path d="{rios}" fill="none" stroke="#a5bfd0" stroke-width=".9"/><path d="{v}" fill="none" stroke="#c9341f" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/><g font-size="11"><path d="M10 438h83" stroke="#111" stroke-width="2.5"/><text x="10" y="431">0</text><text x="93" y="431" text-anchor="middle">500 km</text></g></svg><rect x="{x}" y="66" width="{W}" height="{H}" fill="none" stroke="#66757a"/><text x="{x+2}" y="58" font-size="17" font-weight="700">{ano}</text>'
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 526" width="1100" height="526" font-family="Inter,Arial,sans-serif" fill="#14211d"><rect width="1100" height="526" fill="#fff"/><text x="550" y="24" text-anchor="middle" font-size="19" font-weight="700">Red ferroviaria en Europa</text>'+panel(6,1840,vias(0,40,9,7))+panel(556,1880,vias(541))+'</svg>'
open('a2.svg','w').write(s);print(len(s))
from playwright.sync_api import sync_playwright as P
with P() as q:
    b=q.chromium.launch();g=b.new_page(viewport=dict(width=1100,height=526),device_scale_factor=2);g.goto('file:///home/claude/ga14/a2.svg');g.screenshot(path='a2.png')
