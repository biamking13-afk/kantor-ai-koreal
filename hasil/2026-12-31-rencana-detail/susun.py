import json
K=[
("Senin, 4 Januari","Entertainment","Reel maskot, 22 detik","Sabtu, 16.55. Stok klinik habis.",
 "Dokter membuka lemari: kosong. Ia mencari di laci sampai ke vas bunga. Akhirnya sadar: pesan sebelum habis.",
 "Lemari sudah dicek. Laci sudah. Vas bunga juga sudah.\n\nSiapa yang tugasnya cek stok di klinik Anda? Kirim video ini ke orangnya.","#klinikkecantikan #adminklinik #koreal"),
("Selasa, 5 Januari","Engagement","Story, 3 layar","Apa yang paling sering habis duluan di klinik Anda?",
 "Layar 1: polling skin booster atau filler.\nLayar 2: kotak pertanyaan, \"Ada produk lain yang cepat habis?\"\nLayar 3: \"Jawaban terbanyak kami bagikan besok.\"",None,None),
("Rabu, 6 Januari","Awareness","Reel rekaman asli, 24 detik","Pesanan Anda masuk. Lalu apa yang terjadi?",
 "Kotak diambil dari rak, dicek, dibungkus, diberi alamat, lalu diserahkan ke kurir.",
 "Diambil dari rak. Dicocokkan dengan catatan. Dibungkus rapat. Alamatnya dicek lagi. Baru berangkat.\n\nIkuti @koreal02 untuk melihat keseharian kami.","#supplierklinik #packingorder #koreal"),
("Kamis, 7 Januari","Engagement","Reel 3D, 14 detik","Tebak: ini bagian kulit yang mana?",
 "Serat kolagen dari sangat dekat, lalu kamera mundur pelan dan muncul pilihan A, B, C.\nKunci: B, dermis.",
 "A. Epidermis\nB. Dermis\nC. Lemak bawah kulit\n\nTulis jawaban Anda di komentar. Kuncinya kami taruh besok pagi.","#tebakgambar #anatomikulit #koreal"),
("Jumat, 8 Januari","Product knowledge","Reel rekaman, 20 detik","Sama-sama bisa berisi HA. Lalu apa bedanya?",
 "Dua kotak polos maju bergantian ke kamera. Penutupnya jari menunjuk label.",
 "Keduanya bisa berisi hyaluronic acid (HA), tetapi peruntukannya berbeda. Skin booster ditujukan untuk kualitas kulit, seperti kelembapan. Filler ditujukan untuk mengisi volume di area tertentu. Isi tiap produk bisa berbeda. Cek label dan petunjuk pakainya.\n\nSimpan untuk bahan penjelasan ke tim klinik. Hanya digunakan oleh tenaga medis terlatih.","#skinbooster #fillerwajah #klinikkecantikan"),
("Sabtu, 9 Januari","Sales","Carousel, 5 gambar","Butuh satu atau banyak? Dua-duanya bisa.",
 "1. Judul.\n2. Ecer, untuk menambah stok yang kurang.\n3. Grosir, untuk kebutuhan rutin.\n4. Cara pesan.\n5. Nomor WhatsApp.",
 "Ecer bisa. Grosir juga bisa. Kami kirim ke seluruh Indonesia.\n\nMinta katalog lewat WhatsApp 0821-8723-754.","#supplierklinik #produkestetika #koreal"),
("Senin, 11 Januari","Trend","Reel, format dipilih 9 Januari","Resolusi klinik 2027: tidak panik soal stok.",
 "Ini cadangan. Kalau 9 Januari ada format ramai yang cocok, judul dan isinya mengikuti format itu dan saya kirim dulu ke Anda.",
 "Resolusi yang sederhana: cek stok tiap Senin, pesan sebelum habis.\n\nApa resolusi klinik Anda tahun ini? Tulis di komentar.","#resolusi2027 #klinikkecantikan #koreal"),
("Selasa, 12 Januari","Engagement","Story, 3 layar","Belanja stok: tim A atau tim B?",
 "Layar 1: A. Sekali banyak, B. Sedikit tapi sering.\nLayar 2: A. Cek stok tiap minggu, B. Cek kalau ingat.\nLayar 3: \"Hasilnya kami bagikan besok.\"",None,None),
("Rabu, 13 Januari","Edukasi","Reel 3D dengan maskot","Injeksi intradermal: apa yang terjadi di dalam kulit?",
 "Bevel ke atas, sudut 10–15°, bevel masuk ke dermis, tekan plunger perlahan, lalu timbul wheal.",
 "5 langkah teknik injeksi intradermal, dari permukaan sampai ke dalam kulit.\n\nSimpan untuk bahan diskusi tim medis.\n\nIlustrasi edukasi untuk tenaga medis terlatih, bukan pengganti pelatihan. Ikuti petunjuk produk dan penilaian dokter.","#injeksiintradermal #dokterestetika #klinikestetika"),
("Kamis, 14 Januari","Entertainment","Reel animasi","Pintu kulkas klinik ditutup. Rapat dimulai.",
 "Kotak-kotak polos berdebat siapa yang harus dipakai duluan. Pemenangnya yang paling dekat kedaluwarsa. Pintu dibuka, semua diam.",
 "Aturan di kulkas ini cuma satu: yang kedaluwarsanya paling dekat, maju ke depan.\n\nKirim ke orang yang menata kulkas di klinik Anda.","#klinikkecantikan #adminklinik #koreal"),
("Jumat, 15 Januari","Bukti","Satu gambar","Bukan kata kami. Ini kata pembeli.",
 "Satu ulasan asli dicetak besar, nama disamarkan. Ulasannya tidak diubah.",
 "Ulasan asli dari toko Koreal. Nama pembeli kami samarkan.\n\nMau tanya dulu sebelum memesan? Chat WhatsApp 0821-8723-754.","#ulasanpembeli #supplierklinik #koreal"),
("Sabtu, 16 Januari","Engagement","Carousel, 5 gambar","Belanja stok klinik: Anda tipe yang mana?",
 "1. Judul.\n2. Si Jauh Hari: pesan saat stok masih ada.\n3. Si Mepet: ingat saat rak kosong.\n4. Si Borongan: sekali pesan banyak.\n5. \"Tulis tipe Anda.\"",
 "Si Jauh Hari, Si Mepet, atau Si Borongan?\n\nTulis tipe Anda di komentar. Jujur saja, Dok.","#klinikkecantikan #pemilikklinik #koreal")]
L=json.load(open("hasil/2026-12-31-rencana-8-pilar/data.json"))["halaman"]
H=[]
for h in L[2:4]:
    H.append(h)
for t,p,f,j,i,d,g in K:
    H.append({"judul":j,"jenis":"konten","isi":{"tanggal":t,"pilar":p,"format":f,"rinci":[["ISI",i]]+([["DESKRIPSI",d],["HASHTAG",g]] if d else [["CATATAN","Story tidak memakai deskripsi dan hashtag. Hasilnya dibagikan di story Rabu."]])}})
z=L[-1]; a=z["isi"][0]; assert a[1].endswith("suara AI belum terpasang."); a[1]+=" Suara untuk 13 dan 14 Januari menyusul setelah naskahnya jadi."
H.append(z)
D="hasil/2026-12-31-rencana-detail/"
json.dump({"judul":"Rencana konten Koreal, 4–16 Januari 2027","halaman":H},open(D+"data.json","w"),ensure_ascii=False,indent=1)
m="# Rencana detail Koreal, 4 sampai 16 Januari 2027\n\nStatus: DRAF, menunggu persetujuan pemilik.\n"
for t,p,f,j,i,d,g in K: m+=f"\n## {t}: {j}\n- **Pilar dan format:** {p}, {f}\n\n**Isi:**\n\n{i}\n"+(f"\n**Deskripsi:**\n\n{d}\n\n**Hashtag:** {g}\n" if d else '\n**Catatan:** Hasilnya dibagikan di story Rabu.\n')
open(D+"rencana.md","w").write(m)
