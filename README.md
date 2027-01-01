# Kantor AI Koreal

Tim konten dan iklan untuk [@koreal02](https://www.instagram.com/koreal02/), diperintah lewat Telegram. Berjalan di Mac Anda dengan Claude Code.

![Dashboard kantor](template/readme/dashboard.jpg)

**Daftar isi:** [Yang bisa dikerjakan](#yang-bisa-dikerjakan) · [Pakai sehari-hari](#pakai-sehari-hari) · [Pasang](#pasang-pertama-kali) · [Upgrade](#upgrade) · [Pindah laptop](#pindah-laptop) · [Video di GitHub](#membuat-video-di-github) · [Kalau ada masalah](#kalau-ada-masalah) · [Batas dan keamanan](#batas-dan-keamanan) · [Isi folder](#isi-folder)

## Yang bisa dikerjakan

| Pekerjaan | Hasil |
|---|---|
| Rencana konten | Kalender satu gambar, ringkasan PDF, dan detail tiap konten |
| Naskah dan caption | Judul, isi, deskripsi, hashtag, dan ajakan |
| Video | Semua reel memakai **Reel Utuh**: Claude menulis storyboard dan merekam suaranya, Gemini menulis prompt, Google Flow membuat beberapa klip yang menyambung sesuai storyboard, Claude menggabung dan mengedit. Edukasi dan produk sekitar 30 detik; tren dan hiburan 5 sampai 15 detik. Sebut gaya lain bila mau: 1. Animasi 3D (Claude) · 2. Manusia AI (Google Flow) · 3. Gambar Penjelasan Animasi (ChatGPT x Claude) · 4. Kombinasi. Naskah dan gambarannya dikirim dulu; setelah Anda balas 1, dikerjakan sampai dua kali dicek. Ada dua format isi: edukasi (kulit dibuka, bagiannya disorot) dan promosi (foto produk asli, kerjanya di lapisan kulit, WhatsApp) |
| Desain feed dan carousel | Foto produk asli, foto bahan dari ChatGPT, huruf Poppins yang tebal-tipisnya mengikuti peran, Playfair Display tebal miring untuk penekanan, putih kebiruan (aturannya di `pengetahuan/gaya-desain.md`) |
| Gambar dari ChatGPT | Desain feed, carousel, dan one pager sampai jadi, juga wajah dan tekstur. Claude memberi arahan, acuan, dan foto produk asli, lalu memeriksa |
| Analisis dari ChatGPT | Pendapat kedua dan riset web, disimpan di `studio/aset-analisis` |
| Meta Ads | Membaca hasil iklan dan menyiapkan draf iklan berstatus jeda |

**Belum bisa:** posting otomatis ke Instagram dan laporan terjadwal. Foto Canva dibuat Anda, lalu dikirim ke bot; bot menyiapkan kata kuncinya.

![Contoh video 3D dengan maskot](template/readme/video.jpg)

## Pakai sehari-hari

1. Buka Terminal di folder ini, lalu nyalakan kantornya. Biarkan jendelanya terbuka.

   ```bash
   ./mulai.sh
   ```

2. Kirim perintah ke bot Telegram dengan bahasa biasa.
3. Periksa hasilnya, lalu balas "ya" atau tulis revisinya. Tidak ada yang tayang tanpa persetujuan Anda.

### Alur konten
1. **Rencana.** Idenya dari Instagram Koreal, tren, dan usulan Claude. Anda setujui dulu.
2. **Gaya.** Bot langsung memakai gaya 5, Reel Utuh. Sebut gaya 1 sampai 4 bila mau yang lain; maskot hanya untuk gaya 1.
3. **Naskah.** Setiap konten di rencana sudah punya naskah. Untuk reel, suaranya direkam dulu, jadi waktunya pasti. Bot mengirim susunan tiap adegan (apa yang terlihat, apa yang diucapkan, detik ke berapa) dan perkiraan selesainya. Balas **1** untuk lanjut, **2** untuk batal atau revisi. Sesudah itu Anda tinggal menunggu video jadinya: Claude yang menjalankan Google Flow di browser, sekitar 30 kredit untuk 30 detik. Unduhan dari Flow tersimpan sendiri ke folder kontennya selama kantor buka. Bila Google menolak, Claude berhenti dan memberi tahu Anda.
4. **Render, periksa, kirim.**

### Contoh perintah

| Yang Anda tulis di Telegram | Yang terjadi |
|---|---|
| "buatkan rencana konten Februari" | Dikirim `kalender.png`, `rencana.pdf`, dan `detail.pdf` |
| "buat video beda botox, filler, skin booster" | Bot mengirim storyboard dengan waktu suaranya, lalu mengerjakan videonya setelah Anda balas 1 |
| "revisi baris 2, suaranya lebih cepat" | Hanya bagian itu yang diubah |
| "buat desain untuk konten 9 Januari" | Carousel sesuai isi rencana, dengan foto produknya |
| "produk rejuran ada foto apa saja?" | Lembar foto Rejuran yang tersimpan |
| "buatkan foto produk Gouri untuk klinik" | ChatGPT membuat panggungnya, Claude menempelkan foto Gouri asli, lalu mengirim hasilnya |
| "sisa jatah flow berapa?" | Sisa kredit dan jumlah klip yang masih bisa dibuat |
| "hasil iklan minggu ini gimana?" | Biaya, jumlah chat, dan biaya per chat |
| "berapa lama lagi?" | Jam selesai dan bagian yang tersisa |

Pilihan maskot: **1** Dokter Koreal, **2** Maskot tetesan, **3** Keduanya, **4** Tanpa maskot. Balas angkanya saja.

![Contoh kalender konten](template/readme/kalender.jpg)

## Pasang pertama kali

Yang dibutuhkan: Mac, [Homebrew](https://brew.sh), akun Claude, akun Telegram, aplikasi ChatGPT yang sudah login (untuk gambar), dan ruang kosong 15 GB.

1. Ambil isinya dari GitHub. Bila repositorinya sedang privat, masuk dulu dengan akun yang punya akses.

   ```bash
   brew install gh
   ```

   ```bash
   gh auth login
   ```

   ```bash
   gh repo clone biamking13-afk/kantor-ai-koreal
   ```

2. Masuk ke foldernya, lihat apa yang kurang, lalu pasang.

   ```bash
   cd kantor-ai-koreal
   ```

   ```bash
   ./pasang.sh --cek
   ```

   ```bash
   ./pasang.sh
   ```

3. Sambungkan Claude, Telegram, dan Meta Ads. Langkahnya ada di [BACA-DULU.md](BACA-DULU.md) bagian 2. Dilakukan sekali untuk tiap laptop.

4. Untuk video Reel Utuh, pasang kunci Gemini gratis dari [aistudio.google.com/apikey](https://aistudio.google.com/apikey). Ketikannya tidak terlihat dan kuncinya tersimpan di Keychain Mac, bukan di folder ini. Lalu masuk ke [Google Flow](https://flow.google.com) di browser yang dipakai Claude.

   ```bash
   ./sambung-gemini.sh
   ```

Video yang diunduh dari Google Flow tersimpan sendiri ke folder kontennya selama `./mulai.sh` berjalan. Bila Mac meminta izin membuka folder Downloads, tekan "Allow" sekali.

## Upgrade

### Mengambil versi terbaru
1. Tutup kantor: ketik `/exit` di Terminal yang menjalankan bot.
2. Ambil perubahan. Catatan yang belum disimpan di laptop ini tetap aman.

   ```bash
   git pull --rebase --autostash
   ```

3. Pasang tambahan bila ada, dan jalankan semua uji.

   ```bash
   ./pasang.sh
   ```

4. Nyalakan lagi dengan `./mulai.sh`.

Bila muncul tulisan `CONFLICT`, berkas yang sama berubah di dua tempat. Jangan dihapus; minta Claude di folder ini menggabungkannya.

### Memperbarui alat bantu

```bash
claude update
```

```bash
brew upgrade node ffmpeg bun
```

### Mengubah kantornya sendiri

| Yang ingin diubah | Berkasnya |
|---|---|
| Gaya, selera, dan revisi tetap | `pengetahuan/selera-pemilik.md` |
| Pola judul dan fakta bersumber | `pengetahuan/instagram/hook.json` |
| Porsi jenis konten | `pengetahuan/instagram/pilar.json` |
| Daftar produk dan izin edar | `pengetahuan/produk.json` |
| Kata yang ditolak | `config/kata-terlarang.json` |
| Batas anggaran iklan | `config/batas.json` |
| Tampilan rencana | `template/plan.css` |
| Warna desain | `"feed"` di `pengetahuan/palet.json` |
| Aturan gaya desain | `pengetahuan/gaya-desain.md` |

Paling mudah lewat Telegram: "mulai sekarang judulnya jangan lebih dari 8 kata". Setelah mengubah berkas sendiri, jalankan ujinya:

```bash
node alat/uji.mjs
```

### Kembali ke versi sebelumnya
Lihat riwayatnya, lalu minta Claude mengembalikan versi yang Anda pilih.

```bash
git log --oneline
```

## Pindah laptop

- **Lewat GitHub:** ikuti [Pasang pertama kali](#pasang-pertama-kali) di laptop baru.
- **Lewat ZIP:** jalankan `./kemas.sh`, pindahkan ZIP-nya, lalu jalankan `./pasang.sh`. Pilih cara ini bila video di folder `hasil/` juga harus ikut.

Token, login, dan riwayat chat tidak ikut pindah, supaya rahasia tidak tersebar:

| Yang tidak ikut | Yang dilakukan di laptop baru |
|---|---|
| Token bot Telegram | Diisi sendiri lewat `./sambung-telegram.sh` |
| Login Claude dan Meta Ads | Masuk lagi, langkahnya di [BACA-DULU.md](BACA-DULU.md) |
| Login ChatGPT | Pasang aplikasi ChatGPT di Mac, lalu masuk dengan akun yang berlangganan |
| Suara AI | Diunduh otomatis oleh `./pasang.sh` |
| Pemeriksa salah ucap | Model dikte Indonesia dari Apple, sekitar 330 MB, diunduh oleh `./alat/suara/pasang-suara.sh`. Butuh macOS 26; tanpa itu suaranya tetap jadi, hanya tidak didengar ulang |
| Video mentah dan foto buatan ChatGPT | Bila perlu, salin sendiri folder `hasil/` dan `studio/aset-konten/` |

Matikan bot di laptop lama dulu (`/exit`). Satu bot Telegram hanya bisa menyala di satu laptop.

## Membuat video di GitHub

Berguna saat Mac sedang dipakai atau video yang diminta banyak.

1. Buka tab **Actions**, pilih **Buat video**, lalu **Run workflow**.
2. Isi nama berkas dari folder `skenario`, misalnya `maskot-kolagen.json`.
3. Pilih `macos-15` untuk video bermaskot, atau `ubuntu-latest` untuk yang tanpa maskot.
4. Unduh hasilnya di bagian **Artifacts** sebelum 3 hari.

Jatah menit gratis untuk repositori privat terbatas, dan mesin Mac memakannya 10 kali lebih cepat. Pemakaian utama tetap di Mac Anda.

## Perintah langsung

Tidak wajib dihafal, karena bot menjalankannya sendiri.

| Guna | Perintah |
|---|---|
| Periksa rencana | `node alat/plan.mjs --cek` |
| Buat kalender dan PDF | `node alat/plan.mjs hasil/NAMA-FOLDER` |
| Saran porsi jenis konten | `node alat/pilar.mjs` |
| Buat video | `node alat/video3d.mjs skenario/NAMA.json hasil/draf/NAMA.mp4` |
| Lihat beberapa detik dulu | `node alat/video3d.mjs skenario/NAMA.json hasil/draf/cek.jpg 1,5,9` |
| Buat desain | `node alat/desain.mjs skenario/NAMA.json hasil/draf/NAMA` |
| Buat etalase produk, satu gambar atau carousel | `node alat/etalase.mjs skenario/NAMA.json hasil/draf/NAMA` |
| Buat latar baru dengan ChatGPT | `node alat/studio.mjs latar NAMA "suasana"` |
| Lihat latar yang belum terpakai | `node alat/etalase.mjs latar` |
| Desain jadi dari ChatGPT | `node alat/studio.mjs halaman NAMA "arahan" --acuan PIN --produk NAMA-FOTO`, tambah `--a4` untuk one pager. Pasang dengan `node alat/acuan.mjs jadi` |
| Lihat langkah desain yang belum lengkap | `node alat/acuan.mjs cek hasil/FOLDER`. Desain tanpa acuan Pinterest dan hasil ChatGPT yang tercatat tidak bisa terkirim ke Telegram |
| Lihat titik tetap logo dan WhatsApp | `node alat/tata-letak.mjs` |
| Cari foto produk | `node alat/produk.mjs KATA` |
| Lihat kotak produk dari 12 arah | `node alat/sisi.mjs KATA`, atau gambarnya: `node alat/sisi.mjs lembar hasil/draf/sisi.jpg KATA` |
| Ambil satu arah sebagai PNG | `node alat/sisi.mjs ambil re-n-tox-100 belakang hasil/FOLDER/foto/NAMA.png --bayangan` |
| Buat ulang setelah ada foto sisi baru | tulis sudutnya di `aset/produk/sisi/muka.json`, lalu `node alat/sisi.mjs buat NAMA` (perlu Blender) |
| Tambah foto produk | `node alat/produk.mjs tambah FOTO nama-foto "Nama Produk"` |
| Video, 5 gaya | `node alat/video.mjs` (langkah gaya 5 di baris atas `alat/utuh.mjs`, gaya lain di `alat/video.mjs`) |
| Lihat klip wajah | `node alat/klip.mjs` |
| Lihat sisa jatah Flow (harian dan bulanan Plus) | `node alat/jatah.mjs` |
| Cek ChatGPT tersambung | `node alat/studio.mjs cek` |
| Minta gambar ke ChatGPT | `node alat/studio.mjs gambar NAMA "permintaan"` |
| Tempel foto produk di panggung | `node alat/studio.mjs tempel NAMA PANGGUNG NAMA-FOTO 50 78 45` |
| Isi studio | `node alat/studio.mjs daftar` |
| Buat gambar iklan | `node alat/render.mjs data.json hasil/draf/NAMA.png` |
| Periksa kalimat iklan | `node alat/klaim.mjs --iklan "kalimatnya"` |
| Periksa kalimat untuk pembaca umum | `node alat/klaim.mjs --umum "kalimatnya"` |

## Sistem desain

- **Logo** selalu di kiri atas, **WhatsApp** di kiri bawah. Di carousel, WhatsApp hanya di halaman ajakan terakhir.
- Ukurannya feed 1080x1350 dan TikTok atau Reels 1080x1920, dengan jarak dari tepi dan dari tombol aplikasi.
- Semua angkanya ada di satu berkas, `pengetahuan/tata-letak.json`. Ubah di sana, semua desain dan video ikut berubah.
- Logo asli ada di `aset/logo/koreal.png` (latar bening) dan dipasang otomatis, kecil, di semua desain. Ukurannya diatur di `pengetahuan/tata-letak.json`.
- **Latar** selalu baru di tiap konten; yang sudah dipakai ditolak alat. Di belakang logo dan judul selalu polos.
- **Bayangan** produk dipasang otomatis dari bentuk produknya, dengan cahaya dari kiri.
- Penempatan dan ilustrasi untuk tiap jenis konten ada di [gaya-desain.md](pengetahuan/gaya-desain.md).

## Kalau ada masalah

| Masalah | Yang dilakukan |
|---|---|
| Bot tidak membalas | Di Terminal bot ketik `/mcp reconnect plugin:telegram:telegram` |
| Bot memakai aturan lama | Ketik `/clear` di Terminal bot |
| Dashboard tidak menyala | Jalankan `PORT=4180 ./mulai.sh` |
| Meta Ads tidak terbaca | Ketik `/mcp`, pilih `meta-ads`, lalu login ulang |
| ChatGPT belum masuk | Buka aplikasi ChatGPT di Mac, lalu login |
| Jatah ChatGPT habis | Tunggu sampai diperbarui. Sementara itu bot memakai foto yang sudah ada |
| Token Telegram diganti | Jalankan `./sambung-telegram.sh` |
| Video tanpa suara AI | Jalankan `./pasang.sh` lagi |
| Mac tidur saat bekerja | Colokkan charger dan biarkan layarnya terbuka |

## Batas dan keamanan

- **Persetujuan:** naskah disetujui sebelum video dibuat, dan setiap materi disetujui sebelum tayang.
- **Botox:** boleh di konten edukasi organik, tanpa merek dan tanpa ajakan membeli. Tidak pernah di iklan, termasuk dengan ejaan samaran.
- **Foto bermerek:** hanya untuk materi klinik. Alatnya menolak di konten umum dan iklan.
- **AI lain:** ChatGPT hanya menerima permintaan, foto acuan, dan aturan gaya di `studio/AGENTS.md`. Harga grosir, data pelanggan, dan token tidak dikirim.
- **Klaim:** tanpa sebelum/sesudah, tanpa janji hasil, dan tanpa testimoni buatan.
- **Tindakan suntik:** dilihat seorang dokter sebelum tayang.
- **Anggaran iklan:** selama `config/batas.json` masih 0, iklan tidak bisa diaktifkan.
- **Rahasia:** token hanya ada di laptop. Jangan kirim token lewat chat dan jangan mengunggah berkas `.env`.
- **Repositori ini publik** atas keputusan pemilik (1 Jan 2027). Jangan pernah memasukkan token, isi `.env`, harga grosir, atau data pelanggan.

## Isi folder

| Folder | Isinya |
|---|---|
| `pengetahuan/` | Selera pemilik, produk, aturan, isi Instagram dan Drive, rencana |
| `alat/` | Pembuat video, gambar, rencana, suara, dan pemeriksa klaim |
| `skenario/` | Resep tiap video dan gambar |
| `aset/` | Foto produk berlatar bening untuk desain dan video |
| `studio/` | Aset dan analisis dari ChatGPT dan Google Flow. Aturan gayanya ikut ke GitHub, gambarnya hanya di laptop |
| `klip/` | Klip wajah dari Gemini dan Google Flow |
| `template/` | Tampilan rencana, gambar iklan, dan maskot |
| `hasil/` | Hasil jadi. Berkas video hanya ada di laptop |
| `dashboard/` | Gedung kantor di http://localhost:4173 |
| `config/` | Batas anggaran dan kata terlarang |
| `.claude/` | Anggota tim, skill, dan pengaman |

Lisensi pihak ketiga: skill di [SUMBER.md](.claude/skills/SUMBER.md), model suara di [LISENSI-MODEL.txt](alat/suara/LISENSI-MODEL.txt), three.js dan font di `dashboard/`. Lisensi model suara mewajibkan keterangan "*suara AI" di video, terpasang otomatis di kiri bawah.
