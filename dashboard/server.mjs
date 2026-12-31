// Tampilan kantor 3D. Hanya bisa dibuka dari laptop ini. Data asli dari data/kejadian.jsonl, hasil/, dan skenario/.
import http from 'node:http'
import { realpathSync, readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { extname, join, relative, resolve, sep } from 'node:path'
import { periksa } from '../alat/klaim.mjs'
const ROOT = fileURLToPath(new URL('..', import.meta.url)), di = (...p) => join(ROOT, ...p)
const JENIS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.md': 'text/plain; charset=utf-8' }
const json = (p, lain) => { try { return JSON.parse(readFileSync(di(p), 'utf8')) } catch { return lain } }
const isi = p => existsSync(di(p)) ? readdirSync(di(p)) : []
const kecil = t => t ? t[0].toLowerCase() + t.slice(1) : ''
const KAMAR = { direktur: 'manajer', naskah: 'naskah', visual: 'desain', video: 'video', audio: 'narator', pemeriksa: 'kode', analis: 'data' }
const LANJUTAN = /^\s*(ya|iya|ok|oke|setuju|lanjut|tidak|jangan|revisi|ganti|batal)\b/i

/** catatan tim Koreal -> catatan kamar di gedung 3D */
export function petakan(baris, kini = Date.now()) {
  const log = [], aktif = new Map(), iklan = {}; let tugas = false, izin = null
  for (const b of baris) {
    let e; try { e = JSON.parse(b) } catch { continue }
    const t = e.teks ?? ''
    if (e.tim === 'sosmed-ads' && (e.jenis === 'mulai' || iklan.x === undefined || /iklan|meta ads/i.test(t))) iklan.x = /iklan|\bads\b|meta|budget/i.test(t)
    const orang = e.tim === 'sosmed-ads' ? (iklan.x ? 'iklan' : 'sosmed') : e.tim === 'video' && /^Merender/.test(t) ? 'kamera' : KAMAR[e.tim]
    if (!orang) continue
    const tulis = (aksi, teks, o = orang) => log.push({ t: e.w, orang: o, aksi, teks })
    if (izin && (izin.tim === e.tim || e.jenis === 'pesan')) izin = null
    if (e.jenis === 'pesan') { const lanjut = tugas && LANJUTAN.test(t); tugas = true; tulis(lanjut ? 'kerja' : 'mulai', `menerima ${lanjut ? 'jawaban' : 'tugas'}: ${t}`) }
    else if (e.jenis === 'mulai') { tulis('mulai', kecil(t) || 'mulai bekerja'); aktif.set(e.tim, { orang, w: e.w }) }
    else if (e.jenis === 'langkah') { tulis('kerja', kecil(t)); if (e.tim !== 'direktur') aktif.set(e.tim, { orang, w: e.w }) }
    else if (e.jenis === 'izin') { tulis('kerja', `menunggu izin: ${kecil(t)}`); izin = { tim: e.tim, orang, teks: t, t: e.w } }
    else if (e.jenis === 'tolak') tulis('kerja', `ditahan pengaman: ${kecil(t)}`)
    else if (e.jenis === 'selesai') { aktif.delete(e.tim); if (e.tim === 'direktur') { aktif.clear(); tulis('selesai', 'tugas selesai', 'semua') } else tulis('kerja', 'selesai, pekerjaan diserahkan') }
  }
  return { log: log.slice(-240), aktif: [...aktif.values()].filter(a => kini - a.w < 18e5).map(a => a.orang), izin }
}
const alamat = f => '/hasil/' + relative(di('hasil'), f).split(sep).map(encodeURIComponent).join('/')
function hasil() {
  if (!existsSync(di('hasil'))) return []
  return readdirSync(di('hasil'), { recursive: true }).map(f => di('hasil', String(f))).filter(f => /\.(png|mp4|md)$/.test(f)).map(f => {
    const v = f.endsWith('.mp4'), g = f.endsWith('.png') ? f : v ? f.replace(/\.mp4$/, '.jpg') : ''
    return { nama: f.split(sep).pop().replace(/\.\w+$/, ''), orang: v ? 'video' : g ? 'desain' : 'naskah', jalan: alamat(f), gambar: g && existsSync(g) ? alamat(g) : null, t: statSync(f).mtimeMs }
  }).sort((a, b) => b.t - a.t)
}
function naskah() { // video animasi terakhir, plus hasil periksa klaim yang sebenarnya untuk layar Pemeriksa
  const f = isi('skenario').filter(f => json('skenario/' + f, {}).langkah).map(f => 'skenario/' + f).sort((a, b) => statSync(di(b)).mtimeMs - statSync(di(a)).mtimeMs)[0], d = f && json(f, null)
  if (!d) return null
  const g = a => { const s = a.join(' ').toLowerCase(); return s[0].toUpperCase() + s.slice(1) }
  const kode = isi('skenario').filter(f => /^iklan-.*json$/.test(f)).slice(0, 8).map(f => { try { return `"${f.replace(/\.json$/, '')}": ${periksa(readFileSync(di('skenario', f), 'utf8'), { iklan: true }).lolos ? 'lolos' : 'DITOLAK'}` } catch { return `"${f}": gagal diperiksa` } })
  return { nama: g(d.hook), contoh: false, jenis: 'video', suara: false, musik: true, kode, bagian: [{ jenis: 'pembuka', teks: g(d.hook), durasi: 3.2 }, ...d.langkah.map(l => ({ jenis: 'langkah', teks: g(l.judul), durasi: 3.5 })), { jenis: 'penutup', teks: g(d.tutup), durasi: 3.8 }] }
}
function berjalan() { return isi('data/proses').filter(f => f.endsWith('.json')).flatMap(f => { const p = json('data/proses/' + f, null); return p && Date.now() - p.t < 20000 ? [{ gambar: null, ...p }] : [] }) }
export function keadaan() {
  let b = []; try { b = readFileSync(di('data/kejadian.jsonl'), 'utf8').trim().split('\n').slice(-600) } catch {}
  const h = hasil(), k = new Date(), hari = new Date(k - k.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), aset = isi('aset')
  return { bisnis: 'Koreal', contoh: false, ...petakan(b), hasil: h.slice(0, 24), jumlah: h.length, proses: berjalan(), naskah: naskah(),
    bahan: { foto: aset.filter(f => /\.(png|jpe?g|webp)$/i.test(f)).length, klip: aset.filter(f => /\.(mp4|mov|webm)$/i.test(f)).length, catatan: isi('pengetahuan').length, laporan: isi('data/iklan').length },
    pos: json('skenario/kalender.json', { isi: [] }).isi.filter(p => p.status === 'tunggu' || (p.tanggal >= hari && p.status !== 'tayang')).sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam)).slice(0, 7) }
}
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173), TETAP = { '/': 'index.html', '/kantor.js': 'kantor.js', '/jakarta.woff2': 'jakarta.woff2' }
  http.createServer((q, r) => {
    const tolak = k => r.writeHead(k).end()
    if (![`127.0.0.1:${port}`, `localhost:${port}`].includes(q.headers.host)) return tolak(403) // situs lain tidak boleh membaca kantor ini
    let u; try { u = decodeURIComponent(q.url.split('?')[0]) } catch { return tolak(400) }
    if (u === '/api/keadaan') { r.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }); return r.end(JSON.stringify(keadaan())) }
    let f = TETAP[u] && di('dashboard', TETAP[u])
    if (!f && u.startsWith('/hasil/')) { f = resolve(ROOT, '.' + u); if (!f.startsWith(di('hasil') + sep)) f = null }
    if (!f || !JENIS[extname(f)] || !existsSync(f)) return tolak(404)
    const isiF = readFileSync(f), h = { 'content-type': JENIS[extname(f)], 'x-content-type-options': 'nosniff', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' }, m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range ?? '')
    if (m && +m[1] < isiF.length) { const a = +m[1], z = Math.min(m[2] ? +m[2] : Infinity, isiF.length - 1); r.writeHead(206, { ...h, 'content-range': `bytes ${a}-${z}/${isiF.length}` }); return r.end(isiF.subarray(a, z + 1)) }
    r.writeHead(200, h); r.end(isiF)
  }).listen(port, '127.0.0.1', () => console.log(`Kantor: http://localhost:${port}`))
}
