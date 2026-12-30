from comun import *; import t19; from shapely.ops import unary_union; from shapely.geometry import box,shape
CC={'Andalucía':'Almería Cádiz Córdoba Granada Huelva Jaén Málaga Sevilla','Aragón':'Huesca Teruel Zaragoza','Asturias':'Asturias','Baleares':'Balears','Canarias':'Palmas Tenerife','Cantabria':'Cantabria','Castilla y León':'Ávila Burgos León Palencia Salamanca Segovia Soria Valladolid Zamora','Castilla-La Mancha':'Albacete Real Cuenca Guadalajara Toledo','Cataluña':'Barcelona Girona Lleida Tarragona','Comunitat Valenciana':'Alicante Castellón Valencia','Extremadura':'Badajoz Cáceres','Galicia':'Coruña Lugo Ourense Pontevedra','Madrid':'Madrid','Murcia':'Murcia','Navarra':'Navarra','País Vasco':'Araba Bizkaia Gipuzkoa','La Rioja':'Rioja','Ceuta':'Ceuta','Melilla':'Melilla'}
VIA={'País Vasco':(0,1979),'Cataluña':(0,1979),'Galicia':(0,1981),'Andalucía':(1,1981),'Asturias':(2,1981),'Cantabria':(2,1981),'La Rioja':(2,1982),'Murcia':(2,1982),'Comunitat Valenciana':(2,1982),'Aragón':(2,1982),'Castilla-La Mancha':(2,1982),'Canarias':(2,1982),'Navarra':(3,1982),'Extremadura':(2,1983),'Baleares':(2,1983),'Madrid':(2,1983),'Castilla y León':(2,1983),'Ceuta':(4,1995),'Melilla':(4,1995)}
CO=['#8e4585','#2f7d46','#e8c777','#d9592f','#4a86c5']
def mapa():
    o,_=t19.provincias(); L0,B0,L1,B1=-9.5,35.05,4.45,43.95; kx=math.cos(math.radians(40)); S_=1000/((L1-L0)*kx); h=(B1-B0)*S_; f=lambda lo,la:((lo-L0)*kx*S_,(B1-la)*S_); sc=S_*.78; fc=lambda lo,la:(700+(lo+18.3)*kx*sc*1.05,h-150+(29.4-la)*sc); b=rect(0,0,1000,h,'#e6eff4')
    for x in json.load(open(D+'ne_50m_admin_0_countries.geojson'))['features']:
        if x['properties']['ADM0_A3'] in('PRT','FRA','MAR','DZA','AND'):
            g=shape(x['geometry']).buffer(0).intersection(box(L0,B0,L1,B1))
            for p in getattr(g,'geoms',[g]):
                if p.geom_type=='Polygon': b+=f'<path d="{camino({"type":"Polygon","coordinates":[p.exterior.coords]},f)}" fill="#ecebe4"/>'
    b+=rect(690,h-160,300,150,'#e6eff4',' stroke="#445" stroke-width="2"'); z=''; usados=0
    for c,ps in CC.items():
        G=[g for n,g,_ in o if any(p in n.split(' ',1)[1] for p in ps.split()) and not (c=='Valencia' )]; usados+=len(G); u=unary_union([g.buffer(.003) for g in G]).simplify(.008); ff=fc if c=='Canarias' else f; v,y=VIA[c]
        b+=f'<path d="{"".join(camino({"type":"Polygon","coordinates":[p.exterior.coords]+[i.coords for i in p.interiors if __import__("shapely").geometry.Polygon(i).area>.002]},ff) for p in getattr(u,"geoms",[u]) if p.area>.0006)}" fill="{CO[v]}" stroke="#fff" stroke-width="2" fill-rule="evenodd"/>'
        m=max(getattr(u,'geoms',[u]),key=lambda p:p.area).representative_point(); x_,y_=ff(m.x,m.y); d={'Canarias':(842,h-128),'Baleares':(x_-10,y_-46),'Ceuta':(x_-34,y_+22),'Melilla':(x_+44,y_-6),'País Vasco':(x_+6,y_-6),'La Rioja':(x_,y_-4),'Cantabria':(x_-4,y_),'Madrid':(x_,y_+4),'Galicia':(x_,y_),'Murcia':(x_-2,y_+2),'Extremadura':(x_,y_),'Navarra':(x_+4,y_-4)}.get(c,(x_,y_))
        z+=''.join(tx(d[0],d[1]+i*19,t,17 if i==0 else 16,'#1b1b1b','middle',700 if i==0 else 400,' paint-order="stroke" stroke="#fff" stroke-width="4"') for i,t in enumerate((c if c!='Comunitat Valenciana' else 'C. Valenciana',str(y))))
    print('provincias',usados); yy=h+16; le=['Con estatuto plebiscitado en la Segunda República','Vía del artículo 151, con referéndum','Vía general del artículo 143','Régimen foral','Ciudades autónomas']
    for i,t in enumerate(le): x=16+(i%2)*500; Y=yy+(i//2)*36; b+=rect(x,Y,32,24,CO[i])+tx(x+42,Y+19,t,18.5)
    guarda('18-autonomias',1000,round(yy+112),b+z,'Las comunidades autónomas y su vía de acceso')
if __name__=='__main__': mapa()
