import bpy, math, sys, os
import numpy as np
from mathutils import Matrix, Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'
def mat(n,c,ru,capa=0,sss=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=c; b.inputs['Roughness'].default_value=ru; b.inputs['Coat Weight'].default_value=capa; b.inputs['Coat Roughness'].default_value=.06; b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(1,.8,.6); b.inputs['Subsurface Scale'].default_value=.08; return m
marfil=mat('marfil',(.86,.83,.76,1),.28,.6,.25); negro=mat('negro',(.012,.013,.014,1),.3,.5); rojo=mat('rojo',(.62,.03,.02,1),.3,.5)
bpy.ops.mesh.primitive_cube_add(size=2); d=bpy.context.object
b=d.modifiers.new('b','BEVEL'); b.width=.34; b.segments=12; b.profile=.5; b.limit_method='NONE'
bpy.ops.object.modifier_apply(modifier='b'); d.data.materials.append(marfil)
# caras: 1 arriba (+z), 6 abajo, 2 delante (-y), 5 detrás, 3 derecha (+x), 4 izquierda
P={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(-1,0),(-1,1),(1,-1),(1,0),(1,1)]}
BASE={1:Matrix.Identity(3),6:Matrix.Rotation(math.pi,3,'X'),2:Matrix.Rotation(math.pi/2,3,'X'),5:Matrix.Rotation(-math.pi/2,3,'X'),3:Matrix.Rotation(math.pi/2,3,'Y'),4:Matrix.Rotation(-math.pi/2,3,'Y')}
cor=[]
for n,pts in P.items():
    for u,v in pts:
        r=.30 if n==1 else .185; hondo=.42*r/.185*.35 if n!=1 else .16
        R=(r*r+hondo*hondo)/(2*hondo)
        c=BASE[n]@Vector((u*.47,v*.47,1+R-hondo))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=48,radius=R,location=c); o=bpy.context.object; o.data.materials.append(rojo if n==1 else negro); cor.append(o)
bpy.ops.object.select_all(action='DESELECT')
for o in cor: o.select_set(True)
bpy.context.view_layer.objects.active=cor[0]; bpy.ops.object.join(); cut=bpy.context.object
m=d.modifiers.new('x','BOOLEAN'); m.object=cut; m.operation='DIFFERENCE'; m.solver='EXACT'; m.material_mode='TRANSFER'
bpy.ops.object.select_all(action='DESELECT'); d.select_set(True); bpy.context.view_layer.objects.active=d; bpy.ops.object.modifier_apply(modifier='x'); bpy.data.objects.remove(cut)
bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
print([m.name for m in d.data.materials],len(d.data.polygons))
bpy.ops.mesh.primitive_plane_add(size=60); su=bpy.context.object; su.is_shadow_catcher=True
def luz(p,tam,e,c):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=tam; l.color=c; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector((0,0,1))-Vector(p)).to_track_quat('-Z','Y').to_euler()
luz((-4,-3.5,7.5),2.6,900,(1,.96,.9)); luz((6,-3,3.5),3,170,(.8,.9,1)); luz((2,6,5),2,260,(1,.97,.92))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.88,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.42
cam=bpy.data.cameras.new('c'); cam.lens=86; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(0,-11.5,8.2); co.rotation_euler=(Vector((0,0,1.6))-co.location).to_track_quat('-Z','Y').to_euler()
r=sc.render; r.film_transparent=True; r.resolution_x=r.resolution_y=440; r.image_settings.color_mode='RGBA'; r.use_persistent_data=True
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.25
sc.cycles.samples=16; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=5
V=np.array([v.co[:] for v in d.data.vertices]); d.rotation_mode='QUATERNION'
N=81   # 80 fotogramas a 60 por segundo
def bote(t):
    for a,b_,h in((0,.40,1.55),(.40,.68,.65),(.68,.86,.22)):
        if t<=b_: u=(t-a)/(b_-a); z=h*4*u*(1-u); return z if z<1.1 else 1.1+.3*math.tanh((z-1.1)/.45)   # el bote más alto cabe en el cuadro
    return 0
def cuadro(n,f):
    t=f/(N-1); Rf=Matrix.Rotation(math.radians(40),3,'Z')@BASE[n].inverted()
    eje=Vector((.35+.1*n,.9-.12*(n%3),.25)).normalized(); g=math.radians(760+20*n)*(1-min(1,t/.93))**1.55
    R=Matrix.Rotation(g,3,eje)@Rf; d.rotation_quaternion=R.to_quaternion()
    apoyo=-(V@np.array(R).T)[:,2].min(); x=-1.0*(1-t)**2*math.cos(t*3) if t<1 else 0
    d.location=(x,.5*(1-t)**2,apoyo+bote(t) if f else apoyo)
if __name__=='__main__':
    os.makedirs('d',exist_ok=True); a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else None
    for n in range(1,7):
        for f in range(1,N):
            if a and f'{n}-{f}' not in a: continue
            cuadro(n,f); r.filepath=f'd/{n}-{f:02d}.png'; bpy.ops.render.render(write_still=True); print('hecho',n,f,flush=True)
