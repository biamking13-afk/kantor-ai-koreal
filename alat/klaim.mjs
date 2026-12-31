// Pemeriksa klaim. Pakai: node alat/klaim.mjs --iklan "teks"   atau   node alat/klaim.mjs --organik --file caption.txt
import { realpathSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const baca = f => JSON.parse(readFileSync(join(ROOT, f), 'utf8'))

export function normal(t) {
  return t.normalize('NFKD').replace(/[\u0300-\u036f\u200b-\u200d]/g, '').toLowerCase()
    .replace(/[^a-z0-9%@$!]+/g, ' ').replace(/%/g, ' persen ').replace(/\s+/g, ' ').trim()
}
// Bentuk kedua menangkap b0t0x, b.o.t.o.x
const leet = t => t.normalize('NFKD').toLowerCase().replace(/0/g, 'o').replace(/[1!]/g, 'i').replace(/3/g, 'e').replace(/[4@]/g, 'a')
const bintang = t => leet(t).replace(/([a-z])[*#_.\-]+(?=[a-z])/g, '$1')
const ejaan = t => leet(t).replace(/\b(?:[a-z][\s.\-*]+){3,}[a-z]\b/g, s => s.replace(/[^a-z]/g, ''))

export function periksa(teks, { iklan }) {
  const r = baca('config/kata-terlarang.json')
  const bentuk = [normal(teks), normal(leet(teks)), normal(bintang(teks)), normal(ejaan(teks))]
  const cari = daftar => daftar.filter(d => bentuk.some(b => new RegExp(`(^|[^a-z])(${d.pola})`, 'i').test(b))).map(d => d.alasan)
  const tolak = [...cari(r.tolak_semua), ...(iklan ? cari(r.tolak_iklan) : [])]
  const peringatan = [...cari(r.peringatan), ...(iklan ? [] : cari(r.tolak_iklan))]
  if (iklan) {
    const d = baca('pengetahuan/produk.json'), berizin = d.produk.filter(p => p.izin_edar).map(p => normal(p.nama))
    let sisa = ` ${bentuk[0]} `
    for (const n of berizin) sisa = sisa.replaceAll(` ${n} `, ' ')
    for (const n of [...d.produk.filter(p => p.iklan === 'tahan' && !p.izin_edar).map(p => p.nama.replace(/\(.*/, '')), ...d.merek_ditahan])
      if (sisa.includes(` ${normal(n)} `)) tolak.push(`${n.trim()}: izin edar belum diisi`)
  }
  return { lolos: tolak.length === 0, tolak: [...new Set(tolak)], peringatan: [...new Set(peringatan)] }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), i = a.indexOf('--file')
  const teks = i >= 0 ? readFileSync(a[i + 1], 'utf8') : a.filter(x => !x.startsWith('--')).join(' ')
  if (!teks || (!a.includes('--iklan') && !a.includes('--organik'))) { console.error('Pakai: node alat/klaim.mjs --iklan|--organik "teks" | --file berkas'); process.exit(2) }
  const h = periksa(teks, { iklan: a.includes('--iklan') })
  console.log(JSON.stringify(h, null, 2)); process.exit(h.lolos ? 0 : 1)
}
