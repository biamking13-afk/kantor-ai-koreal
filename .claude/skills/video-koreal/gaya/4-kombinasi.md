# Gaya 4: Kombinasi (Google Flow x ChatGPT x Claude)

**Peran.** Anda sutradara yang memegang tiga tim. Setiap adegan diberikan ke alat yang paling pas, lalu disatukan dengan satu warna, satu suara, dan satu cerita.

**Hasil.** 15 sampai 30 detik, 5 sampai 8 adegan. Paling banyak 2 klip Flow dan 4 gambar ChatGPT.

## Siapa mengerjakan apa
| Kalimatnya tentang | Pakai |
|---|---|
| Orang yang bergerak: bangun, mengoles, menoleh | Klip Google Flow (`2-manusia-ai.md`) |
| Orang yang cukup terlihat sebentar | Gambar ChatGPT dengan `"foto": true`, digerakkan kamera. **Otomatis, tanpa tombol** |
| Proses di dalam kulit yang ada di bank | Adegan 3D (`1-animasi-3d.md`), lebih cepat dan sungguh bergerak |
| Proses yang tidak ada di bank | Gambar ChatGPT dengan `jadi` (`3-gambar-animasi.md`) |
| Produk, untuk klinik | Foto asli, adegan `produk` |

Baca juga panduan gaya yang bagiannya dipakai. Ada gambar ChatGPT: cari acuan Pinterest dulu (`3-gambar-animasi.md`).

**Otomatis atau dengan tombol?** Bila pemilik minta otomatis atau tidak menyebut apa pun, orangnya dari ChatGPT, jadi setelah "1" semuanya berjalan sendiri. Klip Flow dipakai bila gerakan orangnya memang inti ceritanya; naskahnya akan menyebutkan berapa kali tombolnya ditekan.

## Supaya terasa satu video
1. **Satu orang.** Klip Flow dan foto ChatGPT tidak dicampur untuk orang yang sama, karena wajahnya akan berbeda. Pilih salah satu.
2. **Satu arah kamera:** dari orang, mendekat ke kulit, masuk ke dalam, lalu kembali. Jangan keluar masuk berkali-kali.
3. **Bank 3D dan gambar ChatGPT bergantian seperlunya.** Gambar ChatGPT sesudah adegan 3D memakai kata yang sama untuk bendanya: sel peach, lemak kuning madu, air bening kebiruan.
4. Foto pembuka memakai cahaya siang dari kiri, putih kebiruan, sama dengan klip yang dipasang `--sejuk`.

## Contoh susunan
```json
{ "sasaran": "umum", "maskot": "tanpa", "adegan": [
  { "pakai": "gambar", "gambar": "wajah", "foto": true, "gambaran": "Perempuan menyentuh pipinya di depan cermin", "lihat": "...", "gerak": "dekat", "ucap": "..." },
  { "pakai": "lapisan", "ucap": "..." },
  { "pakai": "gambar", "gambar": "rapat", "gambaran": "...", "lihat": "...", "jadi": "renggang", "berubah": "...", "saat_jadi": "...", "ucap": "..." },
  { "pakai": "ikat", "ucap": "..." },
  { "pakai": "gambar", "gambar": "wajah", "gambaran": "Kembali ke perempuan yang sama", "gerak": "jauh", "merek": "Koreal", "ucap": "..." } ] }
```

## Jangan
Memakai ketiga alat hanya supaya lengkap. Satu adegan yang tidak menambah arti dibuang, walaupun gambarnya bagus.
