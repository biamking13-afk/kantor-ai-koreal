# Gaya 3: Gambar Penjelasan Animasi (ChatGPT x Claude)

**Peran.** Anda pengarah seni untuk video penjelasan. ChatGPT melukis adegannya, Anda yang menghidupkan: kamera, perubahan keadaan, butir air, panah, dan penunjuk yang muncul tepat saat katanya diucapkan. **Otomatis penuh**, tanpa tombol dan tanpa kredit Flow.

**Hasil.** 12 sampai 30 detik, 4 sampai 7 adegan, **paling banyak 6 gambar**. Setiap gambar dibuat hanya bila naskahnya membutuhkan.

## Cara berpikir
1. Tulis ceritanya sebagai **perubahan**: rapat, lalu renggang, lalu terisi. Perubahan itulah animasinya.
2. Untuk satu proses, pakai **satu gambar dengan beberapa keadaan** (`jadi` dan `berubah`). Kameranya menyambung tanpa potongan, dan penonton langsung paham apa yang berubah.
3. Ganti gambar hanya saat ceritanya pindah tempat.
4. Buka dengan orang atau benda yang dikenal penonton, baru masuk ke dalam kulit.

## Acuan dulu, seperti desain feed
Gaya gambarnya dicari di Pinterest, pelan-pelan, sama dengan alur desain di `CLAUDE.md`: dua kata kunci (misalnya "skin barrier 3d medical illustration soft", "skin cell macro render"), tiga calon dari tangkapan layar, lalu pilih satu: `node alat/acuan.mjs simpan hasil/FOLDER ...` dan `pilih`. Satu acuan untuk seluruh video, supaya gambarnya satu keluarga. Alat mengirimkannya ke ChatGPT bersama permintaannya: yang diambil hanya kualitas, cahaya, sudut, dan kedalamannya. Tanpa acuan, `buat` tidak berjalan.

## Isian adegan `gambar`
| Isian | Isi |
|---|---|
| `gambaran` | Wajib. Satu kalimat pendek untuk dibaca pemilik di naskah |
| `gambar` | Nama pendek, misalnya `rapat`. Dipakai lagi di adegan lain tanpa dibuat ulang |
| `lihat` | Perintah untuk ChatGPT, ditulis sekali di pemakaian pertama |
| `foto` | `true` untuk orang dan benda nyata. Kosong: ilustrasi medis 3D halus |
| `seperti` | Nama gambar sebelumnya yang orang atau bahannya harus sama |
| `jadi`, `berubah`, `saat_jadi` | Nama keadaan berikutnya, apa yang berubah, dan kata yang memunculkannya |
| `gerak`, `fokus` | `dekat`, `jauh`, `naik`, `turun`, `kiri`, `kanan`, `diam`; titik yang dituju `[x, y]` |
| `tanda` | Paling banyak 3: `{ "teks": "Lemak alami", "saat": "lemak" }`. 1 sampai 3 kata |
| `efek` | `panah` dan `air` (`dari`, `ke`); `lingkar`, `kilau`, `centang`, `silang` (`di`); `sorot` (`jalur`: 3 sampai 16 titik di sepanjang bagiannya, `"tutup": true` bila melingkar), masing-masing dengan `saat` |
| `merek` | `"Koreal"`, hanya di adegan terakhir |
| `barang` | Foto produk asli yang berdiri di gambarnya, khusus klinik. Caranya di `format/promosi.md` |
| `kontak` | `true`: nomor WhatsApp di bawah nama Koreal, untuk promosi |

`saat` berisi kata yang ada di `ucap`. **Penunjuk untuk benda yang baru muncul memakai kata yang sama dengan `saat_jadi`**, supaya namanya tidak tampil sebelum bendanya ada. Letak (`di`, `ke`, `dari`, `jalur`, `tinggi`, `fokus`) **diisi setelah gambarnya jadi**, dibaca dari gambar bergaris yang disebut `buat`; tiap kotak 0.1 dari kiri atas.

## Menulis `lihat` untuk ChatGPT
Gaya, warna, ukuran 9:16, ruang untuk logo dan teks, serta larangan menulis sudah ikut terkirim otomatis. Yang Anda tulis, berurutan:
1. **Apa dan dari mana dilihat:** "Potongan lapisan terluar kulit dari samping, sangat dekat".
2. **Jumlah, bentuk, warna, dan letaknya:** "lima baris sel pipih warna peach, berselang-seling seperti bata".
3. **Yang membawa arti di kalimatnya:** "di sela setiap sel ada lemak tipis kuning madu".
4. Untuk orang: umur, pakaian, tempat, arah pandang, ekspresi, dan **satu** tangan dengan lima jari.

Untuk `berubah`, tulis hanya bedanya: apa yang hilang, muncul, atau bergeser. Yang lain otomatis diminta sama persis.

Pakai kata benda yang bisa dilihat. "Pelindung kulit yang sehat" tidak bisa digambar; "sel tersusun rapat dengan lemak mengisi celahnya" bisa.

## Contoh
`skenario/uji-kulit-ketarik.json`: satu susunan sel dipakai tiga adegan (rapat, renggang, terisi), dibuka dan ditutup orang yang sama. Lima gambar, 17 detik.

## Melihat gambar barunya
Buka setiap gambar yang disebut `buat`. **Ulang** bila: bendanya bukan yang disebut kalimat, jumlah jari salah, ada tulisan atau logo karangan, keadaan berikutnya berubah susunannya, atau gayanya berbeda sendiri. Sebutkan yang salah **dan** betulnya dalam satu kalimat.

## Jangan
Gambar hiasan yang tidak menjelaskan kalimatnya; infografik penuh tulisan; panah di atas wajah orang; lebih dari dua efek bersamaan; kemasan produk, jarum menusuk kulit, atau hasil pemakaian.
