// Video 3D dari bank adegan siap pakai (tanpa Blender). Ganti teks, label, urutan adegan, maskot, dan ucapan lewat JSON.
// node alat/video3d.mjs skenario/kulit-3d.json hasil/draf/kulit-3d.mp4          -> video jadi
// node alat/video3d.mjs skenario/kulit-3d.json hasil/draf/cek.jpg 1.2,4.2,8     -> lihat beberapa detik dulu
// "maskot": "dokter" | "tetesan" | "keduanya" | "tanpa", dan "ucap" di tiap adegan = kalimat yang diucapkan suara AI (panjang adegan mengikuti kalimatnya)
import { spawn, spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs'
import { once } from 'node:events'; import { tmpdir } from 'node:os'; import { join, dirname, resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'
import { periksa } from './klaim.mjs'; import { musik } from './adegan3d/musik.mjs'; import { maskot, CHROME, SIKAP, TOKOH } from './maskot/gerak.mjs'
const D = join(dirname(fileURLToPath(import.meta.url)), 'adegan3d'), SUARA = join(D, '../suara'), FPS = 24, CATATAN = 'Ilustrasi edukasi, bukan hasil pemakaian', CAP = ['KOREAL', '@koreal02'], henti = s => { console.error('BATAL: ' + s); process.exit(1) }
// potongan bank: frame awal/akhir, waktu judul, dan tempat label [titik, muncul, hilang, x, y, [x, y, geser titik] bila ada maskot atau suara]
export const BANK = {
  orang: { sumber: 'orang', f: [0, 115], isi: { judul: 'Ada apa di|bawah kulit?' }, guna: 'perempuan 3D, kamera masuk ke pipi' },
  lapisan: { sumber: 'dalam', f: [0, 74], waktu: [1, 3], isi: { judul: '', tanda: { EPIDERMIS: 'Epidermis', FOLIKEL: 'Folikel rambut', DERMIS: 'Dermis' } }, label: [['EPIDERMIS', 1, 3, 250, 700], ['FOLIKEL', 1.2, 3, 820, 1010], ['DERMIS', 1.4, 3, 330, 1230, [230, 985]]], guna: 'potongan kulit utuh' },
  epidermis: { sumber: 'dalam', f: [74, 186], waktu: [1.5, 4.6], isi: { judul: 'Epidermis', tanda: { LAPISAN: 'Lapisan tanduk', BASAL: 'Sel basal' } }, label: [['LAPISAN', 2.1, 4.5, 330, 600], ['BASAL', 2.5, 4.5, 800, 1290, [860, 1120]]], guna: 'sel kulit, kuman memantul' },
  dermis: { sumber: 'dalam', f: [186, 274], waktu: [1.05, 3.6], isi: { judul: 'Dermis', tanda: { DARAH: 'Pembuluh darah', KOLAGEN: 'Kolagen' } }, label: [['DARAH', 1.55, 3.6, 300, 640], ['KOLAGEN', 2.05, 3.6, 780, 1270, [840, 1120, .2, .12]]], guna: 'pembuluh darah dan kolagen' },
  ha: { sumber: 'dalam', f: [274, 366], waktu: [1.1, 3.8], isi: { judul: 'Hyaluronic acid', tanda: {} }, label: [], guna: 'rantai molekul tersusun' },
  air: { sumber: 'dalam', f: [366, 458], waktu: [.25, 3.7], isi: { judul: 'Mengikat air', tanda: {} }, label: [], guna: 'air menempel ke rantai' },
  kolagen: { sumber: 'kolagen', f: [0, 116], waktu: [.4, 4.4], isi: { judul: 'Kolagen', tanda: { FIBROBLAS: 'Fibroblas', SERAT: 'Serat kolagen' } }, label: [['FIBROBLAS', .9, 4.4, 250, 1260, [215, 1060]], ['SERAT', 2.2, 4.4, 790, 560]], guna: 'sel fibroblas menumbuhkan serat berpilin' },
  pori: { sumber: 'pori', f: [0, 116], waktu: [.4, 4.4], isi: { judul: 'Pori', tanda: { KELENJAR: 'Kelenjar minyak', PORI: 'Saluran pori', MINYAK: 'Minyak (sebum)' } }, label: [['KELENJAR', .9, 3.4, 235, 1050, [830, 1110, .45, .1]], ['PORI', 1.7, 3.2, 850, 1010, [860, 900]], ['MINYAK', 3.1, 4.5, 800, 560]], guna: 'minyak naik lewat pori ke permukaan' },
  pigmen: { sumber: 'pigmen', f: [0, 116], waktu: [.4, 4.4], isi: { judul: 'Pigmen', tanda: { MELANOSIT: 'Melanosit', MELANIN: 'Melanin' } }, label: [['MELANOSIT', .9, 4.4, 270, 1240, [860, 1170, .09, .055]], ['MELANIN', 2, 4.4, 820, 640]], guna: 'sel pigmen mengirim melanin, kulit menggelap' },
  injeksi: { sumber: 'injeksi', f: [0, 196], waktu: [.4, 7.6], isi: { judul: 'Injeksi intradermal', tanda: { JARUM: 'Jarum', DERMIS: 'Dermis', CAIRAN: 'Cairan di dermis' } }, label: [['JARUM', 1, 3.4, 300, 640], ['DERMIS', 1.6, 4, 240, 1220, [800, 1180, .25, 0]], ['CAIRAN', 4.6, 7.6, 760, 1260, [800, 1200]]], guna: 'jarum masuk ke dermis, cairan membentuk benjolan kecil' },
  tetes: { sumber: 'serum', f: [0, 108], waktu: [2.5, 4.3], isi: { judul: 'Serum menetes di kulit' }, guna: 'tetes serum jatuh lambat dan memercik (Three.js)' },
  resap: { sumber: 'serum', f: [108, 186], waktu: [.35, 3.0], isi: { judul: 'Meresap di lapisan tanduk', tanda: {} }, label: [], guna: 'serum masuk di sela lapisan tanduk (Three.js)' },
  ikat: { sumber: 'serum', f: [186, 290], waktu: [.5, 4.1], isi: { judul: 'Hyaluronic acid mengikat air', tanda: { HA: 'Hyaluronic acid', AIR: 'Air' } }, label: [['HA', 1.0, 2.6, 790, 1380, [800, 1200]], ['AIR', 2.7, 4.0, 300, 1380, [820, 1200]]], guna: 'molekul HA tersusun, air menempel, kamera berputar (Three.js)' },
  penutup: { sumber: 'dalam', f: [458, 552], isi: { teks: [], merek: 'Koreal' }, guna: 'kamera mundur, nama Koreal' } }
const MASKOT = [...TOKOH, 'keduanya', 'tanpa'], TETESAN = ['tetes', 'resap', 'ha', 'air', 'ikat'] // adegan yang diceritakan maskot tetesan bila keduanya dipakai
const MASUK = { tembus: .62, larut: .32, '': .10 }, KELUAR = { tembus: .55, larut: .25, '': .10 }, MAKS = 1.9 // jeda sebelum dan sesudah kalimat (detik); adegan boleh melambat sampai 1,9 kali
// JSON -> susunan adegan, sambil menolak isi yang salah. lama: detik tiap kalimat dari suara AI; tanpa itu dipakai perkiraan
export function rencana(cerita, lama) {
  if (!Array.isArray(cerita?.adegan) || !cerita.adegan.length) throw Error('JSON perlu daftar "adegan"')
  const mk = cerita.maskot ?? 'tanpa', laju = cerita.laju ?? 1; if (!MASKOT.includes(mk)) throw Error(`maskot "${mk}" tidak ada. Pilihan: ${MASKOT.join(', ')}`); if (!(laju >= .8 && laju <= 1.3)) throw Error('laju suara antara 0.8 (pelan) dan 1.3 (cepat), biasanya 1')
  const S = cerita.adegan.map((a, i) => {
    const b = BANK[a.pakai]; if (!b) throw Error(`adegan ${i + 1}: "${a.pakai}" tidak ada. Pilihan: ${Object.keys(BANK).join(', ')}`)
    if (a.pakai === 'orang' && i) throw Error('adegan "orang" hanya bisa di awal'); if (a.pakai === 'penutup' && i !== cerita.adegan.length - 1) throw Error('adegan "penutup" hanya bisa di akhir')
    const boleh = [...Object.keys(b.isi), 'ucap', 'baca', 'siapa', 'sikap']; for (const k of Object.keys(a)) if (!['pakai', ...boleh].includes(k)) throw Error(`adegan ${i + 1}: isian "${k}" tidak dikenal. Pilihan: ${boleh.join(', ')}`)
    for (const k of Object.keys(a.tanda ?? {})) if (!b.label.some(l => l[0] === k)) throw Error(`adegan ${i + 1}: label "${k}" tidak ada. Pilihan: ${b.label.map(l => l[0]).join(', ') || 'tidak ada'}`)
    if (a.teks && (!Array.isArray(a.teks) || a.teks.length > 4)) throw Error('teks penutup: daftar, paling banyak 4 baris')
    if (a.ucap !== undefined && (typeof a.ucap !== 'string' || !/\p{L}/u.test(a.ucap))) throw Error(`adegan ${i + 1}: "ucap" harus kalimat`); if ((a.baca || a.siapa || a.sikap) && !a.ucap) throw Error(`adegan ${i + 1}: "baca", "siapa", dan "sikap" hanya dipakai bersama "ucap"`)
    if (a.siapa && (mk !== 'keduanya' || !TOKOH.includes(a.siapa))) throw Error(`adegan ${i + 1}: "siapa" hanya untuk "maskot": "keduanya", isinya ${TOKOH.join(' atau ')}`); if (a.sikap && !SIKAP.includes(a.sikap)) throw Error(`adegan ${i + 1}: sikap "${a.sikap}" tidak ada. Pilihan: ${SIKAP.join(', ')}`)
    const { ucap, baca, siapa, sikap, ...isi } = a; return { pakai: a.pakai, ...b, ucap: ucap?.trim(), baca, sikap, siapa: siapa ?? (mk === 'keduanya' ? TETESAN.includes(a.pakai) ? 'tetesan' : 'dokter' : mk === 'tanpa' ? 'dokter' : mk), judulSendiri: !!a.judul, data: { ...b.isi, ...isi, tanda: { ...b.isi.tanda, ...a.tanda } } } })
  const ucap = S.filter(s => s.ucap), baru = mk !== 'tanpa' || ucap.length > 0; if (ucap.length && cerita.suara) throw Error('pilih salah satu: "suara" (rekaman sendiri) atau "ucap" (suara AI)'); if (cerita.suara && mk !== 'tanpa') throw Error('maskot memakai "ucap", belum bisa memakai rekaman suara sendiri')
  if (lama && lama.length !== ucap.length) throw Error('jumlah suara tidak sama dengan jumlah kalimat'); ucap.forEach((s, i) => { s.detik = lama?.[i] ?? .25 + s.ucap.split(/\s+/).length / 3 / laju })
  if (S.at(-2)?.pakai === 'ikat') for (const s of S) if (s.pakai === 'penutup') { s.sumber = 'serum'; s.f = [290, 384] } // satu tarikan kamera dari molekul ke kulit utuh
  if (!S.some(s => ['ha', 'air', 'ikat'].includes(s.pakai))) for (const s of S) if (s.pakai === 'penutup') { s.sumber = 'tutup'; s.f = [0, 94] } // tanpa molekul HA
  S.forEach((s, i) => { const l = S[i - 1]; s.cara = !l ? '' : l.pakai === 'orang' ? 'tembus' : l.sumber === s.sumber && l.f[1] === s.f[0] ? '' : 'larut'; s.tumpuk = { tembus: 24, larut: 10 }[s.cara] ?? 0 })
  // panjang adegan mengikuti kalimatnya: melambat bila kalimatnya panjang, sedikit lebih cepat bila pendek
  let n = 0; S.forEach((s, i) => { const asli = s.f[1] - s.f[0], q = S[i + 1], a = i ? MASUK[s.cara] : .35, z = q ? KELUAR[q.cara] : 1.3, butuh = s.ucap ? Math.ceil((a + s.detik + z) * FPS) : 0
    if (lama && butuh > asli * MAKS) { const muat = asli * MAKS / FPS - a - z; throw Error(`adegan ${i + 1} (${s.pakai}): kalimatnya ${s.detik.toFixed(1)} detik, paling lama ${muat.toFixed(1)} detik. Pendekkan jadi sekitar ${Math.floor(s.ucap.split(/\s+/).length * muat / s.detik)} kata, atau pindahkan sebagian ke adegan lain`) }
    s.lama = butuh > asli ? butuh : s.ucap && q && butuh < asli * .88 ? Math.max(butuh, Math.round(asli * .8)) : asli; n -= s.tumpuk; s.awal = n; n += s.lama; s.akhir = n; if (s.ucap) s.mulai = s.awal / FPS + a + Math.max(0, s.lama / FPS - a - s.detik - z) * .25 })
  // adegan yang bersambung memakai satu kurva waktu, supaya kecepatan kamera tidak meloncat di sambungannya
  for (let i = 0, j; i < S.length; i = j) { j = i + 1; while (j < S.length && S[j].cara === '') j++; const r = S.slice(i, j), X = [...r.map(s => s.awal), r.at(-1).akhir - 1], Y = [...r.map(s => s.f[0]), r.at(-1).f[1] - 1], d = r.map((_, k) => (Y[k + 1] - Y[k]) / (X[k + 1] - X[k])), m = X.map((_, k) => !k ? d[0] : k === d.length ? d[k - 1] : 2 * d[k - 1] * d[k] / (d[k - 1] + d[k])); r.forEach((s, k) => { s.kurva = [X[k], X[k + 1], Y[k], Y[k + 1], m[k], m[k + 1]] }) }
  return { S, frame: n, maskot: mk, laju, baru, ucap, teks: [CATATAN, ...S.flatMap(s => [s.data.judul?.replace('|', ' '), ...(s.data.teks ?? []), s.data.merek, s.ucap, s.baca, ...Object.values(s.data.tanda ?? {})])].filter(Boolean) }
}
export function letak(s, n) { // nomor gambar bank (boleh pecahan) untuk gambar ke-n video
  const [x0, x1, y0, y1, a, b] = s.kurva, h = x1 - x0, t = (n - x0) / h, u = 1 - t, q = y0 * (1 + 2 * t) * u * u + y1 * t * t * (3 - 2 * t) + h * t * u * (a * u - b * t), r = Math.round(q); return Math.max(s.f[0], Math.min(s.f[1] - 1, Math.abs(q - r) < 1e-6 ? r : q))
}
// kata-kata berjalan: paling banyak 4 kata sekali tampil, mengikuti suaranya
export function takarir(R, suara) {
  const K = []; R.ucap.forEach((s, i) => { let kel = [], grup = []; const tutup = () => { if (kel.length === 1 && grup.at(-1)?.length > 2 && !grup.at(-1).at(-1).henti) kel.unshift(grup.at(-1).pop()); if (kel.length) grup.push(kel); kel = [] }
    for (const k of suara[i].kata) { if (kel.length && (kel.length >= 4 || kel.map(q => q.k).join(' ').length + k.k.length > 19)) { grup.push(kel); kel = [] } kel.push({ k: k.k, a: s.mulai + k.a, b: s.mulai + k.b, henti: k.henti }); if (k.henti) tutup() } tutup(); for (const w of grup) K.push({ w, a: w[0].a, b: w.at(-1).b, siapa: s.siapa }) })
  K.forEach((k, i) => { k.c = Math.min(k.b + .45, K[i + 1]?.a ?? 1e9) }); return K
}
// jadwal maskot: kapan tampil, sikapnya, anggukan, dan gerak mulutnya
export function gerak(R, suara) {
  const dur = R.frame / FPS, n = Math.ceil(dur * 60) + 2, tokoh = {}, frame = {}; for (const t of R.maskot === 'tanpa' ? [] : R.maskot === 'keduanya' ? TOKOH : [R.maskot]) tokoh[t] = { hadir: [], sikap: [], angguk: [], mulut: { fps: 60, buka: Array(n).fill(0), lebar: Array(n).fill(.5) } }
  if (!Object.keys(tokoh).length) return { dur, tokoh, frame }
  R.S.forEach((s, i) => { const T = tokoh[s.siapa], q = R.S[i + 1], a = i ? (s.awal + s.tumpuk / 2) / FPS : .15, z = q ? (q.awal + q.tumpuk / 2) / FPS : dur + 2, l = T.hadir.at(-1), akhir = q && q.siapa !== s.siapa ? z - .4 : z; if (l && Math.abs(l[1] - a) < .01) l[1] = akhir; else T.hadir.push([a, akhir]); if (!s.ucap && !R.ucap.length) T.sikap.push([a + .3, Math.min(z, a + 2.6), !i ? 'lambai' : !q ? 'lambai' : s.label?.length ? 'tunjuk' : 'buka']) })
  let g = 0; R.ucap.forEach((s, i) => { const h = suara[i], T = tokoh[s.siapa], o = Math.round(s.mulai * 60), akhir = s === R.S.at(-1); h.buka.forEach((v, k) => { if (o + k < n) { T.mulut.buka[o + k] = v; T.mulut.lebar[o + k] = h.lebar[k] } })
    const P = []; let k = []; for (const w of h.kata) { k.push(w); if (w.henti) { const p = P.at(-1); if (p && k.at(-1).b - k[0].a < .7) p.push(...k); else P.push(k); k = [] } } if (k.length) P.push(k)
    P.forEach((p, j) => { const teks = p.map(w => w.k).join(' '), a = s.mulai + p[0].a - .1, z = s.mulai + p.at(-1).b + (j === P.length - 1 ? .25 : .05), sikap = s.sikap ?? (/\?$/.test(teks) ? 'tanya' : /^(halo|hai|hei|dadah)\b/i.test(teks) ? 'lambai' : /\b(ingat|hanya|jangan|harus|wajib|penting|bukan)\b/i.test(teks) ? 'jari' : s.label?.length && !j ? 'tunjuk' : ['buka', 'tunjuk'][g++ % 2]); T.sikap.push([a, z, sikap]); T.angguk.push(s.mulai + p.at(-1).b - .05) })
    if (akhir) T.sikap.push([s.mulai + h.lama + .3, dur + 2, 'lambai']) })
  if (R.maskot === 'keduanya' && R.S.at(-1).pakai === 'penutup') { const s = R.S.at(-1), lain = tokoh[TOKOH.find(t => t !== s.siapa)]; lain.hadir.push([s.awal / FPS + .8, dur + 2]); lain.sikap.push([s.awal / FPS + 1, dur + 2, 'lambai']) } // keduanya pamit bersama
  for (const [t, T] of Object.entries(tokoh)) frame[t] = Array.from({ length: R.frame }, (_, f) => f).filter(f => T.hadir.some(([a, b]) => f / FPS >= a && f / FPS <= b + .46)); return { dur, tokoh, frame }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [fj, keluar, detik] = process.argv.slice(2); if (!fj || !/\.(mp4|jpg)$/.test(keluar ?? '') || (/jpg$/.test(keluar) && !detik)) henti('pakai: node alat/video3d.mjs cerita.json keluar.mp4   atau   … keluar.jpg 1.2,4,8')
  const HASIL = resolve(D, '..', '..', 'hasil') + '/'; if (!resolve(keluar).startsWith(HASIL)) henti('hasil harus disimpan di folder hasil/')
  let cerita, R; try { cerita = JSON.parse(readFileSync(fj, 'utf8')); R = rencana(cerita) } catch (e) { henti(e.message) }
  const k = periksa(R.teks.join('\n'), { iklan: true }); if (!k.lolos) henti('klaim ditolak: ' + k.tolak.join('; '))
  const rekaman = cerita.suara && resolve(dirname(resolve(fj)), cerita.suara); if (rekaman && !existsSync(rekaman)) henti('berkas suara tidak ada: ' + rekaman)
  for (const s of new Set(R.S.map(s => s.sumber))) if (!existsSync(join(D, s + '.mp4'))) henti(`bank adegan ${s}.mp4 tidak ada di alat/adegan3d`)
  const PY = join(SUARA, 'env/bin/python'); if (R.ucap.length && !(existsSync(PY) && existsSync(join(SUARA, 'model/onnx')))) henti('suara AI belum terpasang di komputer ini. Jalankan dulu: ./alat/suara/pasang-suara.sh')
  const mulai = Date.now(), P = mkdtempSync(join(tmpdir(), 'video3d-')), ff = a => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], { encoding: 'utf8' }); if (r.status) throw Error('ffmpeg: ' + (r.stderr || r.error)) }
  const titik = JSON.parse(readFileSync(join(D, 'titik.json'), 'utf8')), jalan = async (apa, isi) => { const f = join(P, apa + '.json'); writeFileSync(f, JSON.stringify(isi)); const c = spawn(PY, [join(SUARA, 'bicara.py'), apa, f], { stdio: ['ignore', 'ignore', 'pipe'] }); let e = ''; c.stderr.on('data', d => { e += d }); if ((await once(c, 'close'))[0]) throw Error('suara: ' + (e.trim().split('\n').at(-1) || 'berhenti sendiri')) }; let ch
  try {
    let suara = []; if (R.ucap.length) { await jalan('ucap', { folder: join(P, 'suara'), baris: R.ucap.map((s, i) => ({ id: 'u' + i, siapa: s.siapa, teks: s.ucap, baca: s.baca, laju: R.laju })) }); suara = JSON.parse(readFileSync(join(P, 'suara/hasil.json'), 'utf8')); R = rencana(cerita, suara.map(h => h.lama)); console.log(`suara siap · video ${(R.frame / FPS).toFixed(1)} detik`) }
    const mau = detik ? [...new Set(detik.split(',').map(t => Math.max(0, Math.min(R.frame - 1, Math.round(t * FPS)))))] : Array.from({ length: R.frame }, (_, i) => i); if (mau.some(Number.isNaN)) throw Error('detik harus angka')
    const perlu = {}, lapis = n => R.S.filter(s => n >= s.awal && n < s.akhir).map(s => ({ s, q: letak(s, n) })); for (const n of mau) for (const { s, q } of lapis(n)) for (const f of [Math.floor(q), Math.ceil(q)]) (perlu[s.sumber] ??= new Set()).add(f)
    const G = gerak(R, suara), KATA = takarir(R, suara), ada = new Set(mau); for (const t of Object.keys(G.frame)) G.frame[t] = G.frame[t].filter(f => ada.has(f))
    const tugasMaskot = R.maskot === 'tanpa' ? null : maskot(G, G.frame, join(P, 'maskot'), 8, (a, b) => { if (!detik) console.log(`maskot ${a}/${b} gambar`) }); tugasMaskot?.catch(() => { }) // galatnya ditangkap saat ditunggu
    for (const [s, F] of Object.entries(perlu)) { mkdirSync(join(P, s)); const a = Math.min(...F), b = Math.max(...F); ff(['-i', join(D, s + '.mp4'), '-vf', `select=between(n\\,${a}\\,${b})`, '-fps_mode', 'passthrough', '-start_number', String(a), '-q:v', '2', join(P, s, '%04d.jpg')]) }
    await tugasMaskot; if (!CHROME) throw Error('Google Chrome tidak ditemukan')
    ch = spawn(CHROME, ['--headless=new', ...(process.platform === 'linux' ? ['--no-sandbox'] : []), '--no-first-run', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${join(P, 'chrome')}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
    const url = await new Promise((ok, no) => { let s = ''; ch.on('error', () => no(Error('Google Chrome tidak ditemukan'))); ch.stderr.on('data', d => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]) }); setTimeout(() => no(Error('Chrome tidak merespons')), 30000).unref() })
    const ws = new WebSocket(url); await once(ws, 'open'); let id = 0; const tunggu = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data), p = tunggu.get(m.id); if (p) { tunggu.delete(m.id); m.error ? p[1](Error(m.error.message)) : p[0](m.result) } }; ws.onclose = () => { for (const p of tunggu.values()) p[1](Error('Chrome tertutup')) }
    const kirim = (method, params = {}, sessionId) => new Promise((a, b) => { tunggu.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })) })
    mkdirSync(join(P, 'jadi')); let urut = 0, selesai = 0
    await Promise.all(Array.from({ length: Math.min(3, mau.length) }, async () => {
      const { targetId } = await kirim('Target.createTarget', { url: pathToFileURL(join(D, 'susun.html')).href }), { sessionId } = await kirim('Target.attachToTarget', { targetId, flatten: true })
      const nilai = async e => { const r = await kirim('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }, sessionId); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description ?? 'galat halaman'); return r.result.value }
      for (let i = 0; await nilai('typeof bingkai') !== 'function'; i++) { if (i > 100) throw Error('halaman penyusun tidak termuat'); await new Promise(r => setTimeout(r, 50)) }
      if (R.baru) await nilai(`siapkan(${JSON.stringify(KATA)},${R.maskot === 'tanpa'})`)
      while (urut < mau.length) {
        const i = urut++, n = mau[i], L = lapis(n), b = L[1]?.s, gbr = (s, f) => readFileSync(join(P, s.sumber, String(f).padStart(4, '0') + '.jpg')).toString('base64'), isi = L.map(({ s, q }) => { const f = Math.floor(q), k = q - f, A = titik[s.sumber][f] ?? {}, B = titik[s.sumber][Math.ceil(q)] ?? {}; return { pakai: s.pakai, t: (q - s.f[0]) / FPS, data: s.data, waktu: s.waktu, tanda: s.label ?? [], judul: s.judulSendiri, titik: k ? Object.fromEntries(Object.entries(A).map(([n, v]) => [n, B[n] ? v.map((x, i) => x + (B[n][i] - x) * k) : v])) : A, gambar: gbr(s, k > .95 ? f + 1 : f), ...(k > .05 && k <= .95 ? { sambung: gbr(s, f + 1), antara: k } : {}) } })
        const u = await nilai(`bingkai(${JSON.stringify(isi)},${b ? (n - b.awal) / b.tumpuk : 0},${JSON.stringify(b?.cara ?? '')},${JSON.stringify(CATATAN)},${JSON.stringify(CAP)}${R.baru ? ',' + JSON.stringify({ t: n / FPS, suara: R.ucap.length > 0, injeksi: R.S.some(s => s.pakai === 'injeksi'), maskot: Object.keys(G.frame).flatMap(t => { const f = join(P, 'maskot', t, String(n).padStart(4, '0') + '.png'); return existsSync(f) ? [{ gambar: readFileSync(f).toString('base64'), kecil: R.maskot === 'keduanya' && n >= R.S.at(-1).awal + 18 && t !== R.S.at(-1).siapa }] : [] }) }) : ''})`); writeFileSync(join(P, 'jadi', String(i).padStart(4, '0') + '.jpg'), Buffer.from(u.slice(23), 'base64')); if (!detik && ++selesai % 150 === 0) console.log(`${selesai}/${mau.length} gambar`)
      }
    })); ws.onclose = null; ws.close(); mkdirSync(dirname(resolve(keluar)), { recursive: true })
    if (readdirSync(join(P, 'jadi')).length !== mau.length) throw Error('ada gambar yang hilang')
    if (detik) { const k = Math.min(4, mau.length); ff(['-i', join(P, 'jadi', '%04d.jpg'), '-vf', `scale=540:-2,tile=${k}x${Math.ceil(mau.length / k)}:color=white`, '-frames:v', '1', '-q:v', '3', keluar]) } else {
      const dur = R.frame / FPS, laju = Math.min(12, 45 * 8 * .94 / dur).toFixed(1), wav = join(P, 'm.wav'); writeFileSync(wav, musik(R.S.map(s => ({ pakai: s.pakai, mulai: s.awal / FPS })), dur))
      const campur = join(P, 'campur.wav'), rapi = rekaman && existsSync(PY); if (rapi) ff(['-i', rekaman, '-ac', '1', '-ar', '44100', join(P, 'rekaman.wav')])
      if (suara.length || rapi) await jalan('campur', { musik: wav, keluar: campur, baris: rapi ? [{ berkas: join(P, 'rekaman.wav'), mulai: 0 }] : R.ucap.map((s, i) => ({ berkas: suara[i].berkas, mulai: s.mulai })) })
      const bunyi = rekaman && !rapi ? ['-i', rekaman, '-filter_complex', '[2:a]aresample=44100,loudnorm=I=-15:TP=-2,apad,asplit[s][k];[1:a]volume=.7[m];[m][k]sidechaincompress=threshold=.03:ratio=6:attack=40:release=500[d];[d][s]amix=inputs=2:normalize=0,alimiter=limit=.9[a]', '-map', '0:v', '-map', '[a]'] : ['-map', '0:v', '-map', '1:a']
      ff(['-framerate', String(FPS), '-i', join(P, 'jadi', '%04d.jpg'), '-i', suara.length || rapi ? campur : wav, ...bunyi, '-t', String(dur), '-vf', 'format=gbrp,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-maxrate', laju + 'M', '-bufsize', laju * 2 + 'M', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart', keluar])
      const q = JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,width,height,nb_read_packets', '-of', 'json', keluar], { encoding: 'utf8' }).stdout).streams, v = q.find(s => s.codec_type === 'video'); if (v?.width !== 1080 || v.height !== 1920 || +v.nb_read_packets !== R.frame || q.length !== 2) throw Error('hasil video tidak lengkap')
    }
    console.log(`✓ ${keluar} · ${detik ? mau.length + ' gambar' : (R.frame / FPS).toFixed(1) + ' detik · ' + (statSync(keluar).size / 1e6).toFixed(1) + ' MB'} · dibuat dalam ${Math.round((Date.now() - mulai) / 1000)} detik`)
  } catch (e) { console.error('GAGAL: ' + e.message); process.exitCode = 1 } finally { if (ch?.exitCode === null) { ch.kill(); await Promise.race([once(ch, 'exit'), new Promise(r => setTimeout(r, 3000))]); if (ch.exitCode === null) ch.kill('SIGKILL') } rmSync(P, { recursive: true, force: true, maxRetries: 5 }) }
  process.exit() // jangan menunggu sisa proses Chrome
}
