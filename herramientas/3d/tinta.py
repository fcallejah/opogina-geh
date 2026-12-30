# Tiñe los fotogramas verdes con los otros colores: aprende la equivalencia de las parejas ya renderizadas en bo/ (mismo encuadre, distinto color).
from PIL import Image
import numpy as np
from scipy.spatial import cKDTree
L=lambda r:np.asarray(Image.open(r).convert('RGBA')).astype(float)
rng=np.random.default_rng(1)
for c in('historia','arte','actual'):
    A=[];B=[]
    for f in range(18):
        a,b=L(f'bo/geografia-{f:02d}.png'),L(f'bo/{c}-{f:02d}.png'); m=(a[...,3]>200)&(a[...,:3].max(-1)>24); A.append(a[m][:,:3]);B.append(b[m][:,:3])
    A,B=np.vstack(A),np.vstack(B); i=rng.permutation(len(A))[:150000]; T=cKDTree(A[i]); B=B[i]
    for f in range(22):
        a=L(f'bo2/geografia-{f:02d}.png'); m=(a[...,3]>20)&(a[...,:3].max(-1)>24); d,k=T.query(a[m][:,:3],k=12); w=1/(d+1)
        a[m,:3]=(B[k]*w[...,None]).sum(1)/w.sum(1)[:,None]; Image.fromarray(a.clip(0,255).round().astype('uint8')).save(f'bo2/{c}-{f:02d}.png')
    print(c)
