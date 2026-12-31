import sys; sys.path.insert(0,'/home/claude/figs/vec'); from traza import *
im=lee('g-005.png')[81:826,38:1493]; H,W=im.shape[:2]; ox,oy=38,81
tapa=np.zeros((H,W),bool)
for a,b,c,d in [(1422,80,1493,118),(38,785,112,826),(1046,694,1493,826),(1160,694,1268,734),(774,534,794,562),(38,822,1493,826)]: tapa[max(0,b-oy):d-oy+2,max(0,a-ox):c-ox+2]=1
pal=['#ffff00','#e5e4d0','#c9c8b8','#fea577','#ffff66','#c97bff','#4dfeff','#99fefe','#b2ffa6','#8cffa6','#4cff4c','#ff9b63','#a3fdb6','#fee67e']
def tono(x,y): return '#%02x%02x%02x'%tuple(int(v) for v in np.median(im[y-oy-3:y-oy+4,x-ox-3:x-ox+4].reshape(-1,3),0))
M=dict(am=(172,325),am2=(860,420),alu=(1330,300),terr=(420,300),oli=(1100,230),cg=(210,520),mor=(650,470),cel=(450,560),cel2=(130,740),v1=(230,720),v2=(380,700),v3=(700,620),ol2=(950,740),v4=(560,490),cru=(745,500),y2=(120,790))
for q,(x,y) in M.items(): print(q,tono(x,y),end=' ')
pal=list(dict.fromkeys(tono(x,y) for x,y in M.values())); P=[]
for c in pal:
    if all(np.abs(hx(c)-hx(d)).sum()>14 for d in P): P.append(c)
pal=P; print('\n',pal)
ET=[(557,93,'163'),(822,148,'173'),(1001,130,'163'),(1083,113,'163y'),(1437,143,'163y'),(117,229,'173'),(419,220,'164'),(1370,229,'163'),(876,288,'163y'),(1229,298,'163y'),(172,361,'164'),(418,376,'173'),(1115,374,'163'),(826,390,'173'),(879,446,'164'),(221,469,'165cg'),(633,460,'108'),(1380,487,'174'),(565,513,'119'),(266,583,'163'),(185,635,'112'),(909,671,'165cg'),(1173,674,'163'),(695,684,'126'),(886,764,'112'),(159,782,'113'),(52,605,'4cg')]
let=tapa.copy()
for x,y,t in ET: w=5+len(t)*5.4; let[int(max(0,y-17-oy)):int(y+4-oy),int(max(0,x-w-ox)):int(x+w-ox)]=1
RR,GG,BB=[im[...,i].astype(int) for i in range(3)]
azul=(BB-RR>25)&(BB-GG>25)&(BB>120); 
k=clases(im,pal,tapa|(cv2.dilate((azul&(RR<175)).astype('uint8'),np.ones((3,3)))>0),tol=13,med=5,minimo=45)
b=capas(k,pal,eps=.55,borde=1)
b+=''.join(f'<path d="{camino(k==i,eps=.55)}" fill="none" stroke="#6f7a5c" stroke-width=".6" stroke-opacity=".7"/>' for i in range(len(pal)))
verd=np.isin(k,[i for i,c in enumerate(pal) if hx(c)[0]<200 and hx(c)[1]>240 and hx(c)[2]<200]); verd=cv2.dilate(verd.astype('uint8'),np.ones((9,9)))>0
lad=(BB-RR>60)&(GG<205)&(BB>100)&(RR<130)&verd&~let; lad=cv2.morphologyEx(lad.astype('uint8'),cv2.MORPH_CLOSE,np.ones((3,3))); b+=eje(lad,'#0a78b4',1.7,corto=6)
azul=(BB-RR>8)&(BB-GG>25)&(BB>120)&~verd&~let; n,e,s,_=cv2.connectedComponentsWithStats(cv2.dilate(azul.astype('uint8'),np.ones((2,2))),connectivity=8); q=0; car=''
mor=k==[i for i,c in enumerate(pal) if c.startswith('#c7')][0]
for l in range(1,n):
    x,y,w,h,a=s[l]
    if a<22 or w>18 or h>16 or mor[y+h//2,min(W-1,x+w//2)]: continue
    q+=1; X=x+w/2;Y=y+h/2; car+=f'M{X-5.5:.0f} {Y+5:.0f}L{X:.0f} {Y-5:.0f}L{X+5.5:.0f} {Y+5:.0f}'
print('marcas',q); b+=f'<path d="{car}" fill="none" stroke="#1616c8" stroke-width="2" stroke-linejoin="round"/>'
neg=((im.max(2)<105)&~let).astype('uint8'); n,e,s,_=cv2.connectedComponentsWithStats(neg)
for l in range(1,n):
    if s[l,4]<60: neg[e==l]=0
b+=f'<path d="{camino(neg>0,eps=.4,n=1,minimo=20)}" fill="#111" stroke="#111" stroke-width="1"/>'
T=lambda x,y,t,s=18.5,w=400,a='middle',c='#1c1c1c':f'<text x="{x-ox}" y="{y-oy}" font-size="{s}" font-weight="{w}" text-anchor="{a}" fill="{c}">{t}</text>'
b+=''.join(T(x,y+1,t) for x,y,t in ET)
X,Y=784-ox,556-oy; b+=f'<path d="M{X} {Y}c-9-12-8-20 0-20s9 8 0 20z" fill="#2d6ea8" stroke="#fff" stroke-width="1"/><circle cx="{X}" cy="{Y-12}" r="3.4" fill="#fff"/>'
R=lambda x,y,w,h,f='#fff',e=' stroke="#9aa39d"':f'<rect x="{x-ox}" y="{y-oy}" width="{w}" height="{h}" fill="{f}"{e}/>'
b+=R(1163,698,101,33)+f'<path d="M{1170-ox} {712-oy}v-5h78v5M{1209-ox} {712-oy}v-5" fill="none" stroke="#222" stroke-width="2"/>'+T(1173,727,'0',12.5)+T(1247,727,'4 km',12.5)
b+=R(1048,737,217,85)+T(1057,760,'ETRS89',13,400,'start')+T(1057,781,'Lat.: 42° 24′ 5″',12.5,400,'start')+T(1158,781,'Lon.: −2° 22′ 59″',12.5,400,'start')+T(1057,806,'UTM 30N',13,400,'start')+T(1158,799,'X: 550.773 m',12.5,400,'start')+T(1158,814,'Y: 4.694.526 m',12.5,400,'start')
b+=R(1269,698,223,124,'#eef0e2')
for x,y,t in [(1367,715,'Vitoria-Gasteiz'),(1450,711,'Pamplona'),(1296,757,'Burgos'),(1386,745,'Logroño')]: b+=T(x,y,t,12.5)+f'<circle cx="{x-ox}" cy="{y-oy+6}" r="2.2" fill="#444"/>'
b+=T(1380,794,'LA RIOJA',11.5,400,c='#777')+f'<rect x="{1350-ox}" y="{746-oy}" width="60" height="31" fill="none" stroke="#d0201c" stroke-width="2" stroke-dasharray="5 3"/>'
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Inter,Arial,sans-serif"><title>Mapa geológico de una zona próxima a Logroño</title>{b}<rect x=".8" y=".8" width="{W-1.6}" height="{H-1.6}" fill="none" stroke="#444" stroke-width="1.6"/></svg>'
open('rioja.svg','w').write(s); print(len(s)//1024,'KB')
