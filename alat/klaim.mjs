// Pemeriksa klaim. Pakai: node alat/klaim.mjs --iklan "teks"   atau   --umum (organik untuk pembaca umum)   atau   --organik --file caption.txt (untuk klinik)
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

// Konten organik untuk pembaca umum: seketat iklan, kecuali kata "botox" biasa boleh untuk edukasi. Merek, plesetan, jualan, dan suruhan suntik tetap ditolak.
const BIASA = /(?<![a-z0-9])(botox|botulinum toxin)(?![a-z0-9])/gi, JUAL = /(^| )(whatsapp|wa|chat|dm|order|pesan sekarang|promo|diskon|harga|katalog|ready stock|rp ?[0-9]+|08[0-9]+)( |$)/, SURUH = /(?<!(tidak|ga|gak|nggak|bukan|belum) )(?<![a-z])(harus|wajib|buruan|yuk|ayo|pakai) (di ?)?(suntik|injeksi|botox|filler|skin ?booster)/
export function periksaUmum(teks) {
  const h = periksa(teks.replace(BIASA, ' perawatan '), { iklan: true }), n = normal(teks), botox = teks.search(BIASA) >= 0, tolak = [...h.tolak], peringatan = [...h.peringatan]
  if (botox && JUAL.test(n)) tolak.push('botox digabung dengan ajakan membeli'); if (SURUH.test(n)) tolak.push('menyuruh pembaca disuntik')
  if (botox) peringatan.push('menyebut botox: hanya organik, jangan di-boost atau dijadikan iklan')
  return { lolos: !tolak.length, tolak, peringatan }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), i = a.indexOf('--file')
  const teks = i >= 0 ? readFileSync(a[i + 1], 'utf8') : a.filter(x => !x.startsWith('--')).join(' ')
  if (!teks || !['--iklan', '--organik', '--umum'].some(x => a.includes(x))) { console.error('Pakai: node alat/klaim.mjs --iklan|--organik|--umum "teks" | --file berkas'); process.exit(2) }
  const h = a.includes('--iklan') ? periksa(teks, { iklan: true }) : a.includes('--umum') ? periksaUmum(teks) : periksa(teks, { iklan: false })
  console.log(JSON.stringify(h, null, 2)); process.exit(h.lolos ? 0 : 1)
}
