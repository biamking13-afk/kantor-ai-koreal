# Menggabungkan gambar bersih dengan bayangannya, lalu menyimpannya sebagai WebP bening yang sudah dipotong
import bpy,sys,os,json,time
import numpy as np
T,O,N=sys.argv[sys.argv.index('--')+1:][:3]; R=1400
def baca(f,sk=None):
    i=bpy.data.images.load(f); 
    if sk: i.scale(sk,sk)
    w,h=i.size; b=np.empty(w*h*4,np.float32); i.pixels.foreach_get(b); bpy.data.images.remove(i); return b.reshape(h,w,4)[::-1]
def simpan(a,f):
    h,w=a.shape[:2]; i=bpy.data.images.new('x',w,h,alpha=True); i.pixels.foreach_set(a[::-1].astype(np.float32).ravel()); i.file_format='WEBP'; i.filepath_raw=f; i.save(quality=90); bpy.data.images.remove(i)
def potong(a,lim,p=6):
    y,x=np.where(a[...,3]>lim); return slice(max(0,y.min()-p),min(R,y.max()+p+1)),slice(max(0,x.min()-p),min(R,x.max()+p+1))
v=np.minimum(np.arange(R),np.arange(R)[::-1])/(R*.16); v=np.clip(v,0,1); v=v*v*(3-2*v); PUDAR=(v[:,None]*v[None])[...,None]  # bayangan tidak terpotong di tepi gambar
NAMA=json.load(open(f'{T}/nama.json')); os.makedirs(f'{T}/ukuran',exist_ok=True); t0=time.time(); k=0
for n in N.split(','):
    D=f'{T}/out/{n}'; os.makedirs(f'{O}/{n}',exist_ok=True); U={}
    for f in sorted(os.listdir(D)):
        if not f.endswith('.png') or '.b' in f: continue
        s=f[:-4]; a=baca(f'{D}/{f}'); a[a[...,3]<.004]=0; q=a[potong(a,.02)]; z=NAMA[n][s]; simpan(q,f'{O}/{n}/{z}.webp'); U[z]={'ukuran':[q.shape[1],q.shape[0]]}
        b=f'{D}/{s}.bayangan.png'
        if os.path.exists(b):
            b=baca(b,R); sa=np.clip(b[...,3:]-.025,0,1)*PUDAR*(1-a[...,3:]); oa=a[...,3:]+sa; c=np.concatenate([(a[...,:3]*a[...,3:]+b[...,:3]*sa)/np.maximum(oa,1e-4),oa],2); c[c[...,3]<.006]=0; c=c[potong(c,.03)]; simpan(c,f'{O}/{n}/{z}+bayangan.webp'); U[z]['bayangan']=[c.shape[1],c.shape[0]]
        k+=1
    json.dump(U,open(f'{T}/ukuran/{n}.json','w'))
print('GABUNG',k,round(time.time()-t0,1))
