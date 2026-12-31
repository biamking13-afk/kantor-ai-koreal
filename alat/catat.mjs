// Mencatat pekerjaan ke dashboard secara manual: node alat/catat.mjs <tim> <mulai|langkah|selesai|izin|pesan> "teks"
import { catat } from '../.claude/hooks/status.mjs'
const [tim, jenis, ...t] = process.argv.slice(2); catat(tim, jenis, t.join(' '))
