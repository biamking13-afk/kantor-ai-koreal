import html, json
# tanggal, format, judul, kalimat pembuka, isi, ajakan, bahan
R=[[("Sen 4 Jan","Reel 3D","Siapa yang membuat kolagen kulit?","Edukasi","Fibroblas di dermis dan serat kolagen yang dibuatnya","Draf video ada"),
("Sel 5 Jan","Carousel","PN dan PDRN, apa bedanya?","Product knowledge","Sama-sama rantai DNA, beda panjang rantainya. Cara membacanya di komposisi","Dibuat setelah disetujui"),
("Rab 6 Jan","Reel 3D","HA 24 mg/mL, artinya apa?","Product knowledge","Angka konsentrasi, bukan skor mutu","Skenario versi 3D siap dirender"),
("Kam 7 Jan","Carousel","Filler HA dan skin booster HA, apa bedanya?","Product knowledge","Ikatan silang (cross-linking), karakter gel, dan tujuan pemakaian","Dibuat setelah disetujui"),
("Jum 8 Jan","Reel 3D","Kenapa warna kulit bisa tidak rata?","Edukasi","Melanosit dan melanin di epidermis","Draf video ada")],
[("Sen 11 Jan","Carousel","Obat, alat kesehatan, atau kosmetik?","Product knowledge","Beda jenis izin edar dan tempat mengeceknya","Dibuat setelah disetujui"),
("Sel 12 Jan","Reel 3D","5 langkah injeksi intradermal","Edukasi","Bevel, sudut, dermis, plunger, wheal","Video selesai, belum boleh tayang sebelum dilihat dokter"),
("Rab 13 Jan","Carousel","Cara membaca kemasan produk injeksi","Product knowledge","Komposisi, volume, nomor batch, kedaluwarsa, suhu simpan, izin edar","Dibuat setelah disetujui"),
("Kam 14 Jan","Reel 3D","Dari mana minyak di wajah?","Edukasi","Kelenjar minyak, saluran pori, dan sebum","Draf video ada"),
("Jum 15 Jan","Carousel","Exosome, PDRN, dan peptide","Product knowledge","Apa itu masing-masing, tanpa klaim hasil","Dibuat setelah disetujui")]]
T=["Minggu 1: mengenal kulit dan kandungan","Minggu 2: membaca produk dan teknik"]
W={"Reel 3D":"#7a3fa0","Carousel":"#a33a55"}
G={"Sen 4 Jan":("Awareness","Bagikan ke rekan di klinik"),"Sel 5 Jan":("Pertimbangan","Simpan"),"Rab 6 Jan":("Interaksi","Komentar: apa yang pertama Dokter cek di label?"),"Kam 7 Jan":("Pertimbangan","Simpan"),"Jum 8 Jan":("Awareness","Bagikan ke rekan di klinik"),"Sen 11 Jan":("Pertimbangan","Simpan"),"Sel 12 Jan":("Awareness","Bagikan ke tim medis"),"Rab 13 Jan":("Konversi","Chat WhatsApp: konsultasi pengadaan klinik"),"Kam 14 Jan":("Interaksi","Komentar: topik 3D berikutnya"),"Jum 15 Jan":("Konversi","Chat WhatsApp: konsultasi pengadaan klinik")}
Q={"Awareness":"#1f6f6b","Interaksi":"#8a5a00","Pertimbangan":"#2456a6","Konversi":"#1d2433"}
e=html.escape
h='''<!doctype html><html lang=id><meta charset=utf-8><style>@page{size:1080px 1500px;margin:0}*{box-sizing:border-box;margin:0}body{font:24px/1.35 "Avenir Next",sans-serif;color:#1d2433;background:#f4f6fb}
section{width:1080px;height:1500px;padding:56px 52px;break-after:page;display:flex;flex-direction:column}section:last-child{break-after:auto}.m{font:600 26px Georgia,serif;color:#2456a6}h1{font:400 46px/1.15 Georgia,serif;margin:6px 0 24px}
.k{flex:1;display:flex;flex-direction:column;gap:14px}.b{flex:1;background:#fff;border-radius:14px;padding:16px 24px;display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center}.t{font-weight:700;font-size:25px}.f{display:inline-block;color:#fff;border-radius:7px;padding:3px 11px;font-size:20px;font-weight:600;margin-top:8px}
h2{font-size:28px;line-height:1.2}.q{font-style:italic;color:#36405a}.s{color:#4b556b;font-size:22px}.a{font-size:21px;margin-top:4px}.c{margin-top:20px;font-size:21px;color:#4b556b}</style>'''
md="# Rencana feed Koreal, 4 sampai 15 Januari 2027\n\nStatus: DRAF versi 3, menunggu persetujuan pemilik. Feed saja; story direncanakan terpisah. Arah: edukasi dan product knowledge.\n"
for i,(t,rs) in enumerate(zip(T,R)):
    h+=f'<section><div class=m>Rencana feed Koreal</div><h1>{e(t)}</h1><div class=k>'
    md+=f"\n## {t}\n| Tanggal | Format | Tujuan | Jenis | Judul | Isi | Ajakan | Bahan |\n|---|---|---|---|---|---|---|---|\n"
    for g,f,j,n,x,b in rs:
        h+=f'<div class=b><div><div class=t>{e(g)}</div><span class=f style="background:{W[f]}">{f}</span></div><div><div class=a><b style="color:{Q[G[g][0]]}">{G[g][0]}</b> &nbsp;·&nbsp; {e(n)}</div><h2>{e(j)}</h2><div class=s>{e(x)}</div><div class=a><b>Ajakan:</b> {e(G[g][1])}</div><div class=a><b>Bahan:</b> {e(b)}</div></div></div>'
        md+=f"| {g} | {f} | {G[g][0]} | {n} | {j} | {x} | {G[g][1]} | {b} |\n"
    h+='</div><div class=c>Untuk dokter dan klinik. Tanpa botulinum, before/after, dan janji hasil.</div></section>'
md+="""
## Dasar: 47 postingan terakhir @koreal02 (7 sampai 31 Des 2026, WIB)
- 21 gambar, 12 carousel, 14 reel. Total 11 like, 0 komentar. Tayangan, simpan, dan bagikan tidak tersedia di data ini.
- Like terbanyak hanya 2: Lip Star dan reel PDRN. Selisihnya terlalu kecil untuk disebut pola.
- 8 postingan menyebut botulinum, termasuk promo harga. Beberapa gambar memuat before/after dan kata "terbaik".
- Empat reel memakai caption yang sama persis.
- Sudah dibahas bulan ini, jadi tidak diulang: struktur kulit, jenis lemak, cara kerja PDRN, 5 jenis injectable.
- Banyak desain memuat manfaat, cara kerja, dan foto produk sekaligus, sehingga tulisannya kecil di HP.

## Tujuan dan cara mengukurnya
| Tujuan | Jumlah | Artinya | Yang dicatat setelah 7 hari |
|---|---|---|---|
| Awareness | 3 | Klinik baru mengenal Koreal | Akun terjangkau, bagikan |
| Interaksi | 2 | Dokter ikut menjawab | Komentar |
| Pertimbangan | 3 | Koreal dirujuk saat memilih produk | Simpan |
| Konversi | 2 | Klinik menghubungi Koreal | Chat WhatsApp yang benar dari klinik |

## Aturan rencana ini
- Satu konten, satu pertanyaan. Maksimal satu gagasan per slide.
- Product knowledge membahas kandungan dan cara membaca produk. Merek baru dibahas setelah nomor izin edarnya ada.
- Satu caption untuk satu konten.

## Perlu dari pemilik
- Nomor izin edar produk yang dijual, terutama skin booster.
- Satu dokter melihat video injeksi intradermal sebelum 12 Januari.
"""
D=__file__.rsplit('/',1)[0]
open(D+'/plan.html','w').write(h); open(D+'/plan.md','w').write(md)
