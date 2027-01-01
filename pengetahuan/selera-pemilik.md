# Selera pemilik

Dipasang 31 Des 2026. Diambil dari ucapan pemilik di chat uji dan Telegram, 30 sampai 31 Des 2026.

Baca sebelum membuat konten apa pun. Kalau berkas lain berbeda soal gaya, durasi, atau cara kerja, ikuti berkas ini. Soal klaim, iklan, dan keamanan, `aturan-iklan.md` selalu menang.

## Cara kerja
- **Benar lebih penting daripada hemat.** Kata pemilik: "boros token gapapa asal bener dan tidak ada error". Periksa hasil sendiri sebelum mengirim.
- **Sebut perkiraan selesai di balasan pertama**, lalu kabari kalau mundur. Pemilik berkali-kali harus bertanya "berapa lama lagi?".
- **Pakai yang sudah ada dulu** (bank adegan, template, naskah lama). Adegan baru yang disetujui masuk ke bank, supaya permintaan berikutnya cepat.
- **Naskah disetujui dulu**, baru render penuh.
- **Langsung ke inti.** Kata pemilik 31 Des 2026: "harusnya langsung aja ke scene yg mau di bahas, tidak bertele tele". Topiknya terlihat di gambar pertama.
- **Hasil jadi dikirim dua bentuk:** tampilan yang langsung terlihat di chat, dan file asli.

## Gambar
- Gaya utama: 3D medis yang halus. Pixel hanya bila diminta, dan harus detail tinggi.
- Bercerita lewat gambar. Teks hanya judul pendek dan label penunjuk.
- Tokoh: perempuan Korea, rambut panjang belah tengah, wajah kecil, kulit cerah, bibir gradasi pink. Jangan meniru wajah orang tertentu.
- Isi kulit harus detail: serat kolagen berserabut, elastin emas, sel bening.
- Urutan kepentingan: aset, sudut kamera, transisi, gerakan, gerak lambat. Setelah itu cahaya, warna, dan bloom.
- Blender untuk manusia, kulit, dan gerakan mengoleskan. Three.js untuk proses produk: cairan, molekul, kamera.

## Desain gambar
Gaya feed disetujui 31 Des 2026: foto nyata seperti majalah kecantikan, putih kebiruan, produk asli, judul Poppins tebal dengan satu bagian Playfair Display miring (menggantikan Bodoni, pemilik 1 Jan 2027). Tidak suka tampilan "AI slop", podium dengan gapura dan bola, serta gaya yang berganti-ganti. Bahasanya sopan, memakai "Anda". Aturannya di `gaya-desain.md`.

## Dua gaya video
| | Manusia AI | Animasi |
|---|---|---|
| Wajah | Klip Google Flow, tampak nyata | Model 3D |
| Dalam kulit | Aset 3D sendiri | Aset 3D sendiri |
| Tempo | 15 sampai 21 detik. Wajah sekitar 2 detik di awal dan 3 detik di akhir, perpindahan 0,3 detik | 20 sampai 30 detik, kamera pelan |
| Maskot | Tidak dipakai | Ditanyakan dulu |

Gaya manusia harus banyak adegan. Versi yang isinya hanya klip wajah ditolak: "scene nya dikit bgt". Gabungkan dengan jarum, lapisan kulit, dan efek produk. Jangan memakai pembuka kedip atau kulit yang berubah perlahan.

## Alur video proses produk atau injeksi (gaya animasi)
Satu gerakan kamera, **tanpa transisi potong**:
1. Model terlihat, lalu zoom ke titik kulit yang dituju.
2. Terlihat bagian mana yang disuntik dan bagaimana obatnya masuk.
3. Zoom lagi ke cara kerja obat di dalam kulit.
4. Zoom out kembali ke kulit dan model. Alat suntik sudah tidak terlihat.

Durasi 20 sampai 30 detik. Boleh lebih, bahkan di atas 1 menit, kalau ceritanya memang perlu.

## Suara dan teks
- Wajib ada narasi yang menjelaskan prosesnya.
- Teks dan label tidak boleh menutupi jarum, cairan, wajah, atau bagian yang sedang dijelaskan.
- Suara AI sudah aktif lewat isian `ucap` di `alat/video3d.mjs`. Keterangan "*suara AI" kecil di kiri bawah terpasang sendiri (bentuknya pilihan pemilik, 1 Jan 2027) dan tidak dihapus karena syarat lisensi suaranya.
- Lajunya 25% lebih cepat dari video injeksi pertama. Kata pemilik 31 Des 2026: "cepatin lagi deh suaranya biar ga terlalu lambat". Bila pemilik minta lebih cepat atau lebih pelan, ubah isian `laju`.

## Naskah sebelum video
Jangan merender video sebelum naskahnya disetujui (31 Des 2026: "gausah render video ... naskah nya ada yg mau saya revisi").

## Arah topik
Lebih ke perawatan wajah. Kata pemilik 31 Des 2026: "kontennya itu lebih ke perawatan wajah tapi contoh salah satunya skin booster, botox, atau injeksi sesuai dengan produk koreal". Skincare harian cukup selingan. Fakta bersumber ada di `instagram/hook.json`.

## Judul dan hook
Pemilik mau judul yang menarik orang yang ingin perawatan. Topiknya semua hal soal kulit wajah dan kecantikan, tidak harus kulit Korea. Contoh pemilik, polanya, dan kata penggantinya ada di `instagram/hook.json`.
- Janji kulit jadi putih, kata yang merendahkan, dan "harus suntik" tidak dipakai. Gantinya sudah tersedia.
- Tampilan rencana konten: minimalis, mudah dibaca, gaya Koreal. Latar putih, judul Poppins navy, merah hanya untuk yang menunggu pemilik, satu minggu satu halaman. Kalender penuh warna ditolak: foto contoh dari pemilik "cuman bayangan aja".

## Maskot
Aktif sejak 31 Des 2026, disetujui pemilik lewat video injeksi.
- Pilihan: 1 Dokter Koreal, 2 Maskot tetesan, 3 Keduanya, 4 Tanpa maskot.
- Dokternya lucu dan menerangkan berbarengan dengan animasi kulit, bukan bergantian.
- Ditanyakan sekali, hanya setelah pemilik memilih gaya animasi (31 Des 2026). Jangan tanya bila permintaannya sudah menyebut pakai atau tanpa maskot.
- Bila keduanya dipakai: dokter menerangkan, tetesan bicara di bagian cairan dan air, lalu keduanya pamit bersama.

## Penutup
- Cukup nama Koreal. Ajakan "cek komposisi dan izin edar" sudah dihapus pemilik.
- Watermark Koreal @koreal02 di semua video, selalu di kiri atas.
- Tulisan "Ilustrasi edukasi, bukan hasil pemakaian" tidak dipasang lagi di video (31 Des 2026, masuk produksi).
- Pesan keamanan tetap ada di cerita injeksi, pori, dan flek.

## Pernah ditolak atau direvisi
| Hasil | Kata pemilik | Sekarang |
|---|---|---|
| Video pixel dengan panel teks | "kurang ada visualisasi, malah ke desc doang" | Gambar yang bercerita, teks minimal |
| Langsung masuk ke kulit | "ada orangnya dulu terus baru zoom in" | Selalu dibuka dengan orangnya |
| Desain hanya produk | "kamu kalo mau memasukan muka manusia juga boleh" | Muka manusia boleh, bila cocok dengan isinya |
| Wajah chindo | "muka korea cewek" | Tokoh Korea |
| Three.js terlihat pucat | "belum implementasi" color grading, pantulan, detail bentuk, cahaya ruangan | Cek keempatnya sebelum mengirim contoh |
| Injeksi di bantalan silikon | "buatkan versi kulit wajah" | Selalu kulit wajah |
| Jarum masih ada di akhir | "hilangkan jarum suntik di 1 detik terakhir" | Penutup bersih dari alat |
| Pindah adegan memakai transisi | "bukan malah transisi" | Satu gerakan kamera (gaya animasi) |
| Video isi klip wajah saja | "scene nya dikit bgt" | Wajah digabung jarum, lapisan kulit, dan efek produk |
| Wajah 19 detik sebelum ke topik | "terlalu lama, bertele tele" | Wajah 2 detik, langsung ke topik |

## Acuan dari pemilik
Tiru format dan kualitasnya. Jangan meniru tokoh, kalimat, atau musiknya.

| Untuk | Tautan | Yang diambil |
|---|---|---|
| Maskot berbicara | vt.tiktok.com/YSJUsryauK | Bicara ke kamera, teks per kata |
| Detail kulit | vt.tiktok.com/YSJAB93UJq | Serat kolagen, elastin emas, sel bening |
| Edukasi animasi | vt.tiktok.com/YSJUN1oncy | Pemandu di depan gambar proses |
| 3D medis | tiktok.com/@dokter.dna/video/7661847658738240789 | Gaya potongan kulit yang halus |
| Pembuka | instagram.com/p/DCikdiOzu9j | Orangnya dulu, lalu zoom ke dalam wajah |
| Langkah bernomor | youtube.com/shorts/HAfsjcm4Oyw | Judul besar, angka yang terus berubah |

## Cara memperbarui
Revisi baru dicatat dulu di `pelajaran-konten.md`. Kalau revisi yang sama muncul dua kali, atau pemilik bilang "mulai sekarang", usulkan ke pemilik untuk dipindahkan ke sini.
