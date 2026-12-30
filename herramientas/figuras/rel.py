# Relieve a partir de Terrain Tiles (AWS; datos abiertos SRTM, EU-DEM y ETOPO1)
import numpy as np,io,math,os,urllib.request
from PIL import Image
D='/home/claude/figs/datos/tiles/'
def tile(z,x,y):
    f=D+f'{z}_{x}_{y}.png'
    if not os.path.exists(f):
        with urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=60) as r: open(f,'wb').write(r.read())
    a=np.asarray(Image.open(f).convert('RGB')).astype('f4'); return a[...,0]*256+a[...,1]+a[...,2]/256-32768
def merc(lo,la,z): n=256*2**z; return (lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
def mosaico(L0,B0,L1,B1,z):
    """alturas en Mercator, esquina superior izquierda en px globales"""
    x0,y0=merc(L0,B1,z); x1,y1=merc(L1,B0,z); X0,Y0,X1,Y1=int(x0//256),int(y0//256),int(x1//256),int(y1//256)
    M=np.vstack([np.hstack([tile(z,x,y) for x in range(X0,X1+1)]) for y in range(Y0,Y1+1)]); a,b=int(x0-X0*256),int(y0-Y0*256); return M[b:b+int(y1-y0),a:a+int(x1-x0)],x0,y0
def pinta(M,rampa,mar=(214,230,239),k=1.0,cell=1000):
    h=np.array([r[0] for r in rampa]); c=np.array([[int(r[1][i:i+2],16) for i in(1,3,5)] for r in rampa]).astype(float)
    I=np.stack([np.interp(M,h,c[:,i]) for i in range(3)],-1); gy,gx=np.gradient(M*k/cell); s=np.clip(.72+(-gx*.7+-gy*.7)*1.0*-1*-1+.0,.35,1.25)
    lz=np.array([-.6,-.6,.75]); n=np.stack([-gx,-gy,np.ones_like(gx)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); s=np.clip((n@(lz/np.linalg.norm(lz)))/.78,.45,1.22)
    I=I*s[...,None]; I[M<=0]=mar; return I.clip(0,255).astype('u1')
