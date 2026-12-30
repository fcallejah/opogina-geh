# Bombo de jaula dorada: 26 bolas de verdad (choques en 3D) y una que sale por la boca a una copa.
import bpy, math, sys, os, random
import numpy as np
from mathutils import Matrix, Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'
def mat(n,c,ru,metal=0,capa=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    for k,v in {'Base Color':c,'Roughness':ru,'Metallic':metal,'Coat Weight':capa,'Coat Roughness':.05}.items(): b.inputs[k].default_value=v
    return m
def rgb(h): return tuple(((int(h[i:i+2],16)/255)**2.2) for i in(0,2,4))+(1,)
laton=mat('laton',(.83,.55,.17,1),.22,1); madera=mat('madera',rgb('5b2f17'),.38,0,.5); rojo=mat('rojo',rgb('a33b22'),.3,0,.6)
t=madera.node_tree; tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.8,9,9); no=t.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=1.6; no.inputs['Detail'].default_value=7
cr=t.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.32; cr.color_ramp.elements[0].color=rgb('4a2310'); cr.color_ramp.elements[1].position=.68; cr.color_ramp.elements[1].color=rgb('8d5228')
t.links.new(tc.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],no.inputs['Vector']); t.links.new(no.outputs[0],cr.inputs[0]); t.links.new(cr.outputs[0],t.nodes['Principled BSDF'].inputs['Base Color'])
COL={'geografia':'4f9e33','historia':'dc9512','arte':'cf3d63','actual':'2c76c4'}
BOLA={k:mat(k,rgb(v),.24,0,.7) for k,v in COL.items()}; blanco=mat('blanco',rgb('fbf8ef'),.3,0,.5); tinta=mat('tinta',rgb('15231f'),.5)
R=1.32; CZ=2.42; RB=.215      # radio de la jaula, altura del eje, radio de bola
def curva(pts,g,m,cerr=False,padre=None):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='3D'; cu.bevel_depth=g; cu.bevel_resolution=4; sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1); sp.use_cyclic_u=cerr
    for i,p in enumerate(pts): sp.points[i].co=(*p,1)
    o=bpy.data.objects.new('c',cu); sc.collection.objects.link(o); cu.materials.append(m); o.parent=padre; return o
def malla(tipo,m,padre=None,**k):
    getattr(bpy.ops.mesh,'primitive_'+tipo+'_add')(**k); o=bpy.context.object; o.data.materials.append(m); o.parent=padre
    for p in o.data.polygons: p.use_smooth=True
    return o
def biselar(o,w):
    b=o.modifiers.new('b','BEVEL'); b.width=w; b.segments=4
    for p in o.data.polygons: p.use_smooth=False
jaula=bpy.data.objects.new('jaula',None); sc.collection.objects.link(jaula); jaula.location=(0,0,CZ)
NM=20
for i in range(NM):     # meridianos de eje a eje (el eje es x)
    a=2*math.pi*i/NM; curva([(R*math.cos(u),R*math.sin(u)*math.cos(a),R*math.sin(u)*math.sin(a)) for u in np.linspace(.1,math.pi-.1,60)],.013,laton,padre=jaula)
for x in(-.95,-.5,0,.5,.95):
    q=math.sqrt(R*R-x*x); curva([(x,q*math.cos(a),q*math.sin(a)) for a in np.linspace(0,2*math.pi,96,endpoint=False)],.03 if x==0 else .015,laton,True,jaula)
for s in(-1,1): malla('cylinder',laton,jaula,vertices=48,radius=.17,depth=.07,location=(s*(R-.0),0,0),rotation=(0,math.pi/2,0))
malla('cylinder',laton,jaula,vertices=32,radius=.055,depth=.75,location=(-R-.3,0,0),rotation=(0,math.pi/2,0)); malla('cylinder',laton,jaula,vertices=32,radius=.055,depth=.9,location=(R+.38,0,0),rotation=(0,math.pi/2,0))
malla('uv_sphere',laton,jaula,radius=.09,location=(-R-.68,0,0))
# manivela
X=R+.8; curva([(X,0,0),(X,0,.52)],.045,laton,padre=jaula); malla('uv_sphere',laton,jaula,radius=.075,location=(X,0,0)); malla('uv_sphere',laton,jaula,radius=.06,location=(X,0,.52))
malla('cylinder',rojo,jaula,vertices=40,radius=.085,depth=.34,location=(X+.2,0,.52),rotation=(0,math.pi/2,0)); malla('uv_sphere',rojo,jaula,radius=.085,location=(X+.37,0,.52))
# soporte: dos columnas, base de madera
o=malla('cube',madera,size=1,location=(0,-.12,.13)); o.scale=(3.7,2.5,.26); biselar(o,.05)
o=malla('cube',madera,size=1,location=(0,-.12,.02)); o.scale=(3.9,2.7,.1); biselar(o,.03)
for s in(-1,1):
    x=s*(R+.3); malla('cone',laton,vertices=48,radius1=.21,radius2=.07,depth=.24,location=(x,0,.38)); malla('cylinder',laton,vertices=40,radius=.062,depth=CZ-.3,location=(x,0,(CZ+.3)/2-.05))
    malla('uv_sphere',laton,radius=.10,location=(x,0,1.35)).scale=(1,1,.7); malla('torus',laton,major_radius=.10,minor_radius=.045,location=(x,0,CZ),rotation=(0,math.pi/2,0))
# copa donde cae la bola, delante
CX,CY,CP=0,-.95,.28
perfil=[(.13,0),(.29,.013),(.39,.08),(.45,.18),(.47,.22)]
vs=[];fs=[];n=72
for r_,z_ in perfil:
    for i in range(n): a=2*math.pi*i/n; vs.append((CX+r_*math.cos(a),CY+r_*math.sin(a),CP+z_))
for j in range(len(perfil)-1):
    for i in range(n): fs.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
fs.append(tuple(range(n))[::-1]); me=bpy.data.meshes.new('copa'); me.from_pydata(vs,[],fs); [setattr(p,'use_smooth',True) for p in me.polygons]; me.materials.append(laton); o=bpy.data.objects.new('copa',me); sc.collection.objects.link(o); q=o.modifiers.new('g','SOLIDIFY'); q.thickness=.03; q=o.modifiers.new('s','SUBSURF'); q.levels=q.render_levels=2
# ---------- Bolas con su número
fuente=bpy.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf')
def bola(numero,clase):
    o=malla('uv_sphere',BOLA[clase],segments=48,ring_count=32,radius=RB); o.rotation_mode='QUATERNION'
    for s in(-1,1):      # disco blanco con el número a los dos lados
        n=40;k=6;vs=[(0,0,RB*1.004)];fs=[]
        for j in range(1,k+1):
            a=(.62 if numero else .82)*j/k
            for i in range(n): f=2*math.pi*i/n; vs.append((RB*1.004*math.sin(a)*math.cos(f),RB*1.004*math.sin(a)*math.sin(f),RB*1.004*math.cos(a)))
        for i in range(n): fs.append((0,1+i,1+(i+1)%n))
        for j in range(k-1):
            for i in range(n): fs.append((1+j*n+i,1+(j+1)*n+i,1+(j+1)*n+(i+1)%n,1+j*n+(i+1)%n))
        me=bpy.data.meshes.new('d'); me.from_pydata(vs,[],fs); [setattr(p,'use_smooth',True) for p in me.polygons]; me.materials.append(blanco); d=bpy.data.objects.new('d',me); sc.collection.objects.link(d); d.parent=o; d.rotation_euler=(0 if s>0 else math.pi,0,0)
        if numero:
            tx=bpy.data.curves.new('t','FONT'); tx.body=str(numero); tx.size=.17; tx.align_x='CENTER'; tx.align_y='CENTER'; tx.font=fuente; tx.extrude=.004; tx.materials.append(tinta); e=bpy.data.objects.new('t',tx); sc.collection.objects.link(e); e.parent=d; e.location=(0,0,RB*1.005)
    return o
rg=random.Random(7); CL=list(COL); NB=26
bolas=[bola([3,27,58,14,41,66,8,33,70,19,49,62,5,37,54,11,45,68,22,30,57,1,39,64,16,72][i],'geografia' if (n:=[3,27,58,14,41,66,8,33,70,19,49,62,5,37,54,11,45,68,22,30,57,1,39,64,16,72][i])<=19 else 'historia' if n<=49 else 'arte' if n<=71 else 'actual') for i in range(NB)]
ES=1.45; sale=bola(None,'geografia'); sale.scale=(ES,)*3     # algo mayor, para que se lea el número
# ---------- Física: esferas dentro de una esfera que gira alrededor de x
FPS=30; NF=66; NS=20; sub=8
def simular():
    g=np.random.default_rng(5); lim=R-RB-.02
    p=g.uniform(-.6,.6,(NB,3)); v=np.zeros((NB,3)); w=np.zeros((NB,3)); q=[Matrix.Rotation(g.uniform(0,6.28),3,Vector(g.normal(size=3))).to_quaternion() for _ in range(NB)]
    dt=1/FPS/sub; P=[];Q=[];G=[]; ang=0
    def om(t): return 0 if t<0 else 6.2*min(1,t/.4) if t<1.5 else 6.2*max(0,1-(t-1.5)/.5)
    for f in range(-120,NF+NS):
        for s in range(sub):
            t=(f+s/sub)/FPS; o=om(t); ang+=o*dt
            v[:,2]-=9.0*dt
            for i in range(NB):      # las varillas y las paletas arrastran
                d=np.linalg.norm(p[i])
                if d>lim-.30: arr=np.cross((o,0,0),p[i]); v[i]+=(arr-v[i])*min(1,9*dt)*(o>0)
            p+=v*dt
            for vez in range(4):
                D=p[:,None]-p[None]; L=np.linalg.norm(D,axis=2)+np.eye(NB)*9; I,J=np.where(np.triu(L<2*RB,1))
                for i,j in zip(I,J):
                    n=p[i]-p[j]; l=np.linalg.norm(n)+1e-9
                    if l>=2*RB: continue
                    n/=l; e=(2*RB-l)/2; p[i]+=n*e; p[j]-=n*e; c=(v[i]-v[j])@n
                    if c<0: h=-(1+(.35 if vez==0 and c<-.5 else 0))*c/2; v[i]+=n*h; v[j]-=n*h
                    tg=(v[i]-v[j]); tg-=n*(tg@n); v[i]-=tg*.02; v[j]+=tg*.02
                l=np.linalg.norm(p,axis=1)
                for i in np.where(l>lim)[0]:
                    n=p[i]/l[i]; p[i]=n*lim; c=v[i]@n
                    if c>0: v[i]-=n*c*(1.3 if c>.5 else 1)
                    pared=np.cross((o,0,0),p[i]); rel=v[i]-pared; rel-=n*(rel@n); v[i]-=rel*min(1,3.0*dt); w[i]+=(np.cross(n,rel)*(1/RB)*1 -w[i])*.2
            v*=.9992; w*=.997
            if o==0: v*=.993; w*=.98
            for i in range(NB):
                a=np.linalg.norm(w[i])*dt
                if a>1e-5: q[i]=Matrix.Rotation(a,3,Vector(w[i])).to_quaternion()@q[i]
        if f>=0: P.append(p.copy()); Q.append([x.copy() for x in q]); G.append(ang)
    return P,Q,G
P,Q,G=simular(); np.set_printoptions(precision=2,suppress=True)
G=np.array(G); G=G*(round(G[-1]/(2*math.pi))*2*math.pi/G[-1])    # acaba con la manivela como al principio
# ---------- Luz y cámara, como en el dado
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-.03)); su=bpy.context.object; su.is_shadow_catcher=True
def luz(p,tam,e,c):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=tam; l.color=c; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector((0,0,1.6))-Vector(p)).to_track_quat('-Z','Y').to_euler()
luz((-4,-4.5,7.5),2.8,950,(1,.96,.9)); luz((6,-3.5,3.5),3,240,(.8,.9,1)); luz((2,6,6),2.2,380,(1,.97,.92))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.85,.9,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.5
cam=bpy.data.cameras.new('c'); cam.lens=80; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(0,-11.2,5.6); co.rotation_euler=(Vector((.12,0,1.83))-co.location).to_track_quat('-Z','Y').to_euler()
r=sc.render; r.film_transparent=True; r.resolution_x=r.resolution_y=480; r.image_settings.color_mode='RGBA'; r.use_persistent_data=True
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.3
sc.cycles.samples=16; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=6
FIN=Vector((CX,CY,CP+.05+RB*ES)); BOCA=Vector((0,-.45,CZ-R*.93))
mira=(co.location-FIN).to_track_quat('Z','Y')
def cuadro(f,s=None,clase=None):
    f=min(f,NF-1)+(s or 0); jaula.rotation_euler=(G[f],0,0)
    for o,p,q in zip(bolas,P[f],Q[f]): o.location=(p[0],p[1],CZ+p[2]); o.rotation_quaternion=q
    ver=s is not None and s>0
    for x in [sale,*sale.children]: x.hide_render=not ver
    if ver:
        sale.data.materials[0]=BOLA[clase]; u=s/(NS-1); caida=.45
        if u<caida: k=u/caida; pos=BOCA.lerp(FIN,k); pos.z=BOCA.z+(FIN.z-BOCA.z)*k*k
        else: k=(u-caida)/(1-caida); pos=FIN.copy(); pos.z+=.34*4*(k/.6)*(1-k/.6)*(k<.6)+.05*4*((k-.6)/.4)*(1-(k-.6)/.4)*(k>=.6)
        sale.location=pos; sale.rotation_quaternion=mira@Matrix.Rotation(-5*(1-u)**1.6,3,'X').to_quaternion()
if __name__=='__main__':
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update(); print('BOLA',wc(sc,co,FIN)[:],flush=True)
    a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [str(i) for i in range(NF)]+[f'{c}-{s}' for c in COL for s in range(1,NS)]
    for x in a:
        if '-' in x: c,s=x.split('-'); cuadro(NF-1,int(s),c); r.filepath=f'b/{c}-{int(s):02d}.png'
        else: cuadro(int(x)); r.filepath=f'b/{int(x):03d}.png'
        import time; t0=time.time(); bpy.ops.render.render(write_still=True); print('hecho',x,round(time.time()-t0),flush=True)
