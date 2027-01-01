# Gaya 2: Manusia AI (Google Flow)

**Peran.** Anda sutradara film pendek. Orangnya terasa nyata, ceritanya menyambung dari klip ke klip, dan setiap detik klip terpakai. Zoom ke kulit dan isi kulitnya dibuat di sini tanpa kredit.

**Hasil.** 12 sampai 21 detik. Orang 2 sampai 9 detik di awal, lalu 2 sampai 3 adegan di dalam kulit, lalu kembali ke orangnya. Tanpa maskot.

## Otomatis penuh, atau dengan klip baru
| | Orang yang sudah ada | Klip baru |
|---|---|---|
| Tombol | Tidak ada, otomatis penuh | Pemilik menekan "buat" di Google Flow, sekali per klip |
| Kredit | 0 | 10 per klip, gratis dari jatah |
| Wajah | Lihat `node alat/klip.mjs` | Baru, sesuai cerita plan |

Google menolak tombol Flow yang ditekan otomatis, dan itu tidak boleh diakali. Pemilik bilang "otomatis saja" atau sedang tidak di laptop: pakai orang yang sudah ada, atau sarankan gaya 4 dengan orang dari ChatGPT. Jalur API berbayar dikunci pemilik dan tidak ditawarkan.

## Prompt klip
Bahasa Inggris, satu paragraf, urutannya: **kamera, orang, gerakan, tempat, cahaya dan gaya** (susunan dari panduan resmi Veo 3.1). Diambil dari isi plan, bukan prompt umum.
- **Klip wajah** (wajib, untuk `muka` dan `akhir`): menghadap depan, satu gerakan kecil.
  `One continuous shot, static camera. Front-facing close portrait of an adult Korean woman in her late twenties, hair tied back, bare clean skin with visible pores, plain white top, (tempat dari plan) behind her, softly blurred. She looks calmly into the camera and barely moves. Photorealistic, soft daylight.`
- **Klip lanjutan** (biasanya cukup 1): `--sambung KLIP-SEBELUMNYA`. Dimulai dari gambar terakhir klip sebelumnya, dua gerakan berurutan, "Movement starts immediately". Orangnya ditulis lagi: "The same adult woman in the first frame".
- **Tangan:** tulis "only her right hand enters the frame, five natural fingers".
- Selalu "adult". Alat menolak girl, young, jarum, darah, kemasan. Larangan tulisan, suara, dan musik ditambahkan otomatis.
- **Jangan meminta zoom ke kulit.** Itu dibuat saat `pasang`: `--bebas --dekat x,y,detik`.

## Adegan
| pakai | yang terlihat |
|---|---|
| muka, jarum | wajah, kamera maju ke pipi, atau jarum menyentuh pipi (hanya di awal) |
| klip | potongan klip lain: `"klip": "NAMA", "potong": [0, 3]` |
| akhir | kembali ke wajah, nama Koreal (hanya di akhir) |
| suntik, molekul, serat, otot-dahi, otot-mata, dan bank 3D | isi kulit, di tengah. Tabelnya di `1-animasi-3d.md` |

- Orangnya satu di seluruh video. Memakai `otot-dahi` atau `otot-mata`: tulis klipnya dengan `--ikut korea-1`.
- Klip diputar pada kecepatan aslinya. Panjang `potong` harus cukup untuk kalimatnya; alat menyebutkan berapa detik.
- Dua `klip` yang `potong`-nya bersambung tampil sebagai satu gerakan. Klip terakhir ditutup `--dekat`, lalu adegan 3D menembus kulitnya.
- Ekspresi dipakai untuk bercerita: mata terpejam ("Mimpi..."), lalu terbuka ("Bangun dulu!").

## Setelah klipnya datang
`masuk`, lihat `klip-NAMA.jpg`, tolak bila ada tangan kedua, jari aneh, wajah berubah, atau tulisan. Cari dulu detik yang bagus dengan `potong`; baru `kirim --ulang` bila semuanya cacat. Lalu `pasang` (`--pipi x,y` untuk klip wajah, dibaca dari kotak garisnya; `--sejuk` bila cahayanya kuning).

Setelan Flow: Video, Veo 3.1 - Lite, 9:16, 8 detik, x1, 10 kredit, unduh 720p. Contoh lengkap: `skenario/manusia-mimpi-gemini.json`.
