# Trazador: separa una imagen en zonas de color, limpia rótulos y líneas y las devuelve como polígonos SVG.
import cv2,numpy as np
from scipy import ndimage as nd
hx=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],float)
def lee(f): return cv2.cvtColor(cv2.imread(f),cv2.COLOR_BGR2RGB)
def clases(im,pal,tapa=None,tol=34,med=5,minimo=40):
    """pal: lista de colores. Devuelve la matriz de clases; lo que no se parece a ninguno (letras, líneas, tapas) toma la clase vecina."""
    L=cv2.cvtColor(im,cv2.COLOR_RGB2LAB).astype(float); P=cv2.cvtColor(np.array([[hx(c) for c in pal]],dtype='uint8'),cv2.COLOR_RGB2LAB)[0].astype(float)
    d=np.stack([np.sqrt(((L-p)**2).sum(2)) for p in P]); k=d.argmin(0); mal=d.min(0)>tol
    if tapa is not None: mal|=tapa
    # restos finos: fuera lo que desaparece al erosionar
    bien=np.zeros(k.shape,bool)
    for i in range(len(pal)): bien|=cv2.morphologyEx(((k==i)&~mal).astype('uint8'),cv2.MORPH_OPEN,np.ones((3,3),'uint8'))>0
    k=k[tuple(nd.distance_transform_edt(~bien,return_distances=False,return_indices=True))]
    k=cv2.medianBlur(k.astype('uint8'),med)
    for i in range(len(pal)):   # islas diminutas
        n,e,s,_=cv2.connectedComponentsWithStats((k==i).astype('uint8'),connectivity=4)
        for j in range(1,n):
            if s[j,4]<minimo: k[e==j]=255
    if (k==255).any(): k=k[tuple(nd.distance_transform_edt(k==255,return_distances=False,return_indices=True))]
    return k
def suave(c,n=1,tope=4):
    c=c.astype(float)
    for _ in range(n):   # Chaikin con tope: redondea esquinas sin comerse los lados largos
        b=np.roll(c,-1,0); v=b-c; l=np.maximum(np.hypot(*v.T),1e-6)[:,None]; t=np.minimum(.25*l,tope)/l; c=np.stack([c+t*v,b-t*v],1).reshape(-1,2)
    return c
def camino(m,esc=1,dx=0,dy=0,eps=.9,n=1,minimo=12):
    B=24; g=cv2.copyMakeBorder(m.astype('uint8')*255,B,B,B,B,cv2.BORDER_REPLICATE); dx-=B*esc; dy-=B*esc
    g=cv2.resize(g,None,fx=3,fy=3,interpolation=cv2.INTER_LINEAR); g=cv2.GaussianBlur(g,(0,0),1.6); g=(g>127).astype('uint8')
    o=''
    for c in cv2.findContours(g,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)[0]:
        if cv2.contourArea(c)<minimo*9: continue
        c=cv2.approxPolyDP(c,eps*3,True)[:,0]
        if len(c)<3: continue
        c=suave(c,n); o+='M'+'L'.join(f'{x*esc/3+dx:.1f} {y*esc/3+dy:.1f}' for x,y in c)+'z'
    return o
def eje(m,col,w,extra='',corto=7,eps=.9):
    """Líneas finas: esqueleto de la máscara convertido en trazos."""
    from skimage.morphology import skeletonize
    pts=set(zip(*np.nonzero(skeletonize(m>0)))); o=''
    ve=lambda p:[(p[0]+i,p[1]+j) for i in(-1,0,1) for j in(-1,0,1) if (i or j) and (p[0]+i,p[1]+j) in pts]
    gr={p:len(ve(p)) for p in pts}
    for ini in sorted(pts,key=lambda p:(gr[p]!=1,p)):
        if ini not in pts: continue
        L=[ini]; pts.discard(ini)
        while True:
            v=ve(L[-1])
            if not v: break
            L.append(min(v,key=lambda z:abs(z[0]-L[-1][0])+abs(z[1]-L[-1][1]))); pts.discard(L[-1])
        if len(L)>corto:
            c=cv2.approxPolyDP(np.array([(x,y) for y,x in L],'int32'),eps,False)[:,0]; o+='M'+'L'.join(f'{x} {y}' for x,y in c)
    return f'<path d="{o}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"{extra}/>'
def capas(k,pal,orden=None,borde=.8,**a):
    return ''.join(f'<path d="{camino(k==i,**a)}" fill="{pal[i]}" fill-rule="evenodd" stroke="{pal[i]}" stroke-width="{borde}"/>' for i in (orden or range(len(pal))) if (k==i).any())
def lineas(im,color,tol=45,minimo=60,cierre=0,tapa=None,largo=0):
    """Máscara de líneas de un color, sin los trozos pequeños (letras)."""
    m=(np.sqrt(((im.astype(float)-hx(color))**2).sum(2))<tol)
    if tapa is not None: m&=~tapa
    m=m.astype('uint8')
    if cierre: m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(cierre,cierre)))
    n,e,s,_=cv2.connectedComponentsWithStats(m,connectivity=8)
    for j in range(1,n):
        if s[j,4]<minimo or max(s[j,2],s[j,3])<largo: m[e==j]=0
    return m>0
