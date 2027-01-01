// Nama lama. Semua gaya video sekarang lewat alat/video.mjs; perintah dan folder lama tetap jalan
import { spawnSync } from 'node:child_process'; import { realpathSync } from 'node:fs'; import { fileURLToPath } from 'node:url'
export * from './video.mjs'
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(spawnSync(process.execPath, [fileURLToPath(new URL('./video.mjs', import.meta.url)), ...process.argv.slice(2)], { stdio: 'inherit' }).status ?? 1)
