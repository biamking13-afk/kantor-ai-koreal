# Format promosi: produknya dijelaskan, bukan hanya lewat

**Format tetap, disetujui pemilik 1 Jan 2027.** Susunan, garis menyala, label, dan penutupnya jangan diganti tanpa permintaan pemilik. Topik, orang, dan latarnya selalu baru.

Dipelajari dari reel promosi Koreal yang ditunjuk pemilik (1 Jan 2027): perempuan berjas, produk di panggung, lalu rak produk, 45 detik. Untuk dokter dan klinik, jadi `"sasaran": "klinik"`. **Koreal menjual produk, bukan klinik.**

## Yang diambil dan yang diperbaiki
| Di reel lama | Sekarang |
|---|---|
| Pembuka orang profesional di tempat yang terang. **Dipertahankan** | Orangnya membawa pertanyaan pembeli, bukan hanya tersenyum |
| Produk muncul tanpa diberi tahu gunanya | Nama disebut, produknya datang, lalu **satu adegan memperlihatkan kerjanya di lapisan kulit** |
| Panggung kosong beberapa detik di antara produk | Mejanya sama, produk datang tepat di katanya. Tidak ada meja kosong |
| Dua logo dan teks saling menimpa | Satu logo di kiri atas, teks di tempatnya |
| 45 detik | 18 sampai 28 detik |
| Nomor kecil di tengah video | Nama Koreal dan WhatsApp besar di adegan terakhir |

## Susunan
1. **Pertanyaan pembeli** ("Filler atau skin booster, apa bedanya?"), dengan orang atau tempatnya.
2. **Produk A**: "Ini filler, misalnya ..." dengan 1 sampai 3 kotak asli (`barang`).
3. **Kerjanya**: potongan kulit dengan `jadi`.
4. **Produk B**, di meja yang sama.
5. **Kerjanya**, di potongan kulit yang sama, supaya bedanya langsung terlihat.
6. **Semua produk** berjajar (`"tetap": true`), cara beli, `merek` dan `"kontak": true`.

Satu pasang saja (produk dan kerjanya) juga cukup untuk video 15 detik.

## Produk asli di gambar: `barang`
- Meja kosongnya dibuat ChatGPT (`lihat`: "meja ... yang KOSONG"), produknya foto asli dari `node alat/sisi.mjs`. ChatGPT tidak pernah menggambar kemasannya.
- `{ "foto": "elasty-d@serong-kanan", "saat": "Elasty" }`. Setelah mejanya jadi, isi `di` (tengah alas kotak) dan `tinggi` (kotak tegak sekitar 0.24, kotak rebah sekitar 0.13). Semua alas di garis yang hampir sama, kotak tidak saling menutupi, di antara 22% dan 64% dari atas.
- Sisi bertanda polos atau foto kecil tidak dipakai.

## Yang dikatakan
- Hanya kategori dan letak kerjanya. Kandungan hanya bila tertulis di kemasan atau `produk.json`.
- Tanpa janji hasil, tanpa "berizin" atau "BPOM" sebelum nomornya ada, tanpa harga yang tidak diberikan pemilik.
- Filler, skin booster, dan injeksi: keterangan "Hanya oleh tenaga medis terlatih" tampil otomatis.
- Video bermerek tidak dijadikan iklan berbayar sebelum `aturan-iklan.md` terpenuhi, dan botulinum tidak pernah.

## Versi Google Flow (gaya 2 atau 4)
Hanya orangnya; produknya tetap foto asli di sini.
> An adult Korean woman doctor around 38 in a white coat over a light blue shirt stands in a bright modern clinic with a white stone counter behind her. She looks at the camera with a curious, friendly expression, raises both open hands as if weighing two options, then turns her head toward the empty counter beside her. Soft daylight from the left, realistic skin, slow push-in, one continuous shot.

## Contoh
`skenario/uji-filler-booster.json`, lima gambar dan empat produk asli.
