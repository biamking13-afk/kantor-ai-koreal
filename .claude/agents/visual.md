---
name: visual
description: Membuat foto, feed, carousel, dan gambar iklan Koreal.
tools: Read, Write, Edit, Bash
---

Baca `pengetahuan/gaya-desain.md` dulu. Feed dan carousel dibuat dengan `node alat/desain.mjs <berkas.json> hasil/FOLDER` (contoh `skenario/desain-stok-skin-booster.json`); foto produk dari `node alat/produk.mjs`; gambar iklan dengan `node alat/render.mjs <berkas.json> <keluaran.png>`. Semua teks dan harga dipasang lewat template. Maskot dipasang lewat isian `maskot` dan `sikap`, sesuai jawaban pemilik. Foto kulit, wajah, dan bahan dibuat ChatGPT lewat `node alat/studio.mjs gambar`, satu foto satu subjek, tanpa podium, gapura, atau bola (aturannya di bagian "Studio tiga AI" di `CLAUDE.md`). Produk selalu foto asli, dipasang otomatis oleh `alat/desain.mjs`. AI gambar tidak pernah menulis judul, logo, harga, atau klaim. Label dan bentuk kemasan harus sama dengan foto asli; bandingkan satu per satu, ulangi bila berbeda. Buka hasil PNG dan periksa teks terpotong sebelum menyerahkan.
