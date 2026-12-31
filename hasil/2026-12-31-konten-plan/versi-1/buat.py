import html, json
# tanggal, format, judul, kalimat pembuka, isi, ajakan, bahan
R=[[("Sen 4 Jan","Reel","3 hal yang dicek sebelum pilih supplier","Jangan langsung pilih yang termurah.","Legalitas, komposisi, peruntukan","Chat WhatsApp","Naskah ada, perlu rekaman"),
("Sel 5 Jan","Story","Produk apa yang sering kosong?","Stok apa yang paling sering kosong di klinik Anda?","Kotak pertanyaan","Jawab di story","Dibuat setelah disetujui"),
("Rab 6 Jan","Reel 3D","Ada apa di bawah kulit?","Ada apa di bawah kulit?","Epidermis, dermis, hyaluronic acid","Simpan video","Draf video ada"),
("Kam 7 Jan","Carousel","Beda obat dan alat kesehatan","Produk di klinik Anda terdaftar sebagai apa?","Topik tim no. 10, ditambah cara cek nomor izin edar","Simpan","Dibuat setelah disetujui"),
("Jum 8 Jan","Reel","Kenapa keaslian produk penting","Bagaimana klinik Anda mengecek keaslian produk?","Topik tim no. 12: keaslian produk","Chat WhatsApp","Topik ada, naskah reel belum dibuat"),
("Sab 9 Jan","Story","Jawaban pertanyaan hari Selasa","Ini yang paling sering kosong menurut Anda.","Rangkum jawaban, ditambah video packing asli","Chat WhatsApp","Perlu video packing tanpa merek")],
[("Sen 11 Jan","Reel","Arti HA 24 mg/mL di label filler","HA 24 mg/mL di label filler, artinya apa, Dok?","Angka konsentrasi, bukan skor mutu","Simpan video","Video dan caption ada"),
("Sel 12 Jan","Story","Suhu simpan produk","Suhu kulkas produk dicatat tiap hari?","Polling: ya, setiap hari / belum rutin","Pilih jawaban","Dibuat setelah disetujui"),
("Rab 13 Jan","Reel 3D","5 langkah injeksi intradermal","Teknik intradermal untuk tenaga medis","Bevel, sudut, dermis, plunger, wheal","Simpan video","Siap, tunggu dilihat dokter"),
("Kam 14 Jan","Carousel","Cara simpan produk di klinik","Sudah baca bagian penyimpanan di IFU?","Topik tim no. 13: cara simpan sesuai IFU","Simpan","Dibuat setelah disetujui"),
("Jum 15 Jan","Reel 3D","Siapa yang membuat kolagen kulit?","Siapa yang membuat kolagen kulit?","Fibroblas di dermis","Simpan video","Draf video ada"),
("Sab 16 Jan","Story","Belanja kebutuhan klinik di Koreal","Butuh satu atau banyak? Bisa dua-duanya.","Ecer dan grosir, kirim ke seluruh Indonesia","Chat WhatsApp","Perlu foto paket tanpa merek produk")]]
T=["Minggu 1: memilih supplier dan produk","Minggu 2: memahami label, teknik, dan penyimpanan"]
W={"Reel":"#2456a6","Reel 3D":"#7a3fa0","Carousel":"#a33a55","Story":"#5d6675"}
e=html.escape
h='''<!doctype html><html lang=id><meta charset=utf-8><style>@page{size:1080px 1500px;margin:0}*{box-sizing:border-box;margin:0}body{font:24px/1.35 "Avenir Next",sans-serif;color:#1d2433;background:#f4f6fb}
section{width:1080px;height:1500px;padding:56px 52px;break-after:page;display:flex;flex-direction:column}section:last-child{break-after:auto}.m{font:600 26px Georgia,serif;color:#2456a6}h1{font:400 46px/1.15 Georgia,serif;margin:6px 0 24px}
.k{flex:1;display:flex;flex-direction:column;gap:14px}.b{flex:1;background:#fff;border-radius:14px;padding:16px 24px;display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center}.t{font-weight:700;font-size:25px}.f{display:inline-block;color:#fff;border-radius:7px;padding:3px 11px;font-size:20px;font-weight:600;margin-top:8px}
h2{font-size:28px;line-height:1.2}.q{font-style:italic;color:#36405a}.s{color:#4b556b;font-size:22px}.a{font-size:21px;margin-top:4px}.c{margin-top:20px;font-size:21px;color:#4b556b}</style>'''
md="# Rencana konten Koreal, 4 sampai 16 Januari 2027\n\nStatus: DRAF, menunggu persetujuan pemilik. Belum ada yang dijadwalkan atau diposting.\n"
for i,(t,rs) in enumerate(zip(T,R)):
    h+=f'<section><div class=m>Rencana konten Koreal</div><h1>{e(t)}</h1><div class=k>'
    md+=f"\n## {t}\n| Tanggal | Format | Judul | Pembuka | Isi | Ajakan | Bahan |\n|---|---|---|---|---|---|---|\n"
    for r in rs:
        h+=f'<div class=b><div><div class=t>{e(r[0])}</div><span class=f style="background:{W[r[1]]}">{r[1]}</span></div><div><h2>{e(r[2])}</h2>'+(f'<div class=q>“{e(r[3])}”</div>' if r[3]!=r[2] else '')+f'<div class=s>{e(r[4])}</div><div class=a><b>Ajakan:</b> {e(r[5])} &nbsp;·&nbsp; <b>Bahan:</b> {e(r[6])}</div></div></div>'
        md+="| "+" | ".join(r)+" |\n"
    h+='</div><div class=c>Semua konten untuk dokter dan klinik. Tanpa botulinum, before/after, dan janji hasil.</div></section>'
md+="""
## Cara menilai
Catat tiap postingan setelah 7 hari: tayangan, simpan, dan chat yang benar dari klinik. Jam tayang belum punya data; coba pukul 19.00 WIB untuk semua supaya bisa dibandingkan.

## Perlu dari pemilik
- Video packing dan rekaman tangan memegang kotak polos. Tidak ada merek produk yang terlihat, termasuk di rak.
- Nomor izin edar produk yang dijual, untuk menjawab chat klinik.
- Satu dokter melihat video injeksi intradermal sebelum 13 Januari.
"""
D=__file__.rsplit('/',1)[0]
open(D+'/plan.html','w').write(h); open(D+'/plan.md','w').write(md)
