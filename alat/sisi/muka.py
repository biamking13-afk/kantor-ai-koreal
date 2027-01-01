# Meluruskan tiap sisi kotak dari foto asli menjadi tekstur datar. Tidak ada tulisan yang digambar ulang.
import json,subprocess,sys,os
import numpy as np
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]; T,F=A[:2]; M=json.load(open(F)); pilih=A[2].split(',') if len(A)>2 else []; cache={}
def baca(f,k=2):
    if f in cache: return cache[f]
    w,h=map(int,subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',')[:2])
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-frames:v','1','-vf',f'hqdn3d=1:0.8:0:0,scale={w*k}:{h*k}:flags=lanczos,format=rgb24','-f','rawvideo','-'],capture_output=True).stdout
    cache[f]=np.frombuffer(b,np.uint8).reshape(h*k,w*k,3).astype(np.float32)/255; return cache[f]
def homo(Q):  # (0..1)^2 -> quad TL TR BR BL
    A=[];b=[]
    for (u,v),(x,y) in zip([(0,0),(1,0),(1,1),(0,1)],Q): A+=[[u,v,1,0,0,0,-x*u,-x*v],[0,0,0,u,v,1,-y*u,-y*v]]; b+=[x,y]
    return np.r_[np.linalg.solve(np.array(A,float),np.array(b,float)),1].reshape(3,3)
def ambil(im,Q,w,h,k=2,tepi=.004):
    H=homo(Q); l,a_,r_,b_=tepi if isinstance(tepi,list) else [tepi]*4; u=np.linspace(l,1-r_,w); v=np.linspace(a_,1-b_,h); U,V=np.meshgrid(u,v); P=np.stack([U,V,np.ones_like(U)],-1)@H.T; X=P[...,0]/P[...,2]*k+k/2-.5; Y=P[...,1]/P[...,2]*k+k/2-.5
    X=np.clip(X,0,im.shape[1]-1.001); Y=np.clip(Y,0,im.shape[0]-1.001); x=X.astype(int); y=Y.astype(int); a=(X-x)[...,None]; b=(Y-y)[...,None]
    return im[y,x]*(1-a)*(1-b)+im[y,x+1]*a*(1-b)+im[y+1,x]*(1-a)*b+im[y+1,x+1]*a*b
def tutup(t,r):  # hapus nomor lot: isi kotak dari warna di tepinya
    h,w=t.shape[:2]; pakai=r[4] if len(r)>4 else 'LRAB'; x0,y0,x1,y1=[int(round(c*s)) for c,s in zip(r[:4],(w,h,w,h))]; m=max(3,int(.006*max(w,h))); W,H=x1-x0,y1-y0
    md=lambda a,ax:np.median(a,ax); L=md(t[y0:y1,max(0,x0-m):x0],1) if x0>=m else None; R=md(t[y0:y1,x1:x1+m],1) if x1+m<=w else None; A=md(t[max(0,y0-m):y0,x0:x1],0) if y0>=m else None; B=md(t[y1:y1+m,x0:x1],0) if y1+m<=h else None
    sm=lambda a:np.stack([np.convolve(np.pad(a[:,c],20,mode='edge'),np.ones(41)/41,'valid') for c in range(3)],1)
    L,R,A,B=[None if a is None or k not in pakai else sm(a) for a,k in zip((L,R,A,B),'LRAB')]; g=np.zeros((H,W,3),np.float32); s=np.zeros((H,W,1),np.float32); x=(np.arange(W)+.5)[None,:,None]; y=(np.arange(H)+.5)[:,None,None]
    for a,d,ax in((L,x,0),(R,W-x,0),(A,y,1),(B,H-y,1)):
        if a is None: continue
        q=1/d**1.5; g+=q*(a[:,None] if ax==0 else a[None]); s=s+q
    n=np.random.default_rng(1).normal(0,.006,(H,W,1)).astype(np.float32); t[y0:y1,x0:x1]=g/s+n; return t
def tulis(t,f): h,w=t.shape[:2]; subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-i','-','-vf','unsharp=5:5:.45:5:5:0',f],input=(np.clip(t,0,1)*255+.5).astype(np.uint8).tobytes(),check=True)
lum=lambda t:t.max(-1)
def pita(t,H,n=160,maks=4):
    z=np.median(t,1); z=np.stack([np.median(z[int(i*len(z)/n):max(int(i*len(z)/n)+1,int((i+1)*len(z)/n))],0) for i in range(n)]); umum=np.median(z,0)
    c=np.vstack([np.zeros(3),np.cumsum(z,0)]); c2=np.concatenate([[0],np.cumsum((z**2).sum(1))]); sse=lambda i,j:c2[j]-c2[i]-((c[j]-c[i])**2).sum(-1)/np.maximum(j-i,1); D=[[1e9]*(n+1) for _ in range(maks+1)]; P=[[0]*(n+1) for _ in range(maks+1)]; D[0][0]=0; m=n//14
    for k in range(1,maks+1):
        for j in range(m,n+1):
            i=np.arange(0,j-m+1); v=np.array([D[k-1][x] for x in i])+sse(i,j); q=int(v.argmin()); D[k][j]=v[q]; P[k][j]=q
    k=min(range(1,maks+1),key=lambda k:D[k][n]+k*n*.0016); B=[n]; 
    for x in range(k,0,-1): B.append(P[x][B[-1]])
    B=B[::-1]; sisa=(D[k][n]/n/3)**.5; o=np.empty((H,3),np.float32)
    W=[np.median(z[x:y],0) for x,y in zip(B,B[1:])]
    if k==1 or sisa>.075 or any(np.abs(a-b).max()<.22 for a,b in zip(W,W[1:])): o[:]=umum; return o  # beda tipis itu pantulan cahaya, bukan pita
    for c,x,y in zip(W,B,B[1:]): o[round(x*H/n):round(y*H/n)]=c
    return o
for n,p in M.items():
    if pilih and n not in pilih: continue
    w,h,d=np.array(p['dim'],float); s=1700/max(w,h,d); U={'depan':(w,h),'belakang':(w,h),'kiri':(d,h),'kanan':(d,h),'atas':(w,d),'bawah':(w,d)}; os.makedirs(f'{T}/tex/{n}',exist_ok=True); X={}
    for sisi,(a,b) in U.items():
        m=p['muka'].get(sisi)
        if m and 'foto' in m: 
            X[sisi]=ambil(baca(m['foto']),m['quad'],max(8,round(a*s)),max(8,round(b*s)),tepi=m.get('tepi',.004))
            for r in m.get('tutup',[]): X[sisi]=tutup(X[sisi],r)
    f97=np.percentile(lum(X['depan']),97); terang=np.percentile(X['depan']@np.array([.299,.587,.114],np.float32),97)>.55; g0=min(1.25,max(1,.95/f97)) if terang else 1
    for k in X:
        g=p['muka'][k].get('terang')
        if g is None: q=np.percentile(lum(X[k]),97); g=g0 if k=='depan' else (np.clip(f97*g0/q,.8,1.4) if terang and q>.4 else 1)
        X[k]=X[k]*g
    for k,m in p['muka'].items():
        if 'salin' in m: X[k]=X[m['salin']].copy()
    for k,m in p['muka'].items():  # sisi yang difoto terkena pantulan cahaya: samakan hitam dan putihnya dengan sisi acuan
        if m.get('samakan_tengah'):  # kotak satu warna: pantulan dikurangi, bayangan dikuatkan
            a,b=np.median(X[k].reshape(-1,3),0),np.median(X[m['samakan_tengah']].reshape(-1,3),0); X[k]=X[k]+(b-a) if a.mean()>b.mean() else X[k]*np.clip(b/np.maximum(a,.02),.5,2.2)
        if m.get('samakan'):
            r=X[m['samakan']]; lo,hi=np.percentile(X[k].reshape(-1,3),[3,97],0); a,b=np.percentile(r.reshape(-1,3),[3,97],0); X[k]=(X[k]-lo)/np.maximum(hi-lo,.05)*(b-a)+a
    for k,c in p.get('polos',{}).items(): X[k]=np.broadcast_to(np.array(c,np.float32)/255,(round(U[k][1]*s),round(U[k][0]*s),3)).copy()
    for sisi,(a,b) in U.items():
        if sisi in X: continue
        # belum ada fotonya: warna polos tanpa tulisan, mengikuti sisi seberangnya. Pita warna (Nabota, Re N Tox) diteruskan bila tepinya memang berpita rapi
        W,H=max(8,round(a*s)),max(8,round(b*s))
        if sisi in('belakang','kiri','kanan'):
            k,kiri=('kiri',1) if 'kiri' in p['muka'] else ('kanan',0) if 'kanan' in p['muka'] else ('depan',sisi=='kiri'); src=X[k]; w=src.shape[1]; q=(int(.02*w),max(int(.02*w)+2,int(.07*w))); t=np.repeat(pita(src[:,q[0]:q[1]] if kiri else src[:,w-q[1]:w-q[0]],H)[:,None],W,1)
        else:
            src=X['depan']; h_=src.shape[0]; e=(int(.01*h_),max(int(.01*h_)+2,int(.04*h_))); z=np.median((src[e[0]:e[1]] if sisi=='atas' else src[h_-e[1]:h_-e[0]]).reshape(-1,3),0); t=np.broadcast_to(z,(H,W,3)).copy()
        X[sisi]=t
    for k,t in X.items(): tulis(t,f'{T}/tex/{n}/{k}.png')
    print(n,{k:f'{t.shape[1]}x{t.shape[0]}' for k,t in X.items()},'polos:',[(k,len(np.unique(X[k][:,0].round(3),axis=0))) for k in U if k not in p['muka']])
