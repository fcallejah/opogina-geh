# Dibuja los dos parches bordados de las portadas: el sello «Estudiado» y la estrella «Favorito» (assets/marcas).
# Escribe sello.svg y estrella.svg en la carpeta actual; se pasan a webp de 320 px con el navegador.
import math,random
random.seed(4); CK='M58 104 L88 133 L146 70'
hilos=lambda r1,r2,n,c1,c2:''.join(f'<line x1="{100+r1*math.cos(a):.1f}" y1="{100+r1*math.sin(a):.1f}" x2="{100+r2*math.cos(a+.035):.1f}" y2="{100+r2*math.sin(a+.035):.1f}" stroke="{c1 if i%2 else c2}" stroke-width="{2*math.pi*r2/n*1.05:.2f}"/>' for i in range(n) for a in [2*math.pi*i/n])
def satin(pts,w,c1,c2):  # puntadas cruzadas a lo largo del aspa
    o=''
    for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
        L=math.hypot(x2-x1,y2-y1); ux,uy=(x2-x1)/L,(y2-y1)/L; n=int(L/2.3)
        for i in range(n+1):
            x,y=x1+ux*L*i/n,y1+uy*L*i/n; a=.5; vx,vy=-uy*math.cos(a)+ux*math.sin(a),ux*math.cos(a)+uy*math.sin(a); k=w/2*(1+random.uniform(-.05,.05))
            o+=f'<line x1="{x-vx*k:.1f}" y1="{y-vy*k:.1f}" x2="{x+vx*k:.1f}" y2="{y+vy*k:.1f}" stroke="{c1 if i%2 else c2}" stroke-width="2.700" stroke-linecap="round"/>'
    return o
P=[(58,104),(88,133),(146,70)]
ola=lambda r,d,n,ru=0:'M'+' L'.join(f'{100+(r+d*math.sin(n*t/180*math.pi)+random.uniform(-ru,ru))*math.cos(t/180*math.pi):.1f} {100+(r+d*math.sin(n*t/180*math.pi)+random.uniform(-ru,ru))*math.sin(t/180*math.pi):.1f}' for t in range(0,360,2))+'Z'
def blob():
    f=[(random.uniform(-1,1)*a,k,random.uniform(0,6.28)) for k,a in((2,2.5),(3,3),(5,2.4),(7,1.6),(11,.9))]
    return 'M'+' L'.join(f'{100+(88+sum(a*math.sin(k*t+p) for a,k,p in f))*math.cos(t):.1f} {100+(88+sum(a*math.sin(k*t+p) for a,k,p in f))*math.sin(t):.1f}' for t in [i*math.pi/90 for i in range(180)])+'Z'
S={}
S['1. El de ahora']='<circle cx="100" cy="100" r="92" fill="#23803f"/><circle cx="100" cy="100" r="82" fill="none" stroke="#fff" stroke-width="3.500"/><circle cx="100" cy="100" r="74" fill="none" stroke="#fff" stroke-width="3.500"/><path d="'+CK+'" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>'
S['2. Pegatina en relieve']='''<defs><radialGradient id="g2" cx=".36" cy=".26" r=".9"><stop offset="0" stop-color="#4fc27a"/><stop offset=".45" stop-color="#26914a"/><stop offset="1" stop-color="#14602d"/></radialGradient>
<filter id="f2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feSpecularLighting in="b" surfaceScale="5" specularConstant=".9" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="s"/></feMerge></filter></defs>
<g filter="url(#f2)"><circle cx="100" cy="100" r="95" fill="#f7f5ee"/></g><g filter="url(#f2)"><circle cx="100" cy="100" r="83" fill="url(#g2)"/></g><circle cx="100" cy="100" r="71" fill="none" stroke="#0c4a20" stroke-width="2" opacity=".55"/><circle cx="100" cy="101.300" r="71" fill="none" stroke="#9be3b5" stroke-width="1.500" opacity=".6"/>
<path d="'''+CK+'''" transform="translate(0 4)" fill="none" stroke="#0a3f1b" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><g filter="url(#f2)"><path d="'''+CK+'''" fill="none" stroke="#fdfcf6" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M34 74A74 74 0 0 1 150 44Q92 44 34 74Z" fill="#fff" opacity=".2"/>'''
S['3. Parche bordado']='''<defs><pattern id="t3" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#277f45"/><path d="M0 1.200H5M0 3.700H5" stroke="#1d6a37" stroke-width="1.100"/><path d="M1.200 0V5" stroke="#37985a" stroke-width=".7"/></pattern>
<filter id="f3" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="1.600" stdDeviation="1.200" flood-color="#04210d" flood-opacity=".65"/></filter><radialGradient id="g3"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
<circle cx="100" cy="100" r="84" fill="url(#t3)"/><circle cx="100" cy="100" r="84" fill="url(#g3)"/><g filter="url(#f3)">'''+hilos(79,95,150,'#f4f0e0','#d9d2b8')+'''</g><circle cx="100" cy="100" r="68" fill="none" stroke="#0e4620" stroke-width="3.400" stroke-dasharray="8.500 5.800" stroke-linecap="round" transform="translate(0 1.300)" opacity=".7"/><circle cx="100" cy="100" r="68" fill="none" stroke="#f4f0e0" stroke-width="3" stroke-dasharray="8.500 5.800" stroke-linecap="round"/><g filter="url(#f3)"><path d="'''+CK+'''" fill="none" stroke="#efe9d6" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>'''+satin(P,18,'#fffdf4','#e3dcc6')+'</g>'
base=S['3. Parche bordado']; d=base[:base.index('</defs>')+7]; asp=base[base.index("<g filter=\"url(#f3)\"><path d=\""):]
B1,B2='#fbf8ea','#d8d1b6'
cose=lambda r,w=2.6:f'<circle cx="100" cy="100" r="{r}" fill="none" stroke="#0e4620" stroke-width="{w+.4}" stroke-dasharray="7.800 5.300" stroke-linecap="round" transform="translate(0 1.200)" opacity=".7"/><circle cx="100" cy="100" r="{r}" fill="none" stroke="#f4f0e0" stroke-width="{w}" stroke-dasharray="7.800 5.300" stroke-linecap="round"/>'
fondo='<circle cx="100" cy="100" r="93" fill="url(#t3)"/><circle cx="100" cy="100" r="93" fill="url(#g3)"/>'
an=lambda a,b,n:'<g filter="url(#f3)">'+hilos(a,b,n,B1,B2)+'</g>'
W='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="320" height="320">'
open('sello.svg','w').write(W+d+fondo+an(90,96.5,180)+an(80,84,170)+asp+'</svg>')

import math,random
random.seed(7); pt=lambda r,a:(100+r*math.sin(a),104-r*math.cos(a))
def star(R,r): return [pt(R if i%2==0 else r,i*math.pi/5) for i in range(10)]
d=lambda P:'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+'Z'
E,F=star(92,46),star(66,33); o=''
for i in range(10):
    (ax,ay),(bx,by)=E[i],E[(i+1)%10]; (cx,cy),(ex,ey)=F[i],F[(i+1)%10]; n=int(math.hypot(bx-ax,by-ay)/2.5)
    for k in range(n+1):
        t=k/n; t2=min(1,max(0,t+.02)); j=random.uniform(-.6,.6)
        o+=f'<line x1="{ax+(bx-ax)*t+j:.1f}" y1="{ay+(by-ay)*t+j:.1f}" x2="{cx+(ex-cx)*t2:.1f}" y2="{cy+(ey-cy)*t2:.1f}" stroke="{"#fbf8ea" if k%2 else "#d8d1b6"}" stroke-width="2.800" stroke-linecap="round"/>'
open('estrella.svg','w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="320" height="320"><defs><pattern id="t" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#f2b21f"/><path d="M0 1.200H5M0 3.700H5" stroke="#d39510" stroke-width="1.100"/><path d="M1.200 0V5" stroke="#ffcf5a" stroke-width=".7"/></pattern><filter id="f" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="1.800" stdDeviation="1.300" flood-color="#3a2600" flood-opacity=".7"/></filter></defs>
<path d="{d(star(90,45))}" fill="url(#t)" stroke="#e9e3cd" stroke-width="9" stroke-linejoin="round"/><path d="{d(F)}" fill="url(#t)"/><g filter="url(#f)">{o}</g></svg>''')

# Cinta de «Para repasar»: tejido rojo con dos hilos crema en los bordes, pespunte y el corte en dos puntas rematado.
random.seed(11); W,H,V=130,303,64   # mismas proporciones que .book-ribbon span
izq=lambda m:f'M{m} 0V{H-2-m*.4:.1f}L{W/2} {H-V-m*.1:.1f}L{W-m} {H-2-m*.4:.1f}V0'
def borde(P,a,paso,largo):   # puntadas perpendiculares al borde, hacia dentro
    o=''
    for (x1,y1),(x2,y2) in zip(P,P[1:]):
        L=math.hypot(x2-x1,y2-y1); nx,ny=(y1-y2)/L,(x2-x1)/L; n=int(L/paso)
        for i in range(n+1):
            x,y=x1+(x2-x1)*i/n,y1+(y2-y1)*i/n; k=largo*random.uniform(.92,1.06)
            o+=f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x+nx*k+(x2-x1)/L*1.6:.1f}" y2="{y+ny*k+(y2-y1)/L*1.6:.1f}" stroke="{"#fbf8ea" if i%2 else "#d8d1b6"}" stroke-width="{paso*1.12:.2f}" stroke-linecap="round"/>'
    return o
P=[(3,0),(3,H-4),(W/2,H-V),(W-3,H-4),(W-3,0)]; P=P[::-1]
dentro=[(15,0),(15,H-30),(W/2,H-V-14),(W-15,H-30),(W-15,0)][::-1]
cinta=f'''<defs><pattern id="c" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#c5202d"/><path d="M0 1.500H6M0 4.500H6" stroke="#a31420" stroke-width="1.300"/><path d="M1.500 0V6" stroke="#dc3d49" stroke-width=".8"/></pattern>
<linearGradient id="l" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".22" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
<linearGradient id="s" x2="0" y2="1"><stop offset=".12" stop-color="#000" stop-opacity=".62"/><stop offset=".34" stop-color="#000" stop-opacity="0"/></linearGradient>
<filter id="h" x="-10%" y="-5%" width="120%" height="110%"><feDropShadow dx="0" dy="1.300" stdDeviation="1" flood-color="#3a0005" flood-opacity=".7"/></filter><clipPath id="k"><path d="M1 0V{H-1}L{W/2} {H-V+1}L{W-1} {H-1}V0Z"/></clipPath></defs>
<g clip-path="url(#k)"><rect width="{W}" height="{H}" fill="url(#c)"/><g filter="url(#h)">{borde(P,0,2.6,7)}</g><g filter="url(#h)">{borde(dentro,0,2.6,3.4)}</g><rect width="{W}" height="{H}" fill="url(#l)"/><rect width="{W}" height="{H}" fill="url(#s)"/></g>'''
open('cinta.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*2}" height="{H*2}">{cinta}</svg>')
# La sombra va dentro de la imagen: con drop-shadow de CSS, el sello parpadeaba al moverse a la vez que la cinta.
for n in ('sello','estrella'):
    s=open(n+'.svg').read()
    s=s.replace('viewBox="0 0 200 200" width="320" height="320">','viewBox="-10 -10 220 220" width="352" height="352"><defs><filter id="som" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="3.500" stdDeviation="3" flood-opacity=".55"/></filter></defs><g filter="url(#som)">').replace('</svg>','</g></svg>')
    open(n+'.svg','w').write(s)
