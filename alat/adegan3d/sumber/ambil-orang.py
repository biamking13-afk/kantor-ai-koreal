# Mengambil kepala + bahu dari Human Base Meshes (CC0) menjadi berkas kecil siap pakai
import bpy,sys,bmesh,numpy as np
from mathutils import Vector
F,K=sys.argv[sys.argv.index('--')+1:]
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
N='GEO-body_female_realistic'
with bpy.data.libraries.load(F) as (a,b): b.objects=[n for n in a.objects if n.startswith(N)]
for o in b.objects: bpy.context.scene.collection.objects.link(o)
o=bpy.data.objects[N]; o.modifiers[0].levels=3; bpy.context.view_layer.update()
me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); cx=o.location.x
bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<1.18 or abs(v.co.x)>.27],context='VERTS'); bm.to_mesh(me); bm.free()
h=bpy.data.objects.new('orang',me); bpy.context.scene.collection.objects.link(h); me.name='orang'
print('V',len(me.vertices))
mata=[]
for s in 'LR':
    e=bpy.data.objects[f'{N}.eye.{s}']; m=e.data.copy(); m.transform(e.matrix_world); q=bpy.data.objects.new('mata.'+s,m); c=Vector((sum(v.co.x for v in m.vertices),sum(v.co.y for v in m.vertices),sum(v.co.z for v in m.vertices)))/len(m.vertices); m.transform(__import__('mathutils').Matrix.Translation(-c)); q.location=c-Vector((cx,0,0)); bpy.context.scene.collection.objects.link(q); mata.append(q); print('mata',s,q.location[:],q.dimensions[:],[x.name for x in e.data.materials if x],min(v.co.y for v in m.vertices))
bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get(); H=h.evaluated_get(dg)
def kena(p,d): r=H.ray_cast(Vector(p),Vector(d)); return tuple(round(c,4) for c in r[1]) if r[0] else None
print('profil depan'); print([ (round(z,3),kena((0,-1,z),(0,1,0))[1]) for z in np.arange(1.40,1.64,.01)])
print('belakang'); print([ (round(z,3),kena((0,1,z),(0,-1,0))[1]) for z in np.arange(1.40,1.64,.02)])
print('samping y=-.02..'); print([ (round(z,3),[ (round(y,2),(kena((1,y,z),(-1,0,0)) or [0])[0]) for y in (-.08,-.05,-.02,.01,.04)]) for z in (1.46,1.5,1.53,1.56,1.6,1.62)])
for q in list(bpy.data.objects):
    if q not in mata+[h]: bpy.data.objects.remove(q)
bpy.ops.outliner.orphans_purge(do_recursive=True); bpy.ops.wm.save_as_mainfile(filepath=K,compress=True)
