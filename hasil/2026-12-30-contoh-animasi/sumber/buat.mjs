// Pakai: node buat.mjs [teks|info|cair]  -> tiga contoh gaya, 5 detik, 1080x1920 30 fps. Memakai Chrome terpisah (profil sementara).
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { once } from 'node:events'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
const SINI = dirname(fileURLToPath(import.meta.url)), P = mkdtempSync(join(tmpdir(), 'contoh-'))
const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--no-first-run', '--hide-scrollbars', '--enable-unsafe-swiftshader', '--remote-debugging-port=0', `--user-data-dir=${P}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
try {
  const url = await new Promise((ok, no) => { let s = ''; ch.stderr.on('data', d => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]) }); ch.on('exit', () => no(Error('Chrome berhenti'))); setTimeout(() => no(Error('Chrome tidak merespons')), 20000).unref() })
  const ws = new WebSocket(url); await once(ws, 'open'); let id = 0, sesi; const tunggu = new Map()
  ws.onmessage = e => { const m = JSON.parse(e.data), p = tunggu.get(m.id); if (p) { tunggu.delete(m.id); m.error ? p[1](Error(m.error.message)) : p[0](m.result) } }
  const kirim = (method, params = {}) => new Promise((a, b) => { tunggu.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId: sesi })) })
  const { targetId } = await kirim('Target.createTarget', { url: pathToFileURL(join(SINI, 'contoh.html')).href })
  sesi = (await kirim('Target.attachToTarget', { targetId, flatten: true })).sessionId
  await kirim('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false })
  await new Promise(r => setTimeout(r, 800))
  for (const [g, nama] of [['teks', '1-teks-bergerak'], ['info', '2-infografis'], ['cair', '3-cairan-3d']].filter(([g]) => !process.argv[2] || g === process.argv[2])) {
    const out = join(SINI, '..', nama + '.mp4'), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] })
    for (let n = 0; n < 150; n++) {
      const r = await kirim('Runtime.evaluate', { expression: `bingkai('${g}',${n / 30})`, returnByValue: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description)
      const { data } = await kirim('Page.captureScreenshot', { format: 'jpeg', quality: 94 }); if (!ff.stdin.write(Buffer.from(data, 'base64'))) await once(ff.stdin, 'drain')
    }
    ff.stdin.end(); const [k] = await once(ff, 'close'); if (k) throw Error('ffmpeg gagal'); console.log(nama)
  }
  ws.close()
} finally { ch.kill(); await Promise.race([once(ch, 'exit'), new Promise(r => setTimeout(r, 3000))]); rmSync(P, { recursive: true, force: true, maxRetries: 5 }) }
