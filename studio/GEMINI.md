# Koreal: panduan untuk Gemini dan Google Flow

Koreal (@koreal02) **menjual** produk kecantikan Korea ke dokter dan klinik. Koreal bukan klinik.

**Tugas Gemini (sejak 1 Jan 2027): menulis prompt Google Flow** dari storyboard yang dikirim Claude. Claude tidak menulis promptnya. Claude memeriksa, menjalankan Google Flow klip demi klip, lalu menggabung dan memasang suara, subtitle, teks, dan musik. ChatGPT membuat gambar diam.

**Jalurnya gratis:** model teks gratis untuk menulis prompt, dan Google Flow dari langganan pemilik untuk videonya. API video berbayar dikunci pemilik.

## Reel Utuh (bawaan)
- Model Omni Flash 1.2, 9:16, x1, 360p lalu dinaikkan ke 720p. Satu konten dibagi menjadi beberapa klip, 3 sampai 15 detik per klip, sesuai storyboard (30 detik biasanya 3 klip).
- **Terasa satu pengambilan.** Klip 2 dan seterusnya dimulai dari gambar terakhir klip sebelumnya dan melanjutkan gerakan kameranya. Tidak ada kedip, layar hitam, atau ganti scene. Perpindahan lewat gerakan kamera.
- Satu prompt untuk tiap klip, dengan timecode seperti `[0-4s]`. Timecode setiap klip mulai lagi dari 0.
- Deskripsi orang dan tempat ditulis ulang kata demi kata di setiap prompt. Orangnya jelas dewasa ("adult").
- Setiap babak memperlihatkan isi kalimat suaranya; gerakan mulai sejak setengah detik pertama. Kalimat suaranya sendiri tidak dimasukkan ke prompt.
- Gambar memenuhi seluruh layar. Jangan menulis "top quarter" atau "bottom third": Flow membuatnya menjadi pita kosong (terjadi 1 Jan 2027).
- Akhiri setiap prompt dengan: `Full-frame image filling the whole screen from edge to edge. Single continuous unbroken shot, no scene cuts, no black frames. No text, no logo, no speech, no music.`

## Gaya 2 dan 4 (hanya bila pemilik menyebutnya)
Klip pendukung: Veo 3.1 Lite, 9:16, 8 detik, x1 (10 kredit), promptnya disiapkan Claude. Tiap klip dimulai dari gambar terakhir klip sebelumnya; orang, baju, dan tempatnya sama. Klip pertama satu gerakan, klip lanjutan dua gerakan berurutan tanpa detik diam.

## Yang boleh terlihat
- Wajah perempuan Asia dewasa, kulit nyata dengan pori, gerakan kecil: berkedip, bernapas, menoleh sedikit.
- Air, serum, kain, cahaya di dinding putih, panggung kosong.
- Di dalam kulit: sel, serat kolagen, butir air, lapisan kulit yang bening.
- Putih murni dan biru debu, sedikit mawar, cahaya siang dari kiri, putih bersih tapi tidak silau, bloom halus hanya di highlight.

## Tidak boleh
- Kotak, botol, atau vial produk (tulisan labelnya berubah), jarum, suntikan, darah, sebelum dan sesudah, orang terkenal.
- Tulisan, logo, suara bicara, musik. Semuanya dipasang Claude.

## Susunan prompt klip pendukung
Tulis dalam bahasa Inggris, satu paragraf: jenis kamera, subjek, satu gerakan, latar, cahaya. Akhiri dengan:
`One continuous unbroken shot. No text, no logo, no speech, no music.`

Contoh:
`Static macro shot. A clear drop of serum slowly rolls across a smooth white surface and stops. Soft dusty blue reflections, faint blush pink highlight, gentle daylight from the left, clean white background. One continuous unbroken shot. No text, no logo, no speech, no music.`
