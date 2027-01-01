// Klip video lewat API resmi Gemini (Gemini Omni 1.2 Flash). Berbayar per detik, terpisah dari jatah Google Flow. Dokumentasi dibaca 1 Jan 2027.
//   node alat/gemini.mjs cek                                    apakah kuncinya sudah tersimpan (tanpa biaya)
//   node alat/gemini.mjs klip NAMA "prompt inggris"             perkiraan biaya saja, tidak ada yang dikirim
//   node alat/gemini.mjs klip NAMA "prompt inggris" --bayar     membuat klipnya -> studio/aset-konten/NAMA.mp4
//   pilihan: --detik 8 (3 sampai 15)   --mutu 720p (360p, 720p, 1080p)   --awal GAMBAR (acuan, misalnya wajah dari klip sebelumnya)
//   node alat/gemini.mjs teks                                   model teks gratis yang tersedia untuk menulis prompt (tanpa biaya). Dipakai alat/video.mjs prompt, gaya 5
// Video dari konten plan memakai alat/video.mjs, yang memanggil alat ini. Dengan --bayar selalu muncul tombol izin (penjaga.mjs)
// Kuncinya dipasang pemilik lewat ./sambung-gemini.sh dan disimpan di Keychain. Alat ini tidak pernah menampilkannya.
import { spawnSync } from 'node:child_process'; import { existsSync, readFileSync, writeFileSync, mkdirSync, realpathSync, rmSync } from 'node:fs'; import { join, dirname, extname, resolve, basename } from 'node:path'; import { fileURLToPath } from 'node:url'; import { promptFlow } from './studio.mjs'
const AKAR = join(dirname(fileURLToPath(import.meta.url)), '../studio'), CATATAN = join(AKAR, 'catatan.json'), API = 'https://generativelanguage.googleapis.com/v1beta/'
// Pemilik, 1 Jan 2027: "free tier brok, bukan bayar". API video Gemini tidak punya jatah gratis, jadi terkunci sampai pemilik sendiri memintanya
export const bolehBayar = () => JSON.parse(readFileSync(join(AKAR, '../config/batas.json'), 'utf8')).gemini_berbayar === true, TERKUNCI = 'jalur API Gemini berbayar dan dikunci pemilik. Pakai Google Flow yang gratis: node alat/video.mjs kirim hasil/FOLDER'
export const MODEL = 'gemini-omni-1.2-flash'
export const HARGA = { '360p': .0232, '720p': .0696, '1080p': .1043 } // USD per detik: token per detik x $12 per 1 juta token
export const biaya = (mutu, detik) => Math.ceil(HARGA[mutu] * detik * 100) / 100
const JENIS = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' }
export function permintaan({ prompt, detik = 8, mutu = '720p', awal }) {
  if (!Number.isInteger(detik) || detik < 3 || detik > 15) throw Error('--detik: 3 sampai 15')
  if (!HARGA[mutu]) throw Error('--mutu: ' + Object.keys(HARGA).join(', '))
  const teks = promptFlow(prompt)
  if (awal && !JENIS[extname(awal).toLowerCase()]) throw Error('--awal harus PNG atau JPG')
  if (awal && /[\\/]aset[\\/]produk[\\/]|klinik-/.test(awal)) throw Error('foto produk tidak dikirim ke AI video, karena tulisan labelnya berubah')
  return { model: MODEL, input: awal ? [{ type: 'image', data: readFileSync(awal).toString('base64'), mime_type: JENIS[extname(awal).toLowerCase()] }, { type: 'text', text: teks }] : teks, response_format: { type: 'video', aspect_ratio: '9:16', resolution: mutu, duration: detik + 's' } }
}
// Videonya bisa datang langsung (data) atau sebagai alamat berkas (uri)
export const ambilVideo = j => (j.steps ?? []).filter(s => s.type === 'model_output').flatMap(s => s.content ?? []).find(c => c.type === 'video' && (c.data || c.uri))
export function sebab(kode, j) { const s = j?.error?.message ?? ''; if (kode === 401 || kode === 403 || /api key/i.test(s)) return 'Google menolak kuncinya. Pemilik menjalankan ./sambung-gemini.sh lagi'; if (kode === 429 || /quota|billing|credit/i.test(s)) return 'saldo atau batas pemakaian API Gemini habis, atau penagihannya belum aktif'; return `Gemini menolak permintaan (${kode}). ${s.slice(0, 300)}` }
const kunci = () => { const r = spawnSync('security', ['find-generic-password', '-a', 'koreal', '-s', 'koreal-gemini', '-w'], { encoding: 'utf8' }), k = r.stdout?.trim(); if (r.status || !k) throw Error('API key Gemini belum dipasang. Pemilik menjalankan ./sambung-gemini.sh di Terminal'); return k }
const minta = async (alamat, k, isi, menit = 9) => { const r = await fetch(alamat, { method: isi ? 'POST' : 'GET', headers: { 'x-goog-api-key': k, ...(isi ? { 'Content-Type': 'application/json' } : {}) }, body: isi && JSON.stringify(isi), signal: AbortSignal.timeout(menit * 60e3) }); if (!r.ok) throw Error(sebab(r.status, await r.json().catch(() => null))); return r }
// Model teks untuk menulis prompt Flow (gaya 5, diminta pemilik 1 Jan 2027). Hanya model di config/batas.json, yang sudah dipastikan punya jatah gratis; API video tetap terkunci
export const MODEL_GRATIS = ['gemini-4-hydrogen', 'gemini-3.8-flash']
export const modelTeks = (b = JSON.parse(readFileSync(join(AKAR, '../config/batas.json'), 'utf8'))) => b.gemini_teks?.gratis_dicek ? (b.gemini_teks.model ?? []).filter(m => MODEL_GRATIS.includes(m)) : []
// Yang tidak boleh keluar dari komputer ini: harga, nomor telepon, token
export function amanDikirim(t) { const x = /\bRp\s*\d|\b\d[\d.,]*\s*(ribu|juta|rb|jt)\b|(\+62|\b0)[\s-]?8\d[\d\s-]{7,}|\b\d{6,}:[\w-]{20,}|\bAIza[\w-]{20,}|\b(sk|ghp|EAA)[\w-]{20,}|[\w.+-]+@[\w-]+\.\w{2,}/i.exec(t); if (x) throw Error('briefnya berisi harga, nomor telepon, surel, atau token. Itu tidak dikirim ke Gemini'); return t }
export const isiTeks = pesan => ({ contents: pesan.map(p => ({ role: p.dari === 'model' ? 'model' : 'user', parts: [{ text: amanDikirim(p.teks) }] })), generationConfig: { responseMimeType: 'application/json', temperature: .6 } })
export async function tulisTeks(pesan, panggil = (m, isi) => minta(`${API}models/${m}:generateContent`, kunci(), isi, 2).then(r => r.json())) { const M = modelTeks(), G = []; if (!M.length) throw Error('model teks gratis belum dipastikan di config/batas.json'); const isi = isiTeks(pesan)
  for (const m of M) try { const j = await panggil(m, isi), t = j.candidates?.[0]?.content?.parts?.filter(p => !p.thought).map(p => p.text ?? '').join(''); if (!t?.trim()) throw Error(`tidak menjawab (${j.promptFeedback?.blockReason ?? j.candidates?.[0]?.finishReason ?? 'kosong'})`); return { model: m, teks: t } } catch (e) { G.push(`${m}: ${e.message}`) }
  throw Error(G.join('; ')) }
async function isiVideo(v, k) {
  if (v.data) return Buffer.from(v.data, 'base64')
  const id = /files\/([\w-]+)/.exec(v.uri)?.[1]; if (!id) throw Error('alamat video dari Gemini tidak dikenali')
  for (let i = 0; i < 60; i++) { const f = await (await minta(API + 'files/' + id, k, null, 1)).json(); if (f.state === 'FAILED') throw Error('Gemini gagal menyiapkan videonya'); if (f.state === 'ACTIVE') return Buffer.from(await (await minta(`${API}files/${id}:download?alt=media`, k)).arrayBuffer()); await new Promise(ok => setTimeout(ok, 5e3)) }
  throw Error('video belum siap setelah 5 menit. ID berkasnya: ' + id)
}
const catat = x => { const L = existsSync(CATATAN) ? JSON.parse(readFileSync(CATATAN, 'utf8')) : []; writeFileSync(CATATAN, JSON.stringify([...L.filter(y => y.berkas !== x.berkas), { ...x, waktu: new Date().toISOString() }], null, 1)) }
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) try {
  const a = process.argv.slice(2), bayar = a.includes('--bayar'); if (bayar) a.splice(a.indexOf('--bayar'), 1)
  const ambil = o => { const i = a.indexOf(o); if (i < 0) return; const v = a.splice(i, 2)[1]; if (!v) throw Error(o + ' belum diisi'); return v }, detik = Number(ambil('--detik') ?? 8), mutu = ambil('--mutu') ?? '720p', awal0 = ambil('--awal'), awal = awal0 && resolve(awal0), [apa, nama, prompt, ...sisa] = a
  if (sisa.length || a.some(x => x.startsWith('--'))) throw Error('pilihan tidak dikenal: ' + (a.find(x => x.startsWith('--')) ?? sisa[0]))
  if (apa === 'cek') { const j = await (await minta(API + 'models?pageSize=1000', kunci(), null, 1)).json(); console.log((j.models ?? []).some(m => m.name?.endsWith(MODEL)) ? 'Gemini: tersambung' : 'Gemini: kunci benar, tetapi model videonya tidak terlihat. Cek penagihan di AI Studio') }
  else if (apa === 'klip') {
    if (!/^[a-z0-9-]{2,60}$/.test(nama ?? '')) throw Error('nama: huruf kecil, angka, dan tanda hubung'); if (!prompt?.trim()) throw Error('promptnya belum ditulis'); if (awal && !existsSync(awal)) throw Error('gambar tidak ada: ' + awal)
    const b = `aset-konten/${nama}.mp4`, f = join(AKAR, b), isi = permintaan({ prompt, detik, mutu, awal }), usd = biaya(mutu, detik); if (existsSync(f)) throw Error(b + ' sudah ada, pakai nama lain')
    if (!bayar) console.log(`Perkiraan biaya: $${usd.toFixed(2)} untuk ${detik} detik ${mutu}. Belum ada yang dikirim. ${bolehBayar() ? 'Setelah pemilik setuju, ulangi dengan --bayar' : 'Jalur ini dikunci pemilik; pakai Google Flow yang gratis'}`)
    else if (!bolehBayar()) throw Error(TERKUNCI)
    else {
      const k = kunci(), j = await (await minta(API + 'interactions', k, isi)).json(), v = ambilVideo(j); if (!v) throw Error('Gemini tidak mengembalikan video, mungkin permintaannya ditolak penyaring. Cek pemakaian di AI Studio sebelum mengulang')
      mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, await isiVideo(v, k), { flag: 'wx' })
      const p = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }); if (p.status || !p.stdout.trim()) { rmSync(f); throw Error('berkas dari Gemini bukan video yang bisa dibuka') }
      catat({ berkas: b, dari: 'Gemini API', permintaan: promptFlow(prompt), biaya: `perkiraan $${usd.toFixed(2)}`, ...(awal ? { acuan: [basename(awal)] } : {}) }); console.log(`studio/${b} (${p.stdout.trim().replace(/\s+/g, ', ')} detik), perkiraan $${usd.toFixed(2)}. Suaranya dibuang saat digabung`)
    }
  } else if (apa === 'teks') { const j = await (await minta(API + 'models?pageSize=1000', kunci(), null, 1)).json(), A = modelTeks().filter(m => (j.models ?? []).some(x => x.name === 'models/' + m && x.supportedGenerationMethods?.includes('generateContent'))); if (!A.length) throw Error('tidak ada model teks gratis yang tersedia. Pakai: node alat/video.mjs prompt hasil/FOLDER --tempel'); console.log('Model teks gratis yang tersedia: ' + A.join(', ')) }
  else throw Error('pilihan: cek, klip, teks')
} catch (e) { console.error('BATAL: ' + (e.name === 'TimeoutError' || /fetch failed|terminated/.test(e.message) ? 'sambungan ke Gemini terputus atau terlalu lama. Cek pemakaian di AI Studio sebelum mengulang, supaya tidak membayar dua kali' : e.message)); process.exit(1) }
