# Kantor AI Koreal: pasang dan pindah laptop

Cara pakai sehari-hari, upgrade, dan daftar masalah ada di [README.md](README.md).

## 1. Pasang (Mac)
Buka Terminal di folder ini, lalu jalankan `./pasang.sh --cek` untuk melihat yang kurang, dan `./pasang.sh` untuk memasang.

## 2. Login dan Telegram (sekali per laptop, dilakukan sendiri)
1. Jalankan `claude`, login dengan akun Claude laptop ini, setujui folder ini.
2. Di Telegram buka @BotFather, kirim `/newbot`, salin tokennya.
3. Jalankan `./mulai.sh`. Skrip memasang plugin Telegram bila belum ada, lalu meminta token. Ketikan token tidak terlihat. Jangan memakai `/telegram:configure` di folder ini, karena pengaman menolak Claude menyentuh berkas token.
4. Kirim pesan ke bot dari HP. Bot membalas dengan kode. Bila bot diam, di Claude ketik `/mcp reconnect plugin:telegram:telegram`.
5. Di Claude: `/telegram:access pair KODE`, lalu `/telegram:access policy allowlist`. Ganti token: `./sambung-telegram.sh`.
6. Meta Ads memakai konektor resmi Meta (`.mcp.json`, `https://mcp.facebook.com/ads`), tanpa aplikasi dan tanpa token.
   - Saat `./mulai.sh` pertama kali, Claude menanyakan server `meta-ads`. Setujui.
   - Ketik `/mcp`, pilih `meta-ads`, pilih Authenticate, lalu login Facebook dan setujui izinnya di browser.
   - Cabut akses kapan saja di Facebook: Settings > Business Integrations.
   - Cadangan bila konektor tidak tersedia: `./sambung-meta.sh` dengan token system user. Cara ini mengharuskan akun iklan dipindahkan ke portofolio bisnis, dan pemindahan itu **tidak bisa dibatalkan**.
7. Isi batas budget di `config/batas.json`. Selama 0, iklan tidak bisa jalan.

## 3. Pindah ke laptop atau akun Claude lain
1. Jalankan `./kemas.sh`, pindahkan ZIP-nya, buka di laptop baru.
2. Ulangi bagian 1 dan 2.

| Ikut pindah | Tidak ikut |
|---|---|
| Pengetahuan, pelajaran, tim, aturan, batas budget, template, draf, hasil | Token Meta, token Telegram, login Claude, riwayat chat |

Satu token Telegram hanya bisa dipakai satu laptop pada satu waktu. Dua laptop aktif bersamaan perlu dua bot.

## Seberapa sama hasilnya?
Template menghasilkan teks dan tata letak yang sama. Kalimat dari Claude serta gambar/video AI akan bervariasi walaupun konfigurasinya sama.

## Skill dan tool tambahan
| Nama | Guna | Catatan |
|---|---|---|
| Pixel Science (aicenturies.com) | Video pixel sains | **Belum terpasang.** Gratis, tetapi harus diklaim lewat akun Anda di situsnya |
| instagram-agent-skill (Jakeschincariol) | 13 skill menulis dan menilai konten IG | **Terpasang.** Tidak bisa posting. Skornya untuk bahasa Inggris, jadi hanya petunjuk |
| facebook-ads (dgtldept/claude-marketing) | Audit iklan | **Terpasang**, tanpa bagian akses API langsung. Patokannya dolar, pakai angka Koreal |
| Bank adegan 3D (`alat/adegan3d`) | Video 3D kulit | **Terpasang.** Tidak perlu Blender. Wajah dasar: Human Base Meshes, Blender Studio (CC0) |
| Suara AI Supertonic 3 (`alat/suara`) | Narasi dan suara maskot | **Terpasang** lewat `./pasang.sh`, jalan di laptop tanpa internet dan tanpa biaya. Modelnya (400 MB) tidak ikut ZIP dan diunduh sekali per laptop. Lisensi: `alat/suara/LISENSI-MODEL.txt` |
| Maskot Koreal (`alat/maskot`) | Dokter dan tetesan yang berbicara | **Terpasang.** Gambar berlatar bening ada di `template/maskot/` |
| Foto produk (`aset/produk`) | Bahan desain dan video | **Terpasang.** Foto asli ukuran penuh ada di `aset/produk/asli`, hanya di laptop dan ikut ZIP, tidak ikut GitHub |
| Google Flow | Klip wajah untuk video manusia AI | Dibuat Anda di situsnya, 50 kredit gratis per hari. Klipnya dikirim ke bot |
| Canva, Gemini, ChatGPT | Foto wajah dan suasana | Belum tersambung langsung. Bot memberi prompt atau kata kunci, Anda mengirim gambarnya |
| Blender | Membuat adegan 3D baru | Tidak wajib. Hanya untuk menambah adegan ke bank, lihat `alat/adegan3d/sumber/BACA.md` |
| Three.js | Adegan 3D lebih cepat | Sudah diuji: mendekati Blender, belum dipakai. Perbandingan di `hasil/uji-threejs/` |

## Dashboard
`./mulai.sh` membuka http://localhost:4173. Pekerjaan tim tercatat otomatis selama Claude dijalankan dari folder ini. Tombol "Lihat simulasi" hanya contoh.

Tampilannya gedung 3D dengan sepuluh kamar. Sepuluh kamar itu tahap kerja, bukan sepuluh AI terpisah: tim Koreal tetap delapan. Video & animasi memakai dua ruang (rekam dan edit), Sosmed & Ads juga dua ruang (iklan dan posting). Klik kamar untuk melihat langkah kerjanya. Isi jadwal ada di `skenario/kalender.json`. Lisensi three.js (MIT) dan font Jakarta (OFL) ada di folder `dashboard/`.

## Batas pengaman yang perlu diketahui
- Batas budget berlaku **per campaign/adset**, bukan jumlah semua iklan. Pasang juga batas pengeluaran akun di Meta.
- `unit_per_rupiah` = 1 berarti angka budget ditulis dalam rupiah utuh. Sudah dicocokkan dengan akun Koreal pada 30 Des 2026 (`currency_offset` 1). Akun dengan mata uang lain perlu dicek ulang.
- Iklan yang dibuat langsung di Ads Manager tidak melewati pengaman ini.
