// Jatah harian Google Flow (paket gratis). Angkanya catatan sendiri, karena Flow tidak bisa dibaca otomatis.
//   node alat/jatah.mjs                 sisa hari ini dan cukup untuk apa
//   node alat/jatah.mjs pakai veo 1     mencatat 1 klip Veo 3.1 Lite (8 detik). Lainnya: omni 8 (detik), omni360 8 (detik)
//   node alat/jatah.mjs atur 30 20.44   mencocokkan dengan angka yang terlihat di Flow, berikut jam perbaruannya (WIB)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { realpathSync } from 'node:fs'
export const HARIAN = 50, HARGA = { veo: [10, 'klip 8 detik'], omni: [3, 'detik video Omni 720p'], omni360: [1, 'detik video Omni 360p'] }, JAM = 3600e3, WIB = 7 * JAM
const terakhir = (kini, jam) => { const [j, m] = jam.split('.').map(Number), h = Math.floor((kini + WIB) / (24 * JAM)) * 24 * JAM - WIB + j * JAM + m * 60e3; return h <= kini ? h : h - 24 * JAM }
// data: { sisa, jam: "20.44", kapan: milidetik }. Jatah penuh lagi setelah melewati jam perbaruan; tidak menumpuk
export const hitung = (d, kini) => { const t = terakhir(kini, d.jam); return { sisa: d.kapan < t ? HARIAN : d.sisa, baru: t + 24 * JAM } }
export const kalimat = (d, kini) => { const { sisa, baru } = hitung(d, kini), w = new Date(kini + WIB).getUTCHours(), jam = new Date(baru + WIB); return [`Sisa jatah Flow hari ini: ${sisa} dari ${HARIAN} kredit`, `Cukup untuk ${Math.floor(sisa / 10)} klip wajah baru, masing-masing 8 detik`, `Penuh lagi sekitar pukul ${String(jam.getUTCHours()).padStart(2, '0')}.${String(jam.getUTCMinutes()).padStart(2, '0')} WIB. Yang tidak terpakai hangus`, ...(w >= 21 ? ['Sampai pukul 00.00 WIB Flow sering menolak video. Lebih lancar setelahnya'] : []), 'Memakai wajah yang sudah ada tidak memotong jatah'].join('\n') }
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const F = join(dirname(fileURLToPath(import.meta.url)), '../data/jatah.json'), henti = s => { console.error('BATAL: ' + s); process.exit(1) }, [apa, x, y] = process.argv.slice(2), kini = Date.now(); let d = { sisa: HARIAN, jam: '20.45', kapan: 0 }; if (existsSync(F)) try { d = JSON.parse(readFileSync(F, 'utf8')) } catch { henti('data/jatah.json rusak. Cocokkan lagi: node alat/jatah.mjs atur 50 20.45') }
  const simpan = q => { mkdirSync(dirname(F), { recursive: true }); writeFileSync(F, JSON.stringify(q)); d = q }
  if (apa === 'pakai') { const h = HARGA[x], n = Number(y ?? 1); if (!h || !(Number.isInteger(n) && n > 0)) henti(`pakai: node alat/jatah.mjs pakai ${Object.keys(HARGA).join('|')} jumlah`); const s = hitung(d, kini).sisa, b = h[0] * n; if (b > s) henti(`butuh ${b} kredit untuk ${n} ${h[1]}, sisa catatannya ${s}. Kalau di Flow angkanya beda, cocokkan: node alat/jatah.mjs atur ANGKA`); simpan({ ...d, sisa: s - b, kapan: kini }) }
  else if (apa === 'atur') { const n = Number(x); if (!(Number.isInteger(n) && n >= 0 && n <= 20000)) henti('angka kredit harus bilangan bulat'); if (y && !/^([01]\d|2[0-3])\.[0-5]\d$/.test(y)) henti('jam ditulis seperti 20.44'); simpan({ sisa: n, jam: y ?? d.jam, kapan: kini }) }
  else if (apa) henti('pilihan: pakai, atur, atau kosong')
  console.log(kalimat(d, kini))
}
