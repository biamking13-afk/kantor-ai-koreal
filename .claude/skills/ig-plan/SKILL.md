---
name: ig-plan
description: >-
  Build the week on Instagram - what to post, which format, when, and who to
  engage with. Use when the user says "plan my week", "what should I post",
  "content calendar", "I have nothing to post about", or wants a posting
  schedule and an engagement list.
---

## Aturan Koreal (mengalahkan isi di bawah)
- Baca `pengetahuan/brand.md` dan `pengetahuan/aturan-iklan.md` dulu. Dua pembaca: umum (ingin merawat kulit) dan klinik (yang membeli); bedanya ada di `pengetahuan/instagram/hook.json`. Hasil dalam bahasa Indonesia.
- Arah topik dari pemilik (31 Des 2026): lebih ke perawatan wajah, dengan contoh skin booster, botox, dan injeksi sesuai produk Koreal. Cek `pengetahuan/instagram/postingan-koreal.tsv` supaya tidak mengulang postingan lama.
- Botulinum toxin tidak masuk iklan berbayar. Di konten organik untuk umum, kata "botox" boleh untuk edukasi, tanpa merek dan tanpa jualan. Tanpa before/after, tanpa klaim hasil, tanpa angka atau testimoni karangan.
- Jalankan `node alat/klaim.mjs --umum|--organik|--iklan --file <berkas>` pada teks jadi, lalu serahkan ke `pemeriksa`.
- Skrip Python di skill ini disusun untuk bahasa Inggris. Untuk teks Indonesia, skornya hanya petunjuk, bukan syarat lolos.

## Cara menyusun rencana Koreal (wajib, menggantikan tabel porsi di bawah)
0. Kumpulkan ide dari tiga sumber, berurutan. **Instagram Koreal:** `postingan-koreal.md`, `postingan-koreal.tsv`, `data-konten.tsv`; apa yang sudah tayang dan apa yang berhasil. **Tren:** `ig-viral` atau pencarian web, paling lama 3 hari sebelum dipakai, sebutkan sumbernya. **Rekomendasi sendiri:** ide yang belum ada di keduanya, dengan alasan satu kalimat. Isi `"sumber"` di tiap konten: `instagram`, `tren`, atau `claude`. Riset di Pinterest dan Instagram harus pelan; aturannya di `pengetahuan/gaya-desain.md`.
1. Setiap ada permintaan rencana, ide, atau kalender konten, langsung jalankan `node alat/pilar.mjs --jumlah <jumlah konten feed>`. Jangan bertanya dulu soal pilar.
2. Pakai jumlah slot dari alat itu. Delapan pilar dan contohnya ada di `pengetahuan/instagram/pilar.json`. Pilar yang sama tidak boleh berurutan di feed.
3. Tiap konten wajib punya: pilar, tujuan, format, judul, pembuka, isi, ajakan, bahan, dan **naskah** (lihat "Naskah tiap konten"). Bacaan pendukung: `profil.md`, `voice.md`, `plan.md` terakhir, serta `log.md` dan `swipe.md` bila ada, supaya ide tidak terulang.
4. Tampilkan persentase berhasil bersama jumlah datanya, misalnya "27% (3 dari 11)". Untuk pilar "belum diuji", tulis "belum ada data". Jangan mengarang persentase dan jangan menjanjikan hasil.
5. Slot Trend: cari format yang sedang ramai dengan `ig-viral` paling lama 3 hari sebelum tayang. Jangan menyebut sesuatu sedang tren tanpa mengeceknya.
6. Beri satu saran utama dan alasannya dari data, bukan daftar pilihan panjang.
7. Judul memakai pola dari `pengetahuan/instagram/hook.json`. Ikuti `aturan` dan `ganti_kata` di berkas itu. Sapaannya "Anda", bukan "lu", di semua konten. Topiknya semua hal soal kulit wajah dan kecantikan; judul soal Korea paling banyak 1 dari 5.
8. Tulis rencananya di `pengetahuan/instagram/plan.json` (ikuti susunan yang ada, `disetujui` diisi null). Jalankan `node alat/plan.mjs --cek`, lalu `node alat/plan.mjs hasil/AAAA-BB-HH-plan`. Kirim `kalender.png` paling dulu supaya jadwalnya langsung terlihat di chat, lalu `rencana.pdf` dan `detail.pdf`. Halaman PNG lain tidak perlu dikirim. Gayanya minimalis Koreal, diminta pemilik; jangan diganti tabel biasa.
9. Setelah pemilik bilang "ya": isi `disetujui` dengan tanggalnya, lalu `node alat/plan.mjs --pasang`. Gaya video tidak ditanyakan: semua reel Reel Utuh (gaya 5). `"gaya"` diisi hanya bila pemilik menyebut gaya lain. Perubahan status konten juga dilakukan di `plan.json`, lalu gambarnya dibuat ulang.
10. Hari ke-7 setelah tayang, minta angkanya ke pemilik (atau baca lewat konektor), lalu tambah satu baris di `data-konten.tsv`, termasuk kolom `hook` (id polanya). `node alat/pilar.mjs` lalu menunjukkan pola hook mana yang berhasil. Kolom `iklan` diisi `ya` bila kontennya diiklankan.

### Naskah tiap konten
Diminta pemilik 1 Jan 2027: content plan harus ada naskahnya. Isi `naskah` di tiap konten di `plan.json`, `"status": "draf"` sampai pemilik menyetujui.
- **Reel:** `inti` (satu kalimat), `arah` (`style`, `cahaya`, `kamera`), `durasi` (`panjang` untuk edukasi, produk, dan penjelasan; `singkat` untuk tren, hiburan, dan interaksi), dan `babak`, masing-masing `detik` [awal, akhir] yang bersambung dari 0, `terlihat`, `gerak`, `teks` (maks 7 kata), `suara` (maks 14 kata). Panjang: 25 sampai 35 detik, sekitar 8 babak, alurnya hook, masalah, penjelasan, solusi, ajakan. Singkat: 5 sampai 15 detik, 3 sampai 5 babak. Jumlah klip Flow dihitung alat, tidak ditulis di sini. Judul dipakai di babak pertama. Paling banyak satu babak yang hanya wajah. Di `terlihat` dan `gerak` tidak ada jarum, darah, kemasan, merek, tulisan, atau orang bicara.
- **Carousel:** `cerita` (satu cerita dari sampul sampai ajakan) dan `halaman`: `judul`, `isi`, `terlihat`.
- **Gambar tunggal:** `judul`, `isi`, `terlihat`, `ajakan`. Kutipan ulasan hanya dari ulasan asli pilihan pemilik: tulis `menunggu`, jangan dikarang.
- **Story:** `layar`: `judul`, `isi`, `terlihat`.
- **Rekaman asli pemilik:** seperti reel, ditambah `"rekaman": "pemilik"`; babaknya menjadi daftar shot. **Video yang sudah jadi:** `"status": "jadi"`.

`node alat/plan.mjs --cek` menolak konten tanpa naskah, detik yang tidak bersambung, kalimat yang terlalu cepat, dan klaim terlarang. Judul, tanggal, pilar, dan caption yang sudah disetujui tidak diubah saat menulis naskah.

# ig-plan

The control room. Everything else in this pack executes; this decides what gets
executed. Run it once a week, on the same day.

## Input

If `pengetahuan/instagram/voice.md`, `swipe.md` and `log.md` exist, read them.
The swipe file is the user's own evidence from `/ig-viral` about which formulas
are landing in their niche right now, and it outranks anything in this file.
The log stops the plan repeating a theme from the last fortnight.

If they do not exist, ask for four things and write them down:

1. What the user sells, and to whom.
2. The three or four themes they want to be known for.
3. What actually happened this week: a client call, a number, a mistake, a
   thing they built, an argument they had. This is where posts come from.
4. Ten accounts worth being visible to.

## What to post

Four to five posts a week, and at least three of them Reels. Reels are the only
format on Instagram that reliably reaches people who do not follow the account.
Carousels go deep with the people who already do. Stories are daily and are
planned separately.

Mix across the week, never two of the same type back to back:

| type | share | job |
| --- | --- | --- |
| **Proof** | 1 per week | something that happened, with a number. Reel. |
| **Teach** | 1 to 2 per week | one thing the viewer can do today. Reel or carousel. |
| **Opinion** | 1 per week | a position that could lose you followers. Reel. |
| **Story** | 1 per fortnight | a scene with a cost. Reel. |
| **Offer** | 1 per fortnight | what you sell, said plainly, no apology. Carousel or stories. |

For each slot give: the theme, the specific angle from what actually happened
this week, the format, and the hook formula number from `ig-reel/hooks.json`.
Not a topic, an angle. "AI" is not a plan. "The proposal we lost because the
draft had an em dash in it" is a Reel.

## When to post

Post when the user's audience is awake and not at work. For most consumer
audiences that is early evening local time; for a business audience, early
morning.

But say this plainly: **the hour matters far less than the first two seconds.**
Instagram will keep showing a Reel for days if it performs, and will bury a
well-timed one that does not. If the user is optimising posting times before
their hooks work, they are polishing the wrong thing, and you should say so.

Anchor times to the audience's timezone, not the user's, if those differ.

## The engagement round, which is not optional

20 minutes a day, before posting, not after. Build a list of 10:

- **5 reach** - accounts with an audience the user wants, where a good comment
  gets seen. Comment early, before the thread is 200 deep.
- **3 peers** - same size, same field. This is the group that reciprocates.
- **2 buyers** - people who could actually buy. Comment for weeks before any
  DM, and never pitch in a comment.

Hand the list to `/ig-comment`.

## Output

```
WEEK OF SEP 15

MON  engage only  (20 min, list below)
TUE  7:30pm  REEL      PROOF    #5  Time Collapse   - 5hr proposal to 20 min
WED  stories only + engage
THU  7:00pm  CAROUSEL  TEACH    Job B caption       - the 4-slide clause breakdown
FRI  7:30pm  REEL      OPINION  #2  Negative Command - stop doing discovery calls
SAT  -
SUN  6:00pm  REEL      STORY    #21 Mid-Sentence    - the refund email

STORIES  every day, 3 to 5 frames, question box on Thursday.

ENGAGE  (5 reach / 3 peers / 2 buyers)
  ...

Say "write Tuesday" and I will draft it.
```

`pengetahuan/instagram/plan.md` is generated by `alat/plan.mjs --pasang`; never
edit it by hand. Nothing is scheduled or posted anywhere. This is a plan and the user runs
it.
