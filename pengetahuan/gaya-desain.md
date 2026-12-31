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

Ukuran dipilih otomatis. Bila judul ditolak karena terlalu panjang, pendekkan kalimatnya (satu sampai lima kata). Rata kiri, jarak tepi 72 px. Di sudut kiri "koreal", di kanan topiknya (`topik`).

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

**Carousel** 5 sampai 7 halaman: sampul, isi, penutup. Tiap halaman berdiri sendiri; foto tidak menyambung ke halaman sebelah.
**Feed sembilan kotak:** tiap baris berisi satu produk, satu kulit atau bahan, dan satu kotak bebas. Produk berlatar putih disusun menyerong. Paling banyak satu kemasan gelap dan satu kotak jeda.

## Asal gambar
| Kebutuhan | Cara |
|---|---|
| **Foto produk** | `node alat/produk.mjs rejuran` untuk nama fotonya. Lihat gambarnya: `node alat/produk.mjs lembar hasil/draf/produk.jpg rejuran` |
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
**Desain utuh:** `node alat/studio.mjs desain`. Beri teks tiap halaman, nada, dan acuan Pinterest, lalu biarkan ChatGPT menentukan gagasan, susunan, dan warnanya. Claude merapikan hasilnya, langkahnya di `CLAUDE.md`.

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

## Belajar dari Pinterest di setiap desain baru
Diminta pemilik 1 Jan 2027: "looping learning setiap saya mau kamu buat sebuah carousel atau feed image atau gambar baru ... tidak hanya belajar dari data lama, namun masuk ke pinterest". Berlaku untuk semua carousel, feed, dan gambar baru. Revisi kecil pada desain yang sama tidak perlu riset ulang.

1. **Cari** dengan kata kunci dari isi konten itu, bukan kata umum seperti "skincare carousel". Acuan dari konten sebelumnya tidak dipakai ulang.
2. **Pelajari** susunan, cara foto dipotong, dan cara teksnya dibaca. Tiru caranya, jangan foto, kalimat, atau desainnya.
3. **Pilih sendiri** satu arah yang paling cocok dengan isinya. Pemilik tidak diminta memilih acuan.
4. **Desain**, lalu kirim hasilnya dengan satu kalimat alasan memilih arah itu.
5. **Catat** di tabel di bawah: konten, kata kunci, yang dipelajari, dan tanggapan pemilik. Baca tabel ini sebelum riset berikutnya.

**Guideline ini inspirasi, bukan cetakan** (pemilik, 1 Jan 2027: "guidliness itu hanya inspirasi"). Susunan, ukuran judul, dan cara memotong foto boleh berbeda di tiap konten, mengikuti isi dan acuannya. Yang menjaga semuanya tetap terlihat Koreal: warna dari palet, putih paling banyak, judul Bodoni, produk foto asli, sapaan "Anda", teks terbaca di ponsel, dan aturan klaim. Versi krem dan marun pernah ditolak ("design nya ga sesuai guidliness"), jadi warna Pinterest tidak ikut diambil. Warna tambahan boleh bila lembut dan tidak terlalu kontras.

| Tanggal | Konten | Kata kunci | Yang dipelajari | Tanggapan pemilik |
|---|---|---|---|---|
| 1 Jan 2027 | 3 pertanyaan sebelum suntik | questions to ask before botox filler; medical aesthetics question answer | Tanya jawab: foto kulit sangat dekat dan hangat, pertanyaan di gelembung, jawaban di satu kartu putih. Halaman foto diselingi halaman polos. Daftar penuh ikon dalam satu halaman terlihat ramai | Versi krem dan marun ditolak: tidak sesuai guideline. Versi 3 memakai warna guideline, menunggu |
| 1 Jan 2027 | Tim rumah atau tim klinik (30 Jan) | skincare this or that instagram carousel editorial design | Rancangan dari ChatGPT: orang berekspresi, kertas sobek, foto ditempel bertumpuk. Dirapikan: ikon dan garis dibuang karena menutupi foto, kertas tidak menutupi kepala. Contoh kertas sobek: `hasil/2027-01-30-tim-rumah-klinik/susun.py` | Menunggu |

### Riset harus pelan
Permintaan pemilik 31 Des 2026: "jangan terlalu cepat karena bisa di deteksi bot".
- Paling banyak 5 halaman per riset, satu tab, jeda belasan detik antar halaman. Hanya melihat; jangan menyimpan, menyukai, atau mengikuti.
- Muncul peringatan, CAPTCHA, atau permintaan verifikasi: berhenti dan beri tahu pemilik. Jangan diakali.
- Kalau sesi ini tidak punya browser yang bisa membuka Pinterest, minta pemilik mengirim tangkapan layar pin yang disukai, lalu catat polanya di sini.
