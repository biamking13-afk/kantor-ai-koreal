# Daftar persiapan

Cari jenis permintaannya, siapkan isinya tanpa disuruh, dan tanyakan hanya yang tertulis di "Tanya".

## Setiap permintaan konten
1. Balas satu kalimat: apa yang dikerjakan dan perkiraan selesainya.
2. Cek yang sudah ada: `hasil/`, `skenario/`, `pengetahuan/instagram/plan.md`, tabel bank adegan di skill `video-koreal`.
3. Cek produk di `produk.json`. `tolak` tidak pernah masuk iklan. `tahan` tidak dipakai di iklan sebelum nomor izin edarnya terisi dan pemilik setuju. Pemilik menyatakan izinnya ada dan sah (1 Jan 2027), nomornya menyusul.
4. Gabungkan semua pertanyaan dalam satu pesan. Yang sudah disebut pemilik tidak ditanyakan lagi.

## Video manusia AI
- **Contoh:** "video skin booster pakai orang asli", atau pemilik memilih 1 di pertanyaan gaya.
- **Siapkan:** sisa jatah (`node alat/jatah.mjs`), klip yang ada (`node alat/klip.mjs`), naskah 5 sampai 6 kalimat, caption.
- **Tanya:** pakai wajah yang ada atau buat baru.
- **Waktu:** sekitar 1 menit render bila wajahnya sudah ada.
- **Ingatkan:** cerita jarum hanya organik dan dilihat satu dokter dulu.

## Video edukasi atau animasi 3D
- **Contoh:** "buatkan video edukasi HA", "animasi kolagen".
- **Siapkan:** susunan adegan dari bank, naskah narasi, label, gambar contoh, caption.
- **Tanya:** gaya (1 Manusia AI, 2 Animasi). Bila animasi: maskot (1 Dokter Koreal, 2 Maskot tetesan, 3 Keduanya, 4 Tanpa maskot). Topik bila belum jelas.
- **Kirim:** gambar contoh dulu, lalu video dan caption.
- **Waktu:** 2 sampai 3 menit bila semua adegan ada di bank, termasuk suara dan maskot. Adegan baru bisa sekitar 2 jam, jadi katakan di awal.

## Teknik injeksi
- **Siapkan:** alur satu gerakan kamera dari `selera-pemilik.md`, di kulit wajah, dengan tulisan "Untuk tenaga medis terlatih".
- **Ingatkan:** perlu dilihat satu dokter sebelum tayang. Hanya organik, jangan di-boost atau dijadikan iklan.

## Konten produk tertentu
- **Contoh:** "video produk Elasty".
- **Siapkan:** kandungan dari `produk.json`, foto produk dari `peta-drive.json`, dan versi edukasi kandungan tanpa nama produk sebagai pilihan yang bisa langsung dibuat.
- **Izin edar:** tidak ditanyakan lagi di tiap konten klinik. Nomor hanya ditulis bila sudah terisi di `produk.json`.
- **Jangan:** mengubah bentuk atau label kemasan.

## "Dari gelap jadi cerah" atau perubahan wajah
- Jangan membuat sebelum/sesudah atau menjanjikan kulit lebih putih.
- **Tawarkan langsung:** apa yang terjadi di dalam kulit. Kondisi kulit tokohnya sama dari awal sampai akhir.

## Gambar, carousel, story
- **Tanya:** gaya, lalu maskot bila animasi. Sama seperti video.
- **Siapkan:** teks yang sudah lolos `alat/klaim.mjs`, warna latar sesuai kategori di `brand.md`, satu ajakan ke WhatsApp. Maskot dipasang lewat isian `maskot` dan `sikap` di JSON gambar.
- **Alat:** `alat/desain.mjs` untuk carousel dan feed (1080x1350), gayanya di `gaya-desain.md`. `alat/render.mjs` hanya untuk gambar iklan.
- **Logo:** berkas aslinya `aset/logo/koreal.png`, dipasang alat di semua desain dan video. Jangan ditulis dengan huruf.

## Naskah atau caption
- **Siapkan:** satu ide untuk satu caption. Pastikan pembacanya: umum atau klinik (`instagram/hook.json`). Cek `pustaka-naskah.md` dan caption lama supaya tidak berulang.

## Konten plan
- **Siapkan:** ikuti bagian "Rencana konten" di `CLAUDE.md` (skill `ig-plan` dan `alat/pilar.mjs`). Pelajari dulu data @koreal02 di `profil.md` dan `data-konten.tsv`, lalu lanjutkan dari `plan.md` dan `postingan-koreal.tsv` supaya topik tidak terulang.
- **Arah:** bawaannya seimbang delapan pilar. Bila pemilik menyebut arah untuk satu rencana, ikuti untuk rencana itu saja.
- **Isi:** feed Senin, Rabu sampai Sabtu. Story hari Selasa, porsi pilarnya dihitung terpisah.
- **Bentuk:** minimalis gaya Koreal, dibuat `node alat/plan.mjs hasil/FOLDER` dari `instagram/plan.json`: `kalender.png`, `rencana.pdf`, dan `detail.pdf`. Ketiganya dikirim, kalender paling dulu.
- **Setelah "ya":** isi `disetujui`, lalu `node alat/plan.mjs --pasang`. Kalender dashboard ikut diperbarui.

## Susunan jawaban konten (rencana, pencarian, rekomendasi, pembuatan)
Permintaan pemilik 31 Des 2026: rapi, enak dibaca tanpa menyipitkan mata, yang penting saja.
- **Urutan:** kesimpulan, tabel pendek, detail hanya untuk yang perlu dikerjakan atau diputuskan, lalu yang diperlukan dari pemilik.
- **Tabel:** paling banyak 4 kolom dan isi sel pendek. Kalimat panjang ditaruh di bawah tabel.
- **Rencana:** jadwal per minggu, lalu satu halaman per konten berisi judul hook, isi, deskripsi siap tempel, dan hashtag (3 sampai 5), lalu daftar kebutuhan dengan tanggal. Langsung sertakan sejak kiriman pertama. Dibuat otomatis oleh `alat/plan.mjs`.
- **Pencarian:** temuan, sumber, dan apa yang bisa ditiru. **Rekomendasi:** satu saran utama dan alasannya dari data.
- **Pembuatan:** hasilnya, caption, dan yang perlu dicek pemilik.
- **Gambar/PDF untuk HP:** `python3 template/halaman-baca.py data.json FOLDER`. Contoh data: `hasil/2026-12-31-rencana-8-pilar/data.json`. Bila tidak muat, pecah halaman; teks isi tidak dikecilkan.

## Cek hasil iklan
- **Siapkan:** terpakai, chat masuk, biaya per chat, tren per hari, dan perbandingan dengan patokan Rp21.583 per chat (30 Des 2026).
- **Tanya:** berapa chat yang benar dari klinik dan berapa yang membeli. Tanpa itu untung atau tidaknya belum bisa dihitung.

## Buat atau perpanjang iklan
- **Siapkan:** sudut partner klinik, teks lolos `alat/klaim.mjs`, materi tanpa kemasan botulinum termasuk di rak, sasaran umur minimal 18, status PAUSED.
- **Tanya:** budget dan tanggal berhenti, dalam satu pesan.
- **Batas:** selama `config/batas.json` masih 0, iklan tidak bisa diaktifkan. Budget harian terkecil yang diterima Meta Rp18.519.

## Revisi
- Ubah yang diminta saja, yang lain tetap. Pakai ulang gambar yang sudah dirender.
- Catat di `pelajaran-konten.md`: tanggal, kata pemilik, dan tindakan.

## "Berapa lama lagi?"
- Jawab dengan jam selesai, bagian yang sudah jadi, dan yang tersisa. Sebutkan bila laptop perlu dicolok.

## Belum bisa, katakan terus terang
Posting otomatis ke Instagram, report mingguan dan bulanan terjadwal, serta lagu, foto, dan video AI. Tawarkan draf atau berkas siap unggah.
