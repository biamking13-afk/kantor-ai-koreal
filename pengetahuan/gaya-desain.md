# Gaya desain Koreal

**Disetujui pemilik 31 Des 2026** (sekarang versi 4, `pengetahuan/guideline-feed-koreal.pdf`). Dipakai sebagai inspirasi: warnanya tetap, susunannya bebas. Dipakai untuk feed dan carousel; story tidak dibuat. Alatnya `alat/desain.mjs`, contohnya `skenario/desain-stok-skin-booster.json`.

Produk Koreal difoto seperti majalah kecantikan: dekat, terang, dan nyata.

## Yang membuatnya tidak terlihat seperti AI
- **Tekstur nyata.** Pori, garis bibir, dan rambut halus dibiarkan.
- **Produk sesuai aslinya.** Foto produk asli selalu dikirim ke ChatGPT, dan kemasan di hasilnya dicocokkan dengan foto itu: merek, warna, bentuk, tulisan besarnya. Kemasan karangan ditolak.
- **Satu arah cahaya.** Dari kiri, bayangan jatuh ke kanan. Setiap produk punya bayangan: gelap di kakinya, melembut menjauh.
- **Bidang tulisan bersih.** Tidak ada bayangan daun, jendela, atau benda di belakang logo, judul, dan WhatsApp.
- **Latar selalu baru.** Suasananya lahir dari isi konten, tidak memakai latar yang itu-itu saja.
- **Benda yang masuk akal.** Nampan, kaca lab, kertas, air, kain. Tanpa podium, gapura, bola, kilau, atau bokeh.

**Pernah ditolak pemilik:** wajah AI yang sama berulang-ulang, produk kecil di latar kosong, panggung 3D, kartu biru pekat, dan "AI slop".

## Huruf
| Dipakai untuk | Huruf dan ukuran |
|---|---|
| Judul | Poppins Regular, Medium, atau SemiBold (lihat "Tebal atau ringan"), 76 sampai 170 px, paling banyak dua baris, satu bagian penekanan |
| Penekanan di judul | Playfair Display Bold Italic (700), bagian paling tebal di halaman, biru `#3f6fb5`, di alat ditulis `*begini*`. Paling banyak satu bagian per halaman |
| Subjudul, nama kandungan | Poppins Medium, 48 px |
| Keterangan | Poppins Regular, 32 sampai 40 px |
| Daftar | Poppins Medium, 46 px |
| WhatsApp | Kata "WhatsApp" Regular, nomornya SemiBold, 40 px |

### Tebal atau ringan
Diminta pemilik 1 Jan 2027: "poppins ga always bold kayak sekarang, jadi kamu harus tau bagusnya design nya gimana". **Satu halaman, satu suara tebal.** Kalau semuanya tebal, tidak ada yang menonjol. Bedakan dengan ukuran dan jarak dulu, baru ketebalan.

| Keadaan | Judul Poppins | Alasannya |
|---|---|---|
| Judul pendek dengan penekanan, satu produk, edukasi, suasana tenang | **Regular** | Penekanan Playfair yang bicara, Poppins memberi ruang |
| Judul panjang, atau dua sampai tiga produk | **Medium** | Tetap terbaca di antara banyak benda |
| Tanpa penekanan, promo singkat, sampul yang harus terbaca sekilas, atau tulisan putih di atas foto | **SemiBold** | Judulnya sendiri yang jadi suara tebal |

Di alat, pilihannya otomatis dari judulnya; ubah dengan `"bobot": "ringan"`, `"sedang"`, atau `"tebal"`. Dipelajari dari Pinterest, 1 Jan 2027: di poster skincare yang terasa mahal, huruf polosnya ramping dan hanya satu kata miring yang berbadan ("Fonts as *Skincare*", "*Pure* radiance in every drop"); judul yang tebal semua hanya cocok untuk dua atau empat kata yang berdiri sendiri.

Diganti dari Bodoni oleh pemilik, 1 Jan 2027: "font family ganti jadi yang lain, misal Poppins yang lebih bagus untuk koreal". Lalu "combine di teks yang miring atau yg kamu butuhkan pake playfair display and poppins". Huruf lain di acuan Pinterest tidak ditiru. Di alat, hurufnya diatur di satu tempat: `hurufCss` di `alat/tata-letak.mjs`.

Ukuran dipilih otomatis. Bila judul ditolak karena terlalu panjang, pendekkan kalimatnya (satu sampai lima kata). Rata kiri.

## Titik tetap
Diminta pemilik 1 Jan 2027: "logo jangan lupa penempatannya konsisten di setiap konten", "untuk whatsapp itu konsisten kecuali carousel, carousel di CTA", "setiap penempatan tidak sempit". Angkanya hanya di `tata-letak.json`; semua alat membacanya. Lihat: `node alat/tata-letak.mjs`.

| Bagian | Feed dan carousel 1080x1350 | TikTok dan Reels 1080x1920 |
|---|---|---|
| Logo asli, kecil (lebar sekitar 12% gambar) | Kiri atas, rata dengan judul | Kiri atas, di bawah menu aplikasi |
| Judul | Tepat di bawah logo | Tepat di bawah logo |
| Nomor halaman atau topik | Kanan atas, sejajar logo | |
| WhatsApp | Kiri bawah, satu baris dengan "Untuk dokter dan klinik" | Sama, di atas keterangan aplikasi |
| "*suara AI" | | Kecil di kiri bawah; bila ada maskot, di sebelah kanannya |

- Gambar tunggal selalu memakai WhatsApp. **Carousel hanya di halaman terakhir**; sampulnya memakai "Geser".
- Konten umum (bukan untuk klinik) memakai `@koreal02` di titik WhatsApp.
- Logo dan WhatsApp dipasang alat, jangan ditulis di judul atau keterangan. Logonya selalu berkas asli `aset/logo/koreal.png`, bukan huruf. Pemilik, 1 Jan 2027: "logo koreal bukan teks begitu, saya kan udah ngasih logo nya", "logonya gede bgt, buat jadi fit".
- Tempat logo dan WhatsApp harus polos di gambar latarnya. `node alat/studio.mjs latar` memintanya otomatis ke ChatGPT.

## Warna
Putih selalu paling banyak: putih murni `#ffffff` (ditambahkan pemilik 1 Jan 2027, pakai `"putih": "murni"` di berkas desain) atau putih kebiruan `#f9fbfe`. Putih murni cocok untuk kemasan berwarna; produk serba putih lebih jelas di atas foto atau biru muda. Lalu biru muda `#dfe8f3`, biru `#b4c3dc`, biru tua `#3a507e`, navy `#1e2c4c` untuk semua teks, dan mawar `#ecd3cc`. Warna lain hanya boleh datang dari kemasan produknya. Tersimpan di `palet.json` bagian `feed`; bagian `tema` di berkas itu untuk video.

## Memilih kotak
Susunan siap pakai `alat/desain.mjs`. Yang bersuasana, termasuk one pager A4, memakai `alat/etalase.mjs`. HTML sendiri hanya bila keduanya benar-benar tidak bisa, dan tetap melewati langkah acuan dan banding.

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
**Desain jadi:** `node alat/studio.mjs halaman`. Beri arahan, teks persis, acuan Pinterest, dan foto produk asli, lalu biarkan ChatGPT yang mendesain. Hasilnya dipakai apa adanya; yang salah dibetulkan ChatGPT dengan `--perbaiki`. Langkahnya di `CLAUDE.md`.

**Foto bahan:** `node alat/studio.mjs gambar`. Satu foto, satu subjek, tanpa tulisan atau kemasan.
```
Satu foto editorial potret 4:5.
Subjek: [satu benda atau satu bagian wajah].
Jarak: [sangat dekat / dari atas / sejajar mata].
Cahaya: matahari pagi dari kiri, bayangan jatuh ke kanan, putih kebiruan.
Bagian judul polos: tanpa bayangan daun, jendela, atau benda.
Bahan: tekstur asli terlihat, ada ketidaksempurnaan kecil.
Ruang kosong: [atas / bawah] untuk judul.
Tanpa tulisan, logo, kemasan, podium, gapura, bola, kilau, atau bokeh.
```

## Bahasa
Sapaan "Anda", suara penjual produk untuk dokter dan klinik. Tanpa "lu" atau "gue", tanpa janji hasil, tanpa kalimat seolah Koreal adalah klinik.

## Cek sebelum dikirim
- [ ] Kemasannya sama dengan foto asli: merek, warna, bentuk, dan tulisan besarnya
- [ ] Nomor lot tidak terlihat
- [ ] Putih masih paling banyak, cahaya dari kiri, setiap produk berbayangan
- [ ] Di belakang logo dan judul polos, tanpa bayangan atau benda
- [ ] Latarnya belum pernah dipakai konten lain
- [ ] Teks terbaca di layar ponsel
- [ ] Wajahnya belum pernah dipakai
- [ ] Sapaannya "Anda" dan klaimnya sudah diperiksa
- [ ] Izin edar produknya sudah dipastikan pemilik

## Ciri feed Koreal yang tidak boleh hilang
Dibaca ulang dari @koreal02, 1 Jan 2027, setelah pemilik menolak carousel "tim rumah atau klinik" ("ga sesuai guidlines, terasa seperti ai banget").
- Logo koreal selalu ada, terlihat jelas, di titik tetapnya. Selalu berkas asli bergradasi biru ke merah (`aset/logo/koreal.png`), kecil, dan tidak pernah ditulis dengan huruf.
- Produk asli menjadi pusat gambar.
- Judul Poppins navy, ketebalannya mengikuti isi, dengan satu bagian Playfair Display Bold miring biru.
- Ada informasi yang berguna untuk klinik, tidak hanya judul.

**Muka manusia boleh** (pemilik, 1 Jan 2027), asal seperti foto majalah: wajah baru, kulit berpori, ekspresi tenang, sebagian wajah atau dari samping juga bagus.

**Yang membuatnya terasa AI:** wajah model tersenyum sempurna, botol generik tanpa merek, kertas sobek, gelembung, molekul, dan podium. Jangan dipakai.

**Gaya sampul pilihan pemilik (1 Jan 2027): Etalase produk.** Judul navy, produk asli berdiri di meja biru muda, tiga info singkat bergaris, WhatsApp di halaman terakhir. Logo dan kontaknya sekarang mengikuti "Titik tetap". Contoh: `hasil/2027-01-30-tim-rumah-klinik-v2/susun.py` (carousel itu sendiri masih menunggu persetujuan).

**Rancangan ChatGPT yang disukai pemilik (1 Jan 2027, "ini udah bagus"):** `studio/aset-konten/konsep-etalase-b.png`. Ruang putih kebiruan, cahaya lembut, meja batu putih, kotak produk asli besar dan berwarna, teks sangat sedikit. Pakai sebagai acuan mutu untuk susunan dan cahayanya; hurufnya sekarang Poppins dan Playfair Display miring.

**Rumusnya:** acuan menentukan posisi, produk tetap asli, AI hanya membantu di sekelilingnya. Langkah lengkap di `CLAUDE.md`, bagian "Desain feed dan carousel".

## Belajar dari Pinterest di setiap desain baru
Diminta pemilik 1 Jan 2027: "looping learning setiap saya mau kamu buat sebuah carousel atau feed image atau gambar baru ... tidak hanya belajar dari data lama, namun masuk ke pinterest". Langkahnya ada di "Rumus desain" di `CLAUDE.md` dan dicatat `alat/acuan.mjs`. Baca tabel di bawah sebelum riset berikutnya.

**Mencari acuan yang bagus.** Kata kunci = jenis desain + benda atau tempatnya + suasana. "skincare sell sheet" hanya memberi templat; "skincare products in cabinet poster serif" memberi halaman yang punya cerita. Pilih yang produknya berada **di tempat sungguhan** dan tulisannya menempel di foto itu.

**Tanda hasilnya kalah dari acuan:** foto di dalam kotak lalu tabel di bawahnya; produk di atas latar polos seperti stiker; semua produk sama besar; lebih dari delapan bagian teks; pita warna di bawah; papan yang lebih tipis dari alas kotaknya.

**Guideline ini inspirasi, bukan cetakan** (pemilik, 1 Jan 2027: "guidliness itu hanya inspirasi"). Susunan, ukuran judul, dan cara memotong foto boleh berbeda di tiap konten, mengikuti isi dan acuannya. Yang menjaga semuanya tetap terlihat Koreal: warna dari palet, putih paling banyak, Poppins dengan penekanan Playfair Display miring, kemasan sesuai foto asli, sapaan "Anda", teks terbaca di ponsel, dan aturan klaim. Versi krem dan marun pernah ditolak ("design nya ga sesuai guidliness"), jadi warna Pinterest tidak ikut diambil. Warna tambahan boleh bila lembut dan tidak terlalu kontras.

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
| 1 Jan 2027 | 3 pertanyaan sebelum suntik, versi 4 | checklist notebook desk minimal medical editorial; [pin acuan](https://id.pinterest.com/pin/594615957093908443/) | Dilihat dari atas, benda di separuh bawah, separuh atas kosong untuk judul. Satu meja di lima halaman, satu benda per pertanyaan (stetoskop, kaca pembesar, ponsel), dan daftar centang yang baru lengkap di akhir. Pas karena pertanyaannya terbaca dulu, bendanya menjelaskan | **Terasa aneh:** terlalu kosong dan dingin, kurang orang, buku kosong dan ponsel tidak nyambung dengan pesannya |
| 1 Jan 2027 | 3 pertanyaan sebelum suntik, versi 5 | Acuan sama dengan versi 4 | Ada orangnya (pasien, tangan dokter), dan bukunya terisi satu pertanyaan per halaman. Tulisan tangan dipasang Claude, bukan AI gambar | Menunggu |
| 1 Jan 2027 | One pager skin booster untuk sales (A4) | skincare product sell sheet one page minimal white blue; [pin acuan](https://id.pinterest.com/pin/121878733649379408/) | Judul besar, produk berdiri sejajar, nama dan dua baris keterangan dari kemasan di bawahnya, cara pesan, lalu kontak. Warna kemasan yang muda sekarang dijaga alatnya | **Revisi:** "jangan cuman siuet, misalnya masukkin ke kotak, atau diri di standing". Versi 2: tiap produk berdiri di kotak rak pajangan, menunggu |
| 1 Jan 2027 | One pager dua produk, versi bot | Tanpa riset baru, rak versi 2 dipotong menjadi dua | Dua kotak rak lalu tabel. Rapi, tetapi kaku seperti templat, dan produknya seperti tempelan | Pemilik tentang desain di Telegram: "jelek bgt jadinya", "ga nyari inspirasi di pinterest" |
| 1 Jan 2027 | One pager dua produk, lemari dan papan | skincare range poster products on shelf light blue white clinical campaign; beauty product brochure one page editorial layout serif; [lemari](https://id.pinterest.com/pin/385057836914953836/), [papan berkelompok](https://id.pinterest.com/pin/445223113186209806/) | Satu foto suasana sepenuh halaman, satu kandungan per papan, edukasinya tertulis di dinding di samping produknya. Kotak yang difoto menyerong butuh papan yang dalam; bila tipis, sudutnya melayang | Menunggu. Hasil: `hasil/2027-01-01-one-pager-lemari/` |
| 1 Jan 2027 | Jualan Gouri, satu gambar | single skincare box product poster serif minimal pink white; tall product box on stone counter beauty campaign editorial headline negative space; [pin acuan](https://id.pinterest.com/pin/4608730601966437440/) | Desain ChatGPT: kotak besar dan tinggi di satu balok batu tipis di kanan, judul besar di kiri dekat produknya, cahaya jendela lembut. Versi susunan ulang Claude kalah: produknya mengecil, judulnya mengecil, cahayanya datar | **Dipilih pemilik:** "saya lebih suka yg no 2", "gausah revisi lagi kalo dari chatGPT udah bagus" |
| 1 Jan 2027 | Gouri dan one pager Rejuran Juvelook, versi akhir | acuan sama dengan dua baris di atas | Didesain ChatGPT sampai jadi, tanpa disusun ulang. Tanggapan pemilik: logo harus berkas asli dan kecil, huruf diganti Poppins, kata penekanan Playfair Display miring. Semua itu sekarang berlaku otomatis di semua desain |  |
| 1 Jan 2027 | Jualan Curenex, satu gambar | skincare ampoule box vial laboratory glass campaign poster serif; medical aesthetic product box and vial clinic tray editorial white blue negative space; [pin acuan](https://id.pinterest.com/pin/757238124896410205/) | Troli baja klinik dari sudut menyerong: kotak besar di kanan, satu vial di nampan, sepertiga atas polos untuk judul. Pas karena troli yang siap dipakai bercerita tentang stok yang siap. ChatGPT memiringkan semua tulisan kecil di hasil pertama; sebutkan "berdiri tegak" untuk tiap baris sejak arahan pertama | Menunggu. Hasil: `hasil/2027-01-01-jual-curenex/` |

### Riset harus pelan
Permintaan pemilik 31 Des 2026: "jangan terlalu cepat karena bisa di deteksi bot".
- Paling banyak 5 halaman per riset, satu tab, jeda belasan detik antar halaman. **Tutup tab Pinterest begitu acuannya tersimpan**: tab yang dibiarkan terbuka terus meminta data sendiri, dan pada 1 Jan 2027 Pinterest membalas 429 (terlalu banyak permintaan). Kode 429 termasuk peringatan: tutup tabnya dan jangan dibuka lagi hari itu. Hanya melihat; jangan menyimpan, menyukai, atau mengikuti. Gambar acuan dari tangkapan layar, bukan unduhan langsung.
- Muncul peringatan, CAPTCHA, atau permintaan verifikasi: berhenti dan beri tahu pemilik. Jangan diakali.
- Kalau sesi ini tidak punya browser yang bisa membuka Pinterest, minta pemilik mengirim tangkapan layar pin yang disukai, lalu catat polanya di sini.

## Menyusun sendiri (hanya bila pemilik memintanya)
Jalur utama adalah ChatGPT (`CLAUDE.md`, "Desain feed dan carousel"). Bagian ini dipakai hanya sesudah `node alat/acuan.mjs susun hasil/FOLDER "alasan"`. Warna muda kemasan, sudut kotak, dan bayangannya dijaga alatnya.

Untuk yang bersuasana: `node alat/etalase.mjs isi.json hasil/FOLDER NAMA`, satu gambar atau satu carousel. Alat ini menolak produk yang saling menutupi, terlalu penuh, atau tersentuh teks. Contoh isinya di `skenario/etalase-*.json`; carousel yang sudah disetujui pemilik: `skenario/etalase-carousel-botox.json`. Latarnya gambar **kosong** berawalan `latar-` di `aset/latar` atau `studio/aset-konten`. 

**Latar selalu improvisasi** (pemilik, 1 Jan 2027: "bg improvisasi terus ya, jangan itu itu terus", "kadang request bisa beda beda"). Setiap konten baru mendapat suasana baru yang lahir dari isinya:
1. Tentukan tempat atau bahan yang bercerita tentang pesannya. Contoh: pengiriman = meja pengemasan, produk dingin = lemari pendingin, vial = nampan klinik. Permintaan pemilik tentang suasana selalu didahulukan.
2. Buat latarnya: `node alat/studio.mjs latar NAMA "suasana"`. Syarat bersih dan daftar suasana lama ikut terkirim, jadi hasilnya tidak mirip. Yang bertanda BARU di `node alat/etalase.mjs latar` boleh langsung dipakai.
3. Ukur dengan `node alat/etalase.mjs ukur latar-NAMA`, salin gambarnya ke `aset/latar`, lalu catat `suasana`, `cocok`, `papan`, dan `polos` di `aset/latar/latar.json`. Balok atau nampan yang lebih sempit dari halaman: catat `bidang` (sudut permukaan atasnya), supaya bayangannya tidak jatuh di udara.

Latar yang pernah dipakai konten lain ditolak alat. Hanya bila pemilik meminta latar itu lagi, isi `"ulang": "diminta pemilik"`.

**Bayangan dan cahaya** (pemilik, 1 Jan 2027: "di setiap product ada bayangan biar keliatan real product"). Semua produk berbayangan dan disinari dari kiri; `etalase.mjs` dan `trio.mjs` memasangnya sendiri dari garis luar produknya. **Di belakang logo, judul, keterangan, dan WhatsApp selalu polos dan terang**: tidak ada bayangan daun, bayangan jendela, atau benda ("jangan ada aset bayangan daun atau apapun yang nutupin logo sama judul"). Alat meratakannya otomatis; HTML yang ditulis sendiri wajib mengikuti.
