// Mencatat kejadian kerja tim ke data/kejadian.jsonl untuk dashboard. Tidak pernah menghalangi kerja Claude.
import { realpathSync, readFileSync, appendFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, basename } from 'node:path'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..')
const TIM = ['direktur', 'naskah', 'visual', 'video', 'audio', 'pemeriksa', 'sosmed-ads', 'analis']
export function catat(tim, jenis, teks = '') {
  try {
    if (!TIM.includes(tim) || process.env.KANTOR_UJI) return // uji tidak ikut tercatat sebagai pekerjaan
    mkdirSync(join(ROOT, 'data'), { recursive: true })
    appendFileSync(join(ROOT, 'data/kejadian.jsonl'), JSON.stringify({ w: Date.now(), tim, jenis, teks: String(teks).replace(/\s+/g, ' ').trim().slice(0, 110) }) + '\n')
  } catch {}
}
export function langkah(alat, i = {}) {
  const f = basename(i.file_path ?? ''), c = i.command ?? ''
  if (alat === 'Read') return `Membaca ${f}`
  if (alat === 'Write') return `Menulis ${f}`
  if (alat === 'Edit') return `Merapikan ${f}`
  if (/telegram.*reply/.test(alat)) return 'Mengirim pesan ke Telegram'
  if (/telegram/.test(alat)) return 'Memperbarui pesan Telegram'
  if (/__ads_(get|insights|library|account)_/.test(alat)) return 'Mengambil data iklan'
  if (/__ads_/.test(alat)) return 'Mengatur Meta Ads'
  if (/Web(Search|Fetch)/.test(alat)) return 'Riset di web'
  if (alat === 'Bash') {
    if (/klaim\.mjs/.test(c)) return 'Memeriksa klaim dan kata terlarang'
    if (/render\.mjs/.test(c)) return 'Merender gambar'
    if (/animasi/.test(c)) return 'Merender animasi'
    if (/ffprobe/.test(c)) return 'Memeriksa hasil video'
    if (/ffmpeg/.test(c)) return 'Merakit video'
    if (/\bmeta\b.*insights/.test(c)) return 'Mengambil data iklan'
    if (/\bmeta\b.*ads/.test(c)) return 'Mengatur Meta Ads'
    return i.description || 'Menjalankan perintah'
  }
  return ''
}
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const m = JSON.parse(readFileSync(0, 'utf8')), i = m.tool_input ?? {}, siapa = m.agent_type && TIM.includes(m.agent_type) ? m.agent_type : 'direktur'
    const e = m.hook_event_name
    if (e === 'UserPromptSubmit') catat('direktur', 'pesan', (m.prompt ?? '').replace(/<[^>]*>/g, ' '))
    else if (e === 'Stop') catat('direktur', 'selesai', 'Menunggu tugas berikutnya')
    else if (e === 'SubagentStop') catat(m.agent_type, 'selesai', 'Pekerjaan diserahkan')
    else if (e === 'PermissionRequest') catat(siapa, 'izin', langkah(m.tool_name, i) || m.tool_name)
    else if (e === 'PostToolUse') catat(siapa, 'lanjut')
    else if (e === 'PreToolUse' && i.subagent_type) { catat('direktur', 'langkah', `Menyerahkan tugas ke ${i.subagent_type}`); catat(i.subagent_type, 'mulai', i.description) }
    else if (e === 'PreToolUse') { const t = langkah(m.tool_name, i); if (t) catat(siapa, 'langkah', t) }
  } catch {}
}
