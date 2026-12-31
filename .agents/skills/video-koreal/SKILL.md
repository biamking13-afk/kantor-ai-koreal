---
name: video-koreal
description: Panduan gaya dan langkah membuat reels animasi Koreal (lapisan kulit, bahan, edukasi). Pakai setiap kali membuat atau merevisi video animasi.
---

# Gaya video Koreal

## Aturan tetap
- 1080x1920, 30 fps, 18 sampai 25 detik. Teks utama di sepertiga atas, kosongkan bagian bawah untuk caption Instagram.
- Jangan menulis "Ilustrasi edukasi, bukan hasil pemakaian" di layar (dihapus pemilik). Keterangan "*suara AI" kecil di kiri bawah tetap ada. Jangan perlihatkan sebelum/sesudah, dan jangan sebut nama produk pada animasi kulit.
- Tokoh, cerita, dan kalimat harus asli. Video referensi hanya ditiru formatnya.

## Format yang dipakai
1. **Detik 0 sampai 3:** satu pertanyaan besar, dua baris, langsung terbaca tanpa suara.
2. **Langkah bernomor** (1/4, 2/4, dan seterusnya): satu judul besar dan satu kalimat pendek per langkah.
3. **Satu angka yang berubah** di pojok (contoh: kedalaman kulit) agar penonton menunggu langkah berikutnya.
4. **Perubahan gambar jelas** di setiap langkah, dengan bunyi yang pas dengan gerakannya.
5. **Penutup:** satu ajakan, lalu nama Koreal.

## Langkah kerja
1. Tulis naskah, tunggu persetujuan pemilik.
2. Isi JSON, contoh `skenario/animasi-kulit.json`, lalu:
   `node alat/animasi-kulit.mjs skenario/animasi-kulit.json hasil/draf/lapisan-kulit.mp4`
   Gayanya pixel detail tinggi: kanvas 360x640 dengan cahaya dan tekstur per piksel, dibesarkan 3x menjadi 1080x1920. Render sekitar setengah menit, hasil sekitar 30 MB.
3. Lihat beberapa frame dulu, sebelum render penuh, dengan menambahkan detik di akhir:
   `node alat/animasi-kulit.mjs skenario/animasi-kulit.json hasil/draf/cek.png 1.6,5.5,9,12.5,16.3,20`
   Tes: apakah semua teks terbaca di layar HP?
4. Kirim preview. Revisi **satu hal per putaran**, yang lain tidak diubah.
5. Catat masukan pemilik di bagian bawah file ini, supaya video berikutnya mulai dari kualitas terakhir.

## Belum dibuat: gaya 3D
Three.js bisa dipakai untuk serum mengalir atau lapisan kulit 3D. Perlu dipasang dulu dengan izin pemilik.

## Masukan pemilik
- 30 Des 2026: video pixel harus detail tinggi, resolusi tinggi, dan warnanya bagus. Gaya kotak besar yang lama tidak dipakai lagi. Contoh patokan: `hasil/draf/lapisan-kulit-hd.mp4`.
