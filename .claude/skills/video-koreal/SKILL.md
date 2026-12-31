---
name: video-koreal
description: Panduan gaya dan langkah membuat reels animasi Koreal (lapisan kulit, bahan, edukasi). Pakai setiap kali membuat atau merevisi video animasi.
---

# Gaya video Koreal

## Pilih gaya
- **3D (utama):** `alat/video3d.mjs`. Dipakai kecuali pemilik minta pixel. Jadi dalam 2 sampai 3 menit karena adegannya sudah dirender.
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

## Aturan tetap
- 1080x1920, 24 atau 30 fps, 20 sampai 30 detik, boleh lebih bila ceritanya perlu. Teks utama di sepertiga atas, kosongkan bagian bawah untuk caption Instagram.
- Jangan menulis "Ilustrasi edukasi, bukan hasil pemakaian" di layar; pemilik memintanya dihapus untuk produksi (31 Des 2026). Tanda "Suara AI" tetap wajib karena lisensinya. Jangan perlihatkan sebelum/sesudah, dan jangan sebut nama produk pada animasi kulit.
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
- 30 Des 2026: semua video memakai watermark KOREAL @koreal02 (otomatis dari `video3d.mjs`).
