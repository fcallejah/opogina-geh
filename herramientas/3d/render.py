import sys
exec(open('escena.py').read())
from scipy.interpolate import PchipInterpolator as Pc
from bpy_extras.object_utils import world_to_camera_view as wc
sc.cycles.samples=32
#      f:   x    y    z    giro
K={0:(0,0,5.3,.25),8:(0,0,3.4,.15),10:(0,0,3.05,.1),15:(.03,0,1.6,0),20:(.25,-.16,1.25,.35),25:(-.25,-.18,1.2,-.35),30:(.17,-.2,1.2,.3),34:(0,-.12,1.35,0),39:(0,-.16,2.15,0),43:(0,-.32,2.86,.06),46:(.02,-.35,2.93,.1),50:(0,-.35,2.85,.05)}
ks=sorted(K); C=[Pc(ks,[K[k][i] for k in ks]) for i in range(4)]
# anular y meñique, recogidos hacia el corazón para que no asomen por detrás del papel
PINZA['ring']=(4,)+PINZA['ring'][1:]; PINZA['pinky']=(8,)+PINZA['pinky'][1:]
CU=Vector((0,-.02,2.35))
HOJA.location.y=pT.y+.088; HOJA.location.z=pT.z+.018   # detrás de la yema y por debajo de donde el dedo cruza el plano: no la perfora
# 2) los papeles se doblan contra la tela en vez de atravesarla
BH=np.array([v.co for v in HOJA.data.vertices])
BASE=[np.array([v.co for v in o.data.vertices]) for o,_,_ in PAP]
def ceñir(f):
    T=np.array([v.co for v in saco.data.vertices]); T=T[(T[:,2]>zc-.5)&(T[:,2]<zc+.6)]; ta=np.arctan2(T[:,1],T[:,0]); tr=np.hypot(T[:,0],T[:,1])
    for (o,_,_),b0 in zip(PAP,BASE):
        M=Matrix.LocRotScale(o.location,o.rotation_euler,None); A=np.array(M); w=b0@A[:3,:3].T+A[:3,3]
        a=np.arctan2(w[:,1],w[:,0]); r_=np.hypot(w[:,0],w[:,1])
        da=np.abs((a[:,None]-ta+math.pi)%(2*math.pi)-math.pi); ok=(da<.13)&(np.abs(w[:,2][:,None]-T[:,2])<.10)
        lim=np.where(ok,tr,9).min(1)-.055; mal=r_>lim; k=np.where(mal,lim/np.maximum(r_,1e-6),1)
        n=w.copy(); n[:,:2]*=k[:,None]; n[:,2]+=(r_*(1-k))*.35
        I=np.array(M.inverted()); o.data.vertices.foreach_set('co',(n@I[:3,:3].T+I[:3,3]).ravel()); o.data.update()
    # la hoja que sale también se dobla hacia dentro en vez de asomar entre los frunces
    HOJA.data.vertices.foreach_set('co',BH.ravel()); bpy.context.view_layer.update(); A=np.array(HOJA.matrix_world); w=BH@A[:3,:3].T+A[:3,3]
    a=np.arctan2(w[:,1],w[:,0]); r_=np.hypot(w[:,0],w[:,1]); da=np.abs((a[:,None]-ta+math.pi)%(2*math.pi)-math.pi)
    lim=np.where((da<.16)&(np.abs(w[:,2][:,None]-T[:,2])<.12),tr,9).min(1)-.022; n=w.copy(); n[:,:2]*=np.where((r_>lim)&(f<42),lim/np.maximum(r_,1e-6),1)[:,None]
    I=np.linalg.inv(A); HOJA.data.vertices.foreach_set('co',(n@I[:3,:3].T+I[:3,3]).ravel()); HOJA.data.update()
def cuadro(f,extra=0):
    x,y,z,g=(float(c(min(f,50))) for c in C)
    pose=mezcla(ABIERTA,PINZA,suave((f-27)/6)); ded=.0
    if 14<=f<=30:   # los dedos se mueven al rebuscar
        pose={k:(v if k=='thumb' else (v[0],v[1]+12*math.sin(f*1.1+len(k)),v[2]+10*math.sin(f*1.1+len(k)),v[3])) for k,v in pose.items()}
    poner(f,x,y,z+extra,g,pose,f>=33)
    fu=suave((2.0-z)/.5)
    if fu>0:   # la mano empuja la tela desde dentro y el saco se balancea
        q=V[min(56,f)].copy(); h=np.array([x,y]); n=np.linalg.norm(h)+1e-6; dr=h/n; centro=np.array([*(dr*.85),z-.55]); peso=np.exp(-((q-centro)**2).sum(1)/.42**2)*np.clip((1.45-q[:,2])/.4,0,1)*np.clip(q[:,2]/.3,0,1)
        q[:,:2]+=np.outer(peso,dr)*fu*min(1,n/.2)*.20; q[:,0]+=fu*x*.10*np.clip(q[:,2],0,1.2)*np.clip((1.5-q[:,2])/.35,0,1); saco.data.vertices.foreach_set('co',q.ravel()); saco.data.update()
    HOJA.scale.x=.42+.58*suave((z-2.05)/.75)   # sale doblado y se abre fuera
    P=Vector((x,y,z+extra)); w=suave((2.3-z)/.7)
    q=Vector((0,0,1)).rotation_difference((CU-P).normalized()) if w>0 else None
    raiz.rotation_mode='QUATERNION'; gz=Matrix.Rotation(g,3,'Z').to_quaternion()
    raiz.rotation_quaternion=(q.slerp(gz.__class__(),1-w)@gz) if q else gz
    dentro=suave((2.6-z)/.6)
    for i,(o,l,ro) in enumerate(PAP):
        o.location=l; o.rotation_euler=ro
        if dentro>0:
            c=P+(CU-P)*max(0,min(1,(l.z-z)/max(.1,CU.z-z))); d=Vector((l.x-c.x,l.y-c.y)); 
            if d.length<.40: d=d.normalized()*.40 if d.length>.01 else Vector((.4,0)); n=Vector((c.x+d.x,c.y+d.y)); n=n*min(1,.46/n.length); o.location.x=l.x+(n.x-l.x)*dentro; o.location.y=l.y+(n.y-l.y)*dentro
            o.location.z=l.z+dentro*.03*math.sin(f*1.3+i*2); o.rotation_euler=(ro.x+dentro*.25*math.sin(f*.9+i),ro.y+dentro*.25*math.cos(f*1.1+i*1.7),ro.z)
    ceñir(f)
if __name__=='__main__':
    lista=[int(a) for a in sys.argv[sys.argv.index('--')+1:]] if '--' in sys.argv else list(range(57))
    for f in lista:
        if f<=50: cuadro(f)
        else: cuadro(50,extra=2.5*((f-50)/6)**1.6)
        if f==0: raiz.location.z=12
        bpy.context.view_layer.update()
        if f==50: print('HOJA',[[round(v,4) for v in wc(sc,co,HOJA.matrix_world@Vector(p))[:2]] for p in((-.46,0,0),(.46,0,0),(.46,-.0,-.7),(-.46,0,-.7))],flush=True)
        r.filepath=f'f/{f:02d}.png'; bpy.ops.render.render(write_still=True); print('hecho',f,flush=True)
