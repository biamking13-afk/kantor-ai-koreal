// Dijalankan Claude Code sebelum setiap perintah Bash dan alat MCP. Menahan iklan yang melanggar batas, dan desain yang dikirim ke Telegram tanpa acuan Pinterest.
import { realpathSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { periksa } from '../../alat/klaim.mjs'
import { cekKirim } from '../../alat/acuan.mjs'
import { cekVideo, tagihan } from '../../alat/video.mjs'
import { catat } from './status.mjs'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..')

export function putuskan(cmd, batas, cwd = ROOT) {
  const tolak = r => ({ keputusan: 'deny', alasan: r })
  if (/(^|[\s/'"=<])\.env(?!\.contoh)\b/.test(cmd)) return tolak('Berkas .env berisi rahasia dan tidak boleh dibaca atau diubah Claude.')
  if (/facebook[_-]business|(graph|mcp)\.facebook\.com/i.test(cmd)) return tolak('Akses langsung ke API Meta tidak lewat pengaman budget. Pakai perintah meta ads.')
  // API video Gemini berbayar. Pemilik, 1 Jan 2027: "free tier brok, bukan bayar". Terkunci; bila dibuka pemilik, tetap lewat tombol izin
  if (/\b(manusia|video)\.mjs\b[\s\S]*--api\b/.test(cmd) || /\bgemini\.mjs\b[\s\S]*--bayar/.test(cmd)) { const v = r => ({ ...tolak(r), tim: 'video' })
    if (batas.gemini_berbayar !== true) return v('Jalur API Gemini berbayar dan dikunci pemilik. Pakai Google Flow yang gratis: node alat/video.mjs kirim hasil/FOLDER')
    const m = /^\s*node\s+(?:\.\/)?alat\/(?:manusia|video)\.mjs\s+kirim\s+(['"]?)(hasil\/[\w-]+)\/?\1\s+--api(?:\s+--ulang\s+([a-z0-9-]+)\s+(?:"[^"$`]*"|'[^']*'))?\s*(?:2>&1)?\s*$/.exec(cmd)
    if (!m) return v('Klip berbayar hanya lewat satu perintah: node alat/video.mjs kirim hasil/FOLDER --api, tanpa gabungan perintah, supaya biayanya bisa ditunjukkan ke pemilik.')
    try { const t = tagihan(m[2], m[3]); return t ? { keputusan: 'ask', alasan: t, tim: 'video' } : null } catch (e) { return v(e.message) }
  }
  if (!/\bmeta\b[\s\S]*\b(ads|auth)\b/.test(cmd)) return null
  const tulis = /\b(create|update|delete)\b/.test(cmd)
  if (!tulis) return null
  if (/[;&|`]|\$[({A-Za-z]|\n/.test(cmd.replace(/'[^']*'/g, ''))) return tolak('Jalankan satu perintah iklan saja, tanpa variabel atau gabungan perintah, supaya bisa diperiksa.')
  const flag = n => { const m = [...cmd.matchAll(new RegExp(`--${n}(?:=|\\s+)("[^"]*"|'[^']*'|\\S+)`, 'g'))]; return m.map(x => x[1].replace(/^['"]|['"]$/g, '')) }
  const cek = (nama, maks) => {
    for (const v of flag(nama)) {
      if (!/^\d+$/.test(v)) return `--${nama} harus angka bulat.`
      const rp = Number(v) / batas.unit_per_rupiah
      if (rp > maks) return `--${nama} Rp${rp.toLocaleString('id-ID')} melebihi batas Rp${maks.toLocaleString('id-ID')} di config/batas.json.`
    }
  }
  const b = cek('daily-budget', batas.budget_harian_maks_rp) || cek('lifetime-budget', batas.budget_total_maks_rp) || cek('spend-cap', batas.budget_total_maks_rp)
  if (b) return tolak(b)
  const aktif = flag('status').some(s => s.toUpperCase() === 'ACTIVE')
  if (aktif && /\bcreate\b/.test(cmd)) return tolak('Iklan baru harus dibuat PAUSED dulu, lalu diaktifkan dengan izin terpisah.')
  if (aktif && !(batas.budget_harian_maks_rp > 0)) return tolak('Batas budget masih 0. Pemilik harus mengisinya dulu di config/batas.json.')
  if (/\badset\s+(create|update)\b/.test(cmd) && (/\bcreate\b/.test(cmd) || flag('targeting').length)) {
    const t = flag('targeting')[0]
    if (!t) return tolak(`Adset wajib memakai --targeting dengan age_min minimal ${batas.umur_minimum}.`)
    try {
      const spec = JSON.parse(t.startsWith('@') ? readFileSync(resolve(cwd, t.slice(1)), 'utf8') : t)
      if (!(spec.age_min >= batas.umur_minimum)) return tolak(`age_min harus minimal ${batas.umur_minimum}.`)
    } catch { return tolak('Isi --targeting tidak bisa dibaca sebagai JSON.') }
  }
  let spek
  try { spek = ['object-story-spec', 'asset-feed-spec'].flatMap(flag).map(v => JSON.stringify(JSON.parse(v.startsWith('@') ? readFileSync(resolve(cwd, v.slice(1)), 'utf8') : v))) } catch { return tolak('Isi JSON materi iklan tidak bisa dibaca, jadi tidak bisa diperiksa.') }
  const lama = ['object-story-id', 'source-instagram-media-id', 'instagram-permalink-url'].some(n => flag(n).length)
  const teks = ['name', 'body', 'bodies', 'title', 'titles', 'description', 'descriptions', 'image', 'images', 'video', 'videos', 'link-url', 'url-tags'].flatMap(flag).concat(spek).join(' \n ')
  const k = periksa(teks, { iklan: true })
  if (!k.lolos) return tolak('Materi iklan ditolak pemeriksa: ' + k.tolak.join('; '))
  return { keputusan: 'ask', alasan: (aktif ? 'MENGAKTIFKAN IKLAN, uang akan terpakai. ' : 'Perubahan di akun iklan. ') + (lama ? 'Memakai postingan lama: isinya TIDAK diperiksa otomatis, lihat dulu postingannya. ' : '') + (k.peringatan.length ? 'Perhatikan: ' + k.peringatan.join('; ') : '') }
}

// Konektor resmi Meta (mcp.facebook.com/ads). Nama alat dari dokumentasi Meta, 30 Des 2026.
const BACA = /^ads_(get_\w+|insights_\w+|library_search|account_get_activity_logs|experiment_(list_tests|check_eligibility|(abtest|lift)_get_test)|catalog_(list|get)_\w+|catalog_event_source_get\w*|pixel_(event|parameter)_read)$/
const TULIS = ['ads_create_campaign', 'ads_create_ad_set', 'ads_create_ad', 'ads_create_creative', 'ads_creative_update', 'ads_creative_upload_media', 'ads_update_entity', 'ads_activate_entity', 'ads_boost_ig_post']
const UANG = /budget|spend_?cap|spend_?limit/i
export function putuskanMcp(nama, masukan, batas, desain = cekKirim, video = cekVideo) {
  const tolak = r => ({ keputusan: 'deny', alasan: r })
  const [, server = '', alat = ''] = nama.match(/^mcp__(.+?)__(.+)$/) ?? []
  // Pemilik, 1 Jan 2027: desain di Telegram jelek karena dibuat tanpa acuan
  if (/telegram/i.test(server)) { const r = alat === 'reply' && masukan?.files?.length ? [].concat(masukan.files).map(String) : null; if (!r) return null; const d = desain(r), v = d ? null : video(r); return d ? { ...tolak(d), tim: 'visual' } : v ? { ...tolak(v), tim: 'video' } : null }
  if (!/^ads_/.test(alat) && !/meta|facebook/i.test(server)) return null
  if (BACA.test(alat)) return null
  if (!TULIS.includes(alat)) return tolak(`Alat ${alat} belum dibuka untuk kantor ini.`)
  const isi = [] // [kunci, nilai, objek induk], termasuk JSON yang dikirim sebagai teks
  const jalan = (v, k = '', induk = null) => {
    if (typeof v === 'string' && /^\s*[[{]/.test(v)) { try { v = JSON.parse(v) } catch { throw new Error('Isi JSON iklan tidak bisa dibaca, jadi tidak bisa diperiksa.') } }
    if (v && typeof v === 'object') { isi.push([k, v, induk]); for (const [a, b] of Object.entries(v)) jalan(b, Array.isArray(v) ? k : a, v) } else isi.push([k, v, induk])
  }
  try { jalan(masukan ?? {}) } catch (e) { return tolak(e.message) }
  const uang = []
  for (const [k, v, induk] of isi) {
    if (UANG.test(k) && (typeof v === 'number' || (typeof v === 'string' && /\d/.test(v)))) uang.push([k, v])
    // bentuk {field:"daily_budget", value:500}
    if (typeof v === 'string' && UANG.test(v) && /^\w+$/.test(v) && induk) for (const [a, x] of Object.entries(induk)) if (x !== v && !/id$/i.test(a) && /^[\d.,]+$/.test(String(x))) uang.push([v, x])
  }
  for (const [k, v] of uang) {
    if (!/^\d+$/.test(String(v))) return tolak(`${k} harus angka bulat.`)
    const maks = /life|total|cap|limit/i.test(k) ? batas.budget_total_maks_rp : batas.budget_harian_maks_rp, rp = Number(v) / batas.unit_per_rupiah
    if (rp > maks) return tolak(`${k} Rp${rp.toLocaleString('id-ID')} melebihi batas Rp${maks.toLocaleString('id-ID')} di config/batas.json.`)
  }
  const aktif = /activate|boost/.test(alat) || isi.some(([, v]) => typeof v === 'string' && v.trim().toUpperCase() === 'ACTIVE')
  if (aktif && alat.startsWith('ads_create')) return tolak('Iklan baru harus dibuat PAUSED dulu, lalu diaktifkan dengan izin terpisah.')
  if (aktif && !(batas.budget_harian_maks_rp > 0)) return tolak('Batas budget masih 0. Pemilik harus mengisinya dulu di config/batas.json.')
  const umur = isi.filter(([k]) => k === 'age_min').map(([, v]) => Number(v)), sasaran = isi.some(([k]) => /^targeting/.test(k))
  if (umur.some(u => !(u >= batas.umur_minimum)) || ((alat === 'ads_create_ad_set' || sasaran) && !umur.length)) return tolak(`Sasaran iklan wajib memakai age_min minimal ${batas.umur_minimum}.`)
  const k = periksa(isi.filter(([, v]) => typeof v === 'string').map(([, v]) => v).join(' \n '), { iklan: true })
  if (!k.lolos) return tolak('Materi iklan ditolak pemeriksa: ' + k.tolak.join('; '))
  return { keputusan: 'ask', alasan: (aktif ? 'MENGAKTIFKAN IKLAN, uang akan terpakai. ' : 'Perubahan di akun iklan. ') + (/boost/.test(alat) ? 'Memakai postingan lama: isinya TIDAK diperiksa otomatis, lihat dulu postingannya. ' : '') + (k.peringatan.length ? 'Perhatikan: ' + k.peringatan.join('; ') : '') }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let h
  try {
    const masuk = JSON.parse(readFileSync(0, 'utf8'))
    const batas = JSON.parse(readFileSync(join(ROOT, 'config/batas.json'), 'utf8'))
    h = /^mcp__/.test(masuk.tool_name ?? '') ? putuskanMcp(masuk.tool_name, masuk.tool_input, batas) : putuskan(masuk.tool_input?.command ?? '', batas, masuk.cwd)
  } catch (e) { h = { keputusan: 'deny', alasan: 'Penjaga gagal memeriksa: ' + e.message } } // gagal = tertutup
  if (h) {
    catat(h.tim ?? 'sosmed-ads', h.keputusan === 'ask' ? 'izin' : 'tolak', h.alasan)
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: h.keputusan, permissionDecisionReason: h.alasan } }))
  }
}
