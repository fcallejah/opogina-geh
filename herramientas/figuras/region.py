# Mapas regionales en proyección acimutal equivalente de Lambert: relieve, climas o países
from comun import *; import numpy as np,io,base64,rasterio
from rel import tile,pinta; from PIL import Image
from shapely.geometry import shape,box,Polygon,LineString; from shapely.ops import unary_union
RA=[(0,'#8fbf8a'),(200,'#bcd795'),(500,'#eee3a8'),(1000,'#dcb476'),(2000,'#b98350'),(3500,'#8f5c3a'),(5000,'#f4f0ec')]
halo=' paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"'
class Reg:
    """centro (lo0,la0), anchura en km y proporción alto/ancho; salida de 1000 px de ancho"""
    def __init__(s,lo0,la0,km,prop,dx=0,dy=0): s.l0,s.p0,s.s=math.radians(lo0),math.radians(la0),1000/km; s.h=round(1000*prop); s.dx,s.dy=dx*s.s,dy*s.s
    def f(s,lo,la):
        l,p=math.radians(lo),math.radians(la); c=1+math.sin(s.p0)*math.sin(p)+math.cos(s.p0)*math.cos(p)*math.cos(l-s.l0)
        if c<.25: c=.25
        k=6371*math.sqrt(2/c); return 500+k*math.cos(p)*math.sin(l-s.l0)*s.s-s.dx,s.h/2-k*(math.cos(s.p0)*math.sin(p)-math.sin(s.p0)*math.cos(p)*math.cos(l-s.l0))*s.s-s.dy
    def inv(s,esc=1.4):
        W,H=int(1000*esc),int(s.h*esc); X,Y=np.meshgrid((np.arange(W)+.5)/esc,(np.arange(H)+.5)/esc); x=(X-500+s.dx)/s.s/6371; y=-(Y-s.h/2+s.dy)/s.s/6371; r=np.hypot(x,y)+1e-9; c=2*np.arcsin(np.clip(r/2,0,1))
        la=np.arcsin(np.clip(np.cos(c)*math.sin(s.p0)+y*np.sin(c)*math.cos(s.p0)/r,-1,1)); lo=s.l0+np.arctan2(x*np.sin(c),r*math.cos(s.p0)*np.cos(c)-y*math.sin(s.p0)*np.sin(c)); return (np.degrees(lo)+540)%360-180,np.degrees(la)
    def alturas(s,z,esc=1.4):
        lo,la=s.inv(esc); n=2**z; x=(lo+180)/360*n; y=(1-np.arcsinh(np.tan(np.radians(np.clip(la,-85,85))))/math.pi)/2*n; tx_,ty=np.floor(x).astype(int)%n,np.clip(np.floor(y).astype(int),0,n-1); M=np.zeros(lo.shape,'f4')
        px,py=((x%1)*256).astype(int),((y%1)*256).astype(int)
        for a,b in {(int(a),int(b)) for a,b in zip(tx_.ravel()[::7],ty.ravel()[::7])}|{(int(a),int(b)) for a,b in zip(tx_[::3].ravel(),ty[::3].ravel())}:
            m=(tx_==a)&(ty==b); M[m]=tile(z,a,b)[py[m],px[m]]
        return M
    def img(s,I,q=80):
        b=io.BytesIO(); Image.fromarray(I).save(b,'WEBP',quality=q,method=6); return f'<image width="1000" height="{s.h}" preserveAspectRatio="none" href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>'
    def relieve(s,z,k,RAMPA=RA):
        from scipy.ndimage import gaussian_filter; M=s.alturas(z); T_=M>0
        lo,la=s.inv(1.4); t=shape_mask(s,1.4); M2=np.where(t,np.maximum(M,1),-1); km=1000/s.s/1400*1000; return s.img(pinta(M2,RAMPA,k=k,cell=km))
    def clima(s,colores,esc=1.6):
        with rasterio.open('/home/claude/recon2/mapas/beck/Beck_KG_V1_present_0p083.tif') as r: cl=r.read(1)
        lo,la=s.inv(esc); h,w=cl.shape; c=cl[np.clip(((90-la)/180*h).astype(int),0,h-1),np.clip(((lo+180)/360*w).astype(int),0,w-1)]; I=np.zeros(c.shape+(3,),'u1'); I[:]=(230,239,244)
        for v,x in colores.items(): I[c==v]=[int(x[i:i+2],16) for i in(1,3,5)]
        return s.img(I,92)
    def cerca(s,g):   # quita lo que queda al otro lado del globo
        lo,la=math.degrees(s.l0),math.degrees(s.p0); return g.intersection(box(lo-88,max(-89,la-72),lo+88,min(89.5,la+72)))
    def geo(s,g):
        """polígono → path, con vértices densificados y recorte al marco"""
        o=''; g=s.cerca(g)
        for p in getattr(g,'geoms',[g]):
            if p.geom_type!='Polygon' or p.is_empty: continue
            q=[s.f(*c[:2]) for c in p.exterior.coords]; P_=Polygon(q)
            if not P_.is_valid: P_=P_.buffer(0)
            P_=P_.intersection(box(-3,-3,1003,s.h))
            for u in getattr(P_,'geoms',[P_]):
                if u.geom_type=='Polygon' and u.area>3: u=u.simplify(.5); o+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in u.exterior.coords)+'z'
        return o
    def paises(s,color,borde='#fff',w=1): 
        b=''
        for f in P50():
            d=s.geo(f[1])
            if d: b+=f'<path d="{d}" fill="{color(f[0])}"/>'
        return f'<g stroke="{borde}" stroke-width="{w}" stroke-linejoin="round">{b}</g>'
    def rot(s,lo,la,t,z=20,c='#2b1a10',a=0,dx=0,dy=0,w=700,al='middle'):
        x,y=s.f(lo,la); x+=dx; y+=dy; return ''.join(tx(x,y+i*z*1.03,l,z,c,al,w,halo+(f' transform="rotate({a} {x:.0f} {y:.0f})"' if a else '')) for i,l in enumerate(t.split('|')))
    def punto(s,lo,la,t='',r=5,c='#c62828',z=17,al='start',dx=9,dy=6): x,y=s.f(lo,la); return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{c}" stroke="#fff" stroke-width="1.5"/>'+(tx(x+dx,y+dy,t,z,'#4a1010',al,700,halo) if t else '')
    def rio(s,nombres,c='#2b6cb0',w=2.2):
        b=''
        for f in json.load(open(D+'ne_50m_rivers_lake_centerlines.geojson'))['features']:
            if f['properties'].get('name') in nombres or nombres=='*' and f['properties'].get('scalerank',9)<=3:
                g=shape(f['geometry'])
                for l in getattr(g,'geoms',[g]):
                    q=LineString([s.f(*c_[:2]) for c_ in l.coords]).intersection(box(0,0,1000,s.h)) if len(l.coords)>1 else None
                    for u in getattr(q,'geoms',[q]) if q is not None and not q.is_empty else []:
                        if u.geom_type=='LineString': b+=linea(u.simplify(.6).coords,c,w)
        return b
_P=[]
def P50():
    if not _P:
        for f in json.load(open(D+'ne_50m_admin_0_countries.geojson'))['features']: g=shape(f['geometry']).buffer(0); _P.append((f['properties'],g))
    return _P
def shape_mask(s,esc):
    from PIL import ImageDraw; H,W=int(s.h*esc),int(1000*esc); m=Image.new('L',(W,H)); d=ImageDraw.Draw(m)
    for f in json.load(open(D+'ne_50m_land.geojson'))['features']:
        g=s.cerca(shape(f['geometry']).buffer(0))
        for p in getattr(g,'geoms',[g]):
            if p.geom_type!='Polygon' or p.is_empty: continue
            q=[s.f(*c[:2]) for c in p.exterior.coords]; X=[a for a,b in q]; Y=[b for a,b in q]
            if max(X)<0 or min(X)>1000 or max(Y)<0 or min(Y)>s.h: continue
            d.polygon([(a*esc,b*esc) for a,b in q],fill=1)
            for h_ in p.interiors: d.polygon([(a*esc,b*esc) for a,b in [s.f(*c[:2]) for c in h_.coords]],fill=0)
    return np.asarray(m)==1
def escala(y,R=RA):
    b=tx(16,y+22,'Altitud (m)',20,V,w=700)
    for i,(a,c) in enumerate(R): b+=rect(160+i*118,y+4,34,22,c,' stroke="#999"')+tx(200+i*118,y+22,(f'{a}' if a<1000 else f'{a//1000} {a%1000:03d}')+('+' if a==R[-1][0] else ''),19)
    return b
def leyenda(y,L_,n=4,z=19):
    b=''
    for i,(c,t) in enumerate(L_): x=16+(i%n)*(984/n); b+=rect(x,y+(i//n)*36,32,24,c,' stroke="#888"')+tx(x+41,y+19+(i//n)*36,t,z)
    return b
