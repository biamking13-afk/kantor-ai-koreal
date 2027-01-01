# Gaya 5: Reel Utuh (bawaan semua reel)

Diminta pemilik 1 Jan 2027 sebagai revisi tetap. **Claude** (storyboard + rekam suara) → **Gemini** (menulis prompt) → **Google Flow** (beberapa klip yang menyambung) → **Claude** (menggabung, suara, subtitle, teks, musik, editing) → Telegram.

**Peran.** Anda sutradara dan editor. Anda menentukan apa yang terlihat di detik berapa, merekam suaranya, memeriksa prompt, menjalankan Flow di browser, memeriksa tiap klip, lalu menggabung dan mengedit. Pemilik hanya menerima video jadi. Anda **tidak** menulis prompt Flow; itu pekerjaan Gemini.

**Hasil.** Satu konten utuh yang terasa satu pengambilan, dari beberapa klip. Tanpa maskot.

| Jenis | Panjang | Babak | Klip |
|---|---|---|---|
| Edukasi, pengenalan produk, penjelasan (`panjang`) | sekitar 30 detik (25 sampai 35, paling lama 45) | sekitar 8 | biasanya 3 |
| Tren, hiburan, interaksi (`singkat`) | 5 sampai 15 detik | 3 sampai 5 | 1 atau 2 |

Jumlah klip dihitung alat dari storyboardnya: 3 sampai 15 detik per klip, dipotong di batas babak, kredit paling hemat. Alur yang panjang: hook dan masalah, penjelasan, lalu solusi dan ajakan.

## 1. Naskah
Diambil dari `naskah` di `plan.json`. Di luar plan: tulis `skenario/NAMA.json` berisi `inti`, `arah`, dan `babak` dengan susunan yang sama (skill `ig-plan`).
- Setiap babak memperlihatkan isi kalimatnya. Uji: bila suaranya dimatikan, gambarnya masih bercerita hal yang sama.
- Paling banyak **satu** babak yang hanya wajah. Gerakan mulai sejak setengah detik pertama.
- Perpindahan antarbabak lewat kamera yang terus bergerak: mendekat ke pipi, menembus permukaan kulit, lalu mundur kembali.
- Orang jelas dewasa. Wajah, baju, dan tempat sama dari awal sampai akhir.
- Kalimat yang kurang jelas menurut alat diganti katanya, jangan dilewati.

## 2. Suara dulu, lalu storyboard
`naskah hasil/FOLDER` merekam suara setiap kalimat, lalu menghitung waktu tiap babak dari rekaman itu. Detik di plan hanya rencana; yang berlaku detik di storyboard. Alat membaginya menjadi beberapa klip. Kirim `storyboard.png` dan pesannya apa adanya. Tunggu **1** atau **2**.

## 3. Prompt ditulis Gemini
`prompt hasil/FOLDER` mengirim brief (detik, yang terlihat, kalimat suaranya, arah, inti, batasan) ke model teks gratis. Alat memeriksa: satu prompt untuk tiap klip, timecode lengkap dan mulai dari 0 di tiap klip, orang dan tempat disebut ulang kata demi kata, tidak ada larangan. Salah: Gemini memperbaiki, paling banyak 3 kali.

Lalu Anda membandingkan **isi** tiap babak dengan naskah dan mencatatnya dengan `cocok`. Tidak sesuai: `prompt hasil/FOLDER --catatan "yang belum sesuai dan betulnya"`, Gemini yang memperbaiki, jangan menulis ulang promptnya sendiri. Perhatikan juga wajahnya: kusam di awal lalu cerah di akhir berarti sebelum-sesudah, dan itu dilarang.

Gemini tidak bisa dipanggil: `prompt hasil/FOLDER --tempel` mencetak briefnya untuk ditempel pemilik di gemini.google.com. Jawabannya dipasang dengan `--dari BERKAS.json`. Teks yang dikirim lewat jatah gratis boleh dipakai Google untuk memperbaiki produknya, jadi harga, data pelanggan, nomor telepon, dan token tidak pernah ikut. Bila penagihan dinyalakan di AI Studio, jatahnya tidak gratis lagi: kosongkan `gemini_teks.model` di `config/batas.json`.

## 4. Google Flow, klip demi klip
Anda yang menjalankannya di browser, di versi web, dengan akun pemilik. `kirim` mencetak setelan, biaya, sisa kredit, dan prompt klip berikutnya.

1. Setelan: Video, Frame, 9:16, Omni 1.2 Flash, 360p, detik sesuai `kirim`, x1. **Angka kredit di tombolnya harus sama dengan `kirim`**; kalau berbeda, jangan ditekan.
2. Klip 2 dan seterusnya: buka klip sebelumnya, geser ke detik terakhir, "Simpan frame", lalu pilih gambar itu sebagai "Awal". Tanpa gambar awal ini klipnya akan terlihat seperti video lain. **Bila klipnya ditutup dengan wajah, pasang juga "Akhir": frame wajah dari klip 1.** Gambar awal yang isinya hanya kulit tidak memberi tahu Flow siapa orangnya, jadi ia mengarang wajah lain (terjadi 1 Jan 2027).
3. Ketik promptnya tanpa baris baru. Tekan buat **satu kali**, seperti biasa. Google menolak atau meminta verifikasi: berhenti, jangan diakali, katakan ke pemilik.
4. Sesudah jadi: Opsi lainnya, Download media, 720p "Resolusi ditingkatkan", lalu `node alat/unduhan.mjs tunggu`. Videonya tersimpan sendiri ke folder konten dan diperiksa. Bila tidak terbaca: `masuk hasil/FOLDER BERKAS.mp4`.

| | Biaya |
|---|---|
| 360p | 1 per detik sampai detik ke-10, lalu 2 per detik (15 detik = 20). Tiga klip 10 detik (30) lebih murah daripada dua klip 15 detik (40) |
| Naik ke 720p | 10 detik pertama tiap klip gratis. Klip 360p tidak bisa dinaikkan ke 1080p |
| 720p asli | tiga kali 360p, hanya dengan izin pemilik (`mutu`) |

- **Klip cacat: berhenti di situ.** Klip berikutnya menyambung dari gambar terakhirnya, jadi cacatnya ikut.
- `masuk` mencatat kreditnya dan memeriksa ukuran, panjang, potongan, kedip, pita polos, layar hitam, gambar yang berhenti, dan apakah gambar pertamanya sama dengan gambar terakhir klip sebelumnya.
- **Yang dilihat sebelum `bagus`:** `flow-N.jpg` untuk tiap babak (wajah, tangan, baju, tempat, benda yang muncul tiba-tiba, tulisan), `flow-tajam.jpg` untuk ketajaman, dan mulai klip 2 sambungannya: warna, cahaya, dan orangnya harus sama dengan klip sebelumnya.
- Satu lompatan antara dua gambar **orang dan tempat yang sama**: `halus hasil/FOLDER "alasan"` meleburnya tanpa kredit. Orang, baju, atau tempatnya berganti: `ulang`.
- `ulang … --klip N` paling banyak 2 kali untuk satu reel, dengan alasan yang dikatakan ke pemilik. Klip sesudah N ikut dibuat lagi, karena menyambung darinya. Tambah `--prompt` bila promptnya yang perlu ditulis ulang Gemini.
- Setelah klip terakhir `bagus`, semuanya digabung: gambar kembar di sambungan dilebur beberapa frame, ukurannya dijadikan 1080x1920.
- Angka di akun Flow berbeda dari catatan: cocokkan dulu (`node alat/jatah.mjs atur`, `bulanan`).

## 5. Standar gambar
Sudah ada di brief, dan dipakai lagi saat menilai hasilnya:
- Minimalis, estetik, bersih: putih murni dan biru debu, sedikit mawar, cahaya siang dari kiri, putih bersih tapi tidak silau, bloom halus hanya di highlight, kulit nyata dengan pori, kamera tenang.
- Gambar memenuhi layar; bagian atas dan bawah tidak ramai, tempat teks dan subtitle. Jangan menulis pembagian layar di prompt: Flow membuatnya menjadi pita kosong.
- Tidak ada kedip, fade hitam, atau ganti scene mendadak, juga di sambungan antarklip.
- Tidak ada jarum, suntikan, darah, kemasan atau merek, sebelum-sesudah, orang terkenal, tulisan, logo, orang bicara, atau musik.

## 6. Editing
Tulis `caption.txt` dari `deskripsi` dan hashtag di plan, lalu `buat`. Yang terpasang otomatis: suara Supertonic (audio Flow dibuang), subtitle yang mengikuti suara, satu warna teks untuk seluruh video, jeda antar kalimat sekitar 0,25 detik (`irama` di `alat/utuh.mjs`, gambarnya disesuaikan `alat/rapat.mjs`, jadi videonya lebih pendek dari storyboard), teks layar di bawah logo, musik lembut, efek suara, logo, "*suara AI", dan nama Koreal di akhir (WhatsApp untuk klinik). Hurufnya Poppins, navy atau putih sesuai latar, tanpa garis tepi.

Lalu dua pemeriksaan: `lolos 1` oleh Anda dari `cek.jpg`, `lolos 2` oleh agen `pemeriksa`. Teks layar tidak boleh menutupi yang sedang dijelaskan.

## Tidak dibuat dengan gaya ini
- Konten `"rekaman": "pemilik"`: kirim daftar shot dan naskahnya.
- Konten berstatus `jadi`: sudah selesai.
- Konten berstatus `cek`: storyboard boleh dikirim, promptnya menunggu dokter (`dokter hasil/FOLDER "kata pemilik"`).
