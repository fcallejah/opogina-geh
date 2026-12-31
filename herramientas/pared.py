# Pared de calle en 3D con carteles pegados (Blender/Cycles). Uso: python3 pared.py salida.jpg ancho alto muestras [q]
import bpy,math,random,sys
import numpy as np
from mathutils import noise,Vector,Matrix
sal,W,H,S=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); Q=len(sys.argv)>5
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=S; sc.cycles.use_denoising=True; sc.cycles.max_bounces=5; sc.cycles.transparent_max_bounces=12
sc.render.resolution_x,sc.render.resolution_y=W,H; sc.view_settings.view_transform='Standard'
sc.render.image_settings.file_format='JPEG'; sc.render.image_settings.quality=95; sc.render.filepath=sal; sc.render.use_persistent_data=False
def N(t,tipo,**k):
    n=t.nodes.new(tipo)
    for a,v in k.items():
        if a in n.inputs: n.inputs[a].default_value=v
        else: setattr(n,a,v)
    return n
def rampa(t,ent,*p):
    r=t.nodes.new('ShaderNodeValToRGB'); e=r.color_ramp.elements
    while len(e)<len(p): e.new(.5)
    for x,(q,c) in zip(e,p): x.position=q; x.color=c if len(c)==4 else (*c,1)
    t.links.new(ent,r.inputs[0]); return r.outputs[0]
def mez(t,f,a,b,modo='MIX'):
    m=t.nodes.new('ShaderNodeMixRGB'); m.blend_type=modo
    for i,v in enumerate((f,a,b)):
        if hasattr(v,'is_linked') or isinstance(v,bpy.types.NodeSocket): t.links.new(v,m.inputs[i])
        else: m.inputs[i].default_value=v
    return m.outputs[0]
# ---- muro: revoco viejo y ladrillo a la vista
m=bpy.data.materials.new('muro'); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.95
co=N(t,'ShaderNodeTexCoord').outputs['Object']; mp=N(t,'ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(-math.pi/2,0,0); t.links.new(co,mp.inputs[0])
br=N(t,'ShaderNodeTexBrick',Scale=1,**{'Brick Width':.27,'Row Height':.085,'Mortar Size':.009,'Color1':(.30,.11,.06,1),'Color2':(.42,.18,.10,1),'Mortar':(.45,.40,.33,1)}); t.links.new(mp.outputs[0],br.inputs[0])
def ru(esc,det=6,r=.6):
    n=N(t,'ShaderNodeTexNoise',Scale=esc,Detail=det,Roughness=r); t.links.new(co,n.inputs['Vector']); return n.outputs['Fac']
masc=rampa(t,ru(1.1,9,.62),(.535,(0,0,0)),(.55,(1,1,1)))
rev=rampa(t,ru(2.2,8),(.3,(.24,.19,.13)),(.55,(.42,.35,.26)),(.75,(.52,.45,.34)))
t.links.new(mez(t,masc,rev,br.outputs[0]),b.inputs['Base Color'])
alt=mez(t,masc,(1,1,1,1),mez(t,.5,(.1,.1,.1,1),rampa(t,br.outputs['Fac'],(0,(.55,.55,.55)),(1,(.0,.0,.0)))))
alt=mez(t,.12,alt,ru(40,8,.7)); bu=N(t,'ShaderNodeBump',Strength=.9,Distance=.02); t.links.new(alt,bu.inputs['Height']); t.links.new(bu.outputs[0],b.inputs['Normal'])
bpy.ops.mesh.primitive_plane_add(size=30,location=(6,0,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(m)
# las coordenadas de objeto del plano son XY: se deshace el giro
mp.inputs['Rotation'].default_value=(0,0,0)
# ---- un cartel: papel con arrugas, esquinas levantadas y bordes rotos
def cartel(k,x,z,w,giro=0,capa=1,esq=(),roto=.5,sem=0):
    im=bpy.data.images.load(f'/home/claude/portadas/c49/m/{k}.jpg'); r=im.size[1]/im.size[0]; h=w*r; n1=70; n2=int(n1*r); V=[];UV=[]
    rnd=random.Random(sem)
    for j in range(n2+1):
        for i in range(n1+1):
            u,v=i/n1,j/n2; px,pz=(u-.5)*w,(v-.5)*h; d=0
            p=Vector((px*3+sem*7,pz*3,sem)); d+=.006*(noise.noise(p)+.5*noise.noise(p*2.7))
            a=abs(noise.noise(Vector((px*5+sem,pz*2.2,3.1+sem)))); d+=.010*max(0,1-a*9)         # pliegues del engrudo
            for (cx,cz,tam,fz) in esq:                                                        # esquinas despegadas
                s=(abs(u-cx)*w+abs(v-cz)*h); q=max(0,1-s/tam)
                if q: d+=fz*q**1.7; px-=(.5*fz*q**2.2)*(1 if cx>.5 else -1); pz-=(.35*fz*q**2.2)*(1 if cz>.5 else -1)
            V.append((px,-.004-.0045*capa-max(d,-.004),pz)); UV.append((u,v))
    F=[(j*(n1+1)+i,j*(n1+1)+i+1,(j+1)*(n1+1)+i+1,(j+1)*(n1+1)+i) for j in range(n2) for i in range(n1)]
    me=bpy.data.meshes.new(k); me.from_pydata(V,[],F); l=me.uv_layers.new(name='uv')
    for p in me.polygons:
        p.use_smooth=True
        for li,vi in zip(p.loop_indices,p.vertices): l.data[li].uv=UV[vi]
    o=bpy.data.objects.new(k,me); sc.collection.objects.link(o); o.location=(x,0,z); o.rotation_euler=(0,math.radians(giro),0)
    M=bpy.data.materials.new(k); M.use_nodes=True; T=M.node_tree; B=T.nodes['Principled BSDF']; B.inputs['Roughness'].default_value=.72; B.inputs['Specular IOR Level'].default_value=.25
    tx=N(T,'ShaderNodeTexImage'); tx.image=im; uvn=N(T,'ShaderNodeUVMap').outputs[0]
    c=N(T,'ShaderNodeTexCoord').outputs['Object']; of=N(T,'ShaderNodeVectorMath',operation='ADD'); T.links.new(c,of.inputs[0]); of.inputs[1].default_value=(sem*3.3,0,sem*1.7)
    def R(e,d=7,g=.62):
        n=N(T,'ShaderNodeTexNoise',Scale=e,Detail=d,Roughness=g); T.links.new(of.outputs[0],n.inputs['Vector']); return n.outputs['Fac']
    def F_(op,a,b_):
        q=N(T,'ShaderNodeMath',operation=op)
        for i,v in enumerate((a,b_)):
            if isinstance(v,(int,float)): q.inputs[i].default_value=v
            else: T.links.new(v,q.inputs[i])
        return q.outputs[0]
    sp=N(T,'ShaderNodeSeparateXYZ'); T.links.new(uvn,sp.inputs[0]); U,VV=sp.outputs[0],sp.outputs[1]
    bx=F_('MULTIPLY',F_('MINIMUM',U,F_('SUBTRACT',1,U)),w); bz=F_('MULTIPLY',F_('MINIMUM',VV,F_('SUBTRACT',1,VV)),h); bd=F_('MINIMUM',bx,bz)   # distancia al borde
    ro=F_('MULTIPLY',F_('MAXIMUM',F_('SUBTRACT',R(5.5),.5),0),roto)                                   # mordiscos
    q=F_('SUBTRACT',bd,ro); alfa=F_('GREATER_THAN',q,.0008); blanco=F_('LESS_THAN',q,F_('ADD',F_('MULTIPLY',R(30),.007),-.001))
    col=mez(T,.30,tx.outputs[0],rampa(T,R(4),(.3,(.62,.55,.42)),(.6,(1,.97,.9))),'MULTIPLY')        # papel envejecido
    pelo=rampa(T,R(16,9,.75),(.70,(0,0,0)),(.72,(1,1,1))); col=mez(T,pelo,col,(.70,.64,.52,1)); col=mez(T,blanco,col,(.80,.75,.64,1))
    T.links.new(col,B.inputs['Base Color'])
    bp=N(T,'ShaderNodeBump',Strength=.35,Distance=.006); T.links.new(R(14,8),bp.inputs['Height']); T.links.new(bp.outputs[0],B.inputs['Normal'])
    T.links.new(alfa,B.inputs['Alpha']); me.materials.append(M)
# x, z, ancho; de izquierda (cerca) a derecha (lejos)
A=.72
C=[('poum',-.96,-.60,.84,1.5,1,[],.15),('bar',-.92,.60,.80,-1.5,2,[(1,0,.26,.12)],.12),
('sol',-.08,.60,.82,-1.4,4,[(1,1,.34,.20),(0,0,.2,.08)],.10),('vig',-.10,-.58,.84,1.4,3,[(1,0,.34,.20)],.12),
('cru',.70,-.60,.82,-2,5,[(1,1,.30,.17),(1,0,.22,.10)],.10),('cnt',.72,.58,.80,1.6,3,[(1,0,.32,.18)],.12),
('aux',1.50,.60,.82,-1.6,5,[(1,1,.32,.19)],.28),('rs3',1.48,-.58,.82,1.5,4,[(1,1,.26,.13)],.10),('fle',2.26,-.58,.80,-1.8,5,[(1,0,.30,.17)],.10),
('rs2',2.28,.58,.82,1.8,4,[(1,1,.26,.13)],.2),('lee',3.06,.60,.82,-1.2,5,[(1,0,.26,.13)],.1),('enero',3.04,-.58,.80,1.2,4,[(1,1,.24,.12)],.1),
('sol',3.84,-.6,.82,-1,5,[],.1),('vig',3.84,.58,.82,1,4,[],.1),('cnt',4.62,.58,.82,-1,5,[],.1),('poum',4.62,-.6,.82,1,4,[],.1),('cru',5.4,.58,.82,1,5,[],.1),('bar',5.4,-.6,.82,-1,4,[],.1)]
for i,(k,x,z,w,g,c,e_,ro) in enumerate(C): cartel(k,x,z,w,g,c,e_,ro,i+1)
# ---- luz de tarde, rasante
def luz(tipo,ene,color,rot,**k):
    L=bpy.data.lights.new(tipo,tipo); L.energy=ene; L.color=color
    for a,v in k.items(): setattr(L,a,v)
    o=bpy.data.objects.new(tipo,L); sc.collection.objects.link(o); o.rotation_euler=rot
sol=Vector((-.80,.42,-.50)).to_track_quat('-Z','Y').to_euler(); luz('SUN',6.2,(1,.90,.74),sol,angle=math.radians(1.2))
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.62,.74,1,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.62
cam=bpy.data.cameras.new('c'); co_=bpy.data.objects.new('c',cam); sc.collection.objects.link(co_); sc.camera=co_
P=Vector((-.62,-2.62,-.06)); Ob=Vector((.86 if not Q else 1.05,0,-.01)); co_.location=P; co_.rotation_euler=(Ob-P).to_track_quat('-Z','Y').to_euler(); cam.lens=31 if not Q else 26
cam.dof.use_dof=True; cam.dof.focus_distance=2.6; cam.dof.aperture_fstop=9
bpy.ops.render.render(write_still=True)
