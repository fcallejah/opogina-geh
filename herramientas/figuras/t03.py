from comun import *; from t04 import raster_ee; import rasterio
M=[('Selva ecuatorial','#1b7a3d',(1,2)),('Sabana','#b7c94a',(3,)),('Estepa','#e8c777',(6,7)),('Desierto','#e08a4f',(4,5)),('Mediterráneo','#8f7cc0',(8,9,10)),('Templado húmedo','#5cb56b',(11,12,13,14,15,16)),('Continental','#7fc3c9',(17,18,21,22,25,26)),('Taiga','#2f6f86',(19,20,23,24,27,28)),('Tundra','#b5b9b4',(29,)),('Hielo','#eef3f6',(30,))]
def medios():
    with rasterio.open('/home/claude/recon2/mapas/beck/Beck_KG_V1_present_0p083.tif') as r: cl=r.read(1)
    b=oceano('#d5e5ee')+raster_ee(cl,{v:c for n,c,vs in M for v in vs})+reticula()
    for i,(n,c,_) in enumerate(M): x=16+(i%5)*197; y=510+(i//5)*42; b+=rect(x,y,32,26,c,' stroke="#888"')+tx(x+40,y+20,n,18)
    guarda('3-medios',W0,602,b,'Los grandes medios zonales')
def pisos():
    P=[(0,1000,'Tierra caliente','Más de 24 °C','Cacao, plátano, caña de azúcar','#e58b4b'),(1000,2000,'Tierra templada','18 a 24 °C','Café, maíz, frutales','#d9c04f'),(2000,3000,'Tierra fría','12 a 18 °C','Patata, trigo, cebada','#8dbb5a'),(3000,4700,'Tierra helada','Menos de 12 °C','Páramo o puna: pastos, llamas','#8a9d94'),(4700,6000,'Nieves perpetuas','Menos de 0 °C','Glaciares en retroceso','#e8f0f4')]
    y1,y0=540,40; f=lambda a:y1-a/6000*(y1-y0); xi=lambda a:330-(a/6000)*150; xd=lambda a:330+(a/6000)*0+0; b=''
    cx=300; hw=lambda a:150*(1-a/6000)**.9+4   # media anchura de la montaña
    for lo,hi,n,t,c,co in P:
        L_=[(cx-hw(a),f(a)) for a in range(lo,hi+1,100)]; R_=[(cx+hw(a),f(a)) for a in range(hi,lo-1,-100)]; b+='<path d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in L_+R_)+f'z" fill="{co}" stroke="#5a5a52" stroke-width="1.5"/>'
        m=(f(lo)+f(hi))/2; b+=linea([(cx+hw((lo+hi)/2)+6,m),(478,m)],'#9aa8a1',1.4)+tx(488,m-6,n,24,V,w=700)+tx(488,m+20,f'{t}. {c}',19)
        if lo: b+=linea([(60,f(lo)),(cx+hw(lo),f(lo))],'#9aa8a1',1.2,' stroke-dasharray="6 5"')
        b+=tx(130,f(lo)-6,f'{lo//1000} {lo%1000:03d} m' if lo>=1000 else 'Nivel del mar',19,'#4a5a54','end')
    guarda('3-pisos',1000,570,b,'Pisos térmicos de los Andes ecuatoriales')
def gradiente():
    # Del ecuador al polo: valores orientativos de lluvia anual y altura de la vegetación
    Z=[('Selva','0-10°',2300,45,'Ferralítico:|rojo y pobre'),('Sabana','10-20°',900,12,'Ferruginoso,|corazas'),('Desierto','20-30°',90,.6,'Esquelético,|sales'),('Mediterráneo','30-40°',550,9,'Rojo o pardo|sobre caliza'),('Bosque|caducifolio','40-55°',850,28,'Pardo,|fértil'),('Taiga','55-65°',500,18,'Podsol:|ácido y lavado'),('Tundra','65-75°',250,.4,'Gley sobre|permafrost')]
    x0,w=150,120; y1,yb=270,300; b=tx(16,70,'Altura de la',19,'#2f7d46',w=700)+tx(16,92,'vegetación',19,'#2f7d46',w=700)+tx(16,yb+50,'Lluvia al año',19,'#2b67a3',w=700)+tx(16,520,'Suelo',19,'#8a5a33',w=700)+tx(16,598,'Latitud',19,V,w=700)
    for i,(n,l,p,h,s) in enumerate(Z):
        x=x0+i*w; c=x+w/2; b+=rect(x+2,20,w-4,590,['#e3f0e2','#f1f2d8','#f8eadb','#ece8f4','#e2f1e5','#dfecf0','#edefed'][i]); H=h*3.7
        for j,l_ in enumerate(n.split('|')): b+=tx(c,46+j*21,l_,18,V,'middle',700)
        if h>5:
            for k in(-32,0,32):
                hh=H*(1-.12*(k!=0)); r=13 if n!='Taiga' else 11
                b+=rect(c+k-2,y1-hh*.6,4,hh*.6,'#7a5a3a')+(f'<path d="M{c+k-r} {y1-hh*.18:.1f}h{2*r}L{c+k} {y1-hh:.1f}z" fill="#2f6f55"/>' if n=='Taiga' else f'<ellipse cx="{c+k}" cy="{y1-hh*.72:.1f}" rx="{r+2 if n!="Sabana" else 17}" ry="{hh*.28:.1f}" fill="#3c8a4e"/>')
        else: b+=''.join(linea([(c+k,y1),(c+k+3,y1-8)],'#6d8f4a',3) for k in range(-40,41,16 if i==6 else 27))
        b+=linea([(x+2,y1),(x+w-2,y1)],'#8a5a33',5)+tx(c,y1+24,f'{es(h,1) if h<1 else round(h)} m',18,'#2f7d46','middle',700)
        q=p/2300*130; b+=rect(c-20,470-q,40,q,A)+tx(c,470-q-8,f'{p//1000} {p%1000:03d} mm' if p>=1000 else f'{p} mm',18,'#2b67a3','middle',700)
        for j,l_ in enumerate(s.split('|')): b+=tx(c,508+j*22,l_,16 if len(l_)>12 else 17,'#6b4423','middle')
        b+=tx(c,598,l,20,V,'middle',700)
    guarda('3-gradiente',1000,624,b,'Del ecuador al polo')
if __name__=='__main__': medios(); pisos(); gradiente()
