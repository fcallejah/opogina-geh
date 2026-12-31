import sys; sys.path.insert(0,'/home/claude/figs/vec'); from traza import *
I=lee('m-004.png'); ox,oy=38,38; W,H=1760,1144; b=''
def panel(x0,y0,x1,y1,pal,tapas=(),tol=40,med=7,minimo=90,borde=None,eps=.8,salida=None,previo=None):
    global b
    im=I[y0:y1,x0:x1]; im=cv2.bilateralFilter(im,7,30,5); h,w=im.shape[:2]; t=np.zeros((h,w),bool)
    for a,c,d,e in tapas: t[max(0,c-y0):max(0,e-y0),max(0,a-x0):max(0,d-x0)]=1
    k=clases(im,pal,t,tol=tol,med=med,minimo=minimo)
    if previo: k=previo(k,im)
    sal=salida or pal; dx,dy=x0-ox,y0-oy; g=''
    for i in range(len(pal)):
        if (k==i).any(): g+=f'<path d="{camino(k==i,eps=eps)}" fill="{sal[i]}" fill-rule="evenodd" stroke="{sal[i]}" stroke-width=".8"/>'
    for cl,col,gr in borde or (): g+=f'<path d="{camino(np.isin(k,cl),eps=eps)}" fill="none" stroke="{col}" stroke-width="{gr}" stroke-linejoin="round"/>'
    n=len(b); b+=f'<svg x="{dx}" y="{dy}" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{g}</svg>'; return k,im
# 1947
k,im=panel(43,160,417,848,['#b9e8fc','#dedede','#ffe93c','#f98a2c','#ffffff'],[(48,196,215,268),(50,284,203,333),(104,378,172,420),(200,412,278,446),(140,540,222,560),(290,488,405,510),(283,592,388,618),(50,668,132,692),(325,224,387,248),(330,172,410,192),(248,172,314,192),(320,424,374,440)],tol=36,borde=[((2,3),'#222',2.6),((0,),'#222',1.6),((2,),'#8a6a00',1)],minimo=120)
# 1949-1967
panel(437,162,887,1102,['#55c0e3','#dadada','#fbb767','#f3823f','#ffffff'],[(437,162,790,236),(553,266,666,384),(660,285,842,330),(573,384,745,474),(495,474,800,512),(452,505,612,594),(605,532,700,556),(664,544,778,580),(514,634,672,676),(585,790,686,834),(692,892,830,978),(478,690,548,985)],tol=45,med=9,minimo=900,borde=[((2,),'#8a4a16',2),((3,),'#8a4a16',2)])
# 1967-1995, con las fronteras reales (Natural Earth)
import json; from shapely.geometry import shape,Polygon,LineString,Point; from shapely.ops import unary_union
E=json.load(open('/home/claude/recon2/mapas/ne_10m_admin_1_states_provinces.geojson'))['features']; Z={c:unary_union([shape(f['geometry']).buffer(.0015) for f in E if f['properties']['adm0_a3']==c]) for c in ('ISR','PSX')}
u=unary_union(list(Z.values())).buffer(.004).buffer(-.004); x0,y0,x1,y1=u.bounds; print(u.bounds,u.geom_type)
# encaje: norte en y=196, sur en y=838, este en x=1156, oeste en x=913
fx=lambda lo:913+(lo-x0)/(x1-x0)*(1156-913)-ox; fy=lambda la:838-(la-y0)/(y1-y0)*(838-196)-oy
def cam(g): return ''.join('M'+'L'.join(f'{fx(a):.1f} {fy(c):.1f}' for a,c,*_ in r.coords)+'z' for p in (g.geoms if hasattr(g,'geoms') else [g]) for r in [p.exterior])
u=max(u.geoms,key=lambda g:g.area) if hasattr(u,'geoms') else u; u=u.simplify(.006); C=list(u.exterior.coords)
cerca=lambda lo,la:min(range(len(C)),key=lambda q:(C[q][0]-lo)**2+(C[q][1]-la)**2)
i1,i2=sorted((cerca(35.10,33.09),cerca(34.22,31.32))); A1=C[i1:i2+1]; A2=C[i2:]+C[1:i1+1]; costa,front=(A1,A2) if min(p[1] for p in A1)>30.9 else (A2,A1)
costa_=sorted([costa,costa[::-1]],key=lambda c:c[0][1])[1]   # de norte a sur
mar='M'+f'{890-ox} {168-oy}L{1046-ox} {168-oy}L'+'L'.join(f'{fx(a):.1f} {fy(c):.1f}' for a,c in costa_)+f'L{890-ox} {552-oy}z'
b+=f'<path d="{mar}" fill="#c3ebfb"/><path d="{cam(u)}" fill="#fde2a8"/>'
b+=f'<path d="M'+'L'.join(f'{fx(a):.1f} {fy(c):.1f}' for a,c in front)+'" fill="none" stroke="#3a35c0" stroke-width="5" stroke-linejoin="round"/>'
psx=Z['PSX'].buffer(.004).buffer(-.004).simplify(.004); b+=f'<path d="{cam(psx)}" fill="none" stroke="#9b8fb0" stroke-width="2.4" stroke-linejoin="round"/>'
for nom,g in (('gal',Point(35.59,32.82).buffer(1)),):
    b+=f'<ellipse cx="{fx(35.59):.0f}" cy="{fy(32.82):.0f}" rx="9" ry="19" fill="#8fd3ef"/>'
mm=[(35.56,31.76),(35.58,31.6),(35.56,31.45),(35.52,31.35),(35.46,31.2),(35.42,31.05),(35.38,31.1),(35.40,31.25),(35.42,31.4),(35.46,31.6),(35.50,31.74)]; b+='<path d="M'+'L'.join(f'{fx(a):.1f} {fy(c):.1f}' for a,c in mm)+'z" fill="#8fd3ef"/>'
b+=f'<path d="M{fx(34.93):.0f} {fy(29.52):.0f}l10-4 6 22-28 10z" fill="#8fd3ef"/>'
OS=['#a3daf5','#ffffff','#aaa678','#e6e6ee','#8fbf8b','#26402b']
panel(1181,311,1336,604,['#a8dcf5','#ffffff','#a8a476','#e4e4ec','#9cc79a','#33463a'],[],tol=38,med=3,minimo=14,eps=.5,salida=OS,previo=lambda k,im:np.where((k==2)&(np.arange(k.shape[1])[None]<112),4,np.where(np.isin(k,(4,5))&(np.arange(k.shape[1])[None]>132),2,k)))
b+=f'<rect x="{1181-ox}" y="{311-oy}" width="155" height="293" fill="none" stroke="#777" stroke-width="1"/>'
def atenua(k,im): return k
panel(1389,163,1705,865,['#96d2f2','#ffffff','#a8a476','#e6e6ec','#a9c9a8','#8c9890','#2f4a33'],[(1506,428,1582,462),(1386,488,1432,510),(1520,580,1622,628),(1388,552,1415,580),(1620,436,1705,478),(1388,163,1706,170),(1410,545,1505,585)]+[(x,int(162+(x-1370)*.2)-9,x+4,int(162+(x-1370)*.2)+9) for x in range(1389,1664,3)],tol=36,med=3,minimo=22,eps=.6,salida=['#8ecdf0','#ffffff','#aaa678','#e6e6ee','#8fbf8b','#5d7263','#26402b'],previo=lambda k,im:np.where(np.isin(k,(4,5))&(np.arange(k.shape[1])[None]>278),2,k))
T=lambda x,y,t,s=20,w=400,a='start',c='#1b1b1b',e='':f'<text x="{x-ox}" y="{y-oy}" font-size="{s}" font-weight="{w}" text-anchor="{a}" fill="{c}"{e}>{t}</text>'
R=lambda x,y,x2,y2,f,st='none',sw=1.5:f'<rect x="{x-ox}" y="{y-oy}" width="{x2-x}" height="{y2-y}" fill="{f}" stroke="{st}" stroke-width="{sw}"/>'
b+=R(41,158,418,849,'none','#222',2.5)
halo=' stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round" stroke-opacity=".8"'
b+=T(217,144,'1947',28,800,'middle')+T(1268,144,'1995',28,800,'middle')+T(1575,144,'2011',28,800,'middle')
b+=T(48,222,'Palestina',29,800)+T(50,246,'Plan de partición',16,700)+T(50,266,'de la ONU (1947)',16,700)
b+=R(51,287,81,307,'#ffe93c','#222')+T(86,303,'Estado árabe',15,600)+R(51,312,81,332,'#f98a2c','#222')+T(86,328,'Estado judío',15,600)
for x,y,t,s,a in [(283,189,'Líbano',15,'middle'),(370,189,'Damasco',14,'middle'),(357,243,'Siria',21,'middle'),(156,394,'Tel Aviv',14,'end'),(156,412,'Jaffa',14,'end'),(347,438,'Amán',15,'middle'),(334,610,'Jordania',21,'middle'),(91,687,'Egipto',21,'middle')]: b+=T(x,y,t,s,600,a)
b+=T(240,428,'Jerusalén',14,700,'middle',e=halo)+T(240,444,'(ONU)',14,700,'middle',e=halo)+T(181,556,'Beerseba',14,600,'middle')+T(346,505,'Mar Muerto',16,700,'middle','#0f6f9c')
b+=T(224,925,'Plan de',31,800,'middle')+T(224,966,'partición',31,800,'middle')
b+=R(431,82,786,231,'#fff','#a9cfe0',2)+R(454,92,508,118,'#fbb767','#6b4a1e')+T(521,111,'Israel desde 1949',21,700)+T(521,138,'hasta junio de 1967',21,700)+R(454,164,508,190,'#f3823f','#6b4a1e')+T(521,173,'Tierra ocupada por',21,700)+T(521,199,'Israel en junio',21,700)+T(521,224,'de 1967',21,700)
for y,t in ((300,'ALTOS'),(338,'DEL'),(376,'GOLÁN')): b+=T(609,y,t,31,500,'middle','#6d6d6d')
b+=f'<path d="M{668-ox} {322-oy}L{838-ox} {283-oy}M{712-ox} {491-oy}H{786-ox}" stroke="#777" stroke-width="3"/>'+T(604,502,'CISJORDANIA',29,500,'middle','#6d6d6d')
def az(x,y,x2,y2,ls): return R(x,y,x2,y2,'#0aa6e0')+''.join(T((x+x2)/2,y+24+i*29,l,19.5,600,'middle','#fff') for i,l in enumerate(ls))
b+=az(573,384,734,473,['Ocupada por','Jordania','hasta 6/1967'])+az(456,510,609,598,['Ocupada por','Egipto','hasta 6/1967'])
b+=R(667,545,777,578,'#e4e4e4')+T(722,570,'GAZA',24,600,'middle','#7a7a7a')+T(593,668,'EGIPTO',38,800,'middle')+T(634,828,'SINAÍ',38,600,'middle','#6f3a18')
b+=f'<text transform="translate({492-ox} {706-oy}) rotate(72)" font-size="27" font-weight="600" fill="#1f5f78">Canal de Suez</text>'
b+=R(683,893,828,977,'#f3823f','#fff',2)+T(694,924,'Devuelto',22,700,c='#fff')+T(694,952,'en 1979',22,700,c='#fff')
b+=R(891,61,1115,154,'#fff','#5f8fa8',2)+T(1003,96,'Territorio',36,800,'middle')+T(1003,142,'sirio',36,800,'middle')
b+=R(918,240,1066,312,'#fdba6b')+T(931,270,'Anexado',22,700)+T(931,301,'en 1981',22,700)
b+=T(1263,279,'Acuerdos de Oslo',19,600,'middle')+T(1269,637,'CISJORDANIA',21,700,'middle')
b+=T(1544,456,'ANP',29,800,'middle','#2e7d32',halo)+T(1433,576,'HAMÁS',28,800,'middle','#2e7d32',halo)+T(1390,507,'Gaza',15,600,c='#1d4f6b')+T(1573,599,'Entidad',18,700,'middle')+T(1573,622,'Zionista',18,700,'middle')
b+=T(932,943,'Palestina',36,700)+T(932,1001,'1967/1995',36,700)
b+=R(1129,849,1467,995,'#fff','#d23b3b',2)
for i,(c,t) in enumerate((('#26402b','ÁREA (A) Control civil y militar ANP'),('#8fbf8b','ÁREA (B) Control civil ANP'),('#e6e6ee','ÁREA (C) Control total zionista'))): b+=R(1138,857+i*46,1188,889+i*46,c,'#bbb',1)+T(1197,880+i*46,t,15.5,600)
b+=R(1040,1038,1260,1110,'#fff','#d23b3b',2.5)+T(1150,1090,'1988',44,800,'middle','#d2201c')+R(1484,1018,1703,1104,'#fff','#d23b3b',2.5)+T(1593,1077,'2011……',42,800,'middle','#d2201c')
b+=T(1376,1109,'Estado',34,800,'middle')+T(1376,1150,'palestino',34,800,'middle')
F=lambda pts,c='#e0403a',w=2,d='':f'<path d="M'+'L'.join(f'{x-ox} {y-oy}' for x,y in pts)+f'" fill="none" stroke="{c}" stroke-width="{w}" marker-end="url(#{"r" if c!="#111" else "n"})"{d}/>'
b+=F([(985,154),(866,270)])+F([(1115,106),(1139,218)])+F([(1115,106),(1662,222)])+F([(1066,274),(1152,249)])+F([(734,436),(800,488)])+F([(609,549),(692,535)])
D=' stroke-dasharray="10 7"'
b+=F([(1036,1074),(909,1074),(909,612),(1054,487)],'#111',3,D)+F([(909,612),(938,520)],'#111',3,D)+F([(1703,1052),(1784,1050),(1784,492),(1622,443)],'#111',3,D)
b+=f'<path d="M{1026-ox} {1068-oy}l12 6-12 6z" fill="#111"/><circle cx="{1455-ox}" cy="{503-oy}" r="4" fill="#e0403a"/>'
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Inter,Arial,sans-serif"><title>Israel y Palestina, de 1947 a 2011</title><defs><marker id="r" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#e0403a"/></marker><marker id="n" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z" fill="#111"/></marker></defs><rect width="{W}" height="{H}" fill="#fff"/>{b}<rect x="1" y="1" width="{W-2}" height="{H-2}" fill="none" stroke="#444" stroke-width="2"/></svg>'
open('murcia.svg','w').write(s); print(len(s)//1024,'KB')
