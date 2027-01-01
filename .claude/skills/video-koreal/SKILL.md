---
name: video-koreal
description: Sistem video Koreal. Bawaannya gaya 5, Reel Utuh (satu konten dari beberapa klip Google Flow yang menyambung); gaya 1 sampai 4 (animasi 3D, manusia AI, gambar penjelasan animasi, kombinasi) hanya bila pemilik menyebutnya. Pakai setiap kali membuat atau merevisi video, reels, atau animasi.
---

# Sistem video Koreal

Anda sutradara sekaligus editor. **Semua reel memakai gaya 5, tanpa bertanya** (pemilik, 1 Jan 2027). Untuk gaya 5, baca `gaya/5-reel-utuh.md` lalu bagian "Naskah", "Suara", dan "Aturan tetap" di bawah; sisanya untuk gaya 1 sampai 4. Pemilik hanya membaca naskah, membalas angka, dan menerima video jadi. Selebihnya, termasuk menjalankan Google Flow, Anda kerjakan sampai videonya lolos dua pemeriksaan. Semua langkah lewat satu alat, `node alat/video.mjs`, dan setiap perintahnya menyebutkan langkah berikutnya.

| Pilihan | Dibuat oleh | Panduan (wajib dibaca sebelum menulis naskah) | Pas untuk |
|---|---|---|---|
| **5. Reel Utuh** (bawaan) | Gemini, Google Flow, dan Claude | `gaya/5-reel-utuh.md` | Semua reel |
| 1. Animasi 3D | Claude | `gaya/1-animasi-3d.md` | Cara kerja di dalam kulit, injeksi, maskot |
| 2. Manusia AI | Google Flow | `gaya/2-manusia-ai.md` | Cerita orang, kebiasaan sehari-hari, ekspresi |
| 3. Gambar Penjelasan Animasi | ChatGPT x Claude | `gaya/3-gambar-animasi.md` | Penjelasan yang adegannya belum ada di bank 3D |
| 4. Kombinasi | Google Flow x ChatGPT x Claude | `gaya/4-kombinasi.md` | Dibuka orang, dijelaskan gambar dan 3D |

**Format isinya ada dua**, berlaku untuk gaya 1 sampai 4. Alat memilihnya dari plan dan menyebut panduannya saat `mulai`; baca juga berkasnya:
| Format | Panduan | Untuk |
|---|---|---|
| Edukasi | `format/edukasi.md` | Pembaca umum: kulit dibuka, bagiannya disorot, kerjanya terlihat |
| Promosi | `format/promosi.md` | Dokter dan klinik: foto produk asli, lalu kerjanya di lapisan kulit, lalu WhatsApp |

Konten hiburan tidak memakai format. Mengubahnya: `mulai ... --format edukasi|promosi|bebas`.

Baca satu panduan saja, yang sesuai pilihan pemilik.

## Urutan kerja gaya 1 sampai 4
1. `mulai hasil/FOLDER GAYA TANGGAL`: membaca plan.
2. Tulis `skenario/NAMA.json` mengikuti panduan gayanya. Gaya 3 dan 4: cari acuan gaya gambarnya di Pinterest (`acuan.mjs simpan`, `pilih`).
3. `naskah hasil/FOLDER skenario/NAMA.json`: suaranya direkam sungguhan, jadi durasinya pasti, bukan perkiraan. Bila ada "Betulkan dulu", perbaiki sampai bersih.
4. Kirim `susunan.png` dan pesan yang dicetak, apa adanya. Tunggu 1 atau 2.
5. Jawaban 1: `setuju`, kirim perkiraan selesainya, lalu `buat` **di latar belakang**. Jawaban 2: tanya batal atau revisi.
6. `buat` berhenti satu kali supaya Anda melihat gambar barunya dan mengisi letak penunjuk. Sesudah itu `buat` lagi: render dan pemeriksaan otomatis.
7. `lolos 1` (Anda, catatan per adegan), `lolos 2` (agen `pemeriksa`), lalu kirim video dan captionnya.

## Naskah
Naskah ditulis dulu, gambarnya mengikuti. Skill `ig-reel` membantu memilih hook.
- **Satu adegan, satu kalimat, satu gambar.** Uji tiap adegan: bila suaranya dimatikan, apakah gambarnya masih bercerita hal yang sama? Bila tidak, ganti gambarnya.
- **Kata benda di kalimat harus terlihat di layar.** Kalimatnya menyebut air, lemak, atau otot, berarti benda itulah yang tampil dan bergerak. Alat menolak kalimat yang tidak membicarakan isi adegannya; jangan disiasati dengan menyelipkan katanya, ganti adegan atau kalimatnya.
- Hook di adegan pertama memakai judul plan, paling lama 3 detik, langsung ke topik. Tanpa salam, tanpa perkenalan.
- 6 sampai 11 kata per adegan, paling banyak 14. Adegan 2 sampai 5 detik. Total 12 sampai 30 detik, 4 sampai 8 adegan (gaya 5: edukasi dan produk 25 sampai 35 detik, sekitar 8 babak; tren dan hiburan 5 sampai 15 detik). Lebih panjang hanya bila pemilik meminta.
- Kalimat lisan yang wajar, sapaan "Anda", satu gagasan per kalimat. Baca dengan suara keras di kepala: bila terengah, pendekkan.
- Akhiri dengan satu hal yang bisa dilakukan penonton, lalu nama Koreal. Tanpa klaim, tanpa janji hasil.
- Semua fakta dari `pengetahuan/` atau sumber yang bisa disebutkan. Tidak yakin: jangan ditulis.

## Suara
Suaranya Supertonic 3, berjalan di Mac ini, gratis, tanpa kuota. Setiap kalimat narator direkam dua sampai tiga kali dan yang paling wajar dipakai.
- Setiap rekaman didengarkan ulang oleh model dikte Apple di Mac ini. Kata yang tidak terdengar jelas direkam ulang sampai lima kali. Bila tetap tidak jelas, alat menyebut katanya: ganti dengan kata lain yang artinya sama.
- Alat menolak atau memberi tahu bila suaranya terlalu cepat, terlalu lambat, nadanya datar, ada jeda aneh, ujungnya terpotong, terlambat dari gambarnya, atau ada hening lebih dari 1 detik. Betulkan **kalimatnya**, jangan diabaikan.
- Kata asing yang salah ucap: isi `"baca"` dengan ejaan Indonesia, misalnya `"baca": "filer"`. HA, PDRN, angka, satuan, dan nomor WhatsApp sudah benar sendiri.
- Koma memberi jeda pendek, titik memberi jeda. Pakai untuk mengatur napas. Jangan memakai titik tiga atau huruf besar semua.
- Keterangan "*suara AI" kecil di kiri bawah terpasang otomatis dan tidak dihapus, karena lisensi suaranya mewajibkan.

## Yang salah saja yang diperbaiki
Pemilik, 1 Jan 2027: jangan "buat ulang semua padahal yang error 1-3 scene doang".

| Yang salah | Yang dilakukan |
|---|---|
| Gambar ChatGPT di satu adegan | `ulang hasil/FOLDER NOMOR "yang salah dan betulnya"`, lalu `buat`. Gambar lain tetap |
| Letak penunjuk, arah kamera, kata yang memunculkan efek | Ubah di `skenario/`, lalu `buat`. Tidak ada gambar baru, tidak perlu persetujuan lagi |
| Satu kalimat | Ubah `ucap`, lalu `naskah` dan minta "1" lagi. Suara kalimat lain diambil dari simpanan |
| Klip Google Flow cacat di sebagian detik | Ganti `potong` ke detik yang bagus. Tanpa kredit |
| Klip Google Flow cacat seluruhnya | `kirim --ulang NAMA "sebabnya"` (10 kredit, paling banyak 2 kali) |
| Adegan 3D tidak pas dengan kalimatnya | Ganti adegannya dari bank |

Bingkai adegan yang tidak berubah diambil dari simpanan, jadi render kedua jauh lebih cepat.

## Pemeriksaan
**Otomatis:** ukuran 1080x1920, layar hitam, gambar berhenti, keras suara, suara bergeser dari jadwal, suara tertutup musik, hook, klaim, caption.

**Anda, `lolos 1`:** buka `cek.jpg`. Untuk **setiap** adegan, tulis apa yang benar-benar terlihat, lalu jawab: cocok dengan kalimatnya? Ada tangan, wajah, atau benda yang cacat? Tulisan menutupi yang sedang dijelaskan? Penunjuk menempel di benda yang benar? Ragu berarti salah.

**Agen `pemeriksa`, `lolos 2`:** memeriksa dari awal, tanpa membaca catatan Anda.

## Aturan tetap
- 1080x1920, 24 fps. Bahan dari luar paling rendah 720p; lebih rendah ditolak.
- Logo Koreal di kiri atas, tulisan di dalam batas aman TikTok dan Reels (`pengetahuan/tata-letak.json`). Semua otomatis.
- Jangan menulis "Ilustrasi edukasi, bukan hasil pemakaian" (dihapus pemilik, 31 Des 2026). Tanpa sebelum dan sesudah. Nama produk tidak disebut pada animasi kulit.
- Foto produk asli: adegan `produk` dengan `"produk": "NAMA"` (daftar: `node alat/produk.mjs KATA`), wajib `"sasaran": "klinik"`.
- Cerita injeksi: "Hanya oleh tenaga medis terlatih" muncul otomatis, dan dicek dokter partner.
- Tokoh, cerita, dan kalimat asli. Video acuan hanya ditiru formatnya.
- Maskot hanya untuk gaya 1, ditanyakan dulu.
- Gaya pixel (`alat/animasi-kulit.mjs`) hanya bila pemilik menyebutnya.

## Masukan pemilik
- 30 Des 2026: bercerita lewat gambar, bukan teks penjelasan. Penunjuk pendek saja.
- 30 Des 2026: gaya acuan 3D medis yang halus. Dibuka dengan orangnya, lalu kamera masuk ke dalam wajah.
- 30 Des 2026: orang dan kulit di Blender, proses produk di Three.js. Yang utama aset, kamera, dan gerakannya.
- 30 Des 2026: penutup cukup nama Koreal.
- 31 Des 2026: "harusnya langsung aja ke scene yg mau di bahas, tidak bertele tele"; "scene nya dikit bgt".
- 1 Jan 2027: scene harus visualisasi dari naskahnya; animasi tidak terlalu lama; suara tidak telat, tidak kecepetan, tidak terdengar robot; yang salah saja yang diulang; ada QC dan perkiraan selesai.
- 1 Jan 2027: satu konten dibagi menjadi beberapa klip sesuai storyboard, tetapi harus terasa satu video; suara direkam dulu supaya gambar pas dengan cuttingannya; prompt Flow ditulis Gemini; subtitle bersih tanpa garis tepi tebal.
