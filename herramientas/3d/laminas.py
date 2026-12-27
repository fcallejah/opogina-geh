# Junta los fotogramas en láminas webp y difumina el borde de la sombra.
import sys
from PIL import Image
import numpy as np
D='../../assets/sorteo/'
import os; os.makedirs(D,exist_ok=True)
def leer(r,arriba):
    a=np.asarray(Image.open(r).convert('RGBA')).astype(float); h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]; m=46
    f=np.clip(np.minimum(x,w-1-x)/m,0,1)*np.clip((h-1-y)/m,0,1); f=f*f*(3-2*f)
    if arriba: f=np.where(y<h*.45,1,f)            # la manga sí llega al borde
    a[...,3]*=np.where(a[...,:3].max(-1)>24,1,f)   # solo la sombra (negra) se difumina
    a[a[...,3]<1.5]=0; return Image.fromarray(a.round().astype('uint8'))
def lamina(rutas,salida,cols,q=80,arriba=False):
    im=[leer(r,arriba) for r in rutas]; w,h=im[0].size; fi=-(-len(im)//cols); L=Image.new('RGBA',(w*cols,h*fi))
    for i,x in enumerate(im): L.paste(x,(i%cols*w,i//cols*h))
    L.save(D+salida,quality=q,alpha_quality=80,method=6); print(salida,L.size,os.path.getsize(D+salida)//1024,'KB')
if 'saco' in sys.argv:
    F=[f'f/{i:02d}.png' for i in range(57)]
    lamina(F[:1],'saco.webp',1,86,True); lamina(F[:30],'saco-1.webp',6,78,True); lamina(F[30:],'saco-2.webp',6,78,True)
if 'dado' in sys.argv:
    for n in range(1,7): lamina([f'd/{n}-{f:02d}.png' for f in range(1,27)],f'dado-{n}.webp',6,80)
    lamina(['d/5-26.png'],'dado.webp',1,88)
