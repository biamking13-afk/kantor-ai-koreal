// Rencana konten: satu JSON -> halaman minimalis gaya Koreal (1080x1350, enak dibaca di HP).
//   node alat/plan.mjs --cek              memeriksa pengetahuan/instagram/plan.json tanpa membuat apa pun
//   node alat/plan.mjs hasil/FOLDER       kalender.png (semua jadwal dalam satu gambar), rencana.pdf (ringkasan dan jadwal per minggu), detail.pdf (satu konten satu halaman), dan PNG-nya
//   node alat/plan.mjs hasil/FOLDER hasil/FOLDER/plan.json    sama, untuk rencana lain (misalnya satu minggu) tanpa menyentuh plan.json utama
//   node alat/plan.mjs --pasang           HANYA setelah pemilik bilang "ya": plan.md dan kalender dashboard ikut diperbarui
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync, existsSync, realpathSync } from 'node:fs'; import { spawn } from 'node:child_process'; import { once } from 'node:events'; import { tmpdir } from 'node:os'; import { join, dirname, resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'
import { periksa, periksaUmum } from './klaim.mjs'; import { baca, hitung, bagi } from './pilar.mjs'; import { CHROME } from './maskot/gerak.mjs'
import { hurufCss } from './tata-letak.mjs'; import { cekNaskah, isiNaskah } from './utuh.mjs'
const AKAR = join(dirname(fileURLToPath(import.meta.url)), '..'), BERKAS_LOGO = join(AKAR, 'aset/logo/koreal.png'), LOGO = existsSync(BERKAS_LOGO) ? `<img src="data:image/png;base64,${readFileSync(BERKAS_LOGO).toString('base64')}" alt="koreal">` : 'koreal', IG = join(AKAR, 'pengetahuan/instagram'), isiJson = f => JSON.parse(readFileSync(f, 'utf8'))
export const muat = (f = join(IG, 'plan.json')) => ({ plan: isiJson(f), pilar: isiJson(join(IG, 'pilar.json')), hook: isiJson(join(IG, 'hook.json')), data: baca(readFileSync(join(IG, 'data-konten.tsv'), 'utf8')) })
const JENIS = { reel: 'Reel', carousel: 'Carousel', story: 'Story', gambar: 'Gambar' }, MASKOT = { dokter: 'Dokter Koreal', tetesan: 'Maskot tetesan', keduanya: 'Kedua maskot', tanpa: 'Tanpa maskot' }
const STATUS = { tayang: ['Tayang', 'biru'], terjadwal: ['Terjadwal', 'biru'], siap: ['Siap dicek', 'biru'], cek: ['Cek dokter', 'merah'], bahan: ['Tunggu bahan', 'merah'], draf: ['Draf', ''], rencana: ['Rencana', ''] }, JADI = ['siap', 'terjadwal', 'tayang']
const GAYA = { utuh: 'Reel Utuh', manusia: 'Manusia AI', animasi: 'Animasi' }, SUMBER = { instagram: 'Ide dari Instagram Koreal', tren: 'Ide dari tren', claude: 'Ide dari Claude' } // tidak wajib
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const tgl = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s ?? ''), d = m && new Date(Date.UTC(+m[1], m[2] - 1, +m[3])); if (!d || d.toISOString().slice(0, 10) !== s) throw Error(`tanggal "${s}" salah, tulis seperti 2027-01-04`); return { hari: HARI[d.getUTCDay()], n: d.getUTCDate(), bulan: BULAN[d.getUTCMonth()], th: d.getUTCFullYear(), minggu: d.getUTCDay() === 0 } }
const pendek = s => { const t = tgl(s); return `${t.n} ${t.bulan.slice(0, 3)}` }, rp = n => 'Rp' + String(n).replace(/\B(?=(\d{3})+$)/g, '.')

// ---- pemeriksaan: salah = harus diperbaiki, ingat = boleh jalan tetapi perlu dilihat
export function cekRencana({ plan, pilar, hook, data }) {
  const salah = [], ingat = [], P = new Set(pilar.pilar.map(p => p.id)), H = new Map(hook.pola.map(h => [h.id, h])), feed = plan.konten.filter(k => k.jenis !== 'story'); let lalu = '', ada = new Set()
  for (const k of plan.konten) {
    const s = p => salah.push(`${k.tanggal} "${k.judul ?? ''}": ${p}`); try { tgl(k.tanggal) } catch (e) { salah.push(e.message); continue }
    if (k.tanggal < lalu) s('urutan tanggalnya terbalik'); lalu = k.tanggal; const kunci = k.tanggal + (k.jenis === 'story'); if (ada.has(kunci)) s('ada dua konten sejenis di tanggal ini'); ada.add(kunci)
    if (!JENIS[k.jenis]) s(`jenis "${k.jenis}" tidak ada (${Object.keys(JENIS)})`); if (!STATUS[k.status]) s(`status "${k.status}" tidak ada (${Object.keys(STATUS)})`); if (!P.has(k.pilar)) s(`pilar "${k.pilar}" tidak ada`); if (!H.has(k.hook)) s(`pola hook "${k.hook}" tidak ada`); if (!MASKOT[k.maskot]) s(`maskot "${k.maskot}" tidak ada`); if (!['umum', 'klinik'].includes(k.sasaran)) s('sasaran harus umum atau klinik')
    if (k.gaya && !GAYA[k.gaya]) s(`gaya "${k.gaya}" tidak ada (${Object.keys(GAYA)})`); if (k.sumber && !SUMBER[k.sumber]) s(`sumber "${k.sumber}" tidak ada (${Object.keys(SUMBER)})`); if (k.gaya === 'manusia' && k.maskot !== 'tanpa') s('gaya manusia tidak memakai maskot'); const nk = cekNaskah(k); nk.salah.forEach(s); ingat.push(...nk.ingat.map(x => `${k.tanggal}: ${x}`))
    if (!k.judul || k.judul.length < 10 || k.judul.length > 62) s('judul harus 10 sampai 62 huruf'); if (!k.cta || k.cta.length > 24) s('cta harus terisi, paling banyak 24 huruf'); if (!k.isi) s('isi kosong')
    if (k.jenis !== 'story') { if (!k.deskripsi) s('deskripsi kosong'); if (!(k.tagar?.length >= 1 && k.tagar.length <= 5) || k.tagar.some(t => !/^[a-z0-9]+$/.test(t))) s('hashtag 1 sampai 5, huruf kecil tanpa spasi') }
    // yang dibaca umum diperiksa seketat iklan; kata "botox" biasa boleh untuk edukasi, tanpa merek dan tanpa jualan
    const T = [k.judul, k.isi, k.deskripsi, k.cta, (k.tagar ?? []).join(' '), ...isiNaskah(k)].join('\n'), c = k.sasaran === 'umum' ? periksaUmum(T) : periksa(T, { iklan: false }); if (!c.lolos) s('klaim: ' + c.tolak.join('; ')); if (c.peringatan.length) ingat.push(`${k.tanggal}: ${c.peringatan.join('; ')}`)
    if (/(^|[^a-z])(lu|elu|gue|gw)([^a-z]|$)/i.test([k.judul, k.isi, k.deskripsi, k.cta, ...isiNaskah(k)].join(' '))) s('sapaannya "Anda", bukan "lu" atau "gue"'); if (k.status === 'siap' && !(k.berkas && existsSync(join(AKAR, k.berkas)))) s('status siap, tetapi berkasnya tidak ada')
  }
  feed.forEach((k, i) => { if (i && feed[i - 1].pilar === k.pilar) salah.push(`${k.tanggal}: pilar ${k.pilar} berurutan dengan konten feed sebelumnya`) })
  const h = hitung(data, pilar), n = id => feed.filter(k => k.pilar === id).length; for (const b of bagi(h.hasil, feed.length)) if (Math.abs(n(b.id) - b.slot) > 1) ingat.push(`${b.nama}: ${n(b.id)} konten, saran dari data ${b.slot}`)
  const ilmu = 100 * (n('edukasi') + n('produk')) / feed.length; if (ilmu > pilar.batas_edukasi_dan_produk) salah.push(`edukasi dan produk ${Math.round(ilmu)}%, batasnya ${pilar.batas_edukasi_dan_produk}%`); if (feed.filter(k => k.sasaran === 'klinik').length < feed.length * .2) ingat.push('konten untuk klinik kurang dari 2 per 10, padahal klinik yang membeli')
  const korea = plan.konten.filter(k => /korea|drakor|oppa/i.test(k.judul)).length; if (korea > plan.konten.length * .2) ingat.push(`${korea} dari ${plan.konten.length} judul soal Korea; pemilik mau topiknya kulit wajah dan kecantikan secara umum`)
  return { salah, ingat, h, feed }
}

// ---- halaman: satu ukuran, warna guideline feed, mawar hanya untuk yang menunggu pemilik
const e = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), baris = s => e(s).replace(/\n{2,}/g, '\n').replace(/\n/g, '<br>'), potong = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))
const namaPilar = pilar => Object.fromEntries(pilar.pilar.map(p => [p.id, p.nama.replace(' dan kepercayaan', '')])), senin = s => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10) }
const rentang = (x, y) => tgl(x).bulan === tgl(y).bulan ? `${tgl(x).n} sampai ${tgl(y).n} ${tgl(y).bulan}` : `${tgl(x).n} ${tgl(x).bulan} sampai ${tgl(y).n} ${tgl(y).bulan}`
const daftar = r => `<dl>${r.map(([x, y]) => `<div><dt>${e(x)}</dt><dd>${e(y)}</dd></div>`).join('')}</dl>`

export function ringkasan({ plan, pilar, data }) {
  const c = plan.kampanye, B = tgl(plan.bulan + '-01'), h = hitung(data, pilar), a = c.anggaran.acuan, siap = plan.konten.filter(k => JADI.includes(k.status)).length, org = data.filter(d => d.iklan !== 'ya' && d.tayangan !== null), top = org.reduce((x, y) => y.tayangan > x.tayangan ? y : x), v = h.visual[0], T = { wajah: 'Wajah penuh', nyata: 'Rekaman asli', poster: 'Poster' }
  const KS = { jalan: 'Jalan', draf: 'Draf', tunggu: 'Tunggu', selesai: 'Selesai', nanti: 'Nanti' }, ks = s => { if (!KS[s]) throw Error(`status "${s}" di kampanye tidak ada (${Object.keys(KS)})`); return `<i class="${s === 'tunggu' ? 'merah' : s === 'nanti' || s === 'draf' ? '' : 'biru'}">${KS[s]}</i>` }
  const kpi = c.kpi.map(k => { const u = k.satuan ?? ''; return `<div class="angka"><b>${k.sekarang === 'median' ? h.median : k.sekarang === 'berhasil' ? h.dasar : k.sekarang}${u}</b><span>${e(k.nama)}</span><em>Target ${k.target}${u}</em></div>` }).join('')
  return { depan: [{ judul: `Rencana ${B.bulan} ${B.th}`, sub: `${c.nama} · ${plan.konten.length} konten · ${plan.disetujui ? 'disetujui' : 'draf'}`, isi: `<div class="tiga">${kpi}</div>${daftar(c.ringkasan.filter(r => !['Mulai tayang', 'Sasaran'].includes(r[0])))}` }],
    belakang: [
    ...potong(c.bahan.filter(b => b.persen < 100), 6).map(L => ({ judul: 'Yang perlu dari Anda', sub: 'Tanpa ini, kontennya belum bisa dibuat atau tayang', isi: `<ol>${L.map(b => `<li><div><b>${e(b.nama)}</b><span>${e(b.ket)}</span></div><i class="merah">${pendek(b.batas)}</i></li>`).join('')}</ol>` })),
    { judul: 'Langkah kampanye', sub: `${siap} dari ${plan.konten.length} konten siap`, isi: `<ol>${c.garis_waktu.map(g => `<li><div><b>${e(g.nama)}</b><span>${rentang(g.mulai, g.selesai)} · ${e(g.pemilik)}</span></div>${ks(g.status)}</li>`).join('')}</ol>` },
    { judul: 'Untuk siapa, lewat mana', sub: 'Penonton, pembeli, dan kanalnya', isi: daftar(c.audiens) + `<h3>Kanal</h3><p class="kanal">${c.kanal.map(k => `<b>${e(k.nama)}:</b> ${e(k.tujuan.replace(/^./, x => x.toLowerCase()))}`).join('<br>')}</p>` },
    { judul: 'Hasil sejauh ini', sub: `Dari ${h.organik} reel tanpa iklan dan ${a.nama.replace('Kampanye', 'iklan')}`, isi: daftar([['Reel terbaik', `${top.tayangan} tayangan: ${top.judul}, ${pendek(top.tanggal)}`], ['Gaya terbaik', `${T[v.nama] ?? v.nama}, ${v.berhasil} dari ${v.jumlah} reel`], ['Biaya iklan', `${rp(a.terpakai)} dari ${rp(a.total)}`], ['Chat masuk', `${a.chat} chat, ${rp(Math.round(a.terpakai / a.chat))} per chat`], [`Iklan ${B.bulan}`, c.anggaran.bulan_ini === null ? 'Menunggu angka anggaran dari Anda' : rp(c.anggaran.bulan_ini)]]) },
  ] }
}
export function jadwal({ plan, pilar }) {
  const nama = namaPilar(pilar), M = new Map(); for (const k of plan.konten) { const s = senin(k.tanggal); M.set(s, [...(M.get(s) ?? []), k]) }
  return [...M.values()].flatMap((L, i) => potong(L, 6).map((G, j) => ({ judul: `Minggu ${i + 1}${j ? ', lanjutan' : ''}`, sub: rentang(G[0].tanggal, G.at(-1).tanggal), isi: `<div class="hari">${G.map(k => { const t = tgl(k.tanggal), [s, w] = STATUS[k.status]; return `<article><div class="tg"><b>${t.n}</b><span>${t.hari}</span></div><div><h2>${e(k.judul)}</h2><p>${JENIS[k.jenis]} · ${e(nama[k.pilar])}<i class="${w}">${s}</i></p></div></article>` }).join('')}</div>` })))
}
// semua jadwal dalam satu gambar, untuk dikirim sebagai foto. Lebih dari 12 konten menjadi dua kolom, minggunya tidak dipecah
export function kalender({ plan, pilar }) {
  const nama = namaPilar(pilar), M = new Map(), B = tgl(plan.bulan + '-01'); for (const k of plan.konten) { const s = senin(k.tanggal); M.set(s, [...(M.get(s) ?? []), k]) }
  const W = [...M.values()], n = plan.konten.length, dua = n > 12 && W.length > 1, a = plan.konten[0].tanggal, z = plan.konten.at(-1).tanggal; let potongan = W.length, isi = 0
  if (dua) for (potongan = 0; potongan < W.length - 1 && isi + W[potongan].length / 2 < n / 2; potongan++) isi += W[potongan].length
  const minggu = (G, i) => `<div class="mg">${W.length > 1 ? `<h3>Minggu ${i + 1}</h3>` : ''}${G.map((k, j) => { const t = tgl(k.tanggal), sama = j && G[j - 1].tanggal === k.tanggal, [s, w] = STATUS[k.status]; return `<article><div class="tg">${sama ? '' : `<b>${t.n}</b><span>${t.hari.slice(0, 3)}</span>`}</div><div><h2>${e(k.judul)}</h2><p>${JENIS[k.jenis]} · ${e(nama[k.pilar])}<i class="${w}">${s}</i></p></div></article>` }).join('')}</div>`
  const kolom = [W.slice(0, potongan), W.slice(potongan)].filter(x => x.length); let i = 0
  return { lebar: dua ? 1600 : 1080, isi: `<section class="kal"><header><h1>Kalender ${B.bulan} ${B.th}</h1><p>${rentang(a, z)} · ${n} konten${plan.disetujui ? '' : ' · draf'}</p></header><main style="grid-template-columns:repeat(${kolom.length},1fr)">${kolom.map(x => `<div>${x.map(G => minggu(G, i++)).join('')}</div>`).join('')}</main><footer><span class="logo">${LOGO}</span><span>@koreal02</span></footer></section>` }
}
// Naskah tiap konten (diminta pemilik 1 Jan 2027): reel per detik, carousel per halaman, story per layar. Menggantikan "isi" lama di halaman detail
const potongan = (waktu, kepala, L) => `<div class="babak"><b>${e(waktu)}</b><div><p class="ucap">${e(kepala)}</p>${L.filter(x => x[1]).map(([l, x]) => `<p>${l ? `<em>${l}</em> ` : ''}${e(x)}</p>`).join('')}</div></div>`
const kotakNaskah = k => { const n = k.naskah; if (n.babak) return n.babak.map(b => potongan(b.detik.map(x => Math.round(x)).join('–'), b.suara, [['Terlihat', b.terlihat], ['Gerak', b.gerak], ['Teks', b.teks]])); if (n.halaman) return n.halaman.map((h, i) => potongan(i + 1, h.judul, [['', h.isi], ['Terlihat', h.terlihat]])); if (n.layar) return n.layar.map((h, i) => potongan(i + 1, h.judul, [['', h.isi], ['Terlihat', h.terlihat]])); return [potongan('1', n.judul, [['', n.isi], ['Terlihat', n.terlihat], ['Ajakan', n.ajakan]])] }
const JUDUL_NASKAH = { babak: 'Storyboard', halaman: 'Isi per halaman', layar: 'Isi per layar' }, STATUS_NASKAH = { draf: 'naskah draf', disetujui: 'naskah disetujui', jadi: 'video sudah jadi' }
// Isinya disusun sebagai potongan utuh, supaya pembagian halaman tidak memotong satu babak
export function rincian(k, nama) {
  const t = tgl(k.tanggal), n = k.naskah, B = (l, x, w = '') => x ? [`<div class="bagian" data-utuh><h3 class="${w}">${l}</h3><p>${baris(x)}</p></div>`] : [], nk = n.babak ? 'babak' : n.halaman ? 'halaman' : n.layar ? 'layar' : ''
  const gaya = n.rekaman ? 'Rekaman asli' : n.status === 'jadi' ? MASKOT[k.maskot] : k.jenis === 'reel' ? GAYA[k.gaya ?? 'utuh'] : '', meta = `<p class="meta" data-utuh>${[JENIS[k.jenis], nama[k.pilar], gaya, k.status === 'draf' ? '' : STATUS[k.status][0], STATUS_NASKAH[n.status]].filter(Boolean).join(' · ')}${k.sumber ? '<br>' + SUMBER[k.sumber] : ''}</p>`
  const P = [meta, ...B(n.cerita ? 'Ceritanya' : 'Inti', n.inti ?? n.cerita), ...kotakNaskah(k).map((x, i) => `<div class="naskah${i ? ' lanjut' : ''}" data-utuh>${i ? '' : `<h3>${JUDUL_NASKAH[nk] ?? 'Isi'}</h3>`}${x}</div>`), ...B('Arah', n.arah && `${n.arah.style}. ${n.arah.cahaya}. ${n.arah.kamera}.`), ...B('Menunggu', n.menunggu, 'merah'), ...B('Perlu disiapkan', k.bahan, 'merah'), ...B('Deskripsi', [k.deskripsi, k.tagar?.map(x => '#' + x).join(' ')].filter(Boolean).join('\n'))]
  return { halaman: (a, b, no, dari) => ({ kecil: no ? 2 : 1, judul: k.judul, sub: `${t.hari}, ${t.n} ${t.bulan}${dari > 1 ? ` · halaman ${no + 1} dari ${dari}` : ''}`, isi: P.slice(a, b).join('') }) }
}
const lembar = (isi, gaya = '') => `<!doctype html><html lang="id"><meta charset="utf-8"><style>:root{${Object.entries(isiJson(join(AKAR, 'pengetahuan/palet.json')).feed).filter(([, v]) => /^#/.test(v)).map(([k, v]) => `--${k}:${v}`).join(';')}}${readFileSync(join(AKAR, 'template/plan.css'), 'utf8')}${hurufCss()}${gaya}</style><body>${isi}</body></html>`
const dokumen = H => lembar(H.map((h, i) => `<section class="${['', 'kecil', 'kecil sambung'][h.kecil ?? 0]}"><header><h1>${e(h.judul)}</h1><p>${e(h.sub)}</p></header><main>${h.isi}</main><footer><span class="logo">${LOGO}</span><span>${i + 1} dari ${H.length}</span></footer></section>`).join(''))

// halaman -> PNG dan PDF lewat Chrome; yang tidak muat dianggap gagal (atau dipecah), bukan dibiarkan terpotong
const LEBAR = 1080, TINGGI = 1350
async function denganChrome(kerja) {
  if (!CHROME) throw Error('Google Chrome tidak ditemukan'); const P = mkdtempSync(join(tmpdir(), 'plan-')), ch = spawn(CHROME, ['--headless=new', '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', ...(process.platform === 'linux' ? ['--no-sandbox'] : []), '--remote-debugging-port=0', `--user-data-dir=${join(P, 'c')}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
  try {
    const url = await new Promise((ok, no) => { let t = ''; ch.on('error', () => no(Error('Google Chrome tidak bisa dibuka'))); ch.stderr.on('data', d => { t += d; const m = t.match(/ws:\/\/\S+/); if (m) ok(m[0]) }); setTimeout(() => no(Error('Chrome tidak merespons')), 30000).unref() }), ws = new WebSocket(url), w = new Map(); let id = 0; await once(ws, 'open'); ws.onmessage = q => { const m = JSON.parse(q.data), p = w.get(m.id); if (p) { w.delete(m.id); m.error ? p[1](Error(m.error.message)) : p[0](m.result) } }; ws.onclose = () => { for (const p of w.values()) p[1](Error('Chrome tertutup')) }
    const k = (method, params = {}, sessionId) => new Promise((a, b) => { w.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })) }); let n = 0
    const halaman = async (html, lebar) => {
      const f = join(P, n++ + '.html'); writeFileSync(f, html); const { targetId } = await k('Target.createTarget', { url: pathToFileURL(f).href }), { sessionId } = await k('Target.attachToTarget', { targetId, flatten: true }), nilai = async x => { const r = await k('Runtime.evaluate', { expression: x, returnByValue: true }, sessionId); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description ?? 'galat halaman'); return r.result.value }
      await k('Emulation.setDeviceMetricsOverride', { width: lebar, height: TINGGI, deviceScaleFactor: 1.5, mobile: false }, sessionId); for (let i = 0; !(await nilai(`document.readyState==='complete'&&document.fonts.status==='loaded'`)); i++) { if (i > 100) throw Error('halaman rencana tidak termuat'); await new Promise(r => setTimeout(r, 100)) } return { nilai, sessionId }
    }
    await kerja(async H => {
      const { nilai, sessionId } = await halaman(dokumen(H), LEBAR)
      const lebih = await nilai(`[...document.querySelectorAll('section')].flatMap((s,i)=>{const m=s.querySelector('main'),b=s.querySelector('footer').getBoundingClientRect().top;return [...m.querySelectorAll('*')].some(x=>x.getBoundingClientRect().bottom>b+2)||[...s.querySelectorAll('*')].some(x=>x.getBoundingClientRect().right>${LEBAR}-50)?[i]:[]})`)
      const muat = await nilai(`[...document.querySelectorAll('section')].map(s=>{const b=s.querySelector('footer').getBoundingClientRect().top;return [...s.querySelectorAll('[data-utuh]')].filter(x=>x.getBoundingClientRect().bottom<=b-6).length})`)
      return { lebih, muat, simpan: async (K, awalan) => {
        for (let i = 0; i < H.length; i++) { const { data } = await k('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: TINGGI * i, width: LEBAR, height: TINGGI, scale: 1 }, captureBeyondViewport: true }, sessionId); writeFileSync(join(K, `${awalan}-${String(i + 1).padStart(2, '0')}.png`), Buffer.from(data, 'base64')) }
        const { data } = await k('Page.printToPDF', { preferCSSPageSize: true, printBackground: true }, sessionId); writeFileSync(join(K, awalan + '.pdf'), Buffer.from(data, 'base64'))
      } }
    }, async ({ isi, lebar }, keluar) => {
      const { nilai, sessionId } = await halaman(lembar(isi, `body{width:${lebar}px}`), lebar); if (await nilai(`[...document.querySelectorAll('h2,p,i')].some(x=>x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!=='inline')||document.documentElement.scrollWidth>${lebar}`)) throw Error('kalender tidak muat')
      const tinggi = Math.ceil(await nilai('document.body.getBoundingClientRect().height')), { data } = await k('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: lebar, height: tinggi, scale: 1 }, captureBeyondViewport: true }, sessionId); writeFileSync(keluar, Buffer.from(data, 'base64'))
    }); ws.onclose = null; ws.close()
  } finally { ch.kill(); if (ch.exitCode === null) await Promise.race([once(ch, 'exit'), new Promise(r => setTimeout(r, 3000))]); if (ch.exitCode === null) ch.kill('SIGKILL'); rmSync(P, { recursive: true, force: true, maxRetries: 5 }) }
}

export function markdown({ plan, pilar, h }) {
  const nama = Object.fromEntries(pilar.pilar.map(p => [p.id, p.nama.replace(' dan kepercayaan', '')])), t = tgl(plan.bulan + '-01')
  return `# Rencana konten Koreal, ${t.bulan} ${t.th}\n\nDibuat otomatis dari \`plan.json\` oleh \`alat/plan.mjs\`. Jangan diedit di sini.\nStatus: ${plan.disetujui ? 'disetujui pemilik ' + plan.disetujui : 'DRAF, menunggu pemilik'}. Tiap materi tetap menunggu pemeriksa dan "ya" pemilik sebelum tayang.\n\nData: ${h.organik} reel tanpa iklan, nilai tengah ${h.median} tayangan, ${h.dasar}% berhasil.\n\n| Tanggal | Pilar | Hook | Judul | Jenis | Untuk | Status | Ajakan |\n|---|---|---|---|---|---|---|---|\n${plan.konten.map(k => `| ${tgl(k.tanggal).hari.slice(0, 3)} ${pendek(k.tanggal)} | ${nama[k.pilar]} | ${k.hook} | ${k.judul} | ${JENIS[k.jenis]} | ${k.sasaran} | ${STATUS[k.status][0]} | ${k.cta} |`).join('\n')}\n\n## Yang diperlukan\n${plan.konten.filter(k => k.bahan).map(k => `- **${pendek(k.tanggal)}:** ${k.bahan}`).join('\n')}\n`
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) try {
  const [apa, berkas] = process.argv.slice(2); if (!apa) { console.error('Pakai: node alat/plan.mjs --cek | hasil/FOLDER | --pasang'); process.exit(2) }
  if (apa === '--pasang' && berkas) throw Error('--pasang hanya untuk pengetahuan/instagram/plan.json'); const D = muat(berkas && resolve(berkas)), c = cekRencana(D); for (const s of c.ingat) console.log('perhatikan: ' + s); if (c.salah.length) { console.error('BELUM BOLEH DIPAKAI:\n- ' + c.salah.join('\n- ')); process.exit(1) } const { plan, pilar } = D, nama = namaPilar(pilar)
  if (apa === '--cek') console.log(`✓ ${plan.konten.length} konten lolos (${plan.disetujui ? 'disetujui ' + plan.disetujui : 'draf'})`)
  else if (apa === '--pasang') {
    if (!plan.disetujui) throw Error('isi dulu "disetujui": "AAAA-BB-HH" di plan.json, hanya bila pemilik sudah bilang ya'); tgl(plan.disetujui)
    writeFileSync(join(IG, 'plan.md'), markdown({ plan, pilar, h: c.h })); const S = { siap: 'tunggu', terjadwal: 'terjadwal', tayang: 'tayang' }, R = { reel: 'reels', story: 'story', carousel: 'carousel', gambar: 'feed' }
    writeFileSync(join(AKAR, 'skenario/kalender.json'), '{ "isi": [\n' + plan.konten.map((k, i) => '  ' + JSON.stringify({ id: `${plan.bulan}-${i + 1}`, tanggal: k.tanggal, jam: k.jam ?? '', status: S[k.status] ?? 'draf', kanal: R[k.jenis], judul: k.judul })).join(',\n') + '\n] }\n'); console.log('✓ plan.md dan kalender dashboard diperbarui')
  } else {
    if (apa.startsWith('-')) throw Error(`pilihan "${apa}" tidak dikenal`); const K = resolve(apa); mkdirSync(K, { recursive: true })
    await denganChrome(async (buka, foto) => {
      await foto(kalender(D), join(K, 'kalender.png')); console.log('✓ kalender.png')
      const R = ringkasan(D), H = [...R.depan, ...jadwal(D), ...R.belakang], r = await buka(H); if (r.lebih.length) throw Error('tidak muat: ' + r.lebih.map(i => H[i].judul).join(' | ')); await r.simpan(K, 'rencana'); console.log(`✓ rencana.pdf, ${H.length} halaman`)
      const I = [], susun = plan.konten.map(k => rincian(k, nama)); let d // dipecah bagian demi bagian menurut tinggi sebenarnya; tulisannya tidak dikecilkan dan satu babak tidak terpotong
      const bagi = susun.map(() => [0]); for (let ulang = 0; ; ulang++) { I.length = 0; susun.forEach((h, i) => bagi[i].forEach((a, j) => I.push([h.halaman(a, bagi[i][j + 1], j, bagi[i].length), i, a]))); d = await buka(I.map(x => x[0])); if (!d.lebih.length) break; if (ulang > 5) throw Error('tidak muat: ' + d.lebih.map(i => I[i][0].judul).join(' | '))
        for (const n of d.lebih) { const [, i, a] = I[n], m = d.muat[n]; if (!m) throw Error(`tidak muat: ${I[n][0].judul}`); if (!bagi[i].includes(a + m)) bagi[i] = [...bagi[i].filter(x => x <= a), a + m] } }
      await d.simpan(K, 'detail'); console.log(`✓ detail.pdf, ${I.length} halaman`)
    })
  }
} catch (x) { console.error('GAGAL: ' + x.message); process.exitCode = 1 }
