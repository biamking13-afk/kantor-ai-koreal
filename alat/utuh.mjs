// Gaya 5, Reel Utuh: gaya bawaan semua reel sejak 1 Jan 2027, diminta pemilik. Satu konten utuh dari beberapa klip Google Flow yang menyambung
// Alur: Claude (storyboard, rekam suara) -> Gemini (menulis prompt tiap klip) -> Google Flow (klip demi klip, dijalankan Claude di browser) -> Claude (menggabung, suara, subtitle, teks, musik) -> Telegram
// Jumlah klip dihitung dari storyboardnya. Edukasi dan pengenalan produk sekitar 30 detik; tren dan hiburan 5 sampai 15 detik
// Berkas ini berisi aturannya; perintahnya dijalankan lewat alat/video.mjs:
//   node alat/video.mjs dokter hasil/FOLDER "kata pemilik"              konten berstatus "cek": dokter sudah mengecek kalimatnya
//   node alat/video.mjs mulai hasil/FOLDER 2027-01-08                    gaya 5 dipakai sendiri. Di luar plan: --lain "judul" "isi" umum|klinik
//   node alat/video.mjs naskah hasil/FOLDER [skenario/NAMA.json]         rekam suara dulu, hitung waktu tiap babak dan pembagian klipnya, buat storyboard.png dan pesannya. Tanpa berkas: naskah dari plan.json
//   node alat/video.mjs setuju hasil/FOLDER "1"
//   node alat/video.mjs prompt hasil/FOLDER                              brief ke Gemini (model teks gratis), satu prompt untuk tiap klip, diperbaiki Gemini paling banyak 3 kali
//        --tempel: cetak briefnya untuk ditempel di gemini.google.com    --dari BERKAS.json: jawaban yang disalin dari sana
//        --catatan "yang belum sesuai": isinya tidak sesuai naskah, Gemini yang memperbaiki, ikut batas 3 kali
//   node alat/video.mjs cocok hasil/FOLDER "1: ...; 2: ..."              Claude sudah membandingkan prompt dengan naskah, per babak
//   node alat/video.mjs kirim hasil/FOLDER                               setelan Flow, biaya, sisa kredit, dan prompt klip berikutnya
//   node alat/video.mjs masuk hasil/FOLDER BERKAS.mp4                    klip berikutnya dari Flow, yang sudah ditingkatkan resolusinya
//   node alat/video.mjs bagus hasil/FOLDER "1: ...; 2: ..."              klip itu sudah dilihat dan tidak cacat, catatan per babak dan ketajamannya. Klip terakhir: semuanya digabung
//   node alat/video.mjs halus hasil/FOLDER "alasan"                    satu lompatan antara dua gambar orang yang sama dilebur, tanpa kredit. Orangnya berganti: ulang
//   node alat/video.mjs ulang hasil/FOLDER "yang cacat" [--klip N] [--prompt]   klip N dan sesudahnya dibuat lagi (bawaan: klip terakhir). Paling banyak 2 kali untuk satu reel
//   node alat/video.mjs mutu hasil/FOLDER 720p "kata pemilik"            hanya setelah pemilik mengizinkan
//   node alat/video.mjs buat | lolos 1 | lolos 2                         sama seperti gaya lain
import { HARGA } from './jatah.mjs'
// Panjang isi, pemilik 1 Jan 2027: "durasi satu konten idealnya sekitar 30 detik, terutama edukasi dan pengenalan produk"; 5 sampai 15 detik untuk tren dan hiburan. [paling pendek, biasanya sampai, paling lama]
export const RENTANG = { panjang: [25, 35, 45], singkat: [5, 15, 20], rekaman: [10, 30, 45] }, PILAR_SINGKAT = ['entertainment', 'engagement', 'trend']
export const durasi = (n, pilar) => n?.rekaman ? 'rekaman' : RENTANG[n?.durasi] ? n.durasi : PILAR_SINGKAT.includes(pilar) ? 'singkat' : 'panjang'
// Satu klip Omni Flash 1.2 di Flow: 3 sampai 15 detik (dilihat di akun pemilik, 1 Jan 2027)
export const MIN_KLIP = 3, MAKS_KLIP5 = 15
export const MAKS_BABAK = 14, MIN_BABAK = 3, MAKS_KATA = 14, MAKS_TEKS = 7, MAKS_PERBAIKI = 3, MAKS_ULANG = 2
const kata = s => (s ?? '').trim().split(/\s+/).filter(Boolean), isi = s => typeof s === 'string' && !!s.trim()
// Lama ucapan dari jumlah suku kata. Diukur 1 Jan 2027 dari 56 kalimat rencana Januari: 4,4 sampai 7,2 suku per detik, biasanya 6
export const suku = s => kata(s).reduce((n, k) => n + (/^[A-Z]{2,}\W*$/.test(k) ? k.replace(/\W/g, '').length : /^\d+\W*$/.test(k) ? 3 : Math.max(1, (k.toLowerCase().match(/ai|au|oi|[aiueo]/g) ?? []).length)), 0), lamaUcap = s => suku(s) / 6.2 + .35
// Tidak boleh diminta ke AI video: alat suntik, darah, kemasan, tulisan, orang bicara
export const LARANG_LIHAT = /\b(jarum|suntik\w*|darah|kemasan|bermerek|merek|logo|sebelum dan sesudah|before after|berbicara|bicara|musik|artis|selebriti|remaja|anak)\b/i

// ---- naskah di plan.json
export const isiNaskah = k => { const n = k.naskah ?? {}; return [n.inti, n.cerita, n.judul, n.isi, n.ajakan, ...(n.babak ?? []).flatMap(b => [b.teks, b.suara]), ...[...(n.halaman ?? []), ...(n.layar ?? [])].flatMap(h => [h.judul, h.isi])].filter(isi) }
export function cekBabak(n, pilar) { const S = [], B = n.babak, jenis = durasi(n, pilar), [pendek, pas, lama] = RENTANG[jenis]; if (n.durasi && !RENTANG[n.durasi]) S.push('naskah: durasi "panjang" atau "singkat"'); if (!Array.isArray(B) || B.length < MIN_BABAK || B.length > MAKS_BABAK) return [`naskahnya ${MIN_BABAK} sampai ${MAKS_BABAK} babak`]
  if (!isi(n.inti)) S.push('naskah: "inti" belum ditulis, satu kalimat pesan utama'); for (const k of ['style', 'cahaya', 'kamera']) if (!isi(n.arah?.[k])) S.push(`naskah: arah "${k}" belum ditulis`); let t = 0
  B.forEach((b, i) => { const no = `babak ${i + 1}`, [a, z] = Array.isArray(b.detik) ? b.detik : []; if (!(z > a) || Math.abs(a - t) > 1e-6) S.push(`${no}: detiknya tidak bersambung, seharusnya mulai di ${t}`); t = z
    for (const k of ['terlihat', 'gerak', 'suara']) if (!isi(b[k])) S.push(`${no}: "${k}" belum ditulis`); if (n.status === 'jadi') return
    if (!isi(b.teks) || kata(b.teks).length > MAKS_TEKS) S.push(`${no}: teks layar 1 sampai ${MAKS_TEKS} kata`); if (kata(b.suara).length > MAKS_KATA) S.push(`${no}: suaranya ${kata(b.suara).length} kata, paling banyak ${MAKS_KATA}`); if (isi(b.suara) && lamaUcap(b.suara) > z - a + .15) S.push(`${no}: kalimatnya terlalu cepat, butuh sekitar ${lamaUcap(b.suara).toFixed(1)} detik, tersedia ${z - a}`)
    const x = !n.rekaman && LARANG_LIHAT.exec(`${b.terlihat} ${b.gerak}`); if (x) S.push(`${no}: "${x[0]}" tidak boleh diminta ke AI video`) })
  if (n.status !== 'jadi' && (t < pendek || t > lama)) S.push(`totalnya ${t} detik. Konten ${jenis} seharusnya ${pendek} sampai ${pas}, paling lama ${lama}`); return S }
const polos = s => (s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
export const hookNaskah = (judul, B) => { const A = [...new Set(polos(judul))], t = new Set(polos([B[0].teks, B[0].suara, B[1]?.suara].join(' '))); return A.filter(x => t.has(x)).length >= A.length * .6 }
export function cekNaskah(k) { const n = k.naskah, salah = [], ingat = [], s = x => salah.push(x); if (!n) return { salah: ['naskah belum ada. Setiap konten di rencana wajib punya naskah'], ingat }; if (!['draf', 'disetujui', 'jadi'].includes(n.status)) s('status naskah: draf, disetujui, atau jadi')
  const halaman = (L, apa, min) => { if (!(L?.length >= min)) s(`naskah: isi "${apa}" paling sedikit ${min}`); L?.forEach((h, i) => { for (const q of ['judul', 'isi', 'terlihat']) if (!isi(h[q])) s(`${apa} ${i + 1}: "${q}" belum ditulis`) }) }
  if (k.jenis === 'reel') { const S = cekBabak(n, k.pilar), pas = RENTANG[durasi(n, k.pilar)][1]; S.forEach(s); if (!S.length) { const t = n.babak.at(-1).detik[1]; if (n.status !== 'jadi') { if (t > pas) ingat.push(`naskahnya ${t} detik, biasanya sampai ${pas}`); if (!hookNaskah(k.judul, n.babak)) s('pembuka naskah tidak memakai judulnya') } } }
  else if (k.jenis === 'carousel') { if (!isi(n.cerita)) s('naskah: "cerita" belum ditulis, satu cerita dari sampul sampai ajakan'); halaman(n.halaman, 'halaman', 3) } else if (k.jenis === 'story') halaman(n.layar, 'layar', 1)
  else for (const q of ['judul', 'isi', 'terlihat', 'ajakan']) if (!isi(n[q])) s(`naskah: "${q}" belum ditulis`)
  return { salah, ingat } }

// ---- waktu akhir dari suara yang sebenarnya. L = lama suara tiap babak (detik). Kelipatan seperempat detik; tiap klip Flow bulat, karena Flow dan kreditnya dihitung per detik
export const AWAL_SUARA = .25, SISA_SUARA = .3, PENUTUP = 1.5, BIAYA_SAMBUNG = 5
// Kredit satu klip Omni Flash 1.2 di 360p, dilihat di akun pemilik 1 Jan 2027: 1 per detik sampai detik ke-10, lalu 2 per detik (15 detik = 20). 720p tiga kalinya
export const kreditKlip = (detik, mutu = '360p') => (Math.min(detik, 10) + Math.max(0, detik - 10) * 2) * (mutu === '720p' ? 3 : 1)
// Membagi babak ke klip: paling hemat kredit, tetapi setiap sambungan tambahan dihitung 5 kredit supaya tidak terpotong-potong. Hasil: [[a, b], ...] atau null
export function bagiKlip(P) { const T = [{ nilai: 0, klip: [] }]; for (let z = 1; z <= P.length; z++) { let baik = null; for (let a = z - 1; a >= 0; a--) { const d = Math.ceil(P.slice(a, z).reduce((n, x) => n + x, 0)); if (d > MAKS_KLIP5) break; if (d < MIN_KLIP || !T[a]) continue; const nilai = T[a].nilai + kreditKlip(d) + naikKredit(d) + BIAYA_SAMBUNG; if (!baik || nilai < baik.nilai || nilai === baik.nilai && T[a].klip.length + 1 < baik.klip.length) baik = { nilai, klip: [...T[a].klip, [a, z]] } } T.push(baik) } return T[P.length]?.klip ?? null }
export function hitungWaktu(L, jenis = 'panjang') { const [pendek, , lama] = RENTANG[jenis]
  const P = L.map((d, i) => Math.ceil((d + AWAL_SUARA + (i === L.length - 1 ? PENUTUP : SISA_SUARA)) * 4 - 1e-6) / 4), jumlah = (a, b) => P.slice(a, b).reduce((n, x) => n + x, 0), lega = i => P[i] - L[i] - (i === L.length - 1 ? PENUTUP - SISA_SUARA : 0), longgar = (a, b) => { let m = a; for (let i = a; i < b; i++) if (lega(i) < lega(m)) m = i; P[m] += .25 } // babak yang paling sempit dilonggarkan dulu
  for (;;) { const K = bagiKlip(P), T = jumlah(0); if (T > lama) throw Error(`suaranya butuh ${T} detik, konten ${jenis} paling lama ${lama}. Pendekkan kalimatnya`); if (!K) throw Error(`ada babak yang lebih dari ${MAKS_KLIP5} detik. Pecah kalimatnya`)
    const ganjil = K.find(([a, b]) => jumlah(a, b) % 1); if (ganjil) { longgar(...ganjil); continue } if (T < pendek) { longgar(0, P.length); continue }
    let t = 0; const babak = P.map(x => { const r = [t, t + x]; t += x; return r }); return { jenis, babak, total: T, bagian: K.map(([a, b], i) => ({ no: i + 1, babak: [a, b], dari: babak[a][0], detik: jumlah(a, b) })) } } }
export const mulaiSuara = (a, z, d, akhir) => a + Math.max(AWAL_SUARA, Math.min(.55, (z - a - d - (akhir ? PENUTUP : 0)) * .3))
// Irama akhir saat diedit (pemilik, 1 Jan 2027: "jeda nya terlalu lama dari 1 kalimat ke kalimat lain"). L sudah berisi 0,15 detik senyap, jadi jeda yang terdengar sekitar 0,25 detik, dan 0,35 setelah pertanyaan
export const JEDA = { awal: .1, biasa: .1, tanya: .2, tutup: 1.6 }
export function irama(L, K) { const bulat = x => Math.round(x * 24) / 24, mulai = []; let t = JEDA.awal; L.forEach((d, i) => { mulai.push(+t.toFixed(3)); t += d + (i === L.length - 1 ? JEDA.tutup : /\?\s*$/.test(K[i]) ? JEDA.tanya : JEDA.biasa) }); const ujung = [0, ...mulai.slice(1).map(x => bulat(x - .06)), bulat(t)]; return { babak: L.map((_, i) => [ujung[i], ujung[i + 1]]), mulai, total: ujung.at(-1) } }
// Meningkatkan resolusi: gratis untuk 10 detik pertama tiap klip, lalu 1 kredit per detik (halaman bantuan Google Flow; yang 7 detik sudah dicoba, tidak memotong kredit). Klip 360p hanya bisa naik ke 720p, klip 720p ke 1080p
export const naikKredit = detik => Math.max(0, Math.ceil(detik) - 10) * HARGA.naik[0]
export const biayaReel = (W, mutu = '360p') => { const klip = W.bagian.map(g => kreditKlip(g.detik, mutu) + naikKredit(g.detik)); return { klip, total: klip.reduce((n, x) => n + x, 0) } }

// ---- naskah -> susunan untuk video3d.mjs
export const susunanUtuh = (u, W, klip, sasaran) => ({ sasaran, maskot: 'tanpa', durasi: u.durasi, adegan: u.babak.map((b, i) => ({ pakai: 'utuh', klip, detik: W.babak[i], gambaran: b.terlihat, teks: b.teks, ucap: b.suara, ...(b.baca ? { baca: b.baca } : {}), ...(i === u.babak.length - 1 ? { merek: 'Koreal', ...(u.kontak ? { kontak: true } : {}) } : {}) })) })

// ---- brief ke Gemini. Claude tidak menulis promptnya
const det = x => String(x).replace(/\.0$/, ''), kode = (a, b) => `[${det(a)}-${det(b)}s]`
export const timecode = (W, g) => W.babak.slice(...g.babak).map(([a, z]) => kode(a - g.dari, z - g.dari))
export const WAJIB = 'Full-frame image filling the whole screen from edge to edge. Single continuous unbroken shot, no scene cuts, no black frames. No text, no logo, no speech, no music.'
const ADA_ORANG = /perempuan|dokter|wajah|pipi|dahi|tangan|jari|\bia\b/i
export const adaOrang = u => u.babak.some(b => ADA_ORANG.test(b.terlihat))
export function brief(judul, u, W) { const orang = adaOrang(u)
  return `Anda penulis prompt untuk Google Flow (model Omni Flash 1.2, video tegak 9:16). Tulis promptnya dari storyboard di bawah. Storyboard sudah disetujui, jadi isi, urutan, dan detiknya tidak diubah.

JUDUL: ${judul}
INTI: ${u.inti}
STYLE: ${u.arah.style}
CAHAYA: ${u.arah.cahaya}
KAMERA: ${u.arah.kamera}

${W.bagian.length > 1 ? `Videonya ${W.total} detik, dibuat sebagai ${W.bagian.length} klip di Flow (${W.bagian.map(g => g.detik + ' detik').join(', ')}), lalu digabung. Klip 2 dan seterusnya dimulai dari gambar terakhir klip sebelumnya, jadi semuanya harus terasa satu pengambilan yang menyambung, bukan video yang berbeda.` : `Videonya ${W.total} detik, satu klip di Flow.`}

${W.bagian.map(g => `KLIP ${g.no}, ${g.detik} detik. Detiknya dihitung dari 0${g.no > 1 ? `. Gambar pertamanya sama persis dengan gambar terakhir klip ${g.no - 1}` : ''}:\n${timecode(W, g).map((t, j) => { const b = u.babak[g.babak[0] + j]; return `${t} (babak ${g.babak[0] + j + 1})\n  Terlihat: ${b.terlihat}\n  Gerak: ${b.gerak}\n  Kalimat suaranya, dipasang belakangan, jangan dimasukkan ke prompt: "${b.suara}"` }).join('\n')}`).join('\n\n')}

ATURAN PROMPT
1. Bahasa Inggris. Satu prompt untuk tiap klip, jadi ${W.bagian.length} prompt. Mulai dengan satu atau dua kalimat kamera, orang, tempat, cahaya, dan gaya. Lalu satu baris untuk tiap timecode, persis seperti di atas, misalnya ${timecode(W, W.bagian[0])[0]}.
2. Kamera atau bendanya terus bergerak pelan sampai detik terakhir tiap babak, tidak pernah diam. Tiap babak memperlihatkan isi kalimat suaranya dengan benda dan gerakan yang jelas. Gerakan mulai sejak setengah detik pertama.
3. Perpindahan antarbabak lewat gerakan kamera yang menyambung, misalnya masuk menembus permukaan kulit, bukan berganti gambar. Tidak ada kedip, layar hitam, atau ganti scene mendadak. Klip 2 dan seterusnya melanjutkan gerakan kamera dari tempat yang sama: awali dengan "Continuing from the first frame". Setiap klip ditutup dengan gerakan yang melambat dan gambar yang jelas, supaya klip berikutnya bisa menyambung.
4. ${orang ? 'Tulis satu deskripsi orang (jelas dewasa, pakai kata "adult", sebutkan rambut, baju, dan usianya paling muda akhir dua puluhan) dan satu deskripsi tempat. Kedua deskripsi itu ditulis ulang kata demi kata di SETIAP prompt, supaya orang dan tempatnya sama.' : 'Tidak ada orang di video ini: isi "orang" dengan teks kosong. Tulis satu deskripsi tempat, dan tulis ulang kata demi kata di SETIAP prompt.'}
5. Gaya gambar: minimalis, estetik, bersih. Putih murni dan biru debu, sedikit mawar, cahaya siang dari kiri, putih bersih tapi tidak silau, bloom halus hanya di highlight, kulit nyata dengan pori, kamera tenang.
6. Gambarnya memenuhi seluruh layar dari tepi ke tepi. Seperempat atas dan sepertiga bawah nanti ditempati tulisan, jadi di sana cukup latar tempat yang sederhana atau bagian gambar yang lembut. Jangan menulis pembagian layar (misalnya "top quarter" atau "bottom third") di prompt: Flow membacanya sebagai bingkai kosong.
7. Jangan menyebut, juga sebagai larangan: jarum, alat suntik, darah, kemasan, kotak, botol, merek, sebelum dan sesudah, orang terkenal, anak atau remaja, orang yang berbicara.
8. Keadaan kulit orangnya sama di awal dan di akhir: jangan menulis wajahnya kusam lalu menjadi cerah, halus, atau sehat. Yang berubah hanya adegan di dalam kulit.
9. Akhiri setiap prompt dengan kalimat ini, persis: "${WAJIB}"
10. Tiap prompt paling panjang 1800 huruf.

JAWAB hanya JSON, tanpa penjelasan:
{"orang": "deskripsi orang dalam bahasa Inggris", "tempat": "deskripsi tempat dalam bahasa Inggris", "bagian": [{"prompt": "prompt klip 1", "arti": ["babak pertama klip ini dalam satu kalimat bahasa Indonesia", "satu kalimat untuk tiap babak"]}]}
"bagian" berisi tepat ${W.bagian.length} isian, satu untuk tiap klip, berurutan.` }
const LARANG_PROMPT = /\b(needles?|syringes?|inject\w*|blood\w*|packag\w*|box(?:es)?|bottles?|vials?|brand\w*|labels?|logos?|text|captions?|subtitles?|lettering|celebrit\w*|before[- ]and[- ]after|speak\w*|talk\w*|says|saying|music|cuts? to|fades? to black|girls?|boys?|teen\w*|child\w*|kids?|young)\b/i
export function periksaPrompt(j, u, W) { const S = [], B = j?.bagian; if (!Array.isArray(B) || B.length !== W.bagian.length) return [`"bagian" harus berisi ${W.bagian.length} prompt, satu untuk tiap klip`]; const rata = s => s.toLowerCase().replace(/\s+/g, ' ').replace(/[.,;]+$/, '').trim(), orang = adaOrang(u)
  if (!isi(j.tempat)) S.push('"tempat" belum diisi'); if (orang && !(isi(j.orang) && /\badult\b/i.test(j.orang))) S.push('"orang" harus berisi deskripsi dengan kata "adult"')
  B.forEach((b, i) => { const g = W.bagian[i], no = `klip ${g.no}`, p = b?.prompt; if (!isi(p)) return S.push(`${no}: promptnya kosong`); const mau = timecode(W, g), ada = [...p.matchAll(/\[\s*(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)\s*s?\s*\]/g)].map(m => kode(+m[1], +m[2]))
    if (ada.join() !== mau.join()) S.push(`${no}: timecodenya ${ada.join(' ') || 'tidak ada'}, seharusnya ${mau.join(' ')}`); if (!p.trim().endsWith(WAJIB)) S.push(`${no}: kalimat penutupnya harus persis "${WAJIB}"`)
    const bg = /\b(top|bottom|upper|lower)[ -](quarter|third|half)\b|\b(letterbox\w*|borders?|margins?)\b/i.exec(p); if (bg) S.push(`${no}: jangan menulis "${bg[0]}", Flow membacanya sebagai bingkai kosong`)
    const x = LARANG_PROMPT.exec(p.replaceAll(WAJIB, ' ')); if (x) S.push(`${no}: tidak boleh berisi "${x[0]}"`); if (p.length > 1800) S.push(`${no}: ${p.length} huruf, paling panjang 1800`); if (/\b(yang|dengan|kulit|dan|cahaya|perempuan)\b/i.test(p)) S.push(`${no}: harus seluruhnya bahasa Inggris`)
    for (const [k, v] of [['orang', orang ? j.orang : ''], ['tempat', j.tempat]]) if (isi(v) && !rata(p).includes(rata(v))) S.push(`${no}: deskripsi ${k} harus ditulis ulang kata demi kata: "${v}"`); if (!(b.arti?.length === mau.length && b.arti.every(isi))) S.push(`${no}: "arti" berisi ${mau.length} kalimat, satu untuk tiap timecode`) })
  return S }
// tulis(pesan) -> teks JSON dari Gemini. Salah: daftar kesalahannya dikirim balik, paling banyak MAKS_PERBAIKI kali
const perbaiki = S => ({ dari: 'user', teks: `Ada yang belum sesuai. Perbaiki hanya ini, lalu jawab lagi dengan JSON lengkap:\n- ${S.join('\n- ')}` })
// lanjut: { jawaban, catatan, sudah } bila Claude menemukan isi yang tidak sesuai di prompt yang sudah ada
export async function mintaPrompt(judul, u, W, tulis, lanjut) { const P = [{ dari: 'user', teks: brief(judul, u, W) }]; if (lanjut) { if (lanjut.sudah >= MAKS_PERBAIKI) throw Error(`prompt ini sudah diperbaiki ${MAKS_PERBAIKI} kali`); P.push({ dari: 'model', teks: JSON.stringify(lanjut.jawaban) }, perbaiki([lanjut.catatan])) } for (let n = lanjut ? lanjut.sudah + 1 : 0; ; n++) { const t = await tulis(P); let j, S; try { j = JSON.parse(t.replace(/^\s*```(?:json)?|```\s*$/g, '')); S = periksaPrompt(j, u, W) } catch { S = ['jawabannya bukan JSON yang bisa dibaca'] } if (!S.length) return { ...j, perbaikan: n }; if (n >= MAKS_PERBAIKI) throw Error(`prompt dari Gemini masih salah setelah ${MAKS_PERBAIKI} kali diperbaiki: ${S.join('; ')}`); P.push({ dari: 'model', teks: t }, perbaiki(S)) } }

// ---- pesan storyboard untuk pemilik
const koma = x => String(+(+x).toFixed(1)).replace('.', ',')
export const waktuBabak = ([a, z]) => `detik ${koma(a)} sampai ${koma(z)}`
export function pesanUtuh(judul, u, W, { sisa, mutu = '360p', dokter }) { const b = biayaReel(W, mutu), n = W.bagian.length
  return `STORYBOARD REEL\n${judul}\n\nInti: ${u.inti}\nGaya: Reel Utuh, ${n > 1 ? `${n} klip Google Flow yang menyambung` : 'satu klip Google Flow'}\nPanjang: ${koma(W.total)} detik, ${u.babak.length} babak. Waktunya dari suara yang sudah direkam.\n\n${W.bagian.map((g, q) => `KLIP ${g.no} (${g.detik} detik, ${b.klip[q]} kredit)\n\n${u.babak.slice(...g.babak).map((x, j) => { const i = g.babak[0] + j; return `Babak ${i + 1} (${waktuBabak(W.babak[i])})\nTerlihat: ${x.terlihat}\nGerak: ${x.gerak}\nTeks layar: ${x.teks}\nSuara: "${x.suara}"` }).join('\n\n')}`).join('\n\n')}\n\nKredit Flow: ${b.total}${n > 1 ? ` (${b.klip.join(' + ')})` : ''}. Sisa ${sisa}.${dokter ? '\nKonten ini masih menunggu dokter: promptnya baru dibuat setelah dokter mengecek kalimatnya.' : ''}\n\nLanjut dibuat?\n1. Ya\n2. Tidak (batal atau ada revisi)\n\nBalas angkanya saja.` }
