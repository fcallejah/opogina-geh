# Bola que cae, bota y se para con el disco blanco hacia la cámara. Una lámina por color; el número lo escribe la web.
import os,sys
F=open('bombo.py').read()
exec(F[:F.index("jaula=bpy.data.objects.new('jaula'")])
exec(F[F.index("fuente=bpy.data.fonts.load"):F.index("rg=random.Random(7)")])
i=F.index("bpy.ops.mesh.primitive_plane_add(size=60"); exec(F[i:F.index("sc.cycles.samples=16")])
sc.cycles.samples=32; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=6
for k,m in BOLA.items():
    q=m.node_tree.nodes['Principled BSDF'].inputs; q['Coat Weight'].default_value=.25; q['Specular IOR Level'].default_value=.3; q['Roughness'].default_value=.3
    q['Base Color'].default_value=rgb({'geografia':'35891c','historia':'dc9200','arte':'cc1f50','actual':'1766c4'}[k])
w.node_tree.nodes['Background'].inputs[1].default_value=.22; sc.view_settings.exposure=.1; sc.view_settings.look='AgX - High Contrast'
ES=1.45; RR=RB*ES; b=bola(None,'geografia'); b.scale=(ES,)*3
su.location.z=-RR; NB=22; PX=1.914/190   # unidades por píxel de pantalla
r.resolution_x=390; r.resolution_y=360      # 130 x 120 en pantalla, al triple
cam.type='ORTHO'; cam.ortho_scale=130*PX; cam.shift_y=0
el=math.radians(20); d=Vector((0,-math.cos(el),math.sin(el))); arriba=Vector((0,math.sin(el),math.cos(el)))
co.location=d*9+arriba*(13*PX)+Vector((17*PX,0,0)); co.rotation_euler=d.to_track_quat('Z','Y').to_euler()
mira=d.to_track_quat('Z','Y')
# La bola bota sin moverse del sitio: el avance de derecha a izquierda lo pone la web (simulacro.css, ball-roll).
BOTES=[(-.20,.20,.33),(.20,.47,.25),(.47,.68,.13),(.68,.82,.045)]
def cuadro(f):
    u=f/(NB-1); z=0
    for i,j,h in BOTES:
        if i<=u<j: k=(u-i)/(j-i); z=h*4*k*(1-k)
    v=max(0,1-u/.95)
    b.location=(0,0,z); b.rotation_quaternion=mira@Matrix.Rotation(5.6*v**1.4,3,'Z').to_quaternion()@Matrix.Rotation(-4.4*v**1.4,3,'Y').to_quaternion()@Matrix.Rotation(.9*v,3,'X').to_quaternion()
a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [f'{c}-{f}' for c in COL for f in range(NB)]
for x in a:
    c,f=x.split('-'); b.data.materials[0]=BOLA[c]; cuadro(int(f)); r.filepath=f'bo2/{c}-{int(f):02d}.png'; bpy.ops.render.render(write_still=True); print('hecho',x,flush=True)
