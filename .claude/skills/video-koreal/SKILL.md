---
name: video-koreal
description: Panduan gaya dan langkah membuat reels animasi Koreal (lapisan kulit, bahan, edukasi). Pakai setiap kali membuat atau merevisi video animasi.
---

# Gaya video Koreal

## Pilih gaya
- **Manusia AI:** `alat/video3d.mjs` dengan adegan wajah dari klip Google Flow. Lihat "Gaya manusia AI". Render sekitar 1 menit.
- **Animasi 3D:** `alat/video3d.mjs`. Jadi dalam 2 sampai 3 menit karena adegannya sudah dirender.
- Pemilik memilih salah satu lebih dulu (lihat `CLAUDE.md`).
- **Pixel:** `alat/animasi-kulit.mjs`, hanya bila diminta.

## Video 3D
1. Salin `skenario/kulit-3d.json` menjadi berkas baru di `skenario/`, lalu ubah adegan, teks, dan label. Adegan yang tersedia:

| pakai | isi | bisa diubah |
|---|---|---|
| orang | perempuan 3D, kamera masuk ke pipi (hanya di awal) | judul, tanda `|` memisahkan warna |
| lapisan | potongan kulit utuh | judul, tanda: EPIDERMIS, FOLIKEL, DERMIS |
| epidermis | sel kulit, kuman memantul | judul, tanda: LAPISAN, BASAL |
| dermis | pembuluh darah dan kolagen | judul, tanda: DARAH, KOLAGEN |
| ha | rantai molekul tersusun | judul |
| air | air menempel ke rantai | judul |
| kolagen | sel fibroblas menumbuhkan serat berpilin | judul, tanda: FIBROBLAS, SERAT |
| pori | minyak naik dari kelenjar lewat pori ke permukaan | judul, tanda: KELENJAR, PORI, MINYAK |
| pigmen | sel pigmen mengirim melanin, kulit di atasnya menggelap | judul, tanda: MELANOSIT, MELANIN |
| injeksi | jarum masuk ke dermis, cairan membentuk benjolan kecil (8 detik) | judul, tanda: JARUM, DERMIS, CAIRAN |
| tetes | tetes serum jatuh lambat, memercik di kulit | judul |
| resap | serum dan molekul HA masuk di sela lapisan tanduk | judul |
| ikat | rantai HA tersusun, air menempel, kamera berputar | judul, tanda: HA, AIR |
| penutup | kamera mundur, ajakan (hanya di akhir). Molekul HA tampil hanya bila ceritanya memuat `ha` atau `air`. Setelah `ikat`, kameranya menyambung tanpa potongan | merek, teks (kosong secara bawaan, maks. 4 baris) |

   Label dihapus dengan mengisi `""`. Contoh: `{"pakai":"dermis","judul":"Dermis","tanda":{"DARAH":"","KOLAGEN":"Serat kolagen"}}`
2. Cek gambar dulu: `node alat/video3d.mjs skenario/NAMA.json hasil/draf/cek.jpg 1.2,4.2,8`
3. Buat video: `node alat/video3d.mjs skenario/NAMA.json hasil/draf/NAMA.mp4`
4. **Maskot dan suara AI.** Pilihan maskot ditanyakan dulu ke pemilik (lihat `CLAUDE.md`), lalu isi di JSON:

| Isian | Tempat | Isi |
|---|---|---|
| `maskot` | paling atas | `dokter`, `tetesan`, `keduanya`, atau `tanpa` |
| `ucap` | tiap adegan | kalimat yang diucapkan suara AI. Teks berjalan muncul sendiri |
| `siapa` | adegan, hanya untuk `keduanya` | `dokter` atau `tetesan`. Kosong: tetesan bicara di `tetes`, `resap`, `ha`, `air`, `ikat`; dokter di sisanya |
| `sikap` | adegan, tidak wajib | `buka`, `tunjuk`, `tanya`, `jari`, `lambai`, `santai`. Kosong: dipilih dari kalimatnya |
| `baca` | adegan, tidak wajib | cara baca bila ada kata yang salah ucap. HA, PDRN, angka, dan satuan sudah benar sendiri |
| `laju` | paling atas, tidak wajib | 0.8 sampai 1.3; 1 = laju yang diminta pemilik |

   - Satu adegan satu kalimat, **6 sampai 11 kata**. Panjang adegan mengikuti kalimatnya. Kalau terlalu panjang, alat menolak dan menyebut jumlah kata yang muat.
   - `judul` hanya untuk hook di adegan pertama, paling banyak 5 kata. Adegan lain sudah punya teks berjalan.
   - Tanpa maskot pun `ucap` boleh dipakai: suaranya narator, teksnya di tengah.
   - Contoh: `maskot-kolagen.json` (dokter), `maskot-serum.json` (tetesan), `maskot-kusam.json` (keduanya).
5. Narasi (bila pemilik mengirim rekaman, tanpa maskot): tambahkan `"suara": "berkas.m4a"`, letaknya relatif terhadap JSON. Musik otomatis mengecil saat ada suara. Panjang video tidak mengikuti suara, jadi pastikan rekamannya tidak lebih panjang.

Contoh cerita siap pakai: `kulit-3d.json` (HA), `3d-kolagen.json`, `3d-pori.json`, `3d-pigmen.json`, `3d-injeksi.json`, `3d-serum.json`. Adegan `tetes`, `resap`, `ikat` dipakai berurutan karena gambarnya bersambung. Adegan `injeksi` hanya untuk materi edukasi tenaga medis, bukan ajakan ke pasien, dan wajib dicek dokter partner.

Kalau alat menulis BATAL atau GAGAL, perbaiki yang disebut lalu ulangi. Jangan mengirim berkas yang belum diberi tanda ✓. Adegan di luar tabel belum ada: katakan terus terang, jangan berjanji.

## Gaya manusia AI
Contoh: `skenario/manusia-skin-booster.json` (suntik) dan `skenario/manusia-otot-dahi.json` (otot). Isi `"maskot": "tanpa"`, dan `"sasaran": "umum"` bila untuk pembaca umum.

| pakai | isi | tanda |
|---|---|---|
| jarum | wajah, jarum menyentuh pipi (hanya di awal) | |
| muka | wajah, kamera maju ke pipi (hanya di awal, untuk topik tanpa suntikan) | |
| suntik | jarum di dermis, cairan dilepas | JARUM, CAIRAN |
| molekul | hyaluronic acid mengikat air | HA |
| serat | serat kolagen tumbuh | SERAT |
| otot-dahi, otot-mata | otot menyala saat alis naik dan mata berkedip | DAHI, MATA |
| klip | potongan klip Flow lain, dengan `"klip": "nama"` dan `"potong": [0, 3]` | |
| akhir | kembali ke wajah, nama Koreal (hanya di akhir) | |

- **Foto produk asli:** adegan `produk` dengan `"produk": "curenex-vial"` atau 2 sampai 3 nama dalam `[ ]`, di gaya manusia maupun animasi. Lihat namanya: `node alat/produk.mjs KATA`. Wajib `"sasaran": "klinik"`; foto bermerek ditolak untuk umum dan iklan. Contoh: `skenario/produk-skin-booster.json`.
- Adegan animasi (`lapisan`, `epidermis`, `dermis`, `pori`, `pigmen`, dan lainnya) boleh dicampur di tengah; perpindahannya otomatis cepat.
- Urutan yang disukai: wajah 2 detik, 3 sampai 4 adegan di dalam kulit, wajah penutup. Total 15 sampai 21 detik.
- Wajah dipilih lewat `"klip": "nama"` di `jarum`, `muka`, dan `akhir`. Pakai wajah yang sama di awal dan akhir.
- Tulisan "Hanya oleh tenaga medis terlatih" muncul sendiri di cerita jarum. Jangan dihapus.

### Membuat wajah baru
Tombol buat di Flow ditekan pemilik. Google menolak bila ditekan otomatis, dan itu tidak boleh diakali.
1. Kirim ke pemilik: buka Google Flow, pilih **Video**, **Veo 3.1 - Lite**, **9:16**, **x1**, dan pastikan tertulis 10 kredit. Lalu kirim prompt ini di pesan terpisah supaya mudah disalin:
   `One continuous shot, static camera. Front-facing close portrait of an adult Korean woman in her late twenties, hair tied back, bare clean skin, plain white top, bright modern clinic behind her, softly blurred. She looks calmly into the camera and barely moves. Photorealistic, soft daylight. No hands, no objects, no text, no speech, no music.`
   Untuk ekspresi lain, ganti kalimat ketiga. **Satu klip satu gerakan**; dua gerakan pernah memunculkan tangan dan bentuk aneh.
2. Pemilik mengunduh 720p dan mengirim videonya ke Telegram.
3. `node alat/klip.mjs lihat VIDEO hasil/draf/lihat.jpg`, lalu buka gambarnya. Tolak bila ada tangan, wajah berubah, atau tulisan. Baca letak tengah pipi dari kotak garisnya (tiap kotak 0.1, dihitung dari kiri atas).
4. `node alat/klip.mjs tambah VIDEO nama --pipi 0.35,0.50`. Klip gerakan lain: `--bebas`.
5. `node alat/jatah.mjs pakai veo 1`. Bila angka di Flow berbeda: `node alat/jatah.mjs atur 30 20.44`.
6. Uji: `node alat/video3d.mjs skenario/NAMA.json hasil/draf/cek.jpg 0,1,2`. Jarum harus berhenti di pipi, bukan di hidung atau rambut.

## Aturan tetap
- 1080x1920, 24 atau 30 fps, 20 sampai 30 detik, boleh lebih bila ceritanya perlu. Teks utama di sepertiga atas, kosongkan bagian bawah untuk caption Instagram.
- Jangan menulis "Ilustrasi edukasi, bukan hasil pemakaian" di layar; pemilik memintanya dihapus untuk produksi (31 Des 2026). Keterangan "*suara AI" tetap ada, kecil di kiri bawah (pemilik, 1 Jan 2027), karena lisensi suaranya mewajibkan; terpasang otomatis. Jangan perlihatkan sebelum/sesudah, dan jangan sebut nama produk pada animasi kulit.
- Tokoh, cerita, dan kalimat harus asli. Video referensi hanya ditiru formatnya.

## Format pixel
1. **Detik 0 sampai 3:** satu pertanyaan besar, dua baris, langsung terbaca tanpa suara.
2. **Langkah bernomor** (1/4, 2/4, dan seterusnya): satu judul besar dan satu kalimat pendek per langkah.
3. **Satu angka yang berubah** di pojok (contoh: kedalaman kulit) agar penonton menunggu langkah berikutnya.
4. **Perubahan gambar jelas** di setiap langkah, dengan bunyi yang pas dengan gerakannya.
5. **Penutup:** satu ajakan, lalu nama Koreal.

## Langkah kerja pixel
1. Tulis naskah, tunggu persetujuan pemilik.
2. Isi JSON, contoh `skenario/animasi-kulit.json`, lalu:
   `node alat/animasi-kulit.mjs skenario/animasi-kulit.json hasil/draf/lapisan-kulit.mp4`
   Gayanya pixel detail tinggi: kanvas 360x640 dengan cahaya dan tekstur per piksel, dibesarkan 3x menjadi 1080x1920. Render sekitar setengah menit, hasil sekitar 30 MB.
3. Lihat beberapa frame dulu, sebelum render penuh, dengan menambahkan detik di akhir:
   `node alat/animasi-kulit.mjs skenario/animasi-kulit.json hasil/draf/cek.png 1.6,5.5,9,12.5,16.3,20`
   Tes: apakah semua teks terbaca di layar HP?
4. Kirim preview. Revisi **satu hal per putaran**, yang lain tidak diubah.
5. Catat masukan pemilik di `pengetahuan/pelajaran-konten.md`, supaya video berikutnya mulai dari kualitas terakhir.

## Masukan pemilik
- 30 Des 2026: video pixel harus detail tinggi, resolusi tinggi, dan warnanya bagus. Gaya kotak besar yang lama tidak dipakai lagi. Contoh patokan: `hasil/draf/lapisan-kulit-hd.mp4`.
- 30 Des 2026: animasi harus bercerita lewat gambar, bukan lewat teks penjelasan. Judul pendek dan label penunjuk saja.
- 30 Des 2026: gaya acuan adalah 3D medis yang halus (potongan kulit, sel, pembuluh darah). Dibuka dengan orangnya dulu, lalu kamera masuk ke dalam wajah.
- 30 Des 2026: tokohnya perempuan Korea: rambut panjang belah tengah, wajah kecil, kulit cerah, bibir gradasi pink. Acuan hanya untuk gaya, jangan meniru wajah orang tertentu.
- 30 Des 2026: orang, kulit, dan gerakan mengoleskan produk dibuat di Blender. Proses produknya (cairan, molekul, sudut kamera, peralihan, gerak lambat) dibuat di Three.js. Warna boleh diubah belakangan; yang utama aset, kamera, dan gerakannya.
- 30 Des 2026: penutup cukup nama Koreal. Ajakan "kenali bahannya, cek komposisi dan izin edar" tidak dipakai lagi. Pesan keamanan (tenaga medis, konsultasi dokter) tetap ada pada cerita injeksi, pori, dan flek.
- 30 Des 2026: semua video memakai watermark Koreal @koreal02 (otomatis dari `video3d.mjs`).
- 1 Jan 2027: watermark dan logo selalu di titik yang sama, kiri atas, di setiap video. Tulisan penting berada di dalam batas aman TikTok dan Reels (`pengetahuan/tata-letak.json`), termasuk "Hanya oleh tenaga medis terlatih".
