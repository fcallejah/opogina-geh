# Simula la tela del saco: un tubo cerrado por abajo, con el cuello fruncido y una "mano" que rebusca dentro.
import bpy, math, sys, bmesh, random
import numpy as np
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
N=140; H=100
R=1.0; ALTO=2.62; CUELLO=2.15   # radio, alto de la tela, altura de la costura del cuello
random.seed(4)
bm=bmesh.new(); an=[]
# fondo: anillos concéntricos; luego la pared
perfil=[(R*f,0.02) for f in np.linspace(.12,1,14)]+[(R*(1+.0*z),0.02+z) for z in np.linspace(0,ALTO,H)[1:]]
for r,z in perfil:
    an.append([bm.verts.new((r*math.cos(2*math.pi*i/N)*(1+.004*math.sin(7*i)),r*math.sin(2*math.pi*i/N),z)) for i in range(N)])
for a,b in zip(an,an[1:]):
    for i in range(N): bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
bm.faces.new(list(reversed(an[0])))
me=bpy.data.meshes.new('saco'); bm.to_mesh(me); bm.free()
saco=bpy.data.objects.new('saco',me); sc.collection.objects.link(saco)
zs=np.array([v.co.z for v in me.vertices])
vg=saco.vertex_groups.new(name='cuello')
fila=min(range(len(perfil)),key=lambda k:abs(perfil[k][1]-CUELLO))
ids=[k*N+i for k in (fila,fila+1) for i in range(N)]
vg.add(ids,1,'REPLACE'); borde=[(H+13-1)*N+i for i in range(N)]; vg.add(borde,.55,'REPLACE')
# el cuello se frunce: forma clave con pliegues
saco.shape_key_add(name='Basis'); k=saco.shape_key_add(name='fruncido')
for j in ids:
    v=me.vertices[j].co; a=math.atan2(v.y,v.x)
    r=.56+.055*math.sin(17*a+.8*math.sin(3*a))+.02*math.sin(29*a+1)
    k.data[j].co=(r*math.cos(a),r*.92*math.sin(a),1.62+(v.z-CUELLO)+.03*math.sin(2*a+1))
for j in borde:
    v=me.vertices[j].co; a=math.atan2(v.y,v.x); r=.83+.075*math.sin(9*a+.9*math.sin(2*a))+.03*math.sin(17*a)
    k.data[j].co=(r*math.cos(a),r*.95*math.sin(a),2.0+.05*math.sin(3*a+1)+.03*math.sin(9*a))
k.value=0; k.keyframe_insert('value',frame=1); k.value=1; k.keyframe_insert('value',frame=45)
def solido(o,grosor=.02,roce=20):
    o.modifiers.new('c','COLLISION'); o.collision.thickness_outer=grosor; o.collision.cloth_friction=roce; o.hide_render=True
bpy.ops.mesh.primitive_plane_add(size=12); solido(bpy.context.object)
# relleno (papeles): un bulto que da cuerpo al saco
bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,radius=1,location=(0,0,.62)); rel=bpy.context.object; rel.scale=(.98,.9,.60); solido(rel,.02,5)
# la mano rebuscando
bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,radius=1,location=(0,0,5)); m=bpy.context.object; m.scale=(.30,.24,.42); solido(m,.03,3)
F0=95
import json
for f,p in json.load(open('mano.json'))['bulto']:
    m.location=p; m.keyframe_insert('location',frame=F0+f)
c=saco.modifiers.new('tela','CLOTH'); s=c.settings
s.quality=10; s.mass=.35; s.tension_stiffness=25; s.compression_stiffness=25; s.shear_stiffness=8; s.bending_stiffness=1.2; s.tension_damping=12; s.compression_damping=12; s.shear_damping=8; s.bending_damping=1; s.air_damping=2.5
s.vertex_group_mass='cuello'; s.pin_stiffness=1
c.collision_settings.collision_quality=4; c.collision_settings.distance_min=.012; c.collision_settings.use_self_collision=True; c.collision_settings.self_distance_min=.012; c.collision_settings.self_friction=8
FIN=F0+int(sys.argv[-1]); c.point_cache.frame_start=1; c.point_cache.frame_end=FIN; sc.frame_end=FIN
caras=np.array([list(p.vertices) for p in me.polygons if len(p.vertices)==4])
sal=[]
for f in range(1,FIN+1):
    sc.frame_set(f)
    if f>=F0:
        e=saco.evaluated_get(bpy.context.evaluated_depsgraph_get()); q=np.empty(len(me.vertices)*3,'f'); e.data.vertices.foreach_get('co',q); sal.append(q.reshape(-1,3))
np.savez('tela.npz',v=np.array(sal),caras=caras,N=N,filas=len(perfil),fila=fila)
print('tela',len(sal),np.array(sal).min((0,1)),np.array(sal).max((0,1)))
