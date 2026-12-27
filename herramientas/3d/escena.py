import bpy, math, json, sys, random
import numpy as np
from mathutils import Matrix, Vector, Euler
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'
def mat(nombre,**k):
    m=bpy.data.materials.new(nombre); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m,m.node_tree,b
def nodo(t,tipo,**k):
    n=t.nodes.new(tipo)
    for a,v in k.items():
        if hasattr(n,a): setattr(n,a,v)
        else: n.inputs[a].default_value=v
    return n
def rgb(h): return tuple(((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4))+(1,)

# ---------- Arpillera: dos ondas cruzadas (urdimbre y trama) sobre las UV
d=np.load('tela.npz'); V=d['v']; caras=d['caras']; N=int(d['N']); H=int(d['filas']); fila=int(d['fila'])
me=bpy.data.meshes.new('saco'); me.from_pydata([tuple(p) for p in V[0]],[],[tuple(c) for c in caras]); 
uv=me.uv_layers.new(name='uv')
for p in me.polygons:
    p.use_smooth=True
    cols=[v%N for v in p.vertices]
    for li,v in zip(p.loop_indices,p.vertices):
        c=v%N
        if max(cols)-min(cols)>2 and c<2: c+=N
        uv.data[li].uv=(c/N,(v//N)/H)
saco=bpy.data.objects.new('saco',me); sc.collection.objects.link(saco)
s=saco.modifiers.new('g','SOLIDIFY'); s.thickness=.022; s.offset=0
s=saco.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=1
m,t,b=mat('tela',Roughness=.92); L=t.links
tc=nodo(t,'ShaderNodeTexCoord'); mp=nodo(t,'ShaderNodeSeparateXYZ'); L.new(tc.outputs['UV'],mp.inputs[0])
ru=nodo(t,'ShaderNodeTexNoise',Scale=9,Detail=5); L.new(tc.outputs['UV'],ru.inputs['Vector'])
def onda(eje,frec):
    # hilos algo torcidos
    a=nodo(t,'ShaderNodeMath',operation='MULTIPLY_ADD'); L.new(mp.outputs[eje],a.inputs[0]); a.inputs[1].default_value=frec
    r=nodo(t,'ShaderNodeMath',operation='MULTIPLY'); L.new(ru.outputs[0],r.inputs[0]); r.inputs[1].default_value=9; L.new(r.outputs[0],a.inputs[2])
    s=nodo(t,'ShaderNodeMath',operation='SINE'); L.new(a.outputs[0],s.inputs[0]); return a,s
P=2*math.pi
aU,sU=onda('X',P*92); aV,sV=onda('Y',P*74)
# tejido: cada hilo pasa por encima y por debajo
def medio(a):
    m2=nodo(t,'ShaderNodeMath',operation='MULTIPLY'); L.new(a.outputs[0],m2.inputs[0]); m2.inputs[1].default_value=.5
    s=nodo(t,'ShaderNodeMath',operation='SINE'); L.new(m2.outputs[0],s.inputs[0])
    g=nodo(t,'ShaderNodeMath',operation='SIGN'); L.new(s.outputs[0],g.inputs[0]); return g
def mm(op,a,b_):
    n=nodo(t,'ShaderNodeMath',operation=op)
    for i,x in enumerate((a,b_)):
        if isinstance(x,(int,float)): n.inputs[i].default_value=x
        else: L.new(x.outputs[0],n.inputs[i])
    return n
aus=mm('ABSOLUTE',sU,0); avs=mm('ABSOLUTE',sV,0)
sg=mm('MULTIPLY',medio(aU),medio(aV))
hu=mm('MULTIPLY',aus,mm('ADD',mm('MULTIPLY',sg,.3),.7)); hv=mm('MULTIPLY',avs,mm('SUBTRACT',.7,mm('MULTIPLY',sg,.3)))
alt=mm('MAXIMUM',hu,hv)
pelo=nodo(t,'ShaderNodeTexNoise',Scale=160,Detail=4); L.new(tc.outputs['UV'],pelo.inputs['Vector'])
alt2=mm('ADD',alt,mm('MULTIPLY',pelo,.5))
bu=nodo(t,'ShaderNodeBump',Strength=.75,Distance=.022); L.new(alt2.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
cr=nodo(t,'ShaderNodeValToRGB'); L.new(alt.outputs[0],cr.inputs[0])
cr.color_ramp.elements[0].position=.12; cr.color_ramp.elements[0].color=rgb('5a3b1c'); cr.color_ramp.elements[1].position=.75; cr.color_ramp.elements[1].color=rgb('cda571')
hilo=nodo(t,'ShaderNodeTexNoise',Scale=1,Detail=3); esc=nodo(t,'ShaderNodeMapping'); esc.inputs['Scale'].default_value=(90,6,1); L.new(tc.outputs['UV'],esc.inputs[0]); L.new(esc.outputs[0],hilo.inputs['Vector'])
mx=nodo(t,'ShaderNodeMixRGB',blend_type='MULTIPLY'); mx.inputs[0].default_value=.75; L.new(cr.outputs[0],mx.inputs[1])
c2=nodo(t,'ShaderNodeValToRGB'); L.new(hilo.outputs[0],c2.inputs[0]); c2.color_ramp.elements[0].position=.3; c2.color_ramp.elements[0].color=rgb('b08a60'); c2.color_ramp.elements[1].position=.7; c2.color_ramp.elements[1].color=(1,1,1,1); L.new(c2.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],b.inputs['Base Color'])
b.inputs['Sheen Weight'].default_value=.25
me.materials.append(m)

# ---------- Cuerda trenzada en el cuello
mc,t,b=mat('cuerda',Base_Color=rgb('e3cc9c'),Roughness=.85)
no=nodo(t,'ShaderNodeTexNoise',Scale=60,Detail=4); bu=nodo(t,'ShaderNodeBump',Strength=.5,Distance=.01); t.links.new(no.outputs[0],bu.inputs['Height']); t.links.new(bu.outputs[0],b.inputs['Normal'])
def cuerda(pts,r=.042,cerrada=False,vueltas=3.2):
    pts=[Vector(p) for p in pts]; n=len(pts); largo=0; tw=[0]
    for a,b_ in zip(pts,pts[1:]): largo+=(b_-a).length; tw.append(largo)
    for h in range(3):
        cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r*.62; cu.bevel_resolution=3
        sp=cu.splines.new('POLY'); sp.points.add(n-1); ref=Vector((0,0,1)); sp.use_cyclic_u=cerrada
        giros=round(largo*vueltas)*2*math.pi if cerrada else largo*vueltas*2*math.pi
        for i,p in enumerate(pts):
            ta=(pts[(i+1)%n if cerrada else min(i+1,n-1)]-pts[i-1 if cerrada or i else 0]).normalized()
            u=ta.cross(ref); u=u.normalized() if u.length>.05 else Vector((1,0,0)); w=ta.cross(u)
            a=giros*tw[i]/largo*(1 if not cerrada else (n-1)/n)+h*2*math.pi/3
            q=p+(u*math.cos(a)+w*math.sin(a))*r*.62; sp.points[i].co=(*q,1)
        o=bpy.data.objects.new('c',cu); sc.collection.objects.link(o); cu.materials.append(mc)
anillo=V[0][fila*N:(fila+1)*N]
ang=np.arctan2(anillo[:,1],anillo[:,0]); rad=np.hypot(anillo[:,0],anillo[:,1]); rc=rad.max()+.028; zc=float(anillo[:,2].mean())
def vuelta(z,dr=0): return [((rc+dr)*math.cos(a),(rc+dr)*.95*math.sin(a),z+.02*math.sin(a)) for a in np.linspace(0,2*math.pi,160,endpoint=False)]
def bez(ps,n=70):
    ps=[np.array(p,float) for p in ps]; out=[]
    for u in np.linspace(0,1,n):
        q=ps
        while len(q)>1: q=[a*(1-u)+b_*u for a,b_ in zip(q,q[1:])]
        out.append(tuple(q[0]))
    return out
Y0=-(rc*.95)
CUERDAS=dict(z=zc,y=Y0)
cuerda(vuelta(zc+.03),cerrada=True); cuerda(vuelta(zc-.045,.008),cerrada=True)
# lazada y cabos por delante
y=Y0-.05; k=(.12,y-.03,zc-.01)
cuerda(bez([(k[0]-.05,y-.02,zc+.05),(k[0]-.09,y-.12,zc),(k[0]+.02,y-.14,zc-.07),(k[0]+.09,y-.08,zc-.03),(k[0]+.05,y-.0,zc+.05)],40),.045)
cuerda(bez([k,(-.25,y-.30,zc+.22),(-.62,y-.18,zc-.12),(-.36,y-.16,zc-.42),k],90),.036)
cuerda(bez([k,(.40,y-.28,zc+.20),(.80,y-.10,zc-.10),(.52,y-.18,zc-.42),k],90),.036)
cuerda(bez([k,(.02,y-.22,zc-.12),(-.12,y-.34,zc-.40),(-.10,y-.42,zc-.70)],60),.036); cuerda(bez([k,(.2,y-.22,zc-.12),(.28,y-.36,zc-.38),(.34,y-.42,zc-.62)],60),.036)

# ---------- Papelitos doblados
mp_,t,b=mat('papel',Base_Color=rgb('f6efdf'),Roughness=.8); b.inputs['Subsurface Weight'].default_value=.0
no=nodo(t,'ShaderNodeTexNoise',Scale=5,Detail=6); bu=nodo(t,'ShaderNodeBump',Strength=.12,Distance=.05); t.links.new(no.outputs[0],bu.inputs['Height']); t.links.new(bu.outputs[0],b.inputs['Normal'])
def papelito(w=.42,h=.26,ab=.35):
    # hoja doblada en dos con una esquina levantada
    vs=[];fs=[];n=10
    for lado in(0,1):
        for i in range(n+1):
            for j in range(n+1):
                x=(i/n-.5)*w; y=j/n*h; z=(ab*y+.12*y*(i/n)**2) if lado else 0
                vs.append((x,y-h/2,z+.004*lado+.01*math.sin(5*x+3*y)))
    for l in(0,1):
        for i in range(n):
            for j in range(n):
                a=l*(n+1)**2+i*(n+1)+j; fs.append((a,a+n+1,a+n+2,a+1))
    me=bpy.data.meshes.new('p'); me.from_pydata(vs,[],fs); [setattr(p,'use_smooth',True) for p in me.polygons]
    o=bpy.data.objects.new('p',me); sc.collection.objects.link(o); q=o.modifiers.new('g','SOLIDIFY'); q.thickness=.008; me.materials.append(mp_); return o
random.seed(11); PAP=[]
for i in range(26):
    a=random.uniform(0,2*math.pi); r=.40*math.sqrt(random.random()); o=papelito(random.uniform(.32,.42),random.uniform(.2,.27),random.uniform(.15,.6))
    o.location=(r*math.cos(a),r*math.sin(a),zc-.16+i*.0085); o.rotation_euler=(random.uniform(-.5,.5),random.uniform(-.5,.5),random.uniform(0,6.3)); PAP.append((o,o.location.copy(),o.rotation_euler.copy()))

# ---------- Mano
antes=set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath='npm/package/dist/profiles/generic-hand/right.glb')
nuevos=[o for o in bpy.data.objects if o not in antes]
arm=[o for o in nuevos if o.type=='ARMATURE'][0]; malla=[o for o in nuevos if o.type=='MESH' and 'hand' in o.name][0]
for o in nuevos:
    if o.type=='MESH' and o is not malla: bpy.data.objects.remove(o)
for p in malla.data.polygons: p.use_smooth=True
import bmesh
bm=bmesh.new(); bm.from_mesh(malla.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bm.to_mesh(malla.data); bm.free()
ss=malla.modifiers.new('s','SUBSURF'); ss.levels=ss.render_levels=2
B={b.name:b.matrix_local.copy() for b in arm.data.bones}; CAB={k:v.translation.copy() for k,v in B.items()}
DED={'thumb':['thumb-metacarpal','thumb-phalanx-proximal','thumb-phalanx-distal','thumb-tip']}
for f in('index','middle','ring','pinky'): DED[f]=[f'{f}-finger-'+x for x in('metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip')]
def rot(c,eje,g): return Matrix.Translation(c)@Matrix.Rotation(math.radians(g),4,eje)@Matrix.Translation(-c)
def fk(pose):
    sal={'wrist':Matrix()}
    for f,j in DED.items():
        M=Matrix()
        if f=='thumb':
            a,bb,c,d1,d2=pose['thumb']
            M=rot(CAB[j[0]],'Y',a)@rot(CAB[j[0]],'Z',bb)@rot(CAB[j[0]],'X',c)
            sal[j[0]]=M; eje=(CAB[j[2]]-CAB[j[1]]).cross(Vector((1,0,0))).normalized()
            eje=Vector((0.35,.45,-.82)).cross(CAB[j[3]]-CAB[j[1]]).normalized() if False else eje
            M=M@rot(CAB[j[1]],eje,d1); sal[j[1]]=M; M=M@rot(CAB[j[2]],eje,d2); sal[j[2]]=sal[j[3]]=M
        else:
            ab,m1,m2,m3=pose[f]; sal[j[0]]=M
            M=M@rot(CAB[j[1]],'X',ab)@rot(CAB[j[1]],'Y',m1); sal[j[1]]=M; M=M@rot(CAB[j[2]],'Y',m2); sal[j[2]]=M; M=M@rot(CAB[j[3]],'Y',m3); sal[j[3]]=sal[j[4]]=M
    return sal
def posar(pose):
    for n,M in fk(pose).items(): arm.pose.bones[n].matrix=M@B[n]
ABIERTA={'thumb':(0,0,0,0,0),'index':(2,12,14,8),'middle':(0,16,16,10),'ring':(-2,20,18,10),'pinky':(-4,22,20,12)}
def punta(pose,f):
    j=DED[f][-1]; return fk(pose)[j]@CAB[j]
# pinza: busca los ángulos en que se tocan las yemas del pulgar y del índice/corazón
def pinza():
    rng=random.Random(3); mejor=None
    x=[0,0,0,10,15, 38,28,12]; sig=[14,14,14,10,12,10,10,6]; lim=[(-80,80),(-80,80),(-80,80),(-15,50),(-5,60),(15,60),(10,50),(5,30)]
    def coste(x):
        P=dict(ABIERTA); P['thumb']=tuple(x[:5]); P['index']=(0,*x[5:]); P['middle']=(1,x[5]+3,x[6]+3,x[7]+1)
        T=fk(P); a=T['thumb-tip']@CAB['thumb-tip']; i=T['index-finger-tip']@CAB['index-finger-tip']; m_=T['middle-finger-tip']@CAB['middle-finger-tip']
        c=(i+m_)/2; obj=c+Vector((-.0175,0,.003))   # el pulgar queda delante (lado de la palma)
        dirT=(T['thumb-phalanx-distal'].to_3x3()@(CAB['thumb-tip']-CAB['thumb-phalanx-distal'])).normalized()
        return ((a-obj).length*1000)+4*max(0,.2+dirT.z)*10+.012*sum(abs(v) for v in x[:3])+.03*sum(abs(v) for v in x[3:5]),P
    c,P=coste(x); mejor=(c,x,P); s=1
    for k in range(9000):
        y=[min(h,max(l,a+rng.gauss(0,q*s))) for a,q,(l,h) in zip(mejor[1],sig,lim)]; c,P=coste(y)
        if c<mejor[0]: mejor=(c,y,P)
        s=max(.03,1-k/8000)
    print('pinza',round(mejor[0],2),[round(v) for v in mejor[1]]); return mejor[2]
PINZA=pinza(); _i=PINZA['middle']; PINZA['ring']=(-1,_i[1]-3,_i[2]-6,_i[3]); PINZA['pinky']=(-3,_i[1]-9,_i[2]-10,_i[3])
def mezcla(a,b_,u): return {k:tuple(x*(1-u)+y*u for x,y in zip(a[k],b_[k])) for k in a}
# piel: tono desigual, más roja en nudillos y yemas
mano,t,b=mat('piel',Roughness=.5); L=t.links
b.inputs['Subsurface Weight'].default_value=.35; b.inputs['Subsurface Radius'].default_value=(1,.32,.18); b.inputs['Subsurface Scale'].default_value=.05; b.inputs['Specular IOR Level'].default_value=.4
col=malla.data.color_attributes.new('rojo','FLOAT_COLOR','POINT')
jt=[CAB[j] for f in DED for j in DED[f][1:]]
yem=[CAB[DED[f][-1]] for f in DED]
for v in malla.data.vertices:
    p=v.co; r=max(math.exp(-((p-c).length/.010)**2) for c in jt)*.6; r=max(r,max(math.exp(-((p-c).length/.013)**2) for c in yem)); col.data[v.index].color=(r,r,r,1)
at=nodo(t,'ShaderNodeAttribute'); at.attribute_name='rojo'
oc=nodo(t,'ShaderNodeTexCoord'); no=nodo(t,'ShaderNodeTexNoise',Scale=30,Detail=6); L.new(oc.outputs['UV'],no.inputs['Vector'])
m1=nodo(t,'ShaderNodeMixRGB'); m1.inputs[1].default_value=rgb('dba57f'); m1.inputs[2].default_value=rgb('c97f60'); L.new(at.outputs[2] if False else at.outputs['Fac'],m1.inputs[0])
m2=nodo(t,'ShaderNodeMixRGB',blend_type='MULTIPLY'); m2.inputs[0].default_value=.35; L.new(m1.outputs[0],m2.inputs[1]); cr=nodo(t,'ShaderNodeValToRGB'); L.new(no.outputs[0],cr.inputs[0]); cr.color_ramp.elements[0].color=rgb('d9a08c'); cr.color_ramp.elements[0].position=.3; cr.color_ramp.elements[1].position=.65; L.new(cr.outputs[0],m2.inputs[2]); L.new(m2.outputs[0],b.inputs['Base Color'])
vo=nodo(t,'ShaderNodeTexVoronoi',Scale=170); L.new(oc.outputs['UV'],vo.inputs['Vector']); n2=nodo(t,'ShaderNodeTexNoise',Scale=45,Detail=8); L.new(oc.outputs['UV'],n2.inputs['Vector'])
su=nodo(t,'ShaderNodeMath',operation='ADD'); L.new(vo.outputs[0],su.inputs[0]); L.new(n2.outputs[0],su.inputs[1])
bu=nodo(t,'ShaderNodeBump',Strength=.22,Distance=.0008*7.2); L.new(su.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
malla.data.materials.clear(); malla.data.materials.append(mano)
ESC=7.2
raiz=bpy.data.objects.new('raiz',None); sc.collection.objects.link(raiz); arm.parent=raiz; malla.parent=arm if malla.parent is None else malla.parent
arm.rotation_mode='XYZ'; arm.rotation_euler=(0,0,math.pi/2); arm.scale=(ESC,)*3
# manga: puño de camisa y jersey, con arrugas
def tubo(r0,r1,z0,z1,nombre,m,arr=.02,cx=.0,cy=.0,frec=9):
    n=72;k=60;vs=[];fs=[];rg=random.Random(nombre)
    fa=[rg.uniform(0,6.3) for _ in range(6)]
    for j in range(k+1):
        u=j/k; z=z0+(z1-z0)*u
        for i in range(n):
            a=2*math.pi*i/n; r=r0+(r1-r0)*u; r*=1+arr*math.sin(frec*u*6.3+1.6*math.sin(a+fa[0])+fa[1])*(.6+.4*math.sin(2*a+fa[2]))+arr*.6*math.sin(3*a+5*u+fa[3])
            vs.append((cx+r*1.12*math.cos(a),cy+r*.82*math.sin(a),z))
    for j in range(k):
        for i in range(n): fs.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    me=bpy.data.meshes.new(nombre); me.from_pydata(vs,[],fs); [setattr(p,'use_smooth',True) for p in me.polygons]; me.materials.append(m)
    o=bpy.data.objects.new(nombre,me); sc.collection.objects.link(o); q=o.modifiers.new('g','SOLIDIFY'); q.thickness=.035; q.offset=1; o.parent=raiz; return o
mca,t,b=mat('camisa',Base_Color=rgb('f3f3ef'),Roughness=.8)
mje,t,b=mat('jersey',Base_Color=rgb('24405f'),Roughness=.95); b.inputs['Sheen Weight'].default_value=.4
tc=nodo(t,'ShaderNodeTexCoord'); w=nodo(t,'ShaderNodeTexWave',Scale=9,Distortion=1.2,Detail=2); w.bands_direction='Z'; t.links.new(tc.outputs['Object'],w.inputs[0]); n3=nodo(t,'ShaderNodeTexNoise',Scale=60); t.links.new(tc.outputs['Object'],n3.inputs['Vector']); su=nodo(t,'ShaderNodeMath',operation='ADD'); t.links.new(w.outputs[1],su.inputs[0]); t.links.new(n3.outputs[0],su.inputs[1]); bu=nodo(t,'ShaderNodeBump',Strength=.5,Distance=.02); t.links.new(su.outputs[0],bu.inputs['Height']); t.links.new(bu.outputs[0],b.inputs['Normal'])
# ---------- Papel que saca la mano
def hoja():
    n=24; w,h=.92,.70; vs=[];fs=[]
    for i in range(n+1):
        for j in range(n+1):
            x=(i/n-.5)*w; z=-j/n*h; pl=-.035*(1-abs(j/n-.5)*2)**3   # marca del doblez
            vs.append((x,pl+.05*(x/w*2)**2*(j/n)-.05*(j/n)**2,z))
    for i in range(n):
        for j in range(n): a=i*(n+1)+j; fs.append((a,a+1,a+n+2,a+n+1))
    me=bpy.data.meshes.new('hoja'); me.from_pydata(vs,[],fs); [setattr(p,'use_smooth',True) for p in me.polygons]; me.materials.append(mp_)
    o=bpy.data.objects.new('hoja',me); sc.collection.objects.link(o); q=o.modifiers.new('g','SOLIDIFY'); q.thickness=.01; o.parent=raiz; return o
HOJA=hoja()
R90=Matrix.Rotation(math.pi/2,4,'Z')@Matrix.Scale(ESC,4)
# separa los dedos lo justo para que la hoja quepa entre ellos y el pulgar
for f in('index','middle','ring','pinky'):
    while (R90@punta(PINZA,f)).y < (R90@punta(PINZA,'thumb')).y+.125: q=PINZA[f]; PINZA[f]=(q[0],q[1]-1,q[2]-.5,q[3]-.4)
pI=R90@punta(PINZA,'index'); pM=R90@punta(PINZA,'middle'); pT=R90@punta(PINZA,'thumb'); pi=(pI+pM)/2; agarre=(pi+pT)/2; agarre.y=pT.y+.06; agarre.z=pT.z
print('yemas',pI[:],pM[:],pT[:]); HOJA.location=agarre+Vector((0,0,.13))
# uña del pulgar
mu,t,b=mat('una',Base_Color=rgb('e3a88e'),Roughness=.25)
bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,radius=1); UNA=bpy.context.object; UNA.data.materials.append(mu); [setattr(p,'use_smooth',True) for p in UNA.data.polygons]
_T=fk(PINZA); _ej=((R90@_T['thumb-tip']@CAB['thumb-tip'])-(R90@_T['thumb-phalanx-distal']@CAB['thumb-phalanx-distal'])).normalized()
_n=(Vector((-.25,-1,.15))-_ej*Vector((-.25,-1,.15)).dot(_ej)).normalized(); _l=_ej.cross(_n)
UNA_R=(R90@_T['thumb-tip']).inverted()@(Matrix.Translation(pT-_ej*.012+_n*.031)@Matrix((_l,_ej,_n)).transposed().to_4x4()@Matrix.Diagonal((.042,.056,.017,1)))
UNA.parent=raiz
muneca=R90@CAB['wrist']; print('muñeca',muneca[:])
tubo(.33,.36,muneca.z+.02,muneca.z+.5,'puno',mca,.012,muneca.x,muneca.y,3); tubo(.40,.50,muneca.z+.17,muneca.z+5,'manga',mje,.035,muneca.x,muneca.y,9)

# ---------- Suelo que solo recoge sombra, luz y cámara
bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,-.045)); su=bpy.context.object; su.is_shadow_catcher=True
def luz(p,mira,tam,e,c):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=tam; l.color=c; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector(mira)-Vector(p)).to_track_quat('-Z','Y').to_euler()
luz((-3.6,-4.2,6.5),(0,0,1.2),2.2,620,(1,.95,.87)); luz((4.6,-2.2,3),(0,0,1.2),3,110,(.8,.9,1)); luz((2.5,4,5),(0,0,1.5),1.6,330,(1,.97,.92))
wo=bpy.data.worlds.new('w'); sc.world=wo; wo.use_nodes=True; wo.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1); wo.node_tree.nodes['Background'].inputs[1].default_value=.28
cam=bpy.data.cameras.new('c'); cam.lens=74; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(0,-8.4,5.3); co.rotation_euler=(Vector((0,0,1.72))-co.location).to_track_quat('-Z','Y').to_euler()
r=sc.render; r.film_transparent=True; r.resolution_x=480; r.resolution_y=540; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.35
sc.cycles.samples=48; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=5; r.use_persistent_data=True

def suave(u): u=min(1,max(0,u)); return u*u*(3-2*u)
def poner(tela,x,y,z,giro,pose,hoja_visible,incl=0):
    me=saco.data; me.vertices.foreach_set('co',V[min(len(V)-1,tela)].ravel()); me.update()
    raiz.location=(x,y,z); raiz.rotation_euler=(incl,0,giro); posar(pose); UNA.matrix_local=R90@fk(pose)['thumb-tip']@UNA_R; HOJA.hide_render=not hoja_visible
