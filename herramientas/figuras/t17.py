from comun import *; from clima import normal; from rel import *
import base64,rasterio
def img(I,w,h,x=0,y=0,q=82):
    b=io.BytesIO(); Image.fromarray(I).save(b,'WEBP',quality=q,method=6); return f'<image x="{x}" y="{y}" width="{w:.1f}" height="{h:.1f}" preserveAspectRatio="none" href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>'
RA=[(0,'#8fbf8a'),(200,'#bcd795'),(500,'#eee3a8'),(900,'#dcb476'),(1400,'#b98350'),(2000,'#8f5c3a'),(3000,'#f4f0ec')]
halo=' paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"'
def rot(x,y,t,s=20,c='#2b1a10',a=0,w=700,h=halo): return ''.join(tx(x,y+i*s*1.02,l,s,c,'middle',w,h+(f' transform="rotate({a} {x} {y})"' if a else '')) for i,l in enumerate(t.split('|')))
def relieve():
    z=7; M,x0,y0=mosaico(-9.75,35.85,4.55,43.95,z); H,W=M.shape; k=1000/W; f=lambda lo,la:((merc(lo,la,z)[0]-x0)*k,(merc(lo,la,z)[1]-y0)*k); h=H*k
    b=img(pinta(M,RA,k=9,cell=900),1000,h); r=lambda lo,la,*a,**q:rot(*f(lo,la),*a,**q)
    for t in((-5.35,42.87,'Cordillera Cantábrica',21),(-7.75,42.75,'Macizo|Galaico',19),(-5.0,41.75,'Submeseta norte',22),(-4.55,40.62,'Sistema Central',21),(-3.05,39.15,'Submeseta sur',22),(-4.75,39.42,'Montes de Toledo',17),(-2.2,41.45,'Sistema Ibérico',21),(-6.2,38.02,'Sierra Morena',19),(-.35,41.42,'Depresión|del Ebro',19),(-.1,42.33,'Pirineos',22),(2.25,41.93,'Cordillera|Costero-Catalana',16),(-2.3,37.95,'Cordilleras Béticas',21),(-5.65,37.32,'Depresión del|Guadalquivir',18),(-1.95,42.97,'Montes|Vascos',16),(3.0,39.95,'Baleares',19)):
        lo,la,n,s=t; b+=r(lo,la,n,s,a={'Sistema Central':-22,'Sistema Ibérico':38,'Pirineos':0,'Cordilleras Béticas':-24,'Sierra Morena':-10}.get(n,0))
    pi=((-3.31,37.05,'Mulhacén 3 479 m',12,30),(.66,42.63,'Aneto 3 404 m',0,-16),(-4.85,43.2,'Torre Cerredo 2 648 m',0,-15))
    for lo,la,n,dx,dy in pi: x,y=f(lo,la); b+=f'<path d="M{x-8:.1f} {y+6:.1f}h16l-8 -14z" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+rot(x+dx,y+dy,n,16,'#7c1414')
    # Canarias
    Mc,cx,cy=mosaico(-18.3,27.5,-13.3,29.45,8); wc=330; hc=wc*Mc.shape[0]/Mc.shape[1]; X,Y=658,h-hc-12; b+=img(pinta(Mc,RA,k=7,cell=450),wc,hc,X,Y)+rect(X,Y,wc,hc,'none',' stroke="#445" stroke-width="2"')+rot(X+96,Y+30,'Canarias',19)
    q=lambda lo,la:(X+(merc(lo,la,8)[0]-cx)*wc/Mc.shape[1],Y+(merc(lo,la,8)[1]-cy)*wc/Mc.shape[1]); x,y=q(-16.64,28.27); b+=f'<path d="M{x-7:.1f} {y+5:.1f}h14l-7 -12z" fill="#c62828" stroke="#fff" stroke-width="1.5"/>'+rot(x+6,y+44,'Teide 3 715 m',16,'#7c1414')
    y=h+18; b+=tx(16,y+22,'Altitud (m)',20,V,w=700)
    for i,(a,c) in enumerate(((0,RA[0][1]),(200,RA[1][1]),(500,RA[2][1]),(900,RA[3][1]),(1400,RA[4][1]),(2000,RA[5][1]),(3000,RA[6][1]))): b+=rect(160+i*112,y+4,34,22,c,' stroke="#999"')+tx(200+i*112,y+22,(f'{a}' if a<1000 else f'{a//1000} {a%1000:03d}')+('+' if a==3000 else ''),19)
    guarda('17-relieve',1000,round(h+58),b,'Relieve de España')
def perfil():
    # corte de norte a sur por el meridiano 3,7° O aprox.: Santander – Motril
    z=9; lo0,la0,lo1,la1=-3.85,43.52,-3.35,36.68; import math as m
    n=900; A_=[]; C={}
    from functools import lru_cache
    for i in range(n+1):
        t=i/n; lo,la=lo0+(lo1-lo0)*t,la0+(la1-la0)*t; x,y=merc(lo,la,z); T_=C.setdefault((int(x//256),int(y//256)),None)
        if T_ is None: T_=C[(int(x//256),int(y//256))]=tile(z,int(x//256),int(y//256))
        px,py=int(x%256),int(y%256); A_.append(float(T_[max(0,py-1):py+2,max(0,px-1):px+2].mean()))
    km=m.hypot((la0-la1)*111.2,(lo1-lo0)*111.2*m.cos(m.radians(40))); print('km',km,max(A_)); x0,x1,y0,y1=80,980,70,400; fx=lambda t:x0+t*(x1-x0); fy=lambda v:y1-max(-60,v)/3600*(y1-y0)
    b=''.join(linea([(x0,fy(v)),(x1,fy(v))],L if v else '#5b7f94',1.2)+tx(x0-10,fy(v)+7,es(v) if v<1000 else f'{v//1000} 000',19,T,'end') for v in(0,1000,2000,3000))+tx(20,40,'Altitud (m)',20,V,w=700)
    b+=f'<path d="M{x0} {y1+16}'+''.join(f'L{fx(i/n):.1f} {fy(v):.1f}' for i,v in enumerate(A_))+f'L{x1} {y1+16}z" fill="#c79a63" stroke="#6b4423" stroke-width="2"/>'
    for t,n_,y in ((.0,'Mar Cantábrico',430),(.995,'Mar Mediterráneo',430)): b+=tx(fx(t)+(4 if t<.5 else 0),y+4,n_,18,'#2b67a3','start' if t<.5 else 'end',700)
    e=lambda la,t,y,s=20:rot(fx((la0-la)/(la0-la1)),y,t,s,V,h='')
    b+=e(42.93,'Cordillera|Cantábrica',262)+e(41.75,'Submeseta norte|(Duero)',262)+e(40.93,'Sistema|Central',196)+e(39.75,'Submeseta sur|(Tajo y Guadiana)',290)+e(38.5,'Sierra|Morena',276)+e(38.02,'Valle del|Guadalquivir',150)+e(37.12,'Béticas:|Sierra Nevada',28)
    xg=fx((la0-38.0)/(la0-la1)); b+=linea([(xg,178),(xg,352)],'#7f9189',1.6,' stroke-dasharray="5 5"')
    b+=tx(500,466,f'Corte de {round(km)} km. La altura está muy exagerada respecto a la distancia.',19,'#4a5a54','middle'); guarda('17-perfil',1000,484,b,'Perfil topográfico de norte a sur de la Península')
def climogramas():
    E=[('SPE00119711','A Coruña','Oceánico'),('SPE00119909','Burgos','Mediterráneo continental'),('SPE00120512','Sevilla','Mediterráneo, verano cálido'),('SPE00119882','Palma','Mediterráneo típico'),('SPE00119783','Almería','Seco del sureste'),('SPE00120215','Gran Canaria (aeropuerto)','Subtropical seco')]; b=''
    for i,(s,n,t) in enumerate(E):
        T_,P_,*_=normal(s); b+=climo(10+(i%2)*495,10+(i//2)*320,485,310,n,f'{t} · {es(np.mean(T_),1)} °C · {sum(P_)} mm',T_,P_,160 if i==0 else 100)
    guarda('17-climogramas',1000,970,b,'Seis climogramas españoles')
def climas():
    from shapely.geometry import shape,box; from shapely.ops import unary_union
    F=[f for f in json.load(open('/home/claude/recon2/mapas/ne_10m_admin_1_states_provinces.geojson'))['features'] if f['geometry']]
    N={**{c:('Oceánico',"#5fbf66") for c in(15,16)},14:('Subtropical húmedo','#cdea75'),8:('Mediterráneo, verano cálido','#f3dd3a'),9:('Mediterráneo, verano suave','#b9bd3a'),10:('Mediterráneo, verano suave','#b9bd3a'),6:('Estepario cálido','#ee8f2a'),7:('Estepario frío','#fbd48a'),4:('Desértico','#d7301f'),5:('Desértico','#d7301f'),29:('De alta montaña','#9aa3a8'),30:('De alta montaña','#9aa3a8')}
    for c in range(17,29): N[c]=('De montaña fría','#58b6d8')
    from scipy.ndimage import gaussian_filter,zoom
    def trozo(L0,B0,L1,B1,anc,z):
        with rasterio.open('/home/claude/recon2/mapas/beck/Beck_KG_V1_present_0p0083.tif') as r:
            from rasterio.windows import from_bounds; w=from_bounds(L0,B0,L1,B1,r.transform); a=r.read(1,window=w.round_offsets().round_lengths())
        kx=math.cos(math.radians((B0+B1)/2)); alt=anc*(B1-B0)/((L1-L0)*kx); g=lambda lo,la:((lo-L0)/(L1-L0)*anc,(B1-la)/(B1-B0)*alt); H,W=a.shape
        grupos={}; [grupos.setdefault(v,[]).append(c) for c,v in N.items()]; best=np.full((H*z,W*z),1e-6,'f4'); o=np.full((H*z,W*z,3),255,'u1')
        tierra=a>0
        for (n,co),cs in grupos.items():
            p=gaussian_filter(zoom(np.isin(a,cs).astype('f4'),z,order=1),z*1.1); q=p>best; o[q]=[int(co[i:i+2],16) for i in(1,3,5)]; best[q]=p[q]
        v=box(L0,B0,L1,B1); G=[(shape(f['geometry']).buffer(0).intersection(v),f['properties']['admin']) for f in F if shape(f['geometry']).intersects(v)]
        esp=unary_union([p.buffer(.004) for p,n in G if n=='Spain']); otr=unary_union([p.buffer(.004) for p,n in G if n!='Spain'])
        d=lambda u:''.join(camino({'type':'Polygon','coordinates':[p.exterior.coords]+[i.coords for i in p.interiors]},g) for p in getattr(u.simplify(.006),'geoms',[u.simplify(.006)]) if p.area>.0008)
        return o,d(esp),d(otr) if not otr.is_empty else '',alt,g
    o,e,x,h,g=trozo(-9.6,35.75,4.5,43.95,1000,3); b=f'<defs><clipPath id="e"><path d="{e}"/></clipPath></defs>'+rect(0,0,1000,h,'#dbe8f0')+f'<path d="{x}" fill="#ecebe4" stroke="#aaa294"/><g clip-path="url(#e)">{img(o,1000,h,q=92)}</g><path d="{e}" fill="none" stroke="#333" stroke-width="1.8"/>'
    oc,ec,_,hc,_g=trozo(-18.3,27.5,-13.3,29.45,330,6); X,Y=658,h-hc-12
    b+=f'<g transform="translate({X} {Y:.1f})"><defs><clipPath id="c"><path d="{ec}"/></clipPath></defs>{rect(0,0,330,hc,"#dbe8f0"," stroke=\"#445\" stroke-width=\"2\"")}<g clip-path="url(#c)">{img(oc,330,hc,q=92)}</g><path d="{ec}" fill="none" stroke="#333" stroke-width="1.2"/>{tx(14,28,"Canarias",19,V,w=700)}</g>'
    le=['Oceánico','Subtropical húmedo','Mediterráneo, verano cálido','Mediterráneo, verano suave','Estepario cálido','Estepario frío','Desértico','De montaña fría','De alta montaña']; co=dict(N.values())
    for i,n in enumerate(le): xx=16+(i%3)*328; yy=h+18+(i//3)*36; b+=rect(xx,yy,32,24,co[n],' stroke="#777"')+tx(xx+42,yy+19,n,19)
    guarda('17-climas',1000,round(h+130),b,'Climas de España según Köppen-Geiger')
if __name__=='__main__': relieve(); perfil(); climogramas(); climas()
