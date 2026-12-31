"""Halaman baca besar untuk HP (1080x1350): python3 template/halaman-baca.py data.json FOLDER
Data: {"judul","halaman":[{"judul","sub","jenis":"poin|tabel|kalender|detail|konten","isi":[...]}]}. Teks isi minimal 34px; kalau tidak muat, skrip gagal: pecah halamannya, jangan kecilkan teks."""
import json,sys,html,os,subprocess,tempfile,urllib.parse,re
d=json.load(open(sys.argv[1])); K=os.path.abspath(sys.argv[2]); os.makedirs(K,exist_ok=True); e=html.escape
W={"Entertainment":"#b4470f","Engagement":"#8a5a00","Awareness":"#1f6f6b","Trend":"#a3203a","Product knowledge":"#2456a6","Edukasi":"#4b3fa0","Bukti":"#2f6b2f","Sales":"#1d2433"}
P=lambda n:f'<b class=p style="background:{W.get(n,"#5d6675")}">{e(n)}</b>'
def isi(h):
    j=h["jenis"]; r=h["isi"]
    if j=="poin": return "".join(f'<div class=o><h2>{e(a)}</h2><p>{e(b)}</p></div>' for a,b in r)
    if j=="tabel":
        k,*b=r; return '<table><tr>'+"".join(f'<th>{e(x)}</th>' for x in k)+'</tr>'+"".join('<tr>'+"".join(f'<td>{e(x)}</td>' for x in y)+'</tr>' for y in b)+'</table>'
    if j=="kalender": return "".join(f'<div class=k><div class=t>{e(t)}</div><div><h2>{e(n)}</h2><p>{P(p)} &nbsp;{e(f)}</p></div></div>' for t,p,n,f in r)
    if j=="konten":
        x=r; return f'<div class=r><span class=t>{e(x["tanggal"])}</span>{P(x["pilar"])}</div><p class=s style="margin:0">{e(x["format"])}</p>'+"".join(f'<div class=o><b class=l>{e(a)}</b><p>{e(b).replace(chr(10),"<br>")}</p></div>' for a,b in x["rinci"])
    return "".join(f'<div class=d><div class=r><span class=t>{e(x["tanggal"])}</span>{P(x["pilar"])}</div><h2>{e(x["judul"])}</h2>'+"".join(f'<p><b>{e(a)}:</b> {e(b)}</p>' for a,b in x["rinci"])+'</div>' for x in r)
css='''@page{size:1080px 1350px;margin:0}*{box-sizing:border-box;margin:0}body{font:36px/1.38 "Avenir Next",sans-serif;color:#1b2130;background:#fff}
section{width:1080px;height:1350px;padding:60px 64px 90px;position:relative;break-after:page;overflow:hidden}section:last-child{break-after:auto}
h1{font:400 60px/1.12 Georgia,serif;color:#1b3f86}.s{color:#4b556b;margin-top:12px}.i{margin-top:32px;display:flex;flex-direction:column;gap:28px}.n{position:absolute;bottom:34px;left:64px;right:64px;font-size:28px;color:#5d6675;display:flex;justify-content:space-between}
h2{font-size:42px;line-height:1.22;font-weight:700}.o{border-left:8px solid #2456a6;padding-left:28px}.o p{margin-top:6px}.t{font-weight:700;font-size:38px}.p{color:#fff;border-radius:10px;padding:4px 16px;font-size:30px;font-weight:600;display:inline-block}
.k{display:grid;grid-template-columns:190px 1fr;gap:20px;border-top:3px solid #d5dbe8;padding-top:20px}.k h2{margin-bottom:10px}.k p{color:#4b556b}.d{border:3px solid #d5dbe8;border-radius:20px;padding:26px 32px}.d h2{margin:10px 0 8px}.r{display:flex;justify-content:space-between;align-items:center}
.l{color:#1b3f86;font-size:32px}table{border-collapse:collapse;width:100%;font-size:35px;line-height:1.28}th{text-align:left;color:#1b3f86;font-size:32px;padding:0 14px 14px 0}td{border-top:3px solid #d5dbe8;padding:19px 14px 19px 0;vertical-align:top}td:first-child{font-weight:700}'''
H=d["halaman"]; N=len(H)
doc=f'<!doctype html><html lang=id><meta charset=utf-8><style>{css}</style><body>'+"".join(f'<section><h1>{e(h["judul"])}</h1>'+(f'<p class=s>{e(h["sub"])}</p>' if h.get("sub") else '')+f'<div class=i>{isi(h)}</div><div class=n><span>{e(d["judul"])}</span><span>{i} dari {N}</span></div></section>' for i,h in enumerate(H,1))
doc+='<script>let m=[];document.querySelectorAll("section").forEach((s,i)=>{const a=s.getBoundingClientRect(),b=s.querySelector(".i").getBoundingClientRect();if(b.bottom>a.top+1350-86||s.scrollWidth>1080)m.push((i+1)+":"+Math.round(b.bottom-a.top))});document.body.dataset.lebih="["+m.join(",")+"]"</script>'
f=os.path.join(K,"halaman.html"); open(f,"w").write(doc); U="file://"+urllib.parse.quote(f)
C=[os.environ.get("CHROME") or "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","--headless","--disable-gpu","--hide-scrollbars"]
def q(*a):
    # profil sementara per proses, supaya tidak bentrok dengan Chrome yang sedang terbuka; coba ulang sekali bila macet
    for k in (1,2):
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) if sys.version_info>=(3,10) else tempfile.TemporaryDirectory() as u:
            try: return subprocess.run(C+["--no-first-run","--user-data-dir="+u]+list(a)+[U],capture_output=True,text=True,timeout=25).stdout
            except subprocess.TimeoutExpired:
                if k==2: raise
m=re.search(r'data-lebih="\[(.*?)\]"',q("--dump-dom","--window-size=1080,1350")); assert m,"pemeriksaan muat gagal"
if m[1]: sys.exit("TIDAK MUAT (halaman:tinggi, batas 1264): "+m[1])
from concurrent.futures import ThreadPoolExecutor
pdf=ThreadPoolExecutor(1).submit(q,"--no-pdf-header-footer","--print-to-pdf="+os.path.join(K,"rencana.pdf"))
with tempfile.TemporaryDirectory() as t:
    s=os.path.join(t,"s.png"); q(f"--window-size=1080,{1350*N}","--screenshot="+s)
    subprocess.run(["ffmpeg","-v","error","-y","-i",s,"-filter_complex",f"split={N}"+"".join(f"[a{i}]" for i in range(N))+"".join(f";[a{i}]crop=1080:1350:0:{1350*i}[b{i}]" for i in range(N))]+sum([["-map",f"[b{i}]",os.path.join(K,f"{i+1:02d}.png")] for i in range(N)],[]),check=True)
pdf.result(); print("selesai",N,"halaman")
