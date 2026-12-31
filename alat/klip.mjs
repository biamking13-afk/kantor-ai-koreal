// Klip wajah manusia AI (dari Google Flow) untuk video gaya manusia. Klip disimpan di folder klip/
//   node alat/klip.mjs                                                     daftar klip yang ada
//   node alat/klip.mjs lihat video.mp4 hasil/draf/lihat.jpg                8 potongan gambar bergaris 10x10: cek cacat, cari letak pipi
//   node alat/klip.mjs tambah video.mp4 nama --pipi 0.35,0.50 [--awal 0]   wajah diam menghadap depan -> adegan jarum, muka, akhir
//   node alat/klip.mjs tambah video.mp4 nama --bebas                       klip lain (senyum, mengoles) -> dipakai lewat adegan "klip"
import { spawnSync } from 'node:child_process'; import { existsSync, mkdirSync, readdirSync, statSync, rmSync, renameSync } from 'node:fs'; import { join, dirname, resolve } from 'node:path'; import { fileURLToPath } from 'node:url'
const A = dirname(fileURLToPath(import.meta.url)), K = join(A, '../klip'), HASIL = resolve(A, '../hasil') + '/', henti = s => { console.error('BATAL: ' + s); process.exit(1) }, [apa, video, ke, ...sisa] = process.argv.slice(2)
const info = f => { const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', f], { encoding: 'utf8' }); try { const j = JSON.parse(r.stdout); return { w: j.streams[0].width, h: j.streams[0].height, d: +j.format.duration } } catch { henti('berkas ini bukan video yang bisa dibaca: ' + f) } }, ff = a => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], { encoding: 'utf8' }); if (r.status) henti('ffmpeg: ' + r.stderr.slice(-200)) }
if (!apa) {
  const L = existsSync(K) ? readdirSync(K).filter(n => statSync(join(K, n)).isDirectory()).sort() : []; if (!L.length) console.log('Belum ada klip.')
  for (const n of L) { const F = readdirSync(join(K, n)).filter(f => f.endsWith('.mp4')).map(f => f.slice(0, -4)), u = F.includes('utuh') ? ` · utuh ${info(join(K, n, 'utuh.mp4')).d.toFixed(1)} detik` : ''; console.log(`${n}: ${n === 'otot' ? 'adegan otot-dahi dan otot-mata' : F.includes('jarum') ? 'adegan jarum, muka, akhir, klip' : 'adegan klip saja'}${u}`) }
} else {
  if (!['lihat', 'tambah'].includes(apa) || !video || !ke) henti('pakai: node alat/klip.mjs lihat video.mp4 hasil/draf/lihat.jpg   atau   … tambah video.mp4 nama --pipi 0.35,0.50')
  if (!existsSync(video)) henti('video tidak ada: ' + video); const v = info(video); if (v.h <= v.w) henti('videonya mendatar. Buat ulang di Flow dengan ukuran 9:16'); if (v.d < 1.2) henti('video terlalu pendek, paling sedikit 1,2 detik')
  if (apa === 'lihat') { if (!resolve(ke).startsWith(HASIL)) henti('gambar harus disimpan di folder hasil/'); mkdirSync(dirname(resolve(ke)), { recursive: true }); ff(['-i', video, '-vf', `fps=${8 / v.d},scale=480:-2,drawgrid=w=iw/10:h=ih/10:t=1:c=white@.45,tile=4x2`, '-frames:v', '1', '-q:v', '3', ke]); console.log(`✓ ${ke} · ${v.w}x${v.h}, ${v.d.toFixed(1)} detik · tiap kotak = 0.1`) }
  else {
    if (!/^[a-z0-9-]{2,30}$/.test(ke)) henti('nama klip: huruf kecil, angka, dan tanda -, 2 sampai 30 huruf'); if (existsSync(join(K, ke))) henti(`klip "${ke}" sudah ada. Pakai nama lain supaya video lama tidak berubah`)
    const ambil = n => { const i = sisa.indexOf('--' + n); return i < 0 ? undefined : sisa[i + 1] }, bebas = sisa.includes('--bebas'), pipi = ambil('pipi')?.split(',').map(Number), awal = +(ambil('awal') ?? 0)
    if (!bebas && !(pipi?.length === 2 && pipi.every(x => x > .1 && x < .9))) henti('isi --pipi x,y (0.1 sampai 0.9, dihitung dari kiri atas), atau --bebas bila bukan wajah diam'); if (!(awal >= 0 && awal <= v.d - 1)) henti('--awal melewati panjang video')
    const T = join(K, '.sedang-' + ke); mkdirSync(T, { recursive: true }); if (bebas) ff(['-i', video, '-an', '-vf', 'fps=24,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,unsharp=5:5:.4', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', join(T, 'utuh.mp4')])
    else { const py = join(A, 'suara/env/bin/python'); if (!existsSync(py)) henti('jalankan dulu: ./alat/suara/pasang-suara.sh'); const r = spawnSync(py, [join(A, 'klip/klip.py'), T, resolve(video), JSON.stringify({ pipi, awal })], { encoding: 'utf8' }); if (r.status) { rmSync(T, { recursive: true, force: true }); henti('klip gagal dibuat: ' + r.stderr.trim().split('\n').at(-1)) } }
    renameSync(T, join(K, ke)); console.log(`✓ klip "${ke}" siap dipakai: ${bebas ? 'adegan klip' : 'adegan jarum, muka, akhir, klip'}`)
  }
}
