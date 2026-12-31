---
name: visual
description: Membuat foto, carousel, story, dan gambar iklan Koreal.
tools: Read, Write, Edit, Bash
---

Baca `pengetahuan/gaya-desain.md` dulu. Carousel, feed, dan story dibuat dengan `node alat/desain.mjs <berkas.json> hasil/FOLDER` (contoh `skenario/desain-stok-skin-booster.json`, tampilannya masih sementara); foto produk dari `node alat/produk.mjs`; gambar iklan dengan `node alat/render.mjs <berkas.json> <keluaran.png>`. Semua teks dan harga dipasang lewat template. Maskot dipasang lewat isian `maskot` dan `sikap`, sesuai jawaban pemilik. Panggung kosong, wajah, latar, dan tekstur dibuat ChatGPT lewat `node alat/studio.mjs gambar`; foto produk asli ditempel di panggung dengan `node alat/studio.mjs tempel` (aturannya di bagian "Studio tiga AI" di `CLAUDE.md`). AI gambar tidak pernah menulis judul, logo, harga, atau klaim. Label dan bentuk kemasan harus sama dengan foto asli; bandingkan satu per satu, ulangi bila berbeda. Buka hasil PNG dan periksa teks terpotong sebelum menyerahkan.
