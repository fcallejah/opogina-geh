import sys; sys.path.insert(0,'/home/claude/figs/vec'); from traza import *; import math,json
im=lee('agua.png')[33:1294,32:1861]; F=1946/1900; H,W=im.shape[:2]; ox,oy=32,33
q=lambda x,y:(x*F-ox,y*F-oy)
PI=[(568,157,28),(649,221,24.5),(803,121,24),(1145,140,22),(892,321,60.5),(1318,323,98.5),(1581,289,36),(992,522,62),(1267,603,53),(868,684,47),(1216,791,42),(993,833,59.5),(675,847,14.5),(1139,930,36),(1607,641,17),(347,1147,20.5),(1568,1001,181)]
C=['#5bc4f1','#83c99b','#ffcc97','#f6977a']  # industrial, regadío, urbano, refrigeración
tapa=np.zeros((H,W),bool); yy,xx=np.mgrid[:H,:W]
pies=[]
for x,y,r in PI:
    X,Y=q(x,y); R=r*F; g=cv2.cvtColor(im,cv2.COLOR_RGB2GRAY)
    # afina el centro buscando el borde negro
    best=max(((sum(g[int(np.clip(Y+dy+(R+dr)*math.sin(a),0,H-1)),int(np.clip(X+dx+(R+dr)*math.cos(a),0,W-1))]<120 for a in np.linspace(0,6.283,120,False)),-abs(dx)-abs(dy)-abs(dr),dx,dy,dr) for dx in range(-4,5) for dy in range(-4,5) for dr in (-3,-2,-1,0,1,2,3)))
    X+=best[2];Y+=best[3];R+=best[4]; n=np.zeros(4)
    for f in (.55,.65,.75,.85):
        for a in np.linspace(0,2*math.pi,1440,False):
            c=im[int(np.clip(Y-f*R*math.cos(a),0,H-1)),int(np.clip(X+f*R*math.sin(a),0,W-1))].astype(float); d=[np.abs(c-hx(z)).sum() for z in C]
            if min(d)<90: n[int(np.argmin(d))]+=1
    p=n/n.sum(); pies.append((X,Y,R,p)); tapa|=(xx-X)**2+(yy-Y)**2<(R+3)**2; print(x,y,best[0],np.round(p*100,1))
def caja(a,b,c,d): X,Y=q(a,b);X2,Y2=q(c,d); return X,Y,X2-X,Y2-Y
cajas=[(92,131,417,434),(92,462,319,677),(92,714,319,958),(1363,754,1774,1228)]
for c in cajas: x,y,w,h=map(int,caja(*c)); tapa[max(0,y-3):y+h+3,max(0,x-3):x+w+3]=1
for a,b,c,d in [(60,970,470,1050),(1365,60,1775,102)]: x,y,w,h=map(int,caja(a,b,c,d)); tapa[y:y+h,x:x+w]=1
pal=['#e1f2fd','#e4e5e8','#fffde6','#fff8b8','#fff36e','#ffd800']
for t in [(1277,132,1555,195),(1510,205,1622,236),(550,440,625,775)]: x,y,w,h=map(int,caja(*t)); g_=cv2.cvtColor(im,cv2.COLOR_RGB2GRAY); tapa[y:y+h,x:x+w]|=cv2.dilate((g_[y:y+h,x:x+w]<190).astype('uint8'),np.ones((5,5)))>0
k=clases(im,pal,tapa,tol=16,med=5,minimo=110)
b=capas(k,pal,eps=.7)
gris=cv2.cvtColor(im,cv2.COLOR_RGB2GRAY); neg=(cv2.morphologyEx(gris,cv2.MORPH_BLACKHAT,np.ones((11,11),'uint8'))>62)&~tapa&(cv2.erode((k>=2).astype('uint8'),np.ones((9,9),'uint8'))>0)
neg=cv2.morphologyEx(neg.astype('uint8'),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))); n,e,s,_=cv2.connectedComponentsWithStats(neg)
for l in range(1,n):
    if max(s[l,2],s[l,3])<30: neg[e==l]=0
ros=lineas(im,'#f3b9a4',tol=42,cierre=5,minimo=30,largo=22,tapa=tapa)
b+=eje(ros,'#f0b3a0',1.8)
P=lambda m,w,x='',c='#333':f'<path d="{camino(m,eps=.7)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"{x}/>'
b+=eje(neg,'#333',1.7,' stroke-dasharray="1 3.6"')+''.join(P(k==c,1.7,' stroke-dasharray="1 3.6" stroke-linecap="round"') for c in (3,4,5))+P(cv2.morphologyEx((k==1).astype('uint8'),cv2.MORPH_CLOSE,np.ones((15,15)))>0 if 0 else k==1,1.3)+P(k>=2,1.3)
def T(x,y,t,s=20,w=400,a='start',c='#222',ex=''): X,Y=q(x,y); return f'<text x="{X:.0f}" y="{Y:.0f}" font-size="{s}" font-weight="{w}" text-anchor="{a}" fill="{c}"{ex}>{t}</text>'
def pie(X,Y,R,p):
    o='';a=0
    p=np.where(p<.009,0,p); p=p/p.sum()
    for f,c in zip(p,C):
        if f<.009: continue
        z=a+f*2*math.pi
        o+=(f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="{R:.1f}" fill="{c}" stroke="#222" stroke-width="1.6"/>' if f>.996 else f'<path d="M{X:.1f} {Y:.1f}L{X+R*math.sin(a):.1f} {Y-R*math.cos(a):.1f}A{R:.1f} {R:.1f} 0 {int(f>.5)} 1 {X+R*math.sin(z):.1f} {Y-R*math.cos(z):.1f}z" fill="{c}" stroke="#222" stroke-width="1.6" stroke-linejoin="round"/>'); a=z
    return o
b+=''.join(pie(*p) for p in pies[:-1])
for c in cajas: x,y,w,h=caja(*c); b+=f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{h:.0f}" fill="#fff" stroke="#222" stroke-width="1.6"/>'
b+=pie(*pies[-1])
# leyenda de tamaños
for v,y0 in ((6500,171),(4000,205),(3000,221),(2000,240),(1000,266),(100,307)):
    X,Y=q(204,327); R=79*F*math.sqrt(v/6500); b+=f'<circle cx="{X:.0f}" cy="{Y-R:.1f}" r="{R:.1f}" fill="none" stroke="#222" stroke-width="1.4"/><path d="M{X:.0f} {Y-2*R:.1f}H{q(286,0)[0]:.0f}" stroke="#555" stroke-width="1.2" stroke-dasharray="4 3"/>'; X2=q(290,0)[0]
    yy_=Y-2*R+6; b+=f'<text x="{X2:.0f}" y="{yy_+(2 if v==3000 else -5 if v==4000 else 5 if v==2000 else 0):.0f}" font-size="17" fill="#222">{f"{v:,}".replace(",",".")}{" hm³/año" if v==6500 else ""}</text>'
b+=T(204,356,'r = √(hm³/año) / 6',17,400,'middle',ex=' font-style="italic"')+T(105,390,'Uso total de la cuenca según datos de los',15)+T(105,410,'planes hidrológicos de la cuenca',15)
b+=T(206,498,'TIPOS DE USO',19,700,'middle')
for i,(n_,y) in enumerate((('Industrial',538),('Regadío',572),('Urbano',607),('Industrial (refrigeración)',642))):
    X,Y=q(118,y); b+=f'<path d="M{X:.0f} {Y:.0f}L{X+46:.0f} {Y-12:.0f}Q{X+51:.0f} {Y:.0f} {X+46:.0f} {Y+12:.0f}z" fill="{C[i]}" stroke="#222" stroke-width="1.3"/>'+T(173,y+5,n_,12 if i==3 else 17)
b+=T(206,740,'% DE LA CUENCA SOBRE',17,700,'middle')+T(206,759,'EL TOTAL NACIONAL',17,700,'middle')
for c,n_,y in zip(pal[2:],('0-5','5-10','10-20','+ de 20'),(809,844,878,912)): X,Y=q(152,y); b+=f'<rect x="{X:.0f}" y="{Y-12:.0f}" width="49" height="24" fill="{c}" stroke="#222" stroke-width="1.3"/>'+T(211,y+6,n_,18)
X,Y=q(108,942); b+=f'<path d="M{X:.0f} {Y:.0f}h48" stroke="#222" stroke-width="1.8" stroke-dasharray="3 3"/>'+T(166,948,'Límite de la cuenca',15)
X,Y=q(74,993); b+=f'<path d="M{X:.0f} {Y-5:.0f}v5H{X+349:.0f}v-5M{X+116:.0f} {Y-5:.0f}v5M{X+232:.0f} {Y-5:.0f}v5" fill="none" stroke="#222" stroke-width="1.6"/>'+T(74,981,'0',16,a='middle')+T(188,981,'100',16,a='middle')+T(301,981,'200',16,a='middle')+T(420,981,'300 km',16,a='middle')
b+=T(74,1012,'Fuente de información: Dirección General de Obras Hidráulicas y Calidad de las Aguas.',10.5)+T(74,1025,'Ministerio de Medio Ambiente. Año 2001. Elaborado por Atlas Nacional de España (IGN) y Equipo AGE',10.5)
b+=T(1568,795,'TOTAL NACIONAL',18,700,'middle')+T(1568,1212,'r = √(hm³/año) / 6',17,400,'middle',ex=' font-style="italic"')
b+=T(1768,95,'DEMANDA TOTAL DE AGUA',34,700,'end','#222',' stroke="#e4e5e8" stroke-width="8" paint-order="stroke" stroke-linejoin="round"')
S=lambda e:f' letter-spacing="{e}"'
b+=T(706,82,'MAR',24,400,'start','#1b9ad6',S(16)+' font-style="italic"')+T(878,82,'CANTÁBRICO',24,400,'start','#1b9ad6',S(16)+' font-style="italic"')+T(180,1095,'OCÉANO ATLÁNTICO',18,400,'start','#1b9ad6',S(6)+' font-style="italic"')
def G(x,y,g,t,s,e,ex=''): X,Y=q(x,y); return f'<text transform="translate({X:.0f} {Y:.0f}) rotate({g})" font-size="{s}" fill="#222"{S(e)}{ex}>{t}</text>'
b+=G(1282,156,8,'FRANCIA',25,25)+G(574,766,-81,'PORTUGAL',25,27)+T(777,1227,'MARRUECOS',26,400,'start','#222',S(27))+T(1517,226,'ANDORRA',20)+G(1468,634,-51,'Islas',23,9,' font-style="italic"')+G(1563,520,-26,'Baleares',23,9,' font-style="italic"')+T(176,1250,'Islas Canarias',24,400,'start','#222',S(9)+' font-style="italic"')+G(788,1072,-9,'Estrecho de Gibraltar',13,0,' font-style="italic"')
for x,y,t in((1062,177,'2'),(1123,171,'3'),(1553,327,'13'),(1645,592,'14'),(248,1174,'15'),(913,665,'6'),(631,847,'6'),(681,873,'7'),(774,995,'7'),(1092,961,'9')): b+=T(x,y,t,15,700)
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Inter,Arial,sans-serif"><title>Demanda total de agua por cuencas en España, 2001</title><rect width="{W}" height="{H}" fill="#fff"/>{b}<rect x=".8" y=".8" width="{W-1.6}" height="{H-1.6}" fill="none" stroke="#444" stroke-width="1.6"/></svg>'
open('agua.svg','w').write(s); print(len(s)//1024,'KB')
