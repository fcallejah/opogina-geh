V1=[(32,172),(75,78),(97,92),(116,68),(130,90),(156,93),(164,168),(178,132),(200,130)]
V2=[(280,144),(297,144),(330,158),(357,153),(361,172),(375,143),(385,160),(398,140),(424,152),(438,138),(459,190),(485,152),(527,175),(535,160),(556,216),(577,208),(594,226),(627,165),(638,216),(655,196),(678,243),(705,235),(736,291),(752,283),(770,325),(792,370),(820,373),(833,390),(840,360),(850,350),(881,337),(900,355),(929,362),(938,398),(950,370),(975,402)]+[(x+960,y) for x,y in [(48,398),(72,428),(100,490),(120,600),(143,715),(153,508),(166,625),(184,545),(217,530),(236,583),(252,528),(284,620),(312,602),(333,625),(360,603),(370,571),(416,583),(450,583),(465,563),(482,592),(540,628),(610,648),(660,700),(690,772),(715,830),(800,892),(838,900),(862,923),(905,925),(975,882),(1020,875)]]
R1=[(32,370),(71,432),(122,226),(139,348),(161,216),(200,305)]
R2=[(280,308),(320,322),(362,274),(374,310),(392,103),(400,348),(417,268),(433,322),(458,257),(490,316),(528,323),(541,367),(565,372),(584,357),(627,475),(656,450),(685,503),(732,521),(737,565),(809,552),(821,262),(841,525),(881,612),(950,668)]+[(x+960,y) for x,y in [(85,743),(102,672),(120,641),(163,675),(182,795),(212,826),(232,818),(238,850),(262,872),(286,857),(302,910),(337,925),(373,902),(388,948),(445,942),(485,952),(535,941),(600,960),(655,964),(705,962),(790,941),(905,941),(970,921),(1005,940),(1020,944)]]
from shapely.geometry import Polygon,LineString;from shapely.ops import unary_union
ano=lambda X:1858+(X-32)/(1980-32)*149
val=lambda Y:40-(Y-46)/143.3*5
W,H=1100,760;px=lambda a:78+(a-1858)*(1052-78)/149;py=lambda v:640-v*(640-84)/40
c=lambda L:[(px(ano(x)),py(val(y))) for x,y in L]
import numpy as np
def areas(v,r):
    X=sorted({x for x,_ in v+r}); X=[x for x in X if max(v[0][0],r[0][0])<=x<=min(v[-1][0],r[-1][0])]
    X=sorted(set(list(np.linspace(X[0],X[-1],1600))+X));fv=np.interp(X,*zip(*v));fr=np.interp(X,*zip(*r));S={1:'',0:''};i=0
    while i<len(X)-1:
        p=fv[i]+fv[i+1]<=fr[i]+fr[i+1];j=i
        while j<len(X)-1 and (fv[j]+fv[j+1]<=fr[j]+fr[j+1])==p: j+=1
        P=[(X[k],fv[k]) for k in range(i,j+1)]+[(X[k],fr[k]) for k in range(j,i-1,-1)]
        g=Polygon(P).simplify(.25) if len(P)>3 else None
        if g is not None and g.area>1: S[int(p)]+='M'+' '.join(f'{a:.1f},{b:.1f}' for a,b in (g.exterior.coords if g.geom_type=='Polygon' else g.convex_hull.exterior.coords))+'z'
        i=j
    return S
A=[areas(c(V1),c(R1)),areas(c(V2),c(R2))]
pl=lambda L,col:f'<polyline points="{" ".join(f"{a:.1f},{b:.1f}" for a,b in c(L))}" fill="none" stroke="{col}" stroke-width="2.6" stroke-linejoin="round"/>'
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Inter,Arial,sans-serif" fill="#1d2b27"><rect width="{W}" height="{H}" fill="#fff"/><text x="{W/2}" y="40" text-anchor="middle" font-size="25" font-weight="700">NATALIDAD, MORTALIDAD Y CRECIMIENTO NATURAL</text><text x="52" y="66" text-anchor="middle" font-size="19">‰</text>'
for k,col in((1,'#a5d8cf'),(0,'#ee9aa6')): s+=f'<path d="{A[0][k]+A[1][k]}" fill="{col}"/>'
for v in range(0,41,5): s+=f'<path d="M70 {py(v):.1f}H1052" stroke="#6b7a75" stroke-width="{1.6 if not v else .7}" {"" if not v else "opacity=\'.75\'"}/><text x="62" y="{py(v)+6:.1f}" text-anchor="end" font-size="18">{v}</text>'
for a in list(range(1858,2004,5))+[2007]:
    s+=f'<path d="M{px(a):.1f} 84V648" stroke="#6b7a75" stroke-width="{1.6 if a==1858 else .7}" {"" if a==1858 else "stroke-dasharray=\'2 2\' opacity=\'.75\'"}/><text transform="translate({px(a)+5:.1f} 656) rotate(-90)" text-anchor="end" font-size="15">{a}</text>'
s+=pl(V1,'#15823c')+pl(V2,'#15823c')+pl(R1,'#c4302b')+pl(R2,'#c4302b')
s+='<g font-size="18"><rect x="752" y="92" width="312" height="196" fill="#fff"/><rect x="768" y="102" width="50" height="26" fill="#a5d8cf" stroke="#4b5b56"/><text x="830" y="115">Crecimiento natural<tspan x="830" dy="21">positivo</tspan></text><rect x="768" y="160" width="50" height="26" fill="#ee9aa6" stroke="#4b5b56"/><text x="830" y="173">Crecimiento natural<tspan x="830" dy="21">negativo</tspan></text><path d="M768 224h50" stroke="#15823c" stroke-width="2.6"/><text x="830" y="230">Natalidad</text><path d="M768 260h50" stroke="#c4302b" stroke-width="2.6"/><text x="830" y="266">Mortalidad</text></g><g font-size="16"><text x="30" y="738">No existen datos para el período 1871-1877.</text><text x="1070" y="738" text-anchor="end">Fuente: Instituto Nacional de Estadística.</text></g></svg>'
open('b1.svg','w').write(s);print([ (round(ano(x)),round(val(y),1)) for x,y in V2[::6]])
