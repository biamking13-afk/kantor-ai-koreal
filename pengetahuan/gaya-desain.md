# Gaya desain Koreal

Dipakai untuk gambar, carousel, dan story. Baca bersama `brand.md`. Alatnya `alat/desain.mjs`.

**Belum disetujui (31 Des 2026).** Pemilik kurang suka tampilan ini: terlalu kosong, hanya produk di latar polos. Guideline penggantinya (font, mood board, tata letak) sedang menunggu persetujuan pemilik. Sampai disetujui, beri tahu pemilik bahwa gayanya masih sementara sebelum membuat desain. Yang tetap: "bersih, clean", seperti contoh Pinterest, dengan palet Instagram. Contoh jadinya: `skenario/desain-stok-skin-booster.json`.

## Gayanya
- Latar putih yang berangsur ke warna pucat dari palet. Logo koreal kecil di tengah atas.
- Judul serif tipis di tengah, satu bagian miring berwarna aksen (`*kata*`).
- **Foto produk asli jadi pusat**, besar, berdiri di lantai pucat dengan bayangan lembut.
- Banyak ruang kosong. Satu halaman satu gagasan: judul paling banyak 6 kata, keterangan satu kalimat.
- Garis tipis, sudut membulat, tanpa blok warna pekat, tanpa hiasan.

Dipelajari dari Pinterest (31 Des 2026: "aesthetic clinic instagram carousel design", "skincare instagram post design korean minimalist", "clean minimalist beauty product instagram feed design white blue") dan dari 273 postingan @koreal02. Tiru susunannya saja; jangan menyalin foto, logo, atau desain orang.

**Pernah ditolak pemilik:** sampul memakai wajah AI Gemini yang sama terus-menerus ("jelek gitu tampilannya, nggak kayak produk"), judul di atas foto gelap, dan kartu biru pekat.

## Memilih halaman
| Tata | Isi |
|---|---|
| `sampul` | Judul dan 1 sampai 3 foto produk, atau satu foto wajah penuh |
| `produk` | Satu produk dengan 2 atau 4 keterangan dari kemasannya |
| `banding` | Dua pilihan berdampingan |
| `poin` | 2 sampai 4 langkah bernomor |
| `gambar` | Gambar 3D kulit atau foto, dengan label garis tipis |
| `kutipan` | Ulasan asli pembeli, nama disamarkan |
| `angka` | Satu angka besar yang ada sumbernya |
| `penutup` | Ajakan, dengan produk atau maskot |

Carousel 5 sampai 7 halaman: sampul, isi, penutup dengan satu ajakan.

## Palet warna
Diukur dari postingan @koreal02, disimpan di `palet.json`. Permintaan pemilik 31 Des 2026: pakai palet Instagram, dan warna tambahan **jangan terlalu kontras**.

| Tema | Latar | Kartu | Aksen | Dipakai untuk |
|---|---|---|---|---|
| `biru` (utama) | `#ecf0f9` | `#dfe4f0` | `#3a507e` | hidrasi, skin booster, filler, Koreal umum |
| `krem` | `#faf5ef` | `#efe5da` | `#7d5e33` | topik wajah umum, edukasi |
| `emas` | `#f3ebe2` | `#e9dfd5` | `#7d5e33` | promo, akhir tahun |
| `mawar` | `#f9f0ed` | `#f0dfda` | `#943437` | bibir, Rejuran |
| `hijau`, tambahan | `#eff3ef` | `#e0e8e1` | `#44614f` | PDRN |
| `ungu`, tambahan | `#f3f0f7` | `#e5e0ed` | `#5d5080` | exosome |

- Tulisan selalu biru tua `#1e2c4c`, bukan hitam.
- Merah dan biru terang hanya di logo.
- Warna baru: tambahkan di `palet.json`, lalu jalankan alatnya. Warna pekat, latar gelap, atau tulisan yang sulit dibaca ditolak otomatis.

## Asal gambar
| Kebutuhan | Cara |
|---|---|
| **Foto produk** | `aset/produk`: 117 foto berlatar bening dari 43 produk. Daftar: `node alat/produk.mjs rejuran`. Lihat gambarnya: `node alat/produk.mjs lembar hasil/draf/produk.jpg rejuran` |
| Foto asli tanpa dipotong | `aset/produk/asli` (218 foto) |
| Foto produk baru dari pemilik | `node alat/produk.mjs tambah FOTO nama-foto "Nama Produk"`, lalu lihat hasil potongannya |
| Kulit, lapisan, cairan | `"bank:lapisan@2"` (3D sendiri) |
| **Foto wajah** | Utamakan foto dari Canva. Beri pemilik kata kunci pencariannya, pemilik mengirim PNG-nya ke Telegram |
| Foto produk di panggung | Panggung kosong dari ChatGPT, lalu foto asli ditempel dengan `node alat/studio.mjs tempel`. Kemasan tidak pernah digambar AI. Hanya materi klinik |
| Wajah dari ChatGPT | `node alat/studio.mjs gambar`. Promptnya **ditulis baru untuk tiap konten**, mengikuti topik, suasana, dan warna di rencana. Jangan memakai satu wajah berulang-ulang. Aturan gayanya di `studio/AGENTS.md` |

Simpan kiriman pemilik di `hasil/FOLDER/aset/`, lalu pakai lewat `"gambar"`. Wajah tidak boleh tertutup judul; atur dengan `fokus`.

**Foto bermerek hanya untuk materi klinik** (`"sasaran": "klinik"`). Alatnya menolak foto produk di konten umum dan iklan, sama seperti aturan menulis mereknya. Untuk konten umum pakai gambar 3D, maskot, atau foto wajah.
Foto `blister` memperlihatkan nomor lot dan tanggal kedaluwarsa. Jangan dipakai di sampul.

### Menulis prompt gambar
Sebut lima hal: siapa atau apa, sedang apa (sesuai topik kontennya), suasana, warna temanya, dan ruang kosong untuk judul. Contoh untuk konten "Takut jarum?":
`Editorial beauty photo of an adult Indonesian woman in her thirties sitting in a bright clinic waiting chair, one hand resting on her cheek, slightly nervous smile, looking to the side. Soft window light, pale powder blue and warm white palette, low contrast, natural skin texture. Vertical 4:5, large empty space at the top for a headline. No text, no logo, no watermark.`

## Riset Pinterest harus pelan
Permintaan pemilik 31 Des 2026: "jangan terlalu cepat karena bisa di deteksi bot".
- Pakai catatan di atas dulu. Riset baru hanya bila pemilik minta gaya baru.
- Paling banyak 5 halaman per riset, satu tab, jeda belasan detik antar halaman. Hanya melihat; jangan menyimpan, menyukai, atau mengikuti.
- Muncul peringatan, CAPTCHA, atau permintaan verifikasi: berhenti dan beri tahu pemilik. Jangan diakali.
- Kalau sesi ini tidak punya browser yang bisa membuka Pinterest, minta pemilik mengirim tangkapan layar pin yang disukai, lalu catat polanya di sini.
