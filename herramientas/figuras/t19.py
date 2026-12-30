from comun import *; import pandas as pd,unicodedata,numpy as np
from shapely.geometry import shape; from shapely.ops import unary_union,transform
MES='1 de enero de '
def pob():
    f=D+'prov.csv'
    import os
    if not os.path.exists(f):
        o=[]
        for c in pd.read_csv(D+'ine_56945.csv',sep=';',dtype=str,chunksize=400000,encoding='utf-8-sig'): o.append(c[(c['Edad simple']=='Todas las edades')&(c.Sexo=='Total')&c.Periodo.str.startswith(MES)])
        pd.concat(o).to_csv(f,index=False)
    d=pd.read_csv(f,dtype=str); d['v']=pd.to_numeric(d.Total.str.replace('.','',regex=False)); d['y']=d.Periodo.str[-4:].astype(int); return d.pivot(index='Provincias',columns='y',values='v')
k=lambda s:unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower()
AL={'lerida':'lleida','gerona':'girona','la rioja':'rioja','a coruna':'coruna','la coruna':'coruna','orense':'ourense','alava':'araba','guipuzcoa':'gipuzkoa','vizcaya':'bizkaia','bizkaia':'bizkaia','baleares':'balears','las palmas':'palmas','alicante':'alicante','castellon':'castellon','valencia':'valencia','navarra':'navarra','asturias':'asturias'}
def provincias():
    F=[f for f in json.load(open('/home/claude/recon2/mapas/ne_10m_admin_1_states_provinces.geojson'))['features'] if f['geometry'] and f['properties']['admin']=='Spain']; P=pob(); o=[]
    for f in F:
        n=k(f['properties']['name']); n=AL.get(n,n); m=[i for i in P.index if n in k(i)]
        if len(m)!=1: print('¿?',f['properties']['name'],m); continue
        g=shape(f['geometry']).buffer(0); a=transform(lambda x,y:(np.radians(x)*6371,np.sin(np.radians(y))*6371),g).area; o.append((m[0],g,a))
    return o,P
def mapa2(n,valores,cortes,col,etq,tit,ley):
    """dos mapas provinciales uno encima de otro no: uno por figura"""
    o,_=GEO; L0,B0,L1,B1=-9.5,35.85,4.45,43.95; kx=math.cos(math.radians(40)); S_=1000/((L1-L0)*kx); h=(B1-B0)*S_; f=lambda lo,la:((lo-L0)*kx*S_,(B1-la)*S_); sc=S_*.78; fc=lambda lo,la:(700+(lo+18.3)*kx*sc*1.05,h-150+(29.4-la)*sc)
    b=rect(0,0,1000,h,'#e6eff4'); 
    for x in json.load(open(D+'ne_50m_admin_0_countries.geojson'))['features']:
        if x['properties']['ADM0_A3'] in('PRT','FRA','MAR','DZA','AND'):
            g=shape(x['geometry']).buffer(0).intersection(__import__('shapely').geometry.box(L0,B0,L1,B1)); 
            for p in getattr(g,'geoms',[g]):
                if p.geom_type=='Polygon': b+=f'<path d="{camino({"type":"Polygon","coordinates":[p.exterior.coords]},f)}" fill="#ecebe4"/>'
    b+=rect(690,h-160,300,150,'#e6eff4',' stroke="#445" stroke-width="2"')+tx(702,h-136,'Canarias',18,V,w=700)+'<g stroke="#fff" stroke-width="1.2" stroke-linejoin="round">'
    for nom,g,a in o:
        ff=fc if any(z in nom for z in('Palmas','Tenerife')) else f; c=col[sum(valores[nom]>=q for q in cortes)]; s=g.simplify(.008)
        b+=f'<path d="{"".join(camino({"type":"Polygon","coordinates":[p.exterior.coords]},ff) for p in getattr(s,"geoms",[s]) if p.area>.0006)}" fill="{c}"/>'
    b+='</g>'+tx(16,h+32,ley,25,V,w=700); w=970/len(col)
    for i,(c,e) in enumerate(zip(col,etq)): b+=rect(16+i*w,h+46,w-8,24,c)+tx(16+i*w,h+96,e,22)
    guarda(n,1000,round(h+112),b,tit)
def edad(y):
    d=pd.read_csv(D+'ine_56934.csv',sep=';',dtype=str,encoding='utf-8-sig'); d=d[d.Periodo==MES+str(y)]; o=[]
    for s in('Hombres','Mujeres'):
        v=[0]*17
        for e,t in zip(d[d.Sexo==s]['Edad simple'],d[d.Sexo==s].Total):
            if ('más' in e)!=e.startswith('85') or (e[:3].strip().isdigit() and int(e[:3])>85): continue
            m=re.match(r'(\d+)',e)
            if m and isinstance(t,str) and t.strip('" '): v[min(16,int(m[1])//5)]+=int(t.replace('.',''))
        o.append(v)
    T_=sum(o[0])+sum(o[1]); print(y,T_,'65+',round(sum(o[0][13:]+o[1][13:])/T_*100,1),'-15',round(sum(o[0][:3]+o[1][:3])/T_*100,1)); return [[q/T_*100 for q in v] for v in o]
def tasas():
    d={}
    for n in('nat','mor'): d[n]={int(x['date']):x['value'] for x in json.load(open(D+f'wb_{n}.json'))[1] if x['countryiso3code']=='ESP' and x['value'] is not None}
    ys=sorted(d['nat']); print(ys[-1],d['nat'][ys[-1]],d['mor'][ys[-1]]); x0,x1,y0,y1=60,900,50,420; fx=lambda y:x0+(y-1960)/65*(x1-x0); fy=lambda v:y1-v/24*(y1-y0); b=ejes(x0,y0,x1,y1,range(1960,2021,10),range(0,21,5),fx,fy)
    N_=[(fx(y),fy(d['nat'][y])) for y in ys]; O=[(fx(y),fy(d['mor'][y])) for y in ys]; c=next(i for i,y in enumerate(ys) if y>=2015)
    P=lambda q:'<path d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q)+'z"'
    b+=P(N_[:c+1]+O[:c+1][::-1])+' fill="#d9a441" fill-opacity=".3"/>'+P(N_[c:]+O[c:][::-1])+' fill="#c62828" fill-opacity=".25"/>'+linea(N_,'#2f7d46',5)+linea(O,R,5)+tx(20,30,'Por mil habitantes',21,V,w=700)
    b+=tx(fx(1977),fy(19.3),'Natalidad',23,'#2f7d46',w=700)+tx(fx(1962),fy(6.4),'Mortalidad',23,R,w=700)+tx(fx(1963),fy(13),'Crecimiento natural',21,'#8a5f12',w=700)+tx(x1+10,fy(d['mor'][ys[-1]])+7,es(d['mor'][ys[-1]],1),21,R,w=700)+tx(x1+10,fy(d['nat'][ys[-1]])+10,es(d['nat'][ys[-1]],1),21,'#2f7d46',w=700)
    guarda('19-tasas',1000,466,b,'Natalidad y mortalidad en España')
def extranjeros():
    T_=GEO[1]; d=pd.read_csv(D+'ine_56936.csv',sep=';',dtype=str,encoding='utf-8-sig'); d=d[(d['Grupo quinquenal de edad']=='Todas las edades')&(d.Sexo=='Total')&d.Periodo.str.startswith(MES)&d.Nacionalidad.isin(['Extranjera'])]
    e={int(p[-4:]):int(t.replace('.','')) for p,t in zip(d.Periodo,d.Total)}; tot=T_.loc[[i for i in T_.index if 'Total' in i][0]]; print(min(e),e[min(e)],max(e),e[max(e)],tot[2026],round(e[2026]/tot[2026]*100,1))
    x0,x1,y0,y1=70,880,50,430; ys=list(range(1971,2027)); fx=lambda y:x0+(y-1971)/55*(x1-x0); fy=lambda v:y1-v/52e6*(y1-y0); b=ejes(x0,y0,x1,y1,range(1975,2026,10),[i*10e6 for i in range(6)],fx,fy,ey=lambda v:f'{v/1e6:.0f}')
    b+='<path d="M'+f'{fx(1971):.1f} {y1}'+''.join(f'L{fx(y):.1f} {fy(tot[y]):.1f}' for y in ys)+f'L{fx(2026):.1f} {y1}z" fill="#a9c4b4"/>'
    q=[y for y in ys if y in e]; b+='<path d="M'+'L'.join(f'{fx(y):.1f} {fy(tot[y]):.1f}' for y in q)+'L'+'L'.join(f'{fx(y):.1f} {fy(tot[y]-e[y]):.1f}' for y in q[::-1])+'z" fill="#d9592f"/>'
    b+=linea([(fx(y),fy(tot[y])) for y in ys],V,4)+tx(20,30,'Millones de habitantes',21,V,w=700)+tx(fx(1984),fy(15e6),'Nacionalidad española',24,V,w=700)+tx(fx(2004),fy(48.4e6)-10,'Nacionalidad extranjera',22,'#b5421c','middle',700)+tx(x1+10,fy(tot[2026])+4,es(tot[2026]/1e6,1),22,V,w=700)+tx(x1+10,fy(tot[2026]-e[2026]/2)+16,es(e[2026]/1e6,1),22,'#b5421c',w=700)
    guarda('19-evolucion',1000,476,b,'Población de España, 1971-2026')
if __name__=='__main__':
    GEO=provincias(); o,P=GEO; dens={n:P.loc[n,2026]/a for n,g,a in o}; var={n:(P.loc[n,2026]/P.loc[n,1975]-1)*100 for n,g,a in o}
    print(len(o),sorted((round(v,1),n) for n,v in dens.items())[:4],sorted((round(v),n) for n,v in dens.items())[-4:]); print(sorted((round(v),n) for n,v in var.items())[:6],sorted((round(v),n) for n,v in var.items())[-5:],sum(v<0 for v in var.values()))
    mapa2('19-densidad',dens,[15,30,75,150,400],['#f5efd2','#f6d58e','#f0a860','#dd6b3f','#ad2f2b','#5e1224'],['Menos de 15','15 a 30','30 a 75','75 a 150','150 a 400','Más de 400'],'Densidad de población por provincias','Habitantes por km², 2026')
    mapa2('19-variacion',var,[-20,0,20,50,100],['#8e1b1b','#e59a78','#dfe8c9','#9ccb9a','#4a9a6b','#123d34'],['Pierde > 20 %','Pierde','Gana hasta 20','20 a 50 %','50 a 100 %','Más del 100 %'],'Cambio de población por provincias','Cambio de la población entre 1975 y 2026')
    extranjeros(); tasas(); b=''
    for i,y in enumerate((1975,2026)): H,M=edad(y); b+=piramide(10+i*495,10,485,500,f'España, {y}',H,M,5,2.5)
    guarda('19-piramides',1000,520,b.replace('2 %','2,5 %'),'Pirámides de población de España')
