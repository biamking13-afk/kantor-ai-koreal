// Data JSON + template tetap -> PNG 1080x1350. Pakai: node alat/render.mjs data.json keluaran.png
// Isian tidak wajib: "maskot": "dokter" | "tetesan" | "keduanya" | "tanpa", "sikap": buka | tunjuk | tanya | jari | lambai | santai
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync, statSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { periksa } from './klaim.mjs'
import { bobotJudul, gayaTetap, htmlLogo, htmlKontak, LETAK } from './tata-letak.mjs'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const [src, out] = process.argv.slice(2)
if (!src || !out) { console.error('Pakai: node alat/render.mjs data.json keluaran.png'); process.exit(2) }
const chrome = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => p && existsSync(p))
if (!chrome) { console.error('Google Chrome tidak ditemukan.'); process.exit(3) }
const d = JSON.parse(readFileSync(src, 'utf8'))
const semua = [d.judul, d.isi, ...d.poin.flat(), d.ajakan, d.kontak, d.kaki, d.caption ?? ''].join(' \n ')
const k = periksa(semua, { iklan: d.jenis === 'iklan' })
if (!k.lolos) { console.error('DITOLAK: ' + k.tolak.join('; ')); process.exit(1) }
if (d.kontak.replace(/\D/g, '') !== LETAK.kontak.wa.replace(/\D/g, '')) { console.error('BATAL: nomor WhatsApp berbeda dari pengetahuan/tata-letak.json'); process.exit(1) }
const mk = d.maskot ?? 'tanpa', sikap = d.sikap ?? 'buka', foto = t => { const f = join(ROOT, 'template/maskot', `${t}-${sikap}.png`); if (!existsSync(f)) { console.error(`BATAL: gambar maskot ${t}-${sikap} tidak ada. Buat dengan: node alat/maskot/gerak.mjs pose`); process.exit(1) } return `<img class="${t}" src="${pathToFileURL(f).href}">` }
if (!['dokter', 'tetesan', 'keduanya', 'tanpa'].includes(mk)) { console.error(`BATAL: maskot "${mk}" tidak ada. Pilihan: dokter, tetesan, keduanya, tanpa`); process.exit(1) }
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const isi = { gayaTetap: gayaTetap(), logo: htmlLogo(), bobot: bobotJudul(d.judul, d.bobot), judul: e(d.judul).replace(/\*(.+?)\*/g, '<em>$1</em>'), isi: e(d.isi), poin: d.poin.map(([a, b]) => `<li><b>${e(a)}</b>${e(b)}</li>`).join(''), ajakan: e(d.ajakan), kontak: htmlKontak(), kaki: /^(khusus|untuk)\b/i.test(d.kaki) ? '' : e(d.kaki), kelas: mk === 'tanpa' ? '' : `mk ${mk}`, maskot: mk === 'tanpa' ? '' : (mk === 'keduanya' ? ['dokter', 'tetesan'] : [mk]).map(foto).join('') }
const html = readFileSync(join(ROOT, 'template/iklan.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, n) => isi[n] ?? '')
const t = mkdtempSync(join(tmpdir(), 'koreal-')), f = join(t, 'i.html'), o = resolve(out)
try {
  writeFileSync(f, html); mkdirSync(dirname(o), { recursive: true }); rmSync(o, { force: true })
  try { execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--force-device-scale-factor=1', `--user-data-dir=${join(t, 'p')}`, '--window-size=1080,1350', `--screenshot=${o}`, pathToFileURL(f).href], { stdio: 'ignore', timeout: 40000 }) } catch (err) { if (!existsSync(o)) throw err }
  if (!statSync(o).size) throw new Error('PNG kosong')
  console.log(out + (k.peringatan.length ? '  peringatan: ' + k.peringatan.join('; ') : ''))
} finally { try { rmSync(t, { recursive: true, force: true, maxRetries: 5 }) } catch {} }
