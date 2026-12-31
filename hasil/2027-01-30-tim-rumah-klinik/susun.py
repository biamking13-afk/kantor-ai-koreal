import sys,random,re
H=sys.argv[1]; t=open(H+'/desain.html').read(); css=re.search(r'<style>(.*?)</style>',t,re.S)[1]
def sobek(w,h,seed,amp):
    r=random.Random(seed)
    def sisi(L):
        n=int(L/6); v=u=0; o=[]
        for _ in range(n+1): v=v*.93+r.uniform(-1,1)*amp*.22; u=u*.4+r.uniform(-1,1)*1.1; o.append(v+u)
        return o
    m=12; a,b,c,d=sisi(w),sisi(h),sisi(w),sisi(h); f=lambda i,L,S:i/(len(L)-1)*(S-2*m)
    P=[(m+f(i,a,w),m+v) for i,v in enumerate(a)]+[(w-m+v,m+f(i,b,h)) for i,v in enumerate(b)]+[(w-m-f(i,c,w),h-m+v) for i,v in enumerate(c)]+[(m+v,h-m-f(i,d,h)) for i,v in enumerate(d)]
    return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+'Z'
def kertas(x,y,w,h,bg,isi='',rot=0,seed=1):
    return f'<div class="k" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:rotate({rot}deg)"><div style="position:absolute;inset:0;clip-path:path(\'{sobek(w,h,seed,12)}\');background:#fff"></div><div style="position:absolute;left:5px;top:4px;width:{w-10}px;height:{h-9}px;clip-path:path(\'{sobek(w-10,h-9,seed,12)}\');background:{bg}"></div><div class="ki">{isi}</div></div>'
def hal(foto,isi,topik,pos='50% 50%',ukur='100%'):
    return '<section>'+(f'<div class="f" style="background:url(aset/{foto}.jpg) {pos}/{ukur} no-repeat"></div>' if foto else '')+f'<div class="s"><b>koreal</b><span>{topik}</span></div>{isi}</section>'
S=[
hal('tim-kedip','<h1 style="left:66px;top:140px">Tim rumah<br>atau <em>klinik?</em></h1>','Perawatan'),
hal('tim-rak',kertas(56,150,800,410,'var(--mawarMuda)','<h1>Tim <em>Rumah</em></h1><p>Rak kamar mandi<br>penuh botol</p>',-2,3),'Tim 1','100% 100%','121%'),
hal('tim-meja',kertas(66,132,800,380,'#fff','<h1>Tim <em>Klinik</em></h1><p>Sudah hafal nama<br>resepsionisnya</p>',1.4,8),'Tim 2','0% 30%','108%'),
hal('','<h1 style="left:66px;top:140px">Faktanya,<br><em>jalan bareng</em></h1>'+kertas(52,520,560,570,'url(aset/tim-rak.jpg) 50% 80%/175%','',-2.6,21)+kertas(494,590,540,560,'url(aset/tim-meja.jpg) 52% 74%/190%','',2.6,34)+'<p class="b">Pelembap dan sunscreen tetap dipakai,<br>sesuai arahan dokter.</p>','Faktanya'),
hal('tim-senyum','<h1 style="left:66px;top:136px;font-size:158px">Anda tim <em>mana?</em></h1>'+kertas(500,1100,530,160,'#fff','<p style="font-weight:700">Tulis di komentar</p>',-2,13),'Giliran Anda','50% 100%')]
open(H+'/desain.html','w').write(f'<!doctype html><html lang="id"><meta charset="utf-8"><style>{css}</style><body>{"".join(S)}</body></html>')
