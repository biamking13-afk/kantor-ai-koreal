// Menyimpan otomatis video dari Google Flow (diminta pemilik 1 Jan 2027: "udah auto save gitu di folder yg di tuju")
// Alurnya: "video.mjs kirim" mencatat klip yang ditunggu -> videonya diunduh dari Flow ke folder Downloads -> berkas ini memindahkan salinannya ke folder konten dan menjalankan "masuk" (ukuran, panjang, potongan, kredit)
//   node alat/unduhan.mjs jaga              terus menjaga selama kantor buka. Dinyalakan sendiri oleh mulai.sh
//   node alat/unduhan.mjs tunggu [detik]    menunggu klip yang sedang ditunggu, lalu menampilkan hasil pemeriksaannya (bawaan 240 detik; meningkatkan resolusi bisa 2 menit)
//   node alat/unduhan.mjs                   apa yang sedang ditunggu, dan yang terakhir tersimpan
// Hanya berkas bernama khas Google Flow yang datang sesudah ditunggu. Berkas lain di Downloads tidak disentuh, dan berkas aslinya tidak dihapus
import { spawnSync } from 'node:child_process'; import { existsSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, statSync, renameSync } from 'node:fs'; import { join, dirname, basename } from 'node:path'; import { fileURLToPath } from 'node:url'; import { homedir } from 'node:os'; import { createHash } from 'node:crypto'
const ALAT = dirname(fileURLToPath(import.meta.url)), AKAR = join(ALAT, '..'), DATA = join(AKAR, 'data'), TUNGGU = join(DATA, 'tunggu-flow.json'), CATAT = join(DATA, 'unduhan'), LAIN = join(AKAR, 'studio/aset-konten/flow'), UNDUHAN = join(homedir(), 'Downloads'), tidur = s => new Promise(ok => setTimeout(ok, s * 1e3))
const baca = (f, x) => { try { return JSON.parse(readFileSync(f, 'utf8')) } catch { return x } }, tulis = (f, x) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f + '.baru', JSON.stringify(x, null, 1)); renameSync(f + '.baru', f) }
// Google Flow menamai unduhannya "Judul_bahasa_Inggris_1a2b3c4d_720p.mp4". Unduhan kedua dengan nama sama mendapat " (1)"
export const dariFlow = n => /^[A-Za-z][\w-]*_[0-9a-f]{8}(_(720|1080)p)?( \(\d+\))?\.mp4$/.test(n)
export const pilih = (L, sejak) => L.filter(f => dariFlow(f.nama) && f.waktu >= sejak && f.besar > 0).sort((a, b) => a.waktu - b.waktu)
// Dipanggil "kirim": klip ini yang ditunggu. Dipanggil "masuk" dengan tangan: sudah tidak ditunggu lagi
export const tunggu = (folder, klip, nama) => tulis(TUNGGU, { folder, klip, ...(nama ? { nama } : {}), sejak: Date.now() })
export const selesai = folder => { if (baca(TUNGGU)?.folder === folder) tulis(TUNGGU, {}) }
const isiUnduhan = D => readdirSync(D).filter(dariFlow).map(nama => { try { const s = statSync(join(D, nama)); return { nama, waktu: Math.max(s.mtimeMs, s.birthtimeMs), besar: s.size } } catch { return { nama, waktu: 0, besar: 0 } } })
const kunci = f => join(CATAT, createHash('sha256').update(`${f.nama}|${f.besar}|${Math.round(f.waktu)}`).digest('hex').slice(0, 16) + '.json')
// Satu berkas hanya diambil sekali, walau "jaga" dan "tunggu" berjalan bersamaan
const ambil = f => { mkdirSync(CATAT, { recursive: true }); try { writeFileSync(kunci(f), '{}', { flag: 'wx' }); return true } catch { return false } }
const utuh = async f => { for (let i = 0, a = -1; i < 20; i++) { const b = statSync(f).size; if (b > 0 && b === a && spawnSync('ffprobe', ['-v', 'error', f]).status === 0) return true; a = b; await tidur(.7) } return false }
export async function sekali(mulai, D = UNDUHAN, jalan = (a) => spawnSync(process.execPath, [join(ALAT, 'video.mjs'), ...a], { encoding: 'utf8', cwd: AKAR })) { const H = []
  for (const f of pilih(isiUnduhan(D), baca(TUNGGU)?.sejak ?? mulai)) { const T = baca(TUNGGU) ?? {}, dari = join(D, f.nama); if (!T.folder && f.waktu < mulai || T.folder && f.waktu < T.sejak) continue; if (!ambil(f)) continue
    const h = { berkas: f.nama, waktu: new Date().toISOString() }; if (!await utuh(dari)) Object.assign(h, { gagal: 'berkasnya tidak selesai diunduh' })
    else if (T.folder) { const r = jalan(['masuk', T.folder, ...(T.nama ? [T.nama] : []), dari]); Object.assign(h, { folder: T.folder, klip: T.nama ?? T.klip }, r.status ? { gagal: (r.stderr || r.stdout).trim() } : { hasil: r.stdout.trim() }); if (!r.status) selesai(T.folder) }
    else { mkdirSync(LAIN, { recursive: true }); copyFileSync(dari, join(LAIN, f.nama)); Object.assign(h, { folder: 'studio/aset-konten/flow', hasil: 'tidak ada konten yang menunggu klip, jadi disimpan di sini' }) }
    writeFileSync(kunci(f), JSON.stringify(h, null, 1)); H.push(h) } return H }
const sebut = h => h.gagal ? `${h.berkas} belum bisa dipakai${h.folder ? ' untuk ' + h.folder : ''}: ${h.gagal}` : `${h.berkas} tersimpan di ${h.folder}\n${h.hasil}`
const terakhir = () => existsSync(CATAT) ? readdirSync(CATAT).filter(x => x.endsWith('.json')).map(x => baca(join(CATAT, x), {})).filter(x => x.waktu).sort((a, b) => a.waktu < b.waktu ? 1 : -1) : []
if (process.argv[1] && basename(process.argv[1]) === 'unduhan.mjs') { const [apa, x] = process.argv.slice(2), mulai = Date.now()
  try { if (apa === 'jaga') { console.log('Menjaga unduhan Google Flow.'); for (;;) { for (const h of await sekali(mulai)) console.log(sebut(h)); await tidur(2) } }
    else if (apa === 'tunggu') { const T = baca(TUNGGU) ?? {}; if (!T.folder) throw Error('tidak ada klip yang ditunggu. Jalankan dulu: node alat/video.mjs kirim hasil/FOLDER'); const batas = Date.now() + Math.min(600, Number(x) || 240) * 1e3; let h; while (!h && Date.now() < batas) { await sekali(mulai); h = terakhir().find(y => y.folder === T.folder && Date.parse(y.waktu) >= T.sejak); if (!h) await tidur(1.5) } if (!h) throw Error('belum ada unduhan baru dari Google Flow di folder Downloads'); if (h.gagal) throw Error(sebut(h)); console.log(sebut(h)) }
    else if (!apa) { const T = baca(TUNGGU) ?? {}; console.log(T.folder ? `Menunggu klip ${T.nama ?? T.klip} untuk ${T.folder}` : 'Tidak ada klip yang ditunggu'); terakhir().slice(0, 5).forEach(h => console.log('- ' + sebut(h).split('\n')[0])) }
    else throw Error('pilihan: jaga, tunggu, atau kosong') } catch (e) { console.error(/EPERM|EACCES|not permitted/.test(e.message) ? 'macOS belum mengizinkan Terminal membaca folder Downloads. Pemilik membukanya di Pengaturan Sistem, Privasi & Keamanan, File dan Folder, Terminal' : 'BATAL: ' + e.message); process.exit(1) } }
