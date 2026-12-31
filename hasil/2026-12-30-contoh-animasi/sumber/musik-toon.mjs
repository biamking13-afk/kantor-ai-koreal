// Musik dan bunyi asli buatan kode untuk cerita toon, 7,5 detik. Pakai: node musik-toon.mjs keluaran.wav
import { writeFileSync } from 'node:fs'
const R = 44100, S = R * 7.5, a = new Float32Array(S)
const b = (t, d, f, v, k = 6) => { for (let i = 0, o = t * R | 0; i < d * R && o + i < S; i++) { const x = i / R; a[o + i] += v * Math.min(1, x * 200) * Math.exp(-x * k) * (Math.sin(6.2832 * f * x) + .3 * Math.sin(6.2832 * f * 4 * x) * Math.exp(-x * 20)) } }
;[329.6, 311.1, 293.7, 246.9].forEach((f, i) => b(.2 + i * .5, 1, f, .22, 4))
for (let i = 0, o = 2.3 * R | 0, p = 0; i < .45 * R; i++) { p += (900 - i / R * 1300) / R; a[o + i] += .08 * Math.sin(6.2832 * p) }
for (let i = 0, o = 2.75 * R | 0; i < .25 * R; i++) { const x = i / R; a[o + i] += .7 * Math.exp(-x * 18) * Math.sin(6.2832 * (55 * x + 5 * (1 - Math.exp(-x * 25)))) }
;[523.3, 659.3, 784, 1046.5, 784, 880, 784, 659.3, 698.5, 880, 1046.5, 880, 784, 1046.5].forEach((f, i) => b(3.2 + i * .25, .8, f, .17))
;[130.8, 196, 174.6, 196, 130.8, 196, 130.8].forEach((f, i) => b(3.2 + i * .5, .5, f, .22, 5))
for (let i = 0; i < 6; i++) b(4.5 + i * .2, .15, 900 + i * 90, .1, 25)
const o = Buffer.alloc(44 + S * 2); o.write('RIFF'); o.writeUInt32LE(36 + S * 2, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(1, 22); o.writeUInt32LE(R, 24); o.writeUInt32LE(R * 2, 28); o.writeUInt16LE(2, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(S * 2, 40)
let m = 0; for (const x of a) m = Math.max(m, Math.abs(x)); for (let i = 0; i < S; i++) o.writeInt16LE(a[i] / m * .8 * Math.min(1, (S - i) / 12000) * 32767 | 0, 44 + i * 2)
writeFileSync(process.argv[2], o)
