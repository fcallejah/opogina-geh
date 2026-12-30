# Junta los fotogramas en láminas webp y difumina el borde de la sombra.
import sys
from PIL import Image
import numpy as np
D='/home/claude/opogina-geh/assets/sorteo/'
import os; os.makedirs(D,exist_ok=True)
def leer(r):
    a=np.asarray(Image.open(r).convert('RGBA')).astype(float); h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]; m=46
    f=np.clip(np.minimum(x,w-1-x)/m,0,1)*np.clip((h-1-y)/m,0,1); f=f*f*(3-2*f)
    a[...,3]*=np.where(a[...,:3].max(-1)>24,1,f)   # solo la sombra (negra) se difumina
    a[a[...,3]<1.5]=0; return Image.fromarray(a.round().astype('uint8'))
def lamina(rutas,salida,cols,q=80):
    im=[leer(r) for r in rutas]; w,h=im[0].size; fi=-(-len(im)//cols); L=Image.new('RGBA',(w*cols,h*fi))
    for i,x in enumerate(im): L.paste(x,(i%cols*w,i//cols*h))
    L.save(D+salida,quality=q,alpha_quality=80,method=6); print(salida,L.size,os.path.getsize(D+salida)//1024,'KB')
if 'saco' in sys.argv:
    F=[f'f/{i:02d}.png' for i in range(57)]
    lamina(F[:1],'saco.webp',1,86); lamina(F[:30],'saco-1.webp',6,78); lamina(F[30:],'saco-2.webp',6,78)
if 'dado' in sys.argv:
    for n in range(1,7): lamina([f'd/{n}-{f:02d}.png' for f in range(2,81,3)],f'dado-{n}.webp',6,78)   # una de cada tres: aire de stop motion
    lamina(['d/5-80.png'],'dado.webp',1,88)
if 'bombo' in sys.argv:
    lamina([f'b/{i:03d}.png' for i in range(66)],'bombo-giro.webp',8,60); lamina(['b/000.png'],'bombo.webp',1,88)
    for c in('geografia','historia','arte','actual'): lamina([f'b/{c}-{s:02d}.png' for s in range(1,20)],f'bombo-{c}.webp',8,80)
if 'bolas' in sys.argv:
    for c in('geografia','historia','arte','actual'):
        im=[]
        for i in range(18):
            a=np.asarray(Image.open(f'bo/{c}-{i:02d}.png').convert('RGBA')).astype(float); h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]
            f=np.clip(np.minimum(x,w-1-x)/50,0,1)*np.clip((h-1-y)/40,0,1); f=f*f*(3-2*f); a[...,3]*=np.where(a[...,:3].max(-1)>24,1,f); a[a[...,3]<1.5]=0; im.append(Image.fromarray(a.round().astype('uint8')))
        L=Image.new('RGBA',(w*18,h)); [L.paste(x,(i*w,0)) for i,x in enumerate(im)]; s=f'bola-{c}.webp'; L.save(D+s,quality=80,alpha_quality=80,method=6); print(s,L.size,os.path.getsize(D+s)//1024,'KB')
