# Merender kotak dari 12 arah. MODE bersih: produknya saja, latar bening. MODE bayangan: hanya bayangan lantainya, kecil dan di CPU. Dipisah karena berganti mesin render di setiap gambar 20 kali lebih lambat
import bpy,sys,json,os,math,time
from mathutils import Vector,Euler
import numpy as np
a=sys.argv[sys.argv.index('--')+1:]; T,F,N=a[0],a[1],a[2].split(','); S=a[3].split(',') if len(a)>3 and a[3] else None; R=int(a[4]) if len(a)>4 and a[4] else 1400; MODE=a[5] if len(a)>5 else 'bersih'
M=json.load(open(F))
# nama: (putar kamera, naik, sikap kotak). Putar + = melihat sisi kanan kotak
SUDUT={'depan':(0,5,'tegak'),'serong-kiri':(-34,16,'tegak'),'serong-kanan':(34,16,'tegak'),'kiri':(-90,5,'tegak'),'kanan':(90,5,'tegak'),'belakang':(180,5,'tegak'),'belakang-serong-kiri':(-146,16,'tegak'),'belakang-serong-kanan':(146,16,'tegak'),'dari-atas':(-28,48,'tegak'),'dari-bawah':(28,-9,'tegak'),'rebah':(-24,40,'rebah'),'melayang':(26,8,'miring')}
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'
try:
    P=bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type='METAL'; P.get_devices(); [setattr(d,'use',d.type=='METAL') for d in P.devices]; sc.cycles.device='CPU' if MODE=='bayangan' else 'GPU'
except Exception as e: print('CPU',e)
sc.eevee.taa_render_samples=32
sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.film_transparent=True; sc.render.resolution_x=sc.render.resolution_y=R; sc.view_settings.view_transform='Standard'; sc.render.image_settings.color_mode='RGBA'; sc.cycles.max_bounces=4; sc.render.use_persistent_data=True; sc.cycles.pixel_filter_type='BLACKMAN_HARRIS'; sc.cycles.filter_width=1.2
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); W.node_tree.nodes['Background'].inputs[1].default_value=.72
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.lens=100; cam.data.sensor_width=36
L=bpy.data.objects.new('key',bpy.data.lights.new('key','AREA')); sc.collection.objects.link(L); L.data.shape='DISK'; L.data.size=1.6; L.data.energy=95
bpy.ops.mesh.primitive_plane_add(size=40); lantai=bpy.context.object; lantai.is_shadow_catcher=True; ml=bpy.data.materials.new('l'); ml.use_nodes=True; ml.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.9,.9,.9,1); lantai.data.materials.append(ml)
SISI=[('depan',(0,-1,0)),('belakang',(0,1,0)),('kiri',(-1,0,0)),('kanan',(1,0,0)),('atas',(0,0,1)),('bawah',(0,0,-1))]
def kotak(n):
    w,h,d=np.array(M[n]['dim'],float)/max(M[n]['dim'])*2; bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(scale=True)
    b=o.modifiers.new('b','BEVEL'); b.width=min(.014,min(w,h,d)*.06); b.segments=3; b.limit_method='NONE'; bpy.ops.object.modifier_apply(modifier='b'); bpy.ops.object.shade_smooth()
    me=o.data
    for s,_ in SISI:
        m=bpy.data.materials.new(s); m.use_nodes=True; nt=m.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'{T}/tex/{n}/{s}.png'); t.extension='EXTEND'; t.interpolation='Cubic'; p=nt.nodes['Principled BSDF']; nt.links.new(t.outputs[0],p.inputs['Base Color']); p.inputs['Roughness'].default_value=M[n].get('kasar',.42); p.inputs['Specular IOR Level'].default_value=.22; me.materials.append(m)
    uv=me.uv_layers.active.data
    for f in me.polygons:
        k=max(range(6),key=lambda i:f.normal.dot(Vector(SISI[i][1]))); f.material_index=k
        for li in f.loop_indices:
            x,y,z=me.vertices[me.loops[li].vertex_index].co; x,y,z=x/w+.5,y/d+.5,z/h+.5
            uv[li].uv={0:(x,z),1:(1-x,z),2:(1-y,z),3:(y,z),4:(x,y),5:(x,1-y)}[k]
    me.normals_split_custom_set_from_vertices([v.normal for v in me.vertices]) if False else None
    wn=o.modifiers.new('n','WEIGHTED_NORMAL'); wn.keep_sharp=False; return o,(w,h,d)
for n in N:
    o,(w,h,d)=kotak(n); ada=M[n]['muka']; suka=-1 if 'kiri' in ada or 'kanan' not in ada else 1; D=f'{T}/out/{n}'; os.makedirs(D,exist_ok=True)
    for s,(yaw,naik,sikap) in SUDUT.items():
        if S and s not in S: continue
        if s in('dari-atas','dari-bawah','rebah','melayang'): yaw=abs(yaw)*suka
        if MODE=='bayangan' and naik<0: continue
        if os.path.exists(f'{D}/{s}.png' if MODE=='bersih' else f'{D}/{s}.bayangan.png'): continue
        if sikap=='tegak': o.rotation_euler=(0,0,0)
        elif sikap=='rebah': o.rotation_euler=Euler((-math.pi/2,0,0)) if h>=w else Euler((-math.pi/2,0,0))
        else: o.rotation_euler=Euler((math.radians(-6),math.radians(13*suka),0))
        o.location=(0,0,0); bpy.context.view_layer.update(); V=[o.matrix_world@v.co for v in o.data.vertices]; zmin=min(v.z for v in V); naikan=.16 if sikap=='miring' else 0; o.location.z=-zmin+naikan; bpy.context.view_layer.update(); V=[o.matrix_world@v.co for v in o.data.vertices]
        c=sum(V,Vector())/len(V); y,p=math.radians(yaw),math.radians(naik); arah=Vector((math.sin(y)*math.cos(p),-math.cos(y)*math.cos(p),math.sin(p))); cam.location=c+arah*9; cam.rotation_euler=(-arah).to_track_quat('-Z','Y').to_euler(); bpy.context.view_layer.update()
        I=cam.matrix_world.inverted(); q=[I@v for v in V]; m=max(max(abs(v.x/-v.z),abs(v.y/-v.z)) for v in q); cam.data.lens=18/(m*1.16)
        kn=cam.matrix_world.to_3x3()@Vector((1,0,0)); L.location=c+arah*2.2-kn*2.6+Vector((0,0,3.4)); L.rotation_euler=(c-L.location).to_track_quat('-Z','Y').to_euler()
        t0=time.time(); Z=f'{D}/{s}.png' if MODE=='bersih' else f'{D}/{s}.bayangan.png'; sc.render.filepath=Z+'.baru.png'
        if MODE=='bersih': lantai.hide_render=True; o.visible_camera=True; sc.render.engine='BLENDER_EEVEE'; sc.render.resolution_x=sc.render.resolution_y=R
        else: lantai.hide_render=False; o.visible_camera=False; sc.render.engine='CYCLES'; sc.render.resolution_x=sc.render.resolution_y=R//4  # bayangan lembut, cukup kecil
        bpy.ops.render.render(write_still=True); os.replace(sc.render.filepath,Z); print('WAKTU',n,s,round(time.time()-t0,1),flush=True)
    bpy.data.objects.remove(o); [bpy.data.materials.remove(m) for m in list(bpy.data.materials) if m.name!='l']
print('SELESAI')
