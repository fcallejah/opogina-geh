from comun import *
def linea_t():
    P=[('Determinismo','#8a5a33',1882,1925,'Ratzel','El medio manda'),('Posibilismo y región','#2f7d46',1900,1955,'Vidal de la Blache','El medio ofrece; el grupo elige'),('Geografía cuantitativa','#2b67a3',1950,1980,'Schaefer, Bunge','Buscar leyes y modelos'),('Percepción y humanista','#c98d2a',1960,1995,'Lynch, Tuan','El espacio vivido'),('Radical y crítica','#c62828',1969,2010,'Harvey, Lacoste','El espacio como producto social'),('Género, cultura, medio','#8a5a9c',1984,2026,'Massey, McDowell','Quién mira y desde dónde')]
    x0,x1=30,970; fx=lambda y:x0+(y-1880)/147*(x1-x0); b=''
    for y in range(1880,2021,20): b+=linea([(fx(y),40),(fx(y),550)],L,1.2)+tx(fx(y),30,y,20,T,'middle' if y>1880 else 'start')
    for i,(n,c,a,z,q,t) in enumerate(P):
        Y=60+i*82; b+=rect(fx(a),Y,fx(z)-fx(a),24,c)
        izq=a<1945; X=fx(a) if izq else fx(z); al='start' if izq else 'end'; H=' paint-order="stroke" stroke="#fff" stroke-width="5"'
        b+=tx(X,Y+46,f'{n}: {t.lower()}',21,c,al,700,H)+tx(X,Y+67,q,18,T,al,400,H)
    guarda('1-corrientes',1000,560,b,'Las corrientes del pensamiento geográfico')
if __name__=='__main__': linea_t()
