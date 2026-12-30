from comun import *; from clima import normal
import numpy as np,rasterio,base64,io,os
from PIL import Image
# ---- Köppen-Geiger mundial (Beck et al., 2018, CC BY 4.0), en Equal Earth
def raster_ee(cl,colores,ancho=2000):
    """clases en rejilla regular (90 a -90) → imagen en Equal Earth recortada a 85N-60S"""
    k=ancho/W0; H=int(490*k); X,Y=np.meshgrid((np.arange(ancho)+.5)/k,(np.arange(H)+.5)/k)
    lat=np.linspace(-60,85,1451); yy=np.array([fmundo(0,l)[1] for l in lat]); la=np.interp(Y,yy[::-1],lat[::-1],left=np.nan,right=np.nan)
    an=np.array([fmundo(180,l)[0]-500 for l in lat]); lo=(X-500)/np.interp(la,lat,an)*180; ok=(np.abs(lo)<=180)&~np.isnan(la)
    h,w=cl.shape; i=np.clip(((90-np.nan_to_num(la))/180*h).astype(int),0,h-1); j=np.clip(((np.clip(lo,-180,180)+180)/360*w).astype(int),0,w-1); c=np.where(ok,cl[i,j],0)
    out=np.zeros((H,ancho,4),'u1')
    for v,h_ in colores.items(): out[c==v]=[int(h_[q:q+2],16) for q in(1,3,5)]+[255]
    im=Image.fromarray(out); b=io.BytesIO(); im.save(b,'WEBP',lossless=True,method=6); return f'<image x="0" y="0" width="{W0}" height="{H/k:.1f}" href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>'
K={1:('Af','#1746c8'),2:('Am','#1e84f0'),3:('Aw','#63b4f2'),4:('BWh','#d7301f'),5:('BWk','#f39a90'),6:('BSh','#f08c1e'),7:('BSk','#fcd684'),8:('Cs','#e8dc2c'),9:('Cs','#e8dc2c'),10:('Cs','#e8dc2c'),11:('Cw','#8ede8a'),12:('Cw','#8ede8a'),13:('Cw','#8ede8a'),14:('Cfa','#c3e86a'),15:('Cfb','#53b956'),16:('Cfb','#53b956'),29:('ET','#a9b0b4'),30:('EF','#6c757b')}
for v in(17,18,21,22,25,26): K[v]=('Da, Db','#4bb9e2')
for v in(19,20,23,24,27,28): K[v]=('Dc, Dd','#17697f')
def koppen():
    with rasterio.open('/home/claude/recon2/mapas/beck/Beck_KG_V1_present_0p083.tif') as r: cl=r.read(1)
    b=oceano()+raster_ee(cl,{v:c for v,(n,c) in K.items()})+reticula()
    Y=502; col=[('Af','Ecuatorial'),('Am','Monzónico'),('Aw','Sabana'),('BWh','Desierto cálido'),('BWk','Desierto frío'),('BSh','Estepa cálida'),('BSk','Estepa fría'),('Cs','Mediterráneo'),('Cw','De invierno seco'),('Cfa','Subtropical húmedo'),('Cfb','Oceánico'),('Da, Db','Continental'),('Dc, Dd','Boreal'),('ET','Tundra'),('EF','Hielo')]
    C={n:c for n,c in K.values()}
    for i,(n,t) in enumerate(col): x=16+(i//3)*198; y=Y+(i%3)*42; b+=rect(x,y,30,28,C[n])+tx(x+38,y+13,n,17,V,w=700)+tx(x+38,y+30,t,16)
    guarda('4-koppen',W0,632,b,'Climas del mundo según Köppen-Geiger')
def climogramas():
    E=[('SNM00048698',1991,'A','Tropical','Singapur · Af',240,0),('AG000060680',1961,'B','Seco','Tamanrasset, Argelia · BWh',120,0),('IT000016239',1961,'C','Templado','Roma, Italia · Csa',120,0),('RSM00027612',1961,'D','Continental','Moscú, Rusia · Dfb',120,-20),('USW00027502',1961,'E','Polar','Utqiagvik, Alaska · ET',80,-40),('CHM00055591',1961,'H','Alta montaña','Lhasa, Tíbet · 3 650 m',120,-20)]
    b=''
    for i,(s,a,k,n,t,pm,tm) in enumerate(E):
        T_,P_,*_=normal(s,a,a+29); print(n,T_,P_,round(np.mean(T_),1),sum(P_)); x,y=10+(i%2)*495,10+(i//2)*340
        b+=climo(x,y,485,330,n,f'{t} · {es(np.mean(T_),1)} °C · {sum(P_)} mm',T_,P_,pm,tm)+rect(x+10,y+8,32,32,V)+tx(x+26,y+32,k,23,'#fff','middle',700)
    guarda('4-climogramas',1000,1030,b,'Los seis grupos de climas')
def circulacion():
    b=rect(0,0,1000,640,'#fff'); cx,cy,r=330,330,250
    import math as m
    P=lambda la,rr:(cx+rr*m.cos(m.radians(la)),cy-rr*m.sin(m.radians(la)))
    # hemisferio norte y sur: media esfera derecha, con fajas
    fj=[(0,12,'#cfe8d2'),(12,40,'#f6e2b8'),(40,70,'#cfe0f1'),(70,90,'#e9eef2')]
    b+=f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#e6eff4"/>'
    for a,c_,co in fj:
        for s in(1,-1):
            y1,y2=cy-s*r*m.sin(m.radians(a)),cy-s*r*m.sin(m.radians(c_)); x1,x2=r*m.cos(m.radians(a)),r*m.cos(m.radians(c_)); w=1 if s==1 else 0
            b+=f'<path d="M{cx-x1:.1f} {y1:.1f}L{cx+x1:.1f} {y1:.1f}A{r} {r} 0 0 {1-w} {cx+x2:.1f} {y2:.1f}L{cx-x2:.1f} {y2:.1f}A{r} {r} 0 0 {1-w} {cx-x1:.1f} {y1:.1f}z" fill="{co}"/>'
    b+='<defs><marker id="f" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>'
    fl=lambda x1,y1,x2,y2,c,w=4,q=0:f'<path d="M{x1:.1f} {y1:.1f}Q{(x1+x2)/2+q:.1f} {(y1+y2)/2:.1f} {x2:.1f} {y2:.1f}" fill="none" stroke="{c}" stroke-width="{w}" marker-end="url(#f)"/>'
    for la in(0,30,60,-30,-60):
        y=cy-r*m.sin(m.radians(la)); x=r*m.cos(m.radians(la)); b+=linea([(cx-x,y),(cx+x,y)],'#6f8791',1.4,' stroke-dasharray="7 5"')
    b+=f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#45606b" stroke-width="2"/>'
    ys=lambda la:cy-r*m.sin(m.radians(la))
    # vientos en superficie: salen hacia el norte o el sur y el giro de la Tierra los va curvando
    vi=lambda x,l1,lc,l2,d,c,s:f'<path d="M{x:.1f} {ys(s*l1):.1f}Q{x-d*.04:.1f} {ys(s*lc):.1f} {x+d:.1f} {ys(s*l2):.1f}" fill="none" stroke="{c}" stroke-width="4" marker-end="url(#f)"/>'
    for s in(1,-1):
        for dx in(-105,0,105): b+=vi(cx+dx+38,28,9,5,-72,'#b3541e',s)
        for dx in(-88,0,88): b+=vi(cx+dx-32,33,51,55,66,'#2b67a3',s)
        for dx in(-34,34): b+=vi(cx+dx+22,79,66,64.5,-46,'#5b6b73',s)
    # células: óvalos cerrados que siguen la curva del globo
    def cel(a,c_,s,co,giro):
        q=[]; N=120
        for i in range(N+1):
            t=2*m.pi*i/N*giro; u=lambda v,e:m.copysign(abs(v)**e,v); q.append(P(s*((a+c_)/2+(c_-a)/2*.86*u(m.cos(t),.88)),r+38+26*u(m.sin(t),.88)))
        k=[(q[i],q[i+4]) for i in(29,59,89,116)]; o=linea(q,co,4)
        for (x0,y0),(x1,y1) in k:
            g=m.degrees(m.atan2(y1-y0,x1-x0)); o+=f'<path d="M-8 -8L9 0L-8 8z" fill="{co}" transform="translate({x0:.1f} {y0:.1f}) rotate({g:.0f})"/>'
        return o
    # en Hadley y polar el aire sube en el lado de latitud baja; en Ferrel, al revés
    for s in(1,-1): b+=cel(0,30,s,'#b3541e',-1)+cel(30,60,s,'#2b67a3',1)+cel(60,90,s,'#5b6b73',-1)
    # rótulos
    for la,t1,t2,c in((0,'0° Baja presión ecuatorial','Aire que sube: lluvia todo el año','#24703a'),(30,'30° Altas subtropicales','Aire que baja: grandes desiertos','#b3541e'),(60,'60° Bajas subpolares','Frente polar: borrascas','#2b67a3'),(88,'90° Alta polar','Aire frío y pesado: poca nieve','#5b6b73')):
        x,y=P(la,r+66); y={0:cy,30:ys(30)+4,60:ys(60)+6,88:46}[la]; b+=linea([(x+4 if la!=88 else cx+30,y),(652,y)],'#8fa6b0',1.4)+tx(660,y-3,t1,24,c,w=700)+tx(660,y+25,t2,21)
    b+=tx(660,430,'Vientos en superficie',24,V,w=700)
    for i,(c,t) in enumerate((('#b3541e','Alisios'),('#2b67a3','Vientos del oeste'),('#5b6b73','Levantes polares'))): b+=fl(664,461+i*36,706,461+i*36,c)+tx(722,468+i*36,t,22)
    b+=tx(660,590,'Los óvalos del borde son las células:',19)+tx(660,614,'Hadley, Ferrel y polar.',19)
    guarda('4-circulacion',1000,650,b,'Circulación general de la atmósfera')
def anomalia():
    A_=[]
    for l in open(D+'gistemp2.csv'):
        p=l.split(',')
        if p[0].isdigit() and p[13] not in('***',''): A_.append((int(p[0]),float(p[13])))
    base=sum(v for y,v in A_ if y<=1900)/21; A_=[(y,v-base) for y,v in A_]; print(A_[-3:])
    x0,x1,y0,y1=90,970,40,440; fx=lambda y:x0+(y-1880)/(2026-1880)*(x1-x0); fy=lambda v:y1-(v+.3)/2*(y1-y0); b=ejes(x0,y0,x1,y1,range(1880,2021,20),[0,.5,1,1.5],fx,fy,ey=lambda v:es(v,1) if v else '0')
    w=(x1-x0)/146
    for y,v in A_: t=min(1,max(0,v/1.4)); c=('#%02x%02x%02x'%tuple(int(a+(b_-a)*t) for a,b_ in zip((246,214,170),(176,24,24)))) if v>0 else '#8fbbe0'; b+=rect(fx(y)-w*.45,min(fy(0),fy(v)),w*.9,abs(fy(v)-fy(0)),c)
    m=[(A_[i][0],sum(v for _,v in A_[i-5:i+5])/10) for i in range(5,len(A_)-4)]; b+=linea([(fx(y),fy(v)) for y,v in m],V,4)
    b+=linea([(x0,fy(1.5)),(x1,fy(1.5))],R,2.4,' stroke-dasharray="9 6"')+tx(100,fy(1.5)-10,'Límite de 1,5 °C del Acuerdo de París',21,R,w=700)+tx(100,fy(1)-60,'Media de diez años',21,V,w=700)+tx(20,24,'°C sobre la media de 1880-1900',21,V,w=700)
    guarda('4-calentamiento',1000,490,b,'Temperatura media mundial')
if __name__=='__main__': koppen(); climogramas(); circulacion(); anomalia()
