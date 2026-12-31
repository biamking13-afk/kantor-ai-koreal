# Gaya desain Koreal

**Disetujui pemilik 31 Des 2026** (sekarang versi 4, `pengetahuan/guideline-feed-koreal.pdf`). Dipakai sebagai inspirasi: warnanya tetap, susunannya bebas. Dipakai untuk feed dan carousel; story tidak dibuat. Alatnya `alat/desain.mjs`, contohnya `skenario/desain-stok-skin-booster.json`.

Produk Koreal difoto seperti majalah kecantikan: dekat, terang, dan nyata.

## Yang membuatnya tidak terlihat seperti AI
- **Tekstur nyata.** Pori, garis bibir, dan rambut halus dibiarkan.
- **Produk asli.** Kemasan selalu foto asli, dengan bayangan aslinya. Tidak pernah digambar AI.
- **Satu arah cahaya.** Matahari dari kiri, bayangan tegas ke kanan.
- **Benda yang masuk akal.** Nampan, kaca lab, kertas, air, kain. Tanpa podium, gapura, bola, kilau, atau bokeh.

**Pernah ditolak pemilik:** wajah AI yang sama berulang-ulang, produk kecil di latar kosong, panggung 3D, kartu biru pekat, dan "AI slop".

## Huruf
| Dipakai untuk | Huruf dan ukuran |
|---|---|
| Nama produk | Bodoni 72, 260 sampai 300 px |
| Judul | Bodoni 72, 146 sampai 236 px, paling banyak dua baris, satu bagian `*miring*` |
| Daftar | Plus Jakarta Sans, 46 px |
| Sudut dan keterangan | Plus Jakarta Sans, 32 sampai 38 px |

Ukuran dipilih otomatis. Bila judul ditolak karena terlalu panjang, pendekkan kalimatnya (satu sampai lima kata). Rata kiri.

## Titik tetap
Diminta pemilik 1 Jan 2027: "logo jangan lupa penempatannya konsisten di setiap konten", "untuk whatsapp itu konsisten kecuali carousel, carousel di CTA", "setiap penempatan tidak sempit". Angkanya hanya di `tata-letak.json`; semua alat membacanya. Lihat: `node alat/tata-letak.mjs`.

| Bagian | Feed dan carousel 1080x1350 | TikTok dan Reels 1080x1920 |
|---|---|---|
| Logo | Kiri atas, 84 dari tepi | Kiri atas, di bawah menu aplikasi |
| Judul | Tepat di bawah logo | Tepat di bawah logo |
| Nomor halaman atau topik | Kanan atas, sejajar logo | |
| WhatsApp | Kiri bawah, satu baris dengan "Untuk dokter dan klinik" | Sama, di atas keterangan aplikasi |
| "*suara AI" | | Kecil di kiri bawah; bila ada maskot, di sebelah kanannya |

- Gambar tunggal selalu memakai WhatsApp. **Carousel hanya di halaman terakhir**; sampulnya memakai "Geser".
- Konten umum (bukan untuk klinik) memakai `@koreal02` di titik WhatsApp.
- Logo dan WhatsApp dipasang alat, jangan ditulis di judul atau keterangan. Berkas logo asli: simpan sebagai `aset/logo/koreal.png` (latar bening), lalu semua desain dan video memakainya.
- Tempat logo dan WhatsApp harus polos di gambar latarnya. Minta itu saat meminta latar ke ChatGPT.

## Warna
Putih selalu paling banyak: putih murni `#ffffff` (ditambahkan pemilik 1 Jan 2027, pakai `"putih": "murni"` di berkas desain) atau putih kebiruan `#f9fbfe`. Putih murni cocok untuk kemasan berwarna; produk serba putih lebih jelas di atas foto atau biru muda. Lalu biru muda `#dfe8f3`, biru `#b4c3dc`, biru tua `#3a507e`, navy `#1e2c4c` untuk semua teks, dan mawar `#ecd3cc`. Warna lain hanya boleh datang dari kemasan produknya. Tersimpan di `palet.json` bagian `feed`; bagian `tema` di berkas itu untuk video.

## Memilih kotak
Susunan siap pakai. Untuk susunan lain, tulis HTML sendiri di folder hasilnya dengan warna dari `palet.json` bagian `feed`.

| Tata | Isi |
|---|---|
| `sampul` | Nama produk atau judul, dengan 1 sampai 3 foto produk, atau satu foto |
| `produk` | Satu produk dengan 2 atau 4 keterangan dari kemasannya |
| `isi` | Isi kemasan di atas nampan. Hanya foto bertanda `nampan` di `aset/produk/daftar.json` |
| `gambar` | Foto kulit atau bahan satu halaman penuh. Tanpa `judul` menjadi kotak jeda. Foto wajah: `"letak": "bawah", "teks": "putih"` |
| `poin` | 2 sampai 4 langkah di atas kertas |
| `banding` | Dua pilihan berdampingan |
| `angka` | Satu angka besar yang ada sumbernya |
| `kutipan` | Ulasan asli pembeli, nama disamarkan |
| `penutup` | Satu ajakan, dengan air, produk, atau maskot |

**Carousel** 5 sampai 7 halaman: sampul, isi, penutup. Tiap halaman bisa dipahami sendiri, tetapi semuanya satu tempat dan satu cahaya, dengan cerita yang bergerak dari halaman pertama ke terakhir. Jangan memotong halaman menjadi kotak-kotak kecil berisi foto tempelan (pemilik, 1 Jan 2027: "design carousel kamu balik jelek lagi").
**Feed sembilan kotak:** tiap baris berisi satu produk, satu kulit atau bahan, dan satu kotak bebas. Produk berlatar putih disusun menyerong. Paling banyak satu kemasan gelap dan satu kotak jeda.

## Susunan untuk tiap jenis konten
Pilih dari isinya, lalu cari satu acuan Pinterest dengan kata kunci jenis itu. Ini titik mulai, bukan cetakan.

| Jenis konten | Penempatan | Ilustrasi yang pas | Alat |
|---|---|---|---|
| **Jualan** | Produk 20 sampai 35% halaman, judul bertanya atau menawarkan | Rak, undakan, atau meja klinik berisi produk asli | `etalase.mjs`, `trio.mjs` |
| **Kenali produk** | Satu produk besar di kanan atau tengah, 2 atau 4 keterangan bergaris di sampingnya | Foto asli kotak, vial, dan isi kemasannya. Keterangan hanya dari kemasan | `desain.mjs` tata `produk`, `isi` |
| **Edukasi kulit** | Satu gambar penuh, judul di bagian yang paling polos, label menunjuk bagian yang dibahas | Lapisan kulit 3D atau foto kulit sangat dekat. Tanpa merek | `desain.mjs` tata `gambar`, `poin` |
| **Tanya jawab, engagement** | Satu pertanyaan besar per halaman, atau dua pilihan berdampingan | Satu benda yang mewakili pertanyaannya: sarung tangan, kaca pembesar, buku catatan | `desain.mjs` tata `banding`, `gambar` |
| **Bukti** | Foto asli memenuhi bagian bawah, judul di bidang putih atas | Pengiriman, kardus, stok, atau ulasan asli. Alamat, nama, dan lot ditutup | foto Instagram atau kiriman pemilik |
| **Awareness, merek** | Satu kalimat dan banyak ruang putih | Suasana klinik dengan satu produk | `desain.mjs` tata `kutipan`, `etalase.mjs` |
| **Tren, hari besar** | Tanggal atau angka besar, produk kecil atau tanpa produk | Satu benda yang khas momennya, warnanya tetap palet Koreal | `desain.mjs` tata `angka` |
| **Hiburan** | Tokoh besar di satu sisi, kalimat pendek di sisi lain | Maskot dokter atau tetesan | `desain.mjs` tata `penutup`, video |
| **Cara pesan** | Tiga langkah bergaris | Kertas polos atau satu produk | `desain.mjs` tata `poin` |
| **Video** | Logo dan judul di atas, kalimat berjalan di tengah bawah, bagian paling bawah dikosongkan | Aturan video ada di skill `video-koreal` | `video3d.mjs` |

## Asal gambar
| Kebutuhan | Cara |
|---|---|
| **Foto produk** | `node alat/produk.mjs rejuran` untuk nama fotonya. Lihat gambarnya: `node alat/produk.mjs lembar hasil/draf/produk.jpg rejuran` |
| **Foto produk HD dan bersih** | `node alat/produk.mjs hd rejuran-s/rejuran-s-4 hasil/FOLDER/foto/rejuran-s.jpg`. Tanpa AI, label tidak berubah |
| Foto produk baru dari pemilik | `node alat/produk.mjs tambah FOTO nama-foto "Nama Produk"`, lalu lihat hasilnya |
| **Bahan dasar** | `"foto:serum"`, `air`, `kertas`, `kain`, `cawan`, `jendela`, `nampan`, `tetes`, `laut`, dan meja `batu`, `kaca`. Untuk konten penting, minta foto baru ke ChatGPT supaya tidak berulang |
| **Kulit dan wajah** | ChatGPT, `node alat/studio.mjs gambar`. Selalu orang baru di tiap konten |
| Lapisan kulit | `"bank:lapisan@2"` (3D sendiri) |
| Kiriman pemilik | Simpan di `hasil/FOLDER/aset/`, lalu pakai lewat `"gambar"` |

**Foto bermerek hanya untuk materi klinik** (`"sasaran": "klinik"`). Foto yang memperlihatkan nomor lot atau tanggal ditolak otomatis. Atur potongan foto dengan `fokus` dan `zoom`; mata, hidung, dan bibir tidak tertutup judul.

### Foto komersial produk
Diminta pemilik 1 Jan 2027. Produk asli berdiri di meja batu atau kaca, bayangannya diambil dari foto studio aslinya. Contoh: `skenario/desain-komersial-januari.json`.
1. `node alat/studio.mjs tempel NAMA foto:batu juvelook-kotak 44 88 43` (atau `foto:kaca`). Angkanya: titik tengah, garis bawah, dan tinggi produk dalam persen. Kotak lebar tingginya 22 sampai 26, kotak tegak 40 sampai 48.
2. Beberapa produk: ulangi dengan hasil sebelumnya sebagai latar, dari kiri ke kanan.
3. Pakai di tata `gambar`. Lihat hasilnya: tulisan tidak menyentuh kotak, bayangan jatuh ke kanan.

Ini bukan podium: mejanya rata dan memenuhi lebar foto.

### Perintah ke ChatGPT
**Desain utuh:** `node alat/studio.mjs desain`. Beri teks tiap halaman, nada, dan acuan Pinterest, lalu biarkan ChatGPT menentukan gagasan dan susunannya. Hasil jadinya disusun Claude dengan foto asli Koreal, langkahnya di `CLAUDE.md`.

**Foto bahan:** `node alat/studio.mjs gambar`. Satu foto, satu subjek, tanpa tulisan atau kemasan.
```
Satu foto editorial potret 4:5.
Subjek: [satu benda atau satu bagian wajah].
Jarak: [sangat dekat / dari atas / sejajar mata].
Cahaya: matahari pagi dari kiri, bayangan tegas ke kanan, putih kebiruan.
Bahan: tekstur asli terlihat, ada ketidaksempurnaan kecil.
Ruang kosong: [atas / bawah] untuk judul.
Tanpa tulisan, logo, kemasan, podium, gapura, bola, kilau, atau bokeh.
```

## Bahasa
Sapaan "Anda", suara penjual produk untuk dokter dan klinik. Tanpa "lu" atau "gue", tanpa janji hasil, tanpa kalimat seolah Koreal adalah klinik.

## Cek sebelum dikirim
- [ ] Produknya foto asli dan labelnya terbaca benar
- [ ] Nomor lot tidak terlihat
- [ ] Putih masih paling banyak, cahaya dari kiri
- [ ] Teks terbaca di layar ponsel
- [ ] Wajahnya belum pernah dipakai
- [ ] Sapaannya "Anda" dan klaimnya sudah diperiksa
- [ ] Izin edar produknya sudah dipastikan pemilik

## Ciri feed Koreal yang tidak boleh hilang
Dibaca ulang dari @koreal02, 1 Jan 2027, setelah pemilik menolak carousel "tim rumah atau klinik" ("ga sesuai guidlines, terasa seperti ai banget").
- Logo koreal selalu ada, terlihat jelas, di titik tetapnya. Logo aslinya bergradasi biru ke merah; berkasnya belum dikirim pemilik, jadi sementara ditulis dengan huruf navy.
- Produk asli menjadi pusat gambar.
- Judul serif navy dengan satu bagian miring.
- Ada informasi yang berguna untuk klinik, tidak hanya judul.

**Yang membuatnya terasa AI:** wajah model tersenyum sempurna, botol generik tanpa merek, kertas sobek, gelembung, molekul, dan podium. Jangan dipakai.

**Gaya sampul pilihan pemilik (1 Jan 2027): Etalase produk.** Judul navy, produk asli berdiri di meja biru muda, tiga info singkat bergaris, WhatsApp di halaman terakhir. Logo dan kontaknya sekarang mengikuti "Titik tetap". Contoh: `hasil/2027-01-30-tim-rumah-klinik-v2/susun.py` (carousel itu sendiri masih menunggu persetujuan).

**Rancangan ChatGPT yang disukai pemilik (1 Jan 2027, "ini udah bagus"):** `studio/aset-konten/konsep-etalase-b.png`. Ruang putih kebiruan, cahaya jendela, meja batu putih, kotak produk asli besar dan berwarna, judul serif navy dengan bagian miring, teks sangat sedikit. Pakai sebagai acuan mutu untuk susunan dan cahayanya; fotonya sendiri selalu yang asli.

**Rumusnya:** acuan menentukan posisi, produk tetap asli, AI hanya membantu di sekelilingnya. Langkah lengkap di `CLAUDE.md`, bagian "Desain feed dan carousel".

## Belajar dari Pinterest di setiap desain baru
Diminta pemilik 1 Jan 2027: "looping learning setiap saya mau kamu buat sebuah carousel atau feed image atau gambar baru ... tidak hanya belajar dari data lama, namun masuk ke pinterest". Berlaku untuk semua carousel, feed, dan gambar baru. Revisi kecil pada desain yang sama tidak perlu riset ulang.

1. **Cari** dengan kata kunci dari isi konten itu, bukan kata umum seperti "skincare carousel". Acuan dari konten sebelumnya tidak dipakai ulang.
2. **Pelajari** susunan, cara foto dipotong, dan cara teksnya dibaca. Tiru caranya, jangan foto, kalimat, atau desainnya.
3. **Kirim ke ChatGPT** bersama foto produk asli, lalu buka Pinterest sekali lagi untuk membandingkan rancangannya.
4. **ChatGPT membuat rancangan akhir** dari daftar perbaikan itu, Claude menyusunnya dengan foto asli Koreal, lalu kirim ke pemilik.
5. **Catat** di tabel di bawah: konten, kata kunci, yang dipelajari, dan tanggapan pemilik. Baca tabel ini sebelum riset berikutnya.

**Guideline ini inspirasi, bukan cetakan** (pemilik, 1 Jan 2027: "guidliness itu hanya inspirasi"). Susunan, ukuran judul, dan cara memotong foto boleh berbeda di tiap konten, mengikuti isi dan acuannya. Yang menjaga semuanya tetap terlihat Koreal: warna dari palet, putih paling banyak, judul Bodoni, produk foto asli, sapaan "Anda", teks terbaca di ponsel, dan aturan klaim. Versi krem dan marun pernah ditolak ("design nya ga sesuai guidliness"), jadi warna Pinterest tidak ikut diambil. Warna tambahan boleh bila lembut dan tidak terlalu kontras.

| Tanggal | Konten | Kata kunci | Yang dipelajari | Tanggapan pemilik |
|---|---|---|---|---|
| 1 Jan 2027 | 3 pertanyaan sebelum suntik | questions to ask before botox filler; medical aesthetics question answer | Tanya jawab: foto kulit sangat dekat dan hangat, pertanyaan di gelembung, jawaban di satu kartu putih. Halaman foto diselingi halaman polos. Daftar penuh ikon dalam satu halaman terlihat ramai | Versi krem dan marun ditolak: tidak sesuai guideline. Versi 3 memakai warna guideline, menunggu |
| 1 Jan 2027 | Tim rumah atau tim klinik (30 Jan) | skincare this or that instagram carousel editorial design | Rancangan dari ChatGPT: orang berekspresi, kertas sobek, foto ditempel bertumpuk. Dirapikan: ikon dan garis dibuang karena menutupi foto | **Ditolak:** tidak sesuai guideline dan terasa AI |
| 1 Jan 2027 | Jualan botox untuk klinik | skincare product box carousel design white blue; pharmaceutical product boxes sales | Tiap halaman punya adegan sendiri: undakan, rebah dari atas, satu vial di sebelah tumpukan kotak, kardus terbuka, tombol WhatsApp besar. Kirim juga foto vialnya bila vial akan tampil; tanpa itu ChatGPT mengarang tutup dan labelnya | **Ditolak:** "masih kaya ai, coba pake gambar asli aja". Penggantinya dari foto asli: `hasil/2027-01-01-jual-botox-asli/`, menunggu |
| 1 Jan 2027 | Jualan botox, versi foto asli | product photography instagram carousel minimal serif; skincare packaging poster hard shadow | Bayangan tegas asli sudah kuat. Yang ditambah: nomor halaman kecil di kanan atas, tanda "Geser" di sampul, dan foto berlatar krem disamakan ke putih kebiruan | Menunggu |
| 1 Jan 2027 | Skin booster habis? (jualan, di luar rencana) | skincare product carousel ingredient page big typography white blue; [pin acuan](https://id.pinterest.com/pin/1112318807973154682/) | Judul bertanya di tengah atas, tiga produk besar berdampingan, latar putih bersih. Peta posisi ChatGPT mengubah kotak Rejuran yang rebah menjadi berdiri, jadi hanya posisinya yang dipakai. Tulisan kecil di kemasan jangan terpotong produk di depannya | **Disukai: proporsi peta posisinya** ("saya suka proporsi seperti ini"): tiga kotak sama tinggi berdampingan. Dibuat ulang dengan foto asli lewat `alat/trio.mjs`: `hasil/2027-01-01-jual-skin-booster-trio/`, menunggu |
| 1 Jan 2027 | Etalase undakan dan meja klinik | Contoh dari pemilik: carousel 30 Jan (undakan, laci, meja klinik) | Pas karena tiap produk utuh dan berjarak, judul punya ruang sendiri, dan hanya ada satu sentuhan kecil yang punya alasan. Bukan proporsi tetap | Prinsipnya dari pemilik. Hasil: `hasil/2027-01-01-etalase/`, menunggu |
| 1 Jan 2027 | Penempatan logo dan kontak | skincare brand instagram feed template consistent logo placement | Nama merek kecil di satu titik yang sama di semua kotak, judul punya ruang sendiri, kotak foto diselingi kotak polos | Menjadi "Titik tetap" di atas |
| 1 Jan 2027 | Jualan botox, versi rak | skincare boxes on white shelf product display campaign minimal; [pin acuan](https://id.pinterest.com/pin/1121466744739929475/) | Satu rak kaca putih, judul serif navy dengan bagian miring, produk berjajar dan berjarak. Ceritanya: rak hampir kosong di sampul, penuh di halaman ajakan | Versi kotak-kotak dinilai jelek. **Disetujui** (1 Jan 2027): versi rak, `hasil/2027-01-01-jual-botox-rak/`, isinya `skenario/etalase-carousel-botox.json` |

### Riset harus pelan
Permintaan pemilik 31 Des 2026: "jangan terlalu cepat karena bisa di deteksi bot".
- Paling banyak 5 halaman per riset, satu tab, jeda belasan detik antar halaman. Hanya melihat; jangan menyimpan, menyukai, atau mengikuti.
- Muncul peringatan, CAPTCHA, atau permintaan verifikasi: berhenti dan beri tahu pemilik. Jangan diakali.
- Kalau sesi ini tidak punya browser yang bisa membuka Pinterest, minta pemilik mengirim tangkapan layar pin yang disukai, lalu catat polanya di sini.
