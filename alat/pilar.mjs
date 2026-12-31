// Pilar konten: menghitung hasil tiap pilar dari data nyata, lalu membagi porsi rencana berikutnya.
// node alat/pilar.mjs                  -> hasil dan porsi untuk 10 konten
// node alat/pilar.mjs --jumlah 12      -> porsi untuk 12 konten
// node alat/pilar.mjs --json           -> keluaran untuk diolah
import { readFileSync, realpathSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { dirname, join } from 'node:path'
const AKAR = join(dirname(fileURLToPath(import.meta.url)), '..'), IG = join(AKAR, 'pengetahuan/instagram')
export const tengah = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n ? (b[(n - 1) >> 1] + b[n >> 1]) / 2 : 0 }
export function baca(teks) { const [k, ...b] = teks.trim().split(/\r?\n/).filter(x => x && !x.startsWith('#')).map(x => x.split('\t')); return b.map((x, i) => { const o = Object.fromEntries(k.map((n, j) => [n, (x[j] ?? '').trim()])); for (const n of ['tayangan', 'suka', 'komentar', 'chat']) { if (o[n] !== '' && !/^\d+$/.test(o[n])) throw Error(`baris ${i + 2}: ${n} harus angka bulat, tertulis "${o[n]}"`); o[n] = o[n] === '' ? null : +o[n] } return o }) }
export function hitung(data, pilar) {
  const kenal = new Set(pilar.pilar.map(p => p.id)), asing = data.find(d => !kenal.has(d.pilar)); if (asing) throw Error(`pilar "${asing.pilar}" tidak dikenal (${asing.id})`)
  // yang diiklankan tidak ikut: tayangannya dibeli, bukan didapat
  const org = data.filter(d => d.iklan !== 'ya' && d.tayangan !== null), median = tengah(org.map(d => d.tayangan)), ambang = median * 1.5
  const kena = d => d.tayangan >= ambang || (d.komentar ?? 0) >= 3 || (d.chat ?? 0) >= 1, dasar = org.length ? org.filter(kena).length / org.length : 0
  const kelompok = kunci => [...new Set(org.map(d => d[kunci]))].filter(k => k && k !== '?').map(k => { const x = org.filter(d => d[kunci] === k), h = x.filter(kena).length; return { nama: k, jumlah: x.length, berhasil: h, persen: Math.round(100 * h / x.length), median: tengah(x.map(d => d.tayangan)) } }).sort((a, b) => b.persen - a.persen || b.jumlah - a.jumlah)
  const hasil = pilar.pilar.map(p => { const x = org.filter(d => d.pilar === p.id), h = x.filter(kena).length, n = x.length
    // data sedikit ditarik ke rata-rata akun, supaya satu video beruntung tidak mengubah semuanya
    const peluang = (h + 4 * dasar) / (n + 4), kali = dasar ? Math.min(2, Math.max(.5, peluang / dasar)) : 1; return { ...p, jumlah: n, berhasil: h, persen: n ? Math.round(100 * h / n) : null, peluang: Math.round(100 * peluang), yakin: n >= 10 ? 'cukup' : n >= 3 ? 'lemah' : n ? 'sangat lemah' : 'belum diuji', bobot: p.dasar * kali } })
  const jum = f => hasil.filter(f).reduce((s, p) => s + p.bobot, 0), ilmu = p => p.id === 'edukasi' || p.id === 'produk', a = jum(ilmu), b = jum(p => !ilmu(p)), maks = pilar.batas_edukasi_dan_produk / 100
  if (a / (a + b) > maks) { const f = maks * b / (1 - maks) / a; for (const p of hasil) if (ilmu(p)) p.bobot *= f }
  const tot = jum(() => true); for (const p of hasil) p.porsi = 100 * p.bobot / tot
  return { median, ambang, dasar: Math.round(100 * dasar), organik: org.length, hasil, visual: kelompok('visual'), topik: kelompok('topik'), hook: kelompok('hook') }
}
export function bagi(hasil, n) { const k = hasil.map(p => ({ id: p.id, nama: p.nama, x: p.porsi * n / 100 })).map(p => ({ ...p, slot: Math.floor(p.x) })); let sisa = n - k.reduce((s, p) => s + p.slot, 0); for (const p of [...k].sort((a, b) => (b.x - b.slot) - (a.x - a.slot))) if (sisa-- > 0) p.slot++; return k.map(({ id, nama, slot }) => ({ id, nama, slot })) }
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), i = a.indexOf('--jumlah'), n = i < 0 ? 10 : +a[i + 1]; if (!Number.isInteger(n) || n < 1 || n > 60) { console.error('--jumlah harus angka 1 sampai 60'); process.exit(2) }
  try {
    const h = hitung(baca(readFileSync(join(IG, 'data-konten.tsv'), 'utf8')), JSON.parse(readFileSync(join(IG, 'pilar.json'), 'utf8'))), s = bagi(h.hasil, n)
    if (a.includes('--json')) console.log(JSON.stringify({ ...h, slot: s }, null, 1))
    else {
      console.log(`Data: ${h.organik} reel tanpa iklan. Median ${h.median} tayangan. Berhasil = ${h.ambang} tayangan ke atas, atau 3 komentar, atau 1 chat. Rata-rata akun: ${h.dasar}% berhasil.\n`)
      console.log('| Pilar | Berhasil | Bukti | Porsi | Slot dari ' + n + ' |\n|---|---|---|---|---|'); h.hasil.forEach((p, j) => console.log(`| ${p.nama} | ${p.jumlah ? `${p.berhasil} dari ${p.jumlah} (${p.persen}%)` : 'belum ada data'} | ${p.yakin} | ${Math.round(p.porsi)}% | ${s[j].slot} |`))
      for (const [t, x] of [['Tampilan', h.visual], ['Topik', h.topik], ['Pola hook', h.hook]]) { if (!x.length) continue; console.log(`\n${t}:`); for (const k of x) console.log(`- ${k.nama}: ${k.berhasil} dari ${k.jumlah} berhasil (${k.persen}%), median ${k.median}`) }
    }
  } catch (e) { console.error('GAGAL: ' + e.message); process.exit(1) }
}
