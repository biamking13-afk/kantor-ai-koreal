// Animasi pixel lapisan kulit, detail tinggi: digambar di kanvas 360x640 dengan cahaya dan tekstur per piksel,
// lalu dibesarkan 3x menjadi 1080x1920 30 fps. Gambar dan musik dibuat kode (tanpa AI, tanpa biaya, hasil selalu sama).
// Video : node alat/animasi-kulit.mjs skenario/animasi-kulit.json hasil/draf/lapisan-kulit.mp4
// Cuplik: node alat/animasi-kulit.mjs skenario/animasi-kulit.json hasil/draf/cek.png 1.5,5,9,13,16,20
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { periksa } from './klaim.mjs'

const [src, out, cuplik] = isMainThread ? process.argv.slice(2) : workerData.arg
if (!src || !out) { console.error('Pakai: node alat/animasi-kulit.mjs data.json keluaran.mp4'); process.exit(2) }
const D = JSON.parse(readFileSync(src, 'utf8'))
const W = 360, H = 640, FPS = 30, LK = 3.8, HOOK = 2.8, TUTUP = 3.2, DUR = HOOK + D.langkah.length * LK + TUTUP, N = Math.round(DUR * FPS)
const F = { A: '0e11111f111111', B: '1e11111e11111e', C: '0e11101010110e', D: '1e11111111111e', E: '1f10101e10101f', F: '1f10101e101010', G: '0e11101711110f', H: '1111111f111111', I: '0e04040404040e', J: '0702020202120c', K: '11121418141211', L: '1010101010101f', M: '111b1515111111', N: '11191513111111', O: '0e11111111110e', P: '1e11111e101010', Q: '0e11111115120d', R: '1e11111e141211', S: '0f10100e01011e', T: '1f040404040404', U: '1111111111110e', V: '11111111110a04', W: '11111115151b11', X: '11110a040a1111', Y: '11110a04040404', Z: '1f01020408101f', 0: '0e11131519110e', 1: '040c040404040e', 2: '0e11010204081f', 3: '1f02040201110e', 4: '02060a121f0202', 5: '1f101e0101110e', 6: '0608101e11110e', 7: '1f010204080808', 8: '0e11110e11110e', 9: '0e11110f01020c', ',': '00000000060204', '.': '00000000000606', '?': '0e110102040004', '/': '01010204081010', '&': '0c12140815120d', '-': '0000001f000000', '+': '0004041f040400', ':': '00060600060600', ' ': '00000000000000' }
if (isMainThread) {
  const k = periksa(JSON.stringify(D), { iklan: false })
  if (!k.lolos) { console.error('DITOLAK: ' + k.tolak.join('; ')); process.exit(1) }
  for (const s of [D.hook, D.langkah.map(l => [l.judul, l.isi ?? [], l.tanda ?? [], l.dalam]), D.tutup, D.merek, D.catatan].flat(9).join('')) if (!F[s]) { console.error(`Huruf "${s}" belum ada di font pixel. Pakai huruf besar.`); process.exit(2) }
}

// ---- alat hitung
const { sin, cos, sqrt, abs, floor, exp, min, max, hypot, PI } = Math
const jepit = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t
const ss = (a, b, x) => { const t = jepit((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const hash = n => { const x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x) }
const ACAK = new Float32Array(65536); { let s = 20261; for (let i = 0; i < 65536; i++) { s = Math.imul(s ^ s >>> 15, 2246822519) + 3266489917 | 0; ACAK[i] = (s >>> 8) / 16777216 } }
const ih = (x, y) => ACAK[(Math.imul(x, 73856093) ^ Math.imul(y, 19349663)) >>> 7 & 65535]
const vn = (x, y) => { const a = floor(x), b = floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); return mix(mix(ih(a, b), ih(a + 1, b), p), mix(ih(a, b + 1), ih(a + 1, b + 1), p), q) }
const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vn(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5 } return s / (1 - a * 2 * .5) }
const gs = (x, s) => exp(-x * x / (s * s))
const bintik = (x, y, cx, cy, rx, ry) => exp(-(((x - cx) / rx) ** 2) - ((y - cy) / ry) ** 2)

// ---- warna: gradasi disimpan sebagai tabel, r g b dipakai bersama supaya cepat
let r = 0, g = 0, b = 0
const LUT = (...c) => { const o = new Float32Array(768); for (let i = 0; i < 256; i++) { const p = i / 255 * (c.length - 1), k = min(c.length - 2, floor(p)), t = p - k; for (let j = 0; j < 3; j++) { const s = 16 - j * 8; o[i * 3 + j] = mix(c[k] >> s & 255, c[k + 1] >> s & 255, t) / 255 } } return o }
const ambil = (l, t) => { const i = (jepit(t) * 255 | 0) * 3; r = l[i]; g = l[i + 1]; b = l[i + 2] }
const lapis = (l, t, a) => { if (a <= 0) return; const i = (jepit(t) * 255 | 0) * 3; r += (l[i] - r) * a; g += (l[i + 1] - g) * a; b += (l[i + 2] - b) * a }
const cat = (c, a) => { if (a <= 0) return; r += ((c >> 16) / 255 - r) * a; g += ((c >> 8 & 255) / 255 - g) * a; b += ((c & 255) / 255 - b) * a }
const K = new Float32Array(W * H * 3)
const taruh = (x, y, a = 1) => { const i = (y * W + x) * 3; K[i] += (r - K[i]) * a; K[i + 1] += (g - K[i + 1]) * a; K[i + 2] += (b - K[i + 2]) * a }
const nyala = (cx, cy, R, c, a) => { const cr = (c >> 16) / 255 * a, cg = (c >> 8 & 255) / 255 * a, cb = (c & 255) / 255 * a; for (let y = max(0, cy - R | 0); y < min(H, cy + R); y++) for (let x = max(0, cx - R | 0); x < min(W, cx + R); x++) { const d = 1 - ((x - cx) ** 2 + (y - cy) ** 2) / (R * R); if (d > 0) { const i = (y * W + x) * 3, k = d * d; K[i] += cr * k; K[i + 1] += cg * k; K[i + 2] += cb * k } } }
const gelap = (cx, cy, rx, ry, a) => { for (let y = max(0, cy - ry | 0); y < min(H, cy + ry); y++) for (let x = max(0, cx - rx | 0); x < min(W, cx + rx); x++) { const d = 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2; if (d > 0) { const i = (y * W + x) * 3, k = 1 - a * d; K[i] *= k; K[i + 1] *= k; K[i + 2] *= k } } }

// ---- dunia di bawah kulit, digambar sekali lalu digeser kamera
const DW = 430, DH = 1010, MW = DW * 2, MH = DH * 2
const muka = x => 262 + sin(x * .035) * 5 + sin(x * .11) * 2.5 + (vn(x * .3, 4) - .5) * 3, batas = x => 424 + sin(x * .1) * 21 + sin(x * .043 + 1) * 9
const PEMBULUH = [{ y: 556, R: 25, arah: 1, dinding: LUT(0x4a0a24, 0xa81c3c, 0xf0586a, 0xffc0b4), isi: LUT(0x4a0818, 0x8c1430), sel: LUT(0x7a0a1c, 0xd8263c, 0xff6a60, 0xffc4a8) }, { y: 868, R: 27, arah: -1, dinding: LUT(0x141a52, 0x2f4fae, 0x6f9bf0, 0xd0ecff), isi: LUT(0x1a1448, 0x2c2a78), sel: LUT(0x3a1048, 0x7c2c7c, 0xb85aa4, 0xf0b0dc) }]
const alur = (p, x) => p.y + sin(x * .021 + p.y) * 17 + sin(x * .008) * 8
let DUNIA, KABUR // tajam (2x) dan kabur (1x, untuk latar di luar fokus)
function bangunDunia() {
  const warna = new Float32Array(new SharedArrayBuffer(MW * MH * 12)), tinggi = new Float32Array(MW * MH), kilap = new Float32Array(MW * MH)
  const langit = LUT(0x16275e, 0x2f5fa8, 0x6fc0dc, 0xd6f6f0), tanduk = LUT(0xc98a68, 0xf4c79c, 0xffeccb), sel = LUT(0xffd9b0, 0xffb48e, 0xfb8c86, 0xe8607e, 0xb03a78), inti = LUT(0x5a1c66, 0x8e2f7c, 0xd77aa8)
  const dasar = LUT(0xb23560, 0x9a2c60, 0x742459, 0x4c1a4c), serat = LUT(0xa23a68, 0xe07088, 0xffa8a0, 0xffd8c0, 0xfff2dc), serat2 = LUT(0x7c3478, 0xb864a4, 0xeea0c8, 0xffdcec), emas = LUT(0xb86a3c, 0xffd27c)
  // kapiler kecil yang naik ke papila
  const kapiler = []; for (let k = -1; k < 8; k++) { const x0 = 47 + k * 62.8; let q = null; for (let i = 0; i <= 26; i++) { const a = i / 26, p = [x0 + (a - .5) * 22 + sin(a * 9) * 2, 578 - sin(a * PI) ** .5 * (156 + hash(k + 3) * 8)]; if (q) kapiler.push([q[0], q[1], p[0], p[1]]); q = p } }
  const folikel = y => 366 + (y - 262) * .07 + sin(y * .02) * 3
  for (let m = 0; m < MH; m++) for (let n = 0; n < MW; n++) {
    const x = n / 2, y = m / 2, a = muka(x), c = batas(x), i = m * MW + n; let h = 0, k = 0
    if (y < a) { ambil(langit, y / 262 + (fbm(x * .012, y * .02) - .5) * .25); const d = a - y; if (d < 26) { r += .22 * (1 - d / 26); g += .16 * (1 - d / 26); b += .08 * (1 - d / 26) } }
    else if (y < c) {
      const d = (y - a) / (c - a)
      if (d < .17) { // lapisan tanduk: lempeng tipis, tanpa inti
        const p = d / .17 * 5.5 + (vn(x * .028, y * .05) - .5) * 1.6 + 9, n = floor(p), f = p - n, s = floor((x + n * 37) / 46 + vn(n, 3)), u = (x + n * 37) / 46 + vn(n, 3) - s
        ambil(tanduk, .35 + ih(n, s) * .35 + (1 - f) * .35 - (u < .04 ? .4 : 0)); h = sin(f * PI) * 3 * ss(0, .1, u) * ss(0, .1, 1 - u); k = .5
      } else { // sel epidermis
        const e = (d - .17) / .83, z = y - a - 20, X = x / 21, Y = z < 60 ? z / 11.5 - z * z / 2600 : 60 / 11.5 - 3600 / 2600 + (z - 60) / 24.6, xi = floor(X), yi = floor(Y); let f1 = 9, f2 = 9, id = 0, ox = 0, oy = 0
        const lereng = (batas(x + 2) - batas(x - 2)) / 4, jb = (c - y) / sqrt(1 + lereng * lereng)
        if (jb < 13) { // baris basal
          const B = (x + (c - y) * lereng * .5) / 10, n = floor(B), q = B - n - .5, v = jb / 13; ambil(sel, .86 + ih(n, 77) * .16 - v * .12); h = sqrt(max(0, 1 - 4 * q * q)) * 5 * sin(jepit(v * .9 + .1) * PI) ** .5; k = .5; if (abs(q) > .42) cat(0x5c1450, .6)
          if (hypot(q * 10 / 2.8, (jb - 6.5) / 4) < 1) lapis(inti, .3 - q, .9); if (jb < 2.4) cat(0xffc884, .75)
        } else {
        for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const u = xi + n, v = yi + m, dx = u + .15 + ih(u, v) * .5 + (v & 1) * .5 - X - .25, dy = v + .22 + ih(u + 91, v) * .56 - Y, q = dx * dx + dy * dy; if (q < f1) { f2 = f1; f1 = q; id = ih(u + 7, v + 31); ox = dx; oy = dy } else if (q < f2) f2 = q }
        const tepi = sqrt(f2) - sqrt(f1), kubah = ss(0, .42, tepi), bint = vn(x * .55, y * .55)
        ambil(sel, e * .8 + (id - .5) * .2 + (bint - .5) * .07); if (tepi < .1) cat(0x8c2c5c, (1 - tepi / .1) * .75); h = kubah * 5; k = .6
        const ri = hypot(ox * 1.05, oy) / (.25 + id * .05); if (ri < 1) { lapis(inti, .75 - ri * .55 + (oy > 0 ? .2 : 0) + (bint - .5) * .3, ss(1, .82, ri)); h += (1 - ri * ri) * 3; if (hypot(ox - .05, oy - .06) < .07) cat(0xffc4dc, .8) }
        }
      }
    } else { // dermis: berkas kolagen berlapis
      const z = (y - 424) / 560; ambil(dasar, z + (fbm(x * .02, y * .02) - .5) * .5)
      for (let L = 0; L < 4; L++) {
        const m = [.16, -.2, .07, -.05][L], sk = [.026, .032, .04, .052][L], w = (fbm(x * .011 + L * 7, y * .009 + L * 3, 3) - .5) * [64, 58, 50, 42][L], v = (y + x * m + w) * sk + L * 5.3, n = floor(v), f = v - n, tebal = .55 + ih(n, L + 60) * .4, lebar = abs(f - .5) / (tebal * .5)
        if (lebar < 1 && ih(n, L + 5) > .22) { const isi = sqrt(1 - lebar * lebar), urat = vn(x * .035 + n * 9, f * 9 + n * 3), t = .1 + L * .1 + isi * .4 + (urat - .5) * .34 - z * .24; gelapTipis(lebar); lapis(ih(n, L + 200) > .72 ? serat2 : serat, t, ss(1, .85, lebar) * (.6 + L * .1)); h = isi * (4 + L * .5) + urat * 1.5 + L * 1.2; k = .35 }
      }
      const e = vn(x * .02 + 50, y * .02) * 60, u = (y - x * .34 + e) * .03, f = abs(u - floor(u) - .5); if (f < .035 && vn(x * .03, floor(u)) > .42) { lapis(emas, 1 - f / .035, .85); h += 4; k = .8 }
      if (y - c < 5) cat(0xffd2a0, (1 - (y - c) / 5) * .8)
    }
    // folikel rambut
    if (y > a - 74 && y < 742) {
      const fx = folikel(y), d = abs(x - fx), ujung = y > 700 ? sqrt(max(0, 1 - ((y - 716) / 26) ** 2)) * 1.25 : 1, l = 15 * ujung
      if (y > a + 3 && d < l) { const q = (x - fx) / l; ambil(LUTfolikel, .5 - q * .35 + sqrt(1 - q * q) * .3 + (vn(x * .5, y * .16) - .5) * .25); h = sqrt(1 - q * q) * 12; k = .5; if (d > l - 2) cat(0x6a1c4c, .7) }
      if (y > 692 && hypot((x - fx) / 9, (y - 722) / 13) < 1) { ambil(inti, .55); h = 10 }
      const rb = y < a ? 3.4 * ss(a - 74, a - 10, y) + .4 : 4; if (y < 716 && d < rb) { const xx = y < a ? folikel(a) + (y - a) * -.12 : 0; ambil(LUTrambut, .5 - (x - fx) / rb * .4 + (vn(x, y * .1) - .5) * .3); h = 6 + sqrt(1 - (d / rb) ** 2) * 5; k = 1 }
    }
    // pembuluh
    for (const p of PEMBULUH) { const q = (y - alur(p, x)) / p.R, m = abs(q); if (m < 1.35 && m >= 1) { const t = 1 - (m - 1) / .35; r *= 1 - .45 * t; g *= 1 - .5 * t; b *= 1 - .4 * t } if (m < 1) { if (m > .74) { ambil(p.dinding, .42 - q * .38 + (vn(x * .09, q * 9) - .5) * .2); h = sqrt(1 - m * m) * 26; k = .9 } else { ambil(p.isi, .55 - q * .5 + (vn(x * .06, y * .1) - .5) * .4); h = 0; k = 0 } } }
    const j = i * 3; warna[j] = r; warna[j + 1] = g; warna[j + 2] = b; tinggi[i] = h; kilap[i] = k
  }
  const dekat = new Float32Array(MW * MH).fill(1)
  for (const [x1, y1, x2, y2] of kapiler) for (let m = max(0, min(y1, y2) * 2 - 8 | 0); m <= max(y1, y2) * 2 + 8; m++) for (let n = max(0, min(x1, x2) * 2 - 8 | 0); n <= min(MW - 1, max(x1, x2) * 2 + 8); n++) {
    const x = n / 2, y = m / 2, t = jepit(((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2)), dx = x - mix(x1, x2, t), dy = y - mix(y1, y2, t), q = hypot(dx, dy) / 3.3, i = m * MW + n
    if (q < dekat[i] && y > batas(x) + 5 && y < alur(PEMBULUH[0], x) - PEMBULUH[0].R) { dekat[i] = q; ambil(PEMBULUH[0].dinding, .6 - (dx + dy) / 3.3 * .28); if (q > .78) { r *= .6; g *= .5; b *= .6 } warna[i * 3] = r; warna[i * 3 + 1] = g; warna[i * 3 + 2] = b; tinggi[i] = 8 + sqrt(1 - q * q) * 4; kilap[i] = .8 }
  }
  // cahaya dari kiri atas, dihitung dari kemiringan permukaan
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const i = y * MW + x; if (y / 2 < muka(x / 2)) continue
    const gx = (tinggi[y * MW + min(MW - 1, x + 1)] - tinggi[y * MW + max(0, x - 1)]) * 1.7, gy = (tinggi[min(MH - 1, y + 1) * MW + x] - tinggi[max(0, y - 1) * MW + x]) * 1.7, n = 1 / sqrt(gx * gx + gy * gy + 12.25), dif = (gx * .5 + gy * .62 + 3.5 * .62) * n, sp = max(0, (gx * .36 + gy * .44 + 3.5 * .82) * n) ** 26 * kilap[i], t = .56 + dif * .74, j = i * 3
    warna[j] = warna[j] * t + sp * .42; warna[j + 1] = warna[j + 1] * t * .985 + sp * .36; warna[j + 2] = warna[j + 2] * mix(1, t, .85) + sp * .34
  }
  DUNIA = warna
  // salinan kabur: rata-rata geser, dua putaran tiap arah
  let A = new Float32Array(DW * DH * 3), B = new Float32Array(DW * DH * 3)
  for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) for (let c = 0; c < 3; c++) { const i = (y * 2 * MW + x * 2) * 3 + c; A[(y * DW + x) * 3 + c] = (warna[i] + warna[i + 3] + warna[i + MW * 3] + warna[i + MW * 3 + 3]) / 4 }
  const rata = (lx, ly) => { const R = 5; for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) for (let c = 0; c < 3; c++) { let v = 0; for (let k = -R; k <= R; k++) v += A[(jepit(y + k * ly, 0, DH - 1) * DW + jepit(x + k * lx, 0, DW - 1)) * 3 + c]; B[(y * DW + x) * 3 + c] = v / (2 * R + 1) } [A, B] = [B, A] }
  rata(1, 0); rata(0, 1); rata(1, 0); rata(0, 1)
  KABUR = new Float32Array(new SharedArrayBuffer(DW * DH * 12)); KABUR.set(A)
}
const LUTfolikel = LUT(0x7a2450, 0xd0607a, 0xffa898, 0xffd8b8), LUTrambut = LUT(0x140810, 0x4a2422, 0xa8643c, 0xffcf94)
const gelapTipis = l => { const k = 1 - .3 * ss(.7, 1, l); r *= k; g *= k; b *= k }

// ---- benda bergerak
function bola(cx, cy, R, l, o = {}) {
  for (let y = max(0, cy - R - 1 | 0); y <= min(H - 1, cy + R + 1); y++) for (let x = max(0, cx - R - 1 | 0); x <= min(W - 1, cx + R + 1); x++) {
    const u = (x - cx) / R, v = (y - cy) / R, d = sqrt(u * u + v * v), a = jepit((1 - d) * R + .5); if (a <= 0) continue
    const z = sqrt(max(0, 1 - d * d)); ambil(l, .16 + max(0, -u * .48 - v * .58 + z * .66) * .74 + (o.tembus ? ss(.35, 1, u * .5 + v * .6) * .42 : 0))
    const s = max(0, -u * .4 - v * .5 + z * .77) ** 30; r += s; g += s; b += s; if (d > .84) { r *= .72; g *= .7; b *= .82 } taruh(x, y, a * (o.a ?? 1))
  }
}
const LAIR = LUT(0x0a3a8c, 0x1478d8, 0x3cbcf8, 0xa8f0ff, 0xffffff), LHA = [LUT(0x3c1690, 0x7a44e8, 0xb48cff, 0xf0e2ff), LUT(0x8a1a7c, 0xe04cb0, 0xff92cc, 0xffe4f2)], LIKAT = LUT(0x2c1470, 0x8a60e0, 0xe4d0ff)
function tetes(cx, cy, R, lancip, a = 1) { // tetes air: bulat di bawah, lancip di atas saat masih bebas
  const T = R * (1 + lancip * .95)
  for (let y = max(0, cy - T - 1 | 0); y <= min(H - 1, cy + R + 1); y++) for (let x = max(0, cx - R - 1 | 0); x <= min(W - 1, cx + R + 1); x++) {
    const v = y < cy ? (y - cy) / T : (y - cy) / R, l = R * sqrt(max(0, 1 - v * v)) * (v < 0 ? 1 - lancip * .5 * v * v * (1.6 + v) : 1), u = (x - cx) / max(.6, l), d = max(abs(u), abs(v)), t = jepit(l - abs(x - cx) + .5) * a; if (t <= 0 || abs(v) > 1) continue
    ambil(LAIR, .2 + ss(-.5, 1, v + u * .35) * .5 + (abs(u) > .8 ? -.1 : .06)); const s = exp(-((u + .36) ** 2 + (v + .3) ** 2) / .05) + .5 * exp(-((u - .34) ** 2 + (v - .5) ** 2) / .06); r += s; g += s; b += s; if (d > .9 || abs(u) > .88) { r *= .5; g *= .66; b *= .85 } taruh(x, y, t)
  }
}
function selDarah(cx, cy, R, m, l, a) { const c = cos(m), s = sin(m), pipih = .68; for (let y = max(0, cy - R | 0); y <= min(H - 1, cy + R); y++) for (let x = max(0, cx - R | 0); x <= min(W - 1, cx + R); x++) { const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / R, v = (-dx * s + dy * c) / (R * pipih), d = u * u + v * v; if (d > 1) continue; ambil(l, .34 + (d < .3 ? -.16 + d * .5 : .16) - (dx * .45 + dy * .6) / R * .34 - (d > .86 ? .2 : 0)); taruh(x, y, a) } }
// ---- kamera: titik tengah (cx, cy) di dunia dan pembesaran z
let CX = 215, CY = 320, Z = 1
const lx = x => (x - CX) * Z + 180, ly = y => (y - CY) * Z + 320
const JALAN = [ // [detik dalam langkah, cx, cy, z] untuk tiap langkah; gerak halus antar titik
  [[0, 200, 322, 1], [1.6, 222, 312, 1.35], [3.8, 205, 330, 1.6]],
  [[0, 205, 330, 1.6], [.95, 140, 548, 2.7], [2.2, 262, 560, 2.5], [3.1, 225, 678, 1.2], [3.8, 215, 690, 1.15]],
  [[0, 215, 690, 1.15], [1.2, 215, 700, 1.55], [3.8, 215, 700, 1.75]],
  [[0, 215, 700, 1.75], [2.7, 215, 700, 1.95], [3.5, 215, 672, 1.04], [3.8, 215, 668, 1]]]
function kamera(s, u) { const J = JALAN[min(s, 3)]; let i = 0; while (i < J.length - 2 && u > J[i + 1][0]) i++; const a = J[i], b = J[i + 1], p = ss(a[0], b[0], u), z = exp(mix(Math.log(a[3]), Math.log(b[3]), p)); return [jepit(mix(a[1], b[1], p), 181 / z, DW - 181 / z), jepit(mix(a[2], b[2], p), 321 / z, DH - 321 / z), z] }
const denyut = t => exp(-((t * 1.25) % 1) * 5)

function jaringan(t, vy, kabur, redup, regang) {
  const tek = denyut(t), P = PEMBULUH[0], n = abs(vy) > 1.5 ? 6 : 4
  for (let x = 0; x < W; x++) {
    const X = CX + (x - 180) / Z, ay = alur(P, X)
    for (let y = 0; y < H; y++) {
      let Y = CY + (y - 320) / Z; const q = (Y - ay) / P.R; if (abs(q) < 3) Y -= q * P.R * .1 * tek * exp(-q * q * .4)
      let X1 = X; if (Y > 430) { const e = min(1, (Y - 430) / 60); Y += (sin(X * .028 - t * 2.2 + Y * .01) * 1.6 + regang * 7 * sin(X * .035 - t * 8)) * e; X1 += regang * 3 * sin(Y * .05 + t * 6) * e }
      let a = 0, c = 0, d = 0
      if (kabur < 1) { for (let k = 0; k < n; k++) { const sx = X1 + ((k & 1) - .5) * .5 / Z, sy = Y + ((k >> 1 & 1) - .5) * .5 / Z + (n > 4 ? (k / 5 - .5) * vy * .6 : 0), j = (jepit(sy * 2 | 0, 0, MH - 1) * MW + jepit(sx * 2 | 0, 0, MW - 1)) * 3; a += DUNIA[j]; c += DUNIA[j + 1]; d += DUNIA[j + 2] } a /= n; c /= n; d /= n }
      if (kabur > 0) { const j = (jepit(Y | 0, 0, DH - 1) * DW + jepit(X1 | 0, 0, DW - 1)) * 3; a = mix(a, KABUR[j], kabur); c = mix(c, KABUR[j + 1], kabur); d = mix(d, KABUR[j + 2], kabur) }
      let k = redup; if (Y > 450) { const w = ((X * .9 + Y * .45 - t * 210) % 620 + 620) % 620; if (w < 90) k *= 1 + .42 * sin(w / 90 * PI) * (1 - kabur * .6) } // kilau yang berjalan di serat
      const i = (y * W + x) * 3; const v = (1 - redup) * 1.5; K[i] = a * k * (1 - v * .12); K[i + 1] = c * k * (1 - v * .34); K[i + 2] = d * mix(k, 1, .3) + v * .1
    }
  }
}
function aliran(t, redup) { // sel darah mengalir, mengikuti denyut
  for (const p of PEMBULUH) { if (ly(p.y) < -80 * Z || ly(p.y) > H + 80 * Z) continue
    for (let i = 0; i < 30; i++) { const X = (((i * 16.4 + hash(i) * 11 + p.arah * t * (74 + hash(i + 5) * 26)) % 492) + 492) % 492 - 30, Y = alur(p, X) + (hash(i + 60) - .5) * p.R * .95, x = lx(X), y = ly(Y); if (x < -40 || x > W + 40) continue; const R = (7.5 + hash(i + 8) * 2) * Z; gelap(x + R * .25, y + R * .4, R * 1.1, R, .4); selDarah(x, y, R, t * (.7 + hash(i) * 1.6) * p.arah + i, p.sel, redup < .85 ? .75 : 1) }
    for (let x = 0; x < W; x++) { const X = CX + (x - 180) / Z, cy = ly(alur(p, X)); for (const [q, a, l] of [[-.54, .42, 2.6], [.62, .13, 4]]) { const T = ceil(6 * Z); for (let s = -T; s <= T; s++) { const y = floor(cy + q * p.R * Z + s); if (y < 0 || y >= H) continue; const i = (y * W + x) * 3, k = a * gs(s / Z, l) * (.65 + .35 * sin(X * .06 - t * 2)) * redup; K[i] += k; K[i + 1] += k * .92; K[i + 2] += k * .95 } } } }
}
function debu(t, a) { for (let i = 0; i < 40; i++) { const z = .5 + hash(i + 11) * 1.1, x = ((hash(i) * 440 + t * 11 * z - CX * z * Z) % 440 + 440) % 440 - 40, y = ((hash(i + 70) * 720 - t * 14 * z - CY * z * Z) % 720 + 720) % 720 - 40; nyala(x, y, (2.5 + z * 4) * sqrt(Z), i % 3 ? 0xffd2b0 : 0xffa0d8, (.3 + .16 * sin(t * 2 + i)) * a) } }

// langkah 1: kuman memantul di permukaan, sel baru naik dari dasar epidermis
const LKUMAN = [LUT(0x123c1c, 0x3c9c3c, 0xa4e860, 0xf4ffc4), LUT(0x3c1c5c, 0x8c4cc0, 0xd0a0ff, 0xfaeaff)], LSEL = LUT(0xb0405c, 0xff8c74, 0xffd08c, 0xfff6d4)
function perisai(u) {
  for (let i = 0; i < 9; i++) { const f = (u * .3 + i / 9 + hash(i) * .04) % 1, X = 70 + (i * 83) % 300, dasar = batas(X) - 8, Y = mix(dasar, muka(X) + 24, f), a = ss(0, .1, f) * ss(1, .88, f), R = mix(8, 11, f) * Z, pipih = mix(1.05, .42, f), x = lx(X + sin(f * 9 + i) * 3), y = ly(Y); nyala(x, y, R * 2.1, 0xffc070, .3 * a)
    for (let q = max(0, y - R * pipih | 0); q <= min(H - 1, y + R * pipih); q++) for (let p = max(0, x - R | 0); p <= min(W - 1, x + R); p++) { const m = (p - x) / R, n = (q - y) / R / pipih, d = m * m + n * n; if (d > 1) continue; ambil(LSEL, .5 - m * .22 - n * .34 + (1 - d) * .25); if (d > .8) { r *= .74; g *= .6; b *= .66 } const h = hypot(m, n) / .36; if (h < 1) cat(0x8a2a78, a * ss(.95, .7, f)); taruh(p, q, a) } }
  for (let i = 0; i < 15; i++) {
    const mulai = -.5 + i * .27, w = u - mulai; if (w < 0) continue
    const X0 = 60 + (i * 97) % 300, X = X0 + (hash(i) - .5) * 40, kena = .62, yk = muka(X) - 9; let x, y, a = 1
    if (w < kena) { const p = w / kena; x = mix(X0, X, p); y = mix(yk - 190, yk, p ** 1.7) } else { const p = w - kena; x = X + (hash(i + 3) - .5) * 190 * p; y = yk - 165 * p + 130 * p * p; a = 1 - ss(.55, 1.05, p); if (p < .45) { const e = 1 - p / .45, lb = 46 * (1.2 - e * .7); for (let q = floor(lx(X - lb)); q <= lx(X + lb); q++) { if (q < 0 || q >= W) continue; const xx = CX + (q - 180) / Z, yy = ly(muka(xx)), k = e * (1 - ((xx - X) / lb) ** 2); for (let v = -5 * Z | 0; v <= 4 * Z; v++) { const yq = floor(yy + v); if (yq < 0 || yq >= H) continue; const j = (yq * W + q) * 3, m = k * gs(v / Z + .5, 2.2); K[j] += m * .5; K[j + 1] += m * 1.05; K[j + 2] += m * 1.2 } } nyala(lx(X), ly(yk + 4), 30 * Z * (1.2 - e * .5), 0x70e8ff, .5 * e) } }
    if (a <= 0) continue; const R = (8 + hash(i + 9) * 3.5) * Z, sx = lx(x), sy = ly(y), l = LKUMAN[i % 3 ? 0 : 1]; for (let k = 0; k < 9; k++) { const m = k * PI / 4.5 + u * 3 + i, e = R * 1.36; bola(sx + cos(m) * e, sy + sin(m) * e, R * .2, l, { a }); bola(sx + cos(m) * R * 1.14, sy + sin(m) * R * 1.14, R * .15, l, { a }) } bola(sx, sy, R, l, { a })
  }
}

// langkah 3 dan 4: satu rantai HA berputar di tengah, manik datang satu per satu, lalu air menempel
const PUSAT = [215, 700], NM = 13
function manik(j, t, bengkak) { const f = j * .82 + t * 1.5, X = (j - 6) * 14.6 * bengkak, m = -.16 + sin(t * .6) * .07, Y = cos(f) * 15 * bengkak + sin(j * .5 + t) * 4; return [PUSAT[0] + X * cos(m) - Y * sin(m), PUSAT[1] + X * sin(m) + Y * cos(m), sin(f)] }
const LSATELIT = [LUT(0x8a1c1c, 0xff6848, 0xffc8a8), LUT(0x1c6a5c, 0x54e0b4, 0xe0fff0)]
function rantai(t, u, air, kecil) {
  const isi = []; const bengkak = 1 + .13 * ss(0, 1, air >= 0 ? jepit(air / 2.6) : 0), P = []
  for (let j = 0; j < NM; j++) { const [X, Y, d] = manik(j, t, bengkak), urut = abs(j - 6) * .24 + (j > 6 ? .12 : 0), p = air >= 0 ? 1 : jepit((u + .35 - urut) / 1.05), e = 1 - (1 - p) ** 3, a = j * 2.2 + 1, jauh = (1 - e) * 240, pusing = a + (1 - e) * 3.4; if (p <= 0) { P.push(null); continue }
    P.push([X + cos(pusing) * jauh, Y + sin(pusing) * jauh, d, p, u + .35 - urut - 1.05]) }
  for (let j = 0; j < NM; j++) { const p = P[j]; if (!p) continue; const [X, Y, d, e, sejak] = p, R = (j % 2 ? 6.4 : 8.6) * (1 + d * .2) * Z * (air < 0 && sejak > 0 ? 1 + .35 * exp(-sejak * 9) : 1)
    isi.push([d, () => { nyala(lx(X), ly(Y), R * 3.4, j % 2 ? 0xff50b8 : 0x7050ff, .16); bola(lx(X), ly(Y), R, LHA[j % 2]); if (d < 0) gelap(lx(X), ly(Y), R * 1.2, R * 1.2, -d * .3); if (air < 0 && sejak > 0 && sejak < .3) nyala(lx(X), ly(Y), R * 3.4, 0xffc8ff, .5 * (1 - sejak / .3)) }])
    for (const k of [0, 1]) { const m = t * 1.5 + j * .82 + k * PI + .8, r2 = (j % 2 ? 9 : 11.5) * e; isi.push([d + sin(m) * .3, () => bola(lx(X + cos(m) * 2.5 * (k ? 1 : -1)), ly(Y + cos(m) * r2), 2.5 * Z, LSATELIT[k])]) }
    const o = P[j - 1]; if (o && o[3] > .97 && e > .97) isi.push([(d + o[2]) / 2 - .25, () => { for (let q = 0; q <= 10; q++) bola(lx(mix(o[0], X, q / 10)), ly(mix(o[1], Y, q / 10)), 2.5 * Z, LIKAT) }]) }
  if (air >= 0) {
    let nempel = 0
    for (let i = 0; i < 78; i++) {
      const j = (i * 5) % NM, luar = i > 38 ? 1 : 0, a = (i / NM | 0) * 2.399 + j * 1.9 + t * .7, [X, Y, d] = manik(j, t, bengkak), tiba = .05 + i * .029, w = (air - tiba) / .62; if (w <= 0) continue
      const p = min(1, w), e = p * p * (3 - 2 * p), R0 = (19 + luar * 12 + hash(i) * 5) * (w > 1 ? 1 + .28 * sin((w - 1) * 9) * exp(-(w - 1) * 3) : 1), tx = X + cos(a) * R0 * .9, ty = Y + sin(a) * R0, sudut = i * 1.93 + (1 - e) * 1.5, J = (1 - e) * 215, d2 = sin(a * 1.3 + i), R = (3.7 + hash(i + 21) * 2.6) * Z * mix(1.35, 1, e)
      if (w >= 1) nempel++
      isi.push([d2 * 1.1, () => { if (w < 1) for (let k = 1; k < 5; k++) { const p2 = max(0, p - k * .045), e2 = p2 * p2 * (3 - 2 * p2), J2 = (1 - e2) * 215, s2 = i * 1.93 + (1 - e2) * 1.5; nyala(lx(tx + cos(s2) * J2), ly(ty + sin(s2) * J2 * 1.25), R * (1.6 - k * .22), 0x40b0ff, .42 - k * .07) } const x = lx(tx + cos(sudut) * J), y = ly(ty + sin(sudut) * J * 1.25); nyala(x, y, R * 2.2, 0x38b8ff, .2); tetes(x, y, R, 0); if (w > 1 && w < 1.5) cincin(x, y, R * (1 + (w - 1) * 5), 0xc0f4ff, .8 * (1.5 - w) * 2) }])
    }
    const penuh = nempel / 78; if (penuh > 0) selubung(t, penuh, bengkak)
  }
  isi.sort((a, b) => a[0] - b[0]); for (const [, f] of isi) f()
  if (kecil > 0) KELOMPOK.forEach(([gx, gy], c) => { for (let j = 0; j < 7; j++) { const X = gx + (j - 3) * 13, Y = gy + sin(j * 1.1 + t * 1.6 + c) * 8, x = lx(X), y = ly(Y); if (x < -20 || x > W + 20) continue; for (const k of [-1, 1]) tetes(lx(X + sin(t + j * 2 + k) * 4), ly(Y + k * 13), 4.2 * Z, 0, kecil); bola(x, y, (j % 2 ? 4.8 : 6.2) * Z, LHA[j % 2], { a: kecil }) } })
}
const KELOMPOK = [[95, 618], [345, 612], [100, 792], [335, 800]]
function cincin(cx, cy, R, c, a) { cr2(c); for (let y = max(0, cy - R - 2 | 0); y <= min(H - 1, cy + R + 2); y++) for (let x = max(0, cx - R - 2 | 0); x <= min(W - 1, cx + R + 2); x++) { const d = abs(hypot(x - cx, y - cy) - R); if (d < 1.6) { const i = (y * W + x) * 3, k = a * (1 - d / 1.6); K[i] += r * k; K[i + 1] += g * k; K[i + 2] += b * k } } }
const cr2 = c => { r = (c >> 16) / 255; g = (c >> 8 & 255) / 255; b = (c & 255) / 255 }
function selubung(t, p, bengkak) { // gel air bening di sekeliling rantai, membesar saat air menempel
  const A = (92 + 26 * p) * Z * bengkak, B = (26 + 34 * p) * Z, m = -.16 + sin(t * .6) * .07, c = cos(m), s = sin(m), ox = lx(PUSAT[0]), oy = ly(PUSAT[1])
  for (let y = max(0, oy - B * 1.7 | 0); y < min(H, oy + B * 1.7); y++) for (let x = 0; x < W; x++) { const dx = x - ox, dy = y - oy, u = (dx * c + dy * s) / A, v = (-dx * s + dy * c) / B, g1 = Math.atan2(v, u), d = (abs(u) ** 2.6 + abs(v) ** 2.6) ** (1 / 2.6) / (1 + .045 * sin(g1 * 5 + t * 3) + .03 * sin(g1 * 9 - t * 4)); if (d > 1) continue; const e = d ** 7, i = (y * W + x) * 3, k = p * (.1 + e * .55), kil = p * (gs(d - .86, .05) * max(0, -v * .7 - u * .3) * .9); K[i] = mix(K[i], .12, k * .7) + kil; K[i + 1] = mix(K[i + 1], .62, k * .8) + kil; K[i + 2] = mix(K[i + 2], 1, k) + kil }
}

function dalamKulit(s, u, t) {
  [CX, CY, Z] = kamera(s, u); const C0 = kamera(s, max(0, u - 1 / FPS)), vy = CY - C0[1], ha = s >= 2, mundur = s === 3 ? ss(2.75, 3.5, u) : s > 3 ? 1 : 0
  const kabur = s === 2 ? ss(0, .9, u) * .85 : ha ? .85 * (1 - mundur) : 0, redup = s === 2 ? 1 - .24 * ss(0, .9, u) : ha ? .76 + .2 * mundur : 1
  jaringan(t, vy, kabur, redup, s === 1 ? ss(2.3, 2.9, u) * ss(3.8, 3.3, u) : 0); aliran(t, redup)
  if (s === 0) perisai(u); if (s === 1 && u < .9) perisai(LK + u)
  if (ha) rantai(t, s === 2 ? u : 9, s === 2 ? -1 : s === 3 ? u : 9, mundur)
  debu(t, ha ? .8 : 1)
  if (abs(vy) > 1.5) for (let i = 0; i < 26; i++) { const x = hash(i + 3) * W | 0, p = 60 + hash(i + 8) * 120, y0 = ((hash(i + 40) * 900 - t * 2600) % 900 + 900) % 900 - 150, a = min(.4, abs(vy) * .06); for (let y = max(0, y0 | 0); y < min(H, y0 + p); y++) { const j = (y * W + x) * 3, k = a * sin((y - y0) / p * PI); K[j] += k; K[j + 1] += k * .85; K[j + 2] += k * .8 } } // garis kecepatan saat menyelam
}
const ceil = Math.ceil

// ---- wajah: satuan 1 = setengah lebar wajah (82 piksel)
const LKULIT = LUT(0x6e2a44, 0xb4565c, 0xe0896f, 0xf8b592, 0xffd7b4, 0xfff0d6), LHAIR = LUT(0x0c0714, 0x24101f, 0x4a2230, 0x8c4a40, 0xe09a68, 0xffdca4), LBG = LUT(0x24306e, 0x5a58b0, 0xb47cc8, 0xf6a4b4, 0xffd0b4), LBIBIR = LUT(0x6c1230, 0xb02c4c, 0xe05a6c, 0xff9c94, 0xffd8cc), LIRIS = LUT(0x180a0a, 0x4a2214, 0x9c5826, 0xe8a850), LBAJU = LUT(0x5068a8, 0xa4b4e0, 0xe8ecfc, 0xffffff)
const PIPI = [.56, .42]
function wajah(t, zoom, senyum = 0) {
  const ay = sin(t * 1.6) * 1.6, m = sin(t * .9) * .018, cm = cos(m), sm = sin(m), px = 180 + PIPI[0] * 82, py = 352 + PIPI[1] * 82, kedip = t % 2.7 > 2.52 ? 1 - abs((t % 2.7 - 2.61) / .09) : 0
  const lx = mix(px, 180, ss(1, 5, zoom)), ly = mix(py, 330, ss(1, 5, zoom))
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const X = (x - lx) / zoom + px, Y = (y - ly) / zoom + py
    // latar dengan bokeh
    const X0 = (x - px) / zoom + px, Y0 = (y - py) / zoom + py
    warnaWajah(X0, Y0, t, ay, cm, sm, kedip, senyum); taruh(x, y)
  }
}
function warnaWajah(x, y, t, ay, cm, sm, kedip, senyum) {
  ambil(LBG, y / H * .9 + (fbm(x * .006, y * .006 + t * .04, 2) - .5) * .35)
  for (let i = 0; i < 9; i++) { const bx = hash(i + 2) * 400 - 20, by = (hash(i + 30) * 620 - t * (5 + i) + 900) % 660 - 10, R = 16 + hash(i + 50) * 30, d = hypot(x - bx, y - by) / R; if (d < 1) { const a = (.1 + .13 * ss(.7, .97, d)) * ss(1, .96, d); r += a; g += a * .85; b += a * .9 } }
  { const d = hypot(x - 180, y - 300) / 260; if (d < 1) { const a = (1 - d) ** 2 * .35; r += a; g += a * .8; b += a * .65 } }
  let u0 = (x - 180) / 82, v0 = (y - 352) / 82
  const goyang = ss(2.4, 0, v0), kx = u0, ky = v0 - ay / 82 * goyang, u = kx * cm - (ky - 1.4) * sm * goyang, v = (ky - 1.4) * cm + kx * sm * goyang + 1.4
  const au = abs(u), sisi = u < (v < -.9 ? -.28 : 0) ? -1 : 1
  // rambut: garis tepi luar dan arah helai
  const luar = v < 0 ? 1.27 * sqrt(max(0, 1 - (v / 1.7) ** 2)) : 1.27 + .16 * sin(v * 1.3) + .04 * sin(v * 4.4 + sisi) * ss(0, .7, v) - .16 * ss(2.4, 3.2, v), h1 = v < 0 ? hypot(u / 1.27, v / 1.7) : au / (1.27 + .16 * sin(v * 1.3)) + .035 * sin(v * 4.4 + sisi) * ss(0, .7, v), arah = v < 0 ? Math.atan2(au, -v + .15) : 1.446 + v * .7
  const rambut = gelapkan => { const s1 = vn(h1 * 30 + sisi * 9, arah * 1.4), s2 = vn(h1 * 78 + sisi * 5, arah * 2.6 + 9), kil = gs(arah - .72 - (s1 - .5) * .28, .2) + .6 * gs(arah - 2.35 - (s1 - .5) * .4, .28) + .3 * gs(arah - 3.2, .3); ambil(LHAIR, .1 + s1 * .2 + s2 * .13 + kil * (.18 + s2 * .4) - ss(-.6, .9, u) * .1 + .04 - gelapkan); if (h1 > .93 && u > 0) cat(0xff9cc0, (h1 - .93) * 5 * s2 * ss(0, .6, u)) }
  const diRambut = v > -1.69 && au < luar + .012; if (diRambut && v < 3.2) rambut(.1)
  // leher, bahu, baju
  const bahu = 2.0 + au * .12 + max(0, au - 1.15) ** 2 * 1.5
  if (v > .9 && (au < .37 + ss(1.6, 2.15, v) ** 2 * .35 || v > bahu)) {
    const q = u / 1.2; ambil(LKULIT, .7 - q * .26 - ss(1.85, 1.25, v - u * .12) * .4 * ss(.5, .3, au) + (fbm(x * .08, y * .08, 2) - .5) * .05 + .1 * gs(v - 2.3 + au * .1, .05) - .1 * gs(v - 2.38 + au * .1, .05) - .1 * gs(au - .3 - (2.2 - v) * .2, .07) * ss(1.5, 1.9, v)); cat(0xf07c74, .12)
    const kerah = 2.78 - .5 * ss(.42, 1.15, au); if (v > kerah && v > bahu) { ambil(LBAJU, .74 - u * .14 + (vn(u * 4 + v * 1.6, v * .8 + 4) - .5) * .6 - ss(.07, 0, v - kerah) * .5); if (v - kerah < .025) cat(0xffd8e4, .8) }
  }
  // bentuk wajah
  const w = v < 0 ? sqrt(max(0, 1 - (v / 1.5) ** 2)) ** .82 : max(0, 1 - (min(v, 1.4) / 1.4) ** 2.45) ** .62, tepi = (w - au) * 82
  if (v < 1.4 && v > -1.5 && tepi > -.5) {
    const nx = u / max(.05, w) * .93, ny = (v - .02) / 1.46, nz = sqrt(max(0, 1 - nx * nx * .8 - ny * ny * .55)); let c = .3 + max(0, -nx * .4 - ny * .34 + nz * .62) * .74
    c += (vn(x * .8, y * .8) - .5) * .022 + (fbm(x * .05, y * .05, 3) - .5) * .05
    c -= .1 * (bintik(u, v, .42, -.12, .3, .15) + bintik(u, v, -.42, -.12, .3, .15)) // rongga mata
    c += .13 * bintik(u, v, -.03, .16, .05, .34) + .17 * bintik(u, v, -.03, .45, .06, .055) - .15 * bintik(u, v, .115, .3, .055, .28) - .07 * bintik(u, v, -.13, .3, .05, .2)
    c -= .2 * bintik(u, v, .01, .575, .13, .035) + .09 * bintik(u, v, .15, .48, .035, .07) + .06 * bintik(u, v, -.15, .48, .03, .07) + .05 * bintik(u, v, 0, .69, .03, .06) + .13 * bintik(u, v, .02, 1.055, .16, .045)
    c += .09 * bintik(u, v, -.55, .25, .2, .13) + .08 * bintik(u, v, -.02, 1.2, .13, .08) + .07 * bintik(u, v, -.1, -.65, .4, .22) + .05 * bintik(u, v, .5, .22, .16, .1)
    ambil(LKULIT, c); cat(0xf0606c, .3 * bintik(u, v, .6, .43, .27, .2) + .26 * bintik(u, v, -.6, .43, .27, .2) + .1 * bintik(u, v, 0, .47, .1, .08))
    if (u > 0) cat(0xffa8c8, ss(.86, 1, au / w) * .4)
    for (const s of [-1, 1]) { if (hypot((u - s * .088) / .042, (v - .56 + (u * s - .088) * .25) / .02) < 1) cat(0x7c2c38, .85) }
    // alis
    for (const s of [-1, 1]) { const q = (u * s - .43) / .27; if (abs(q) < 1) { const yb = -.37 - .06 * (1 - (q - .25) ** 2) + (q < 0 ? .012 : 0) , tb = .036 * sqrt(1 - q * q * .96) * (q > 0 ? 1 - q * .5 : 1), d = abs(v - yb) / tb; if (d < 1.2) cat(0x4a2430, ss(1.2, .5, d) * (.62 + .34 * vn((u + v * .8 * s) * 70, v * 8))) } }
    // mata
    for (const s of [-1, 1]) {
      const p = u * s - .43, q = p / .235, ev = -.015 - q * .022; if (abs(q) > 1.5 || abs(v) > .35) continue
      const lk = max(0, 1 - q * q), atas = ev - .135 * lk ** .72 * (1 - kedip) + .05 * lk * kedip, bawah = ev + .068 * lk ** .8, ix = u - s * .425, iy = v + .035
      { const lip = ev - .2 * max(0, 1 - (q / 1.12) ** 2) ** .75; cat(0xa04c50, .5 * gs(v - lip, .013) * ss(1.12, .8, abs(q))); if (v < atas && v > lip && abs(q) < 1) cat(0xd8788c, .3) }
      if (abs(q) < 1 && v > atas && v < bawah) {
        cat(0xfdf6f4, 1); cat(0x9c88b4, .62 * ss(atas + .085, atas, v) + .2 * abs(q)); if (p < -.18) cat(0xf08c8c, .6)
        const R = hypot(ix, iy) / .112; if (R < 1) { ambil(LIRIS, .2 + ss(1, .5, R) * .35 + ss(-.4, 1, iy / .112) * .4 + (vn(Math.atan2(iy, ix) * 9, R * 3) - .5) * .3 - ss(.82, 1, R) * .4); if (R < .43) cat(0x080408, ss(.43, .36, R)); cat(0x140810, .5 * ss(atas + .07, atas, v)) }
        if (hypot(ix + .038, iy + .038) < .03) cat(0xffffff, 1); if (hypot(ix - .04, iy - .045) < .016) cat(0xffe8c8, .85)
      }
      { const tb = (.02 + .013 * jepit(q + .5)) * ss(1.17, .86, q), d = v - atas + ss(.8, 1.16, q) * .035; if (q > -1.02 && q < 1.16 && d < .009 * ss(1.17, .95, q) && d > -tb) cat(0x1c0c18, .95); const lentik = .018 + .035 * jepit(q + .4), k = (p + (v - atas) * (.55 + q * .25)) * 33; if (q > -.75 && q < 1.32 && d <= -tb && d > -tb - lentik && abs(k - floor(k) - .5) < .2) cat(0x1c0c18, .85); if (q > -.6 && abs(q) < 1 && abs(v - bawah) < .008) cat(0x7c3440, .55) }
    }
    // bibir
    { const L = .3 + senyum * .035, q = u / L; if (abs(q) < 1) { const lk = 1 - q * q, tg = .85 - (.022 + senyum * .035) * q * q, at = tg - .088 * lk ** .8 + .026 * gs(u, .045), bw = tg + .118 * lk ** .72; if (v > at && v < bw) { const bawahnya = v > tg; ambil(LBIBIR, (bawahnya ? .6 - (v - tg) * 1.7 : .3 + (v - at) * 1.2) - u * .3 + (vn(u * 46, v * 5) - .5) * .13); const kil = bintik(u, v, -.06, tg + .045, .12, .018) + .45 * bintik(u, v, -.07, at + .02, .05, .009); r += kil * .4; g += kil * .4; b += kil * .4 } if (abs(v - tg) < .0105) cat(0x5c1028, .85 * lk ** .3) } }
  }
  // rambut depan: belah samping, membingkai wajah
  const belah = -.28, k = u > belah ? (u - belah) / (1.02 - belah) : (belah - u) / (1.02 + belah), garis = (u > belah ? -1.1 + .05 * k + .95 * k ** 2.4 + .6 * k ** 8 : -1.1 + .25 * k + .6 * k * k + .6 * k ** 5) + (vn(u * 44, 2) - .5) * .035, helai = v > -.45 ? .93 + .07 * sin(v * 2.1 + 2.5) - ss(.9, 1.9, v) * .16 + ss(1.9, 3, v) * .06 + (vn(v * 5, sisi * 7) - .5) * .03 : 9
  if (diRambut && v < 2.6 + vn(u * 9, 1) * .3 + vn(u * 40, 5) * .16) {
    if (v < garis && k <= 1.3 || au > helai) { rambut(0); if (abs(u - belah - (v + 1.7) * .02) < .012 && v < -1.05) cat(0xe0987c, .7) }
    else if (v < garis + .1 && v > -1.3 && au < w) { const a = ss(garis + .1, garis, v) * .38; r *= 1 - a; g *= 1 - a * 1.2; b *= 1 - a } // bayangan poni
    else if (au > helai - .09 && au < w && v < 1.3) { const a = ss(helai - .09, helai, au) * .3; r *= 1 - a; g *= 1 - a * 1.2; b *= 1 - a }
  }
}

// ---- teks dan panel, digambar setelah pewarnaan supaya tajam
const buf = Buffer.alloc(W * H * 3)
const px = (x, y, c, a = 1) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 3; buf[i] += ((c >> 16) - buf[i]) * a; buf[i + 1] += ((c >> 8 & 255) - buf[i + 1]) * a; buf[i + 2] += ((c & 255) - buf[i + 2]) * a }
const kotak = (x, y, w, h, c, a) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c, a) }
const HURUF = {} // huruf 5x7 dihaluskan bertahap (EPX) menjadi 10x14 dan 20x28
function huruf(h, s) {
  const kunci = h + s; if (HURUF[kunci]) return HURUF[kunci]
  let w = 7, t = 9, m = Array.from({ length: 9 }, (_, y) => Array.from({ length: 7 }, (_, x) => x && y && x < 6 && y < 8 ? parseInt(F[h].substr((y - 1) * 2, 2), 16) >> (5 - x) & 1 : 0))
  for (let k = 1; k <= s; k *= 2) { const n = Array.from({ length: t * 2 }, () => Array(w * 2).fill(0)); for (let y = 0; y < t; y++) for (let x = 0; x < w; x++) { const p = m[y][x], a = m[y - 1]?.[x] ?? 0, c = m[y][x - 1] ?? 0, e = m[y][x + 1] ?? 0, d = m[y + 1]?.[x] ?? 0; let q = [p, p, p, p]; if ('BDPR'.includes(h) && x < w / 7 * 2) { } else { if (c === a && c !== d && a !== e) q[0] = a; if (a === e && a !== c && e !== d) q[1] = e; if (d === c && d !== e && c !== a) q[2] = c; if (e === d && e !== a && d !== c) q[3] = e } n[y * 2][x * 2] = q[0]; n[y * 2][x * 2 + 1] = q[1]; n[y * 2 + 1][x * 2] = q[2]; n[y * 2 + 1][x * 2 + 1] = q[3] } m = n; w *= 2; t *= 2 }
  return HURUF[kunci] = m
}
const lebar = (t, s) => (t.length * 6 - 1) * 2 * s
function teks(t, x, y, s, c1, c2 = c1, bayang = .55) { const T = 14 * s; for (const lapisan of bayang ? [1, 0] : [0]) { let X = x; for (const h of t) { const m = huruf(h, s), p = 2 * s; for (let j = 0; j < m.length; j++) for (let i = 0; i < m[0].length; i++) if (m[j][i]) { if (lapisan) { px(X + i - p + s, y + j - p + s * 2, 0x080c24, bayang); px(X + i - p, y + j - p + s, 0x080c24, bayang) } else { const q = jepit((j - p) / T); px(X + i - p, y + j - p, (mix(c1 >> 16, c2 >> 16, q) << 16) | (mix(c1 >> 8 & 255, c2 >> 8 & 255, q) << 8) | mix(c1 & 255, c2 & 255, q)) } } X += 12 * s } } }
const tengah = (t, y, s, c1, c2) => teks(t, Math.round((W - lebar(t, s)) / 2), y, s, c1, c2)
function panel(x, y, w, h, a = .8, aksen = 0x7ad8ff) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = min(i, j, w - 1 - i, h - 1 - j), sudut = min(i, w - 1 - i) + min(j, h - 1 - j); if (sudut < 5) continue; const q = j / h, c = (mix(0x1c, 0x0c, q) << 16) | (mix(0x3a, 0x16, q) << 8) | mix(0x80, 0x44, q); px(x + i, y + j, c, a); if (e === 0 || sudut === 5) px(x + i, y + j, aksen, .8); else if (e === 1) px(x + i, y + j, aksen, .2) } for (let i = 4; i < w - 2; i++) for (let j = 0; j < 4; j++) px(x + i, y + h + j, 0x05081c, .32 - j * .08) }

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5)
function warnai() { // lengkung kontras, tepi digelapkan, lalu dibulatkan ke tingkat warna pixel art
  const Q = 26; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 3, d = ((x - 180) / 250) ** 2 + ((y - 320) / 430) ** 2, v = 1 - .34 * d * d, n = BAYER[(y & 3) * 4 + (x & 3)] * .85, l = K[i] * .3 + K[i + 1] * .59 + K[i + 2] * .11; for (let c = 0; c < 3; c++) { let a = jepit(l + (K[i + c] - l) * 1.1) * v; a = mix(a, a * a * (3 - 2 * a), .32); buf[i + c] = jepit(Math.round(a * Q + n) / Q) * 255 } }
}

function tirai(y0, y1, a0, a1) { for (let y = max(0, y0); y < min(H, y1); y++) { const a = mix(a0, a1, (y - y0) / (y1 - y0)); kotak(0, y, W, 1, 0x0a0a28, a) } }
function judul(baris, y, u) { // huruf jatuh satu per satu, tanpa kotak
  let q = 0; baris.forEach((b, i) => { let x = Math.round((W - lebar(b, 2)) / 2); for (const h of b) { const p = jepit((u - q * .025) / .28), e = 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2; if (p > 0 && h !== ' ') teks(h, x, Math.round(y + i * 34 - (1 - e) * 26), 2, 0xffffff, i ? 0xffc070 : 0xa8dcff, .85); x += 24; q++ } })
}
function tanda(isi, X, Y, kx, ky, p) { // garis penunjuk ke bagian yang disebut
  if (p <= 0) return; const x = jepit(lx(X), 20, W - 20), y = ly(Y), l = lebar(isi, 1), n = 40, m = floor(n * min(1, p * 2)); for (let i = 0; i < m; i++) { const q = i / n; kotak(mix(x, kx + l / 2, q), mix(y, ky + 7, q), 2, 2, 0xffffff) } for (let a = 0; a < 24; a++) kotak(x + cos(a * PI / 12) * 6, y + sin(a * PI / 12) * 6, 2, 2, 0xffffff)
  if (p > .5) { kotak(kx - 7, ky - 6, l + 14, 26, 0x0c1a48, .9); kotak(kx - 7, ky + 19, l + 14, 2, 0xffc85c); teks(isi, kx, ky, 1, 0xffffff, 0xffffff, 0) }
}
const angka = z => parseFloat(z.replace(',', '.'))
function penggaris(s, u, G) { // kedalaman: penunjuk turun di mistar kiri
  const a0 = s ? angka(D.langkah[s - 1].dalam) : 0, a1 = angka(G.dalam), p = ss(0, 1.1, u), v = isFinite(a0 + a1) ? mix(a0, a1, p) : 0, isi = (p >= 1 || a0 === a1 ? G.dalam : v.toFixed(1).replace('.', ',')) + ' MM', y0 = 214, T = 210, y = y0 + T * jepit(v / 1.2) ** .6
  kotak(13, y0, 2, T, 0xffffff, .75); for (let i = 0; i <= 12; i++) kotak(13, y0 + i * T / 12, i % 3 ? 6 : 11, 2, 0xffffff, .75); const l = lebar(isi, 1); kotak(27, y - 11, l + 12, 24, 0x0c1a48, .88); for (let i = 0; i < 9; i++) kotak(18 + i, y - i, 1, i * 2 + 1, 0xffc85c); teks(isi, 33, Math.round(y - 6), 1, 0xffffff, 0xffe0a0, 0)
}
function bingkai(n) {
  const t = n / FPS, L = D.langkah.length, akhir = HOOK + L * LK, masuk = t < HOOK, s = min(L - 1, floor((t - HOOK) / LK)), u = t - HOOK - s * LK
  if (masuk || t >= akhir) {
    const w = masuk ? t : t - akhir, z = masuk ? 1 + .1 * w / 2 + ss(1.95, HOOK, w) ** 2 * 6.5 : 1 + (1 - ss(0, .75, w)) ** 2 * 6 + .1 * (1 - w / TUTUP); wajah(masuk ? t : w + .4, z, masuk ? 0 : ss(.6, 1.4, w))
    if (masuk && w < 1.95 || !masuk && w > .8) for (let i = 0; i < 9; i++) { const f = (t * .7 + hash(i + 4)) % 1, x = 225 + (hash(i + 20) - .5) * 90, y = 386 + (hash(i + 33) - .5) * 70; nyala(x, y, 5, 0xfff0d0, sin(f * PI) * .7) }
  } else dalamKulit(s, u, t)
  // peralihan: lingkaran bercahaya membuka dari pipi
  const d = min(abs(t - HOOK), abs(t - akhir)); if (d < .32) { const R = (d / .32) ** 1.3 * 420; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = hypot(x - 180, y - 330) + (vn(x * .05, y * .05 + t) - .5) * 40 - R; if (q > 0) { ambil(LTIRAI, 1 - q / 170); taruh(x, y) } else if (q > -14) { const k = 1 + q / 14, i = (y * W + x) * 3; K[i] += k * .8; K[i + 1] += k * .5; K[i + 2] += k * .4 } } }
  warnai()
  if (masuk) {
    if (t < 2.3) { tirai(0, 170, .5, 0); judul(D.hook, 84, t + .35) }
    if (t > .8 && t < 2.1) { const R = 24 + sin(t * 7) * 2 + (1 - ss(.8, 1.1, t)) * 60, cx = 180 + PIPI[0] * 82, cy = 352 + PIPI[1] * 82 + sin(t * 1.6) * 1.6; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let i = 0; i < 13; i++) { kotak(cx + a * (R - i), cy + b * R, 2, 2, 0xffffff); kotak(cx + a * R, cy + b * (R - i), 2, 2, 0xffffff) } }
  } else if (t >= akhir) {
    const w = t - akhir; if (w > .3) { const m = D.tutup.length; tirai(0, 210, .72, 0); D.tutup.forEach((b, i) => { if (w > .3 + i * .15) tengah(b, 74 + i * 22, 1, i ? 0xffe28c : 0xffffff) }); if (w > .75) judul([D.merek], 84 + m * 22, w - .75) }
  } else {
    const G = D.langkah[s], isi = G.isi ?? []; tirai(0, 190, .5, 0); for (let i = 0; i < L; i++) { const w = floor((312 - (L - 1) * 5) / L), x = 24 + i * (w + 5); kotak(x, 66, w, 3, 0xffffff, .3); kotak(x, 66, Math.round(w * (i < s ? 1 : i === s ? jepit(u / LK) : 0)), 3, 0xffc85c) }
    judul(G.judul, 82, u); isi.forEach((x, i) => { if (u > .5) tengah(x, 86 + G.judul.length * 34 + i * 20, 1, 0xf4f8ff) })
    if (s === 1 && G.tanda) { const [a, b] = G.tanda; if (a) tanda(a, CX + 22, alur(PEMBULUH[0], CX + 22), 176, 470, ss(.95, 1.35, u) * ss(2.35, 2.15, u)); if (b) tanda(b, 190, 716, 206, 440, ss(2.75, 3.1, u) * ss(3.8, 3.7, u)) }
    penggaris(s, u, G)
  }
  const m = D.catatan.length, y = 496; if (m) { tirai(y - 20, y + 8, 0, .5); tirai(y + 8, y + m * 19 - 4, .5, .5); tirai(y + m * 19 - 4, y + m * 19 + 26, .5, 0) } D.catatan.forEach((c, i) => tengah(c, y + i * 19, 1, 0xffffff))
}
const LTIRAI = LUT(0x5a0f3c, 0xa8284c, 0xff7a70, 0xffd8a8)

// ---- suara 8-bit
function suara(f) {
  const R = 44100, S = Math.floor(DUR * R), a = new Float32Array(S), nada = [261.6, 329.6, 392, 493.9, 392, 329.6], akor = [1, .8909, .7492, .8909]
  const bunyi = (t0, d, fr, v, j = 'k') => { for (let i = 0, o = Math.floor(t0 * R); i < d * R && o + i < S; i++) { const t = i / R, e = Math.exp(-t * 5 / d), p = (typeof fr === 'function' ? fr(t) : fr) * t; a[o + i] += v * e * (j === 'k' ? (p % 1 < .5 ? 1 : -1) : j === 's' ? 4 * Math.abs(p % 1 - .5) - 1 : hash(o + (i >> 3)) * 2 - 1) } }
  for (let b = 0, t = 0; t < DUR; b++, t = b * .25) { bunyi(t, .24, nada[b % 6] * akor[Math.floor(b / 12) % 4], .055); if (b % 4 === 0) bunyi(t, .5, 130.8 * akor[Math.floor(b / 12) % 4], .16, 's'); if (b % 4 === 2) bunyi(t, .05, 1, .05, 'n') }
  for (let i = 0; i <= D.langkah.length; i++) { const t = HOOK + i * LK; bunyi(Math.max(0, t - .15), .4, 1, .13, 'n'); bunyi(t, .3, x => 420 + x * 900, .09) }
  for (let i = 0; i < 15; i++) { const t = HOOK - .5 + i * .27 + .62; if (t < HOOK + LK) bunyi(t, .12, x => 900 - x * 3500, .07, 's') } // kuman memantul
  for (let i = 0; i < 5; i++) { const t = ceil((HOOK + LK + .3) * 1.25) / 1.25 + i * .8; if (t < HOOK + 2 * LK - .4) { bunyi(t, .2, x => 95 - x * 150, .34, 's'); bunyi(t + .17, .16, x => 80 - x * 120, .2, 's') } } // detak
  for (let j = 0; j < 13; j++) bunyi(HOOK + 2 * LK + .7 + abs(j - 6) * .24 + (j > 6 ? .12 : 0), .22, [523, 587, 659, 784, 880, 1047, 1175][abs(j - 6)], .075, 's') // manik menyambung
  for (let i = 0; i < 24; i++) bunyi(HOOK + 3 * LK + .7 + i * .096, .09, x => 420 + hash(i) * 500 + x * 5200, .07, 's') // air menempel
  bunyi(HOOK + 3 * LK + 2.75, .7, x => 200 + x * 900, .1, 's')
  const o = Buffer.alloc(44 + S * 2); o.write('RIFF'); o.writeUInt32LE(36 + S * 2, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(1, 22); o.writeUInt32LE(R, 24); o.writeUInt32LE(R * 2, 28); o.writeUInt16LE(2, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(S * 2, 40)
  for (let i = 0; i < S; i++) o.writeInt16LE(Math.max(-1, Math.min(1, a[i] * 1.5 * Math.min(1, (S - i) / 8000))) * 32000 | 0, 44 + i * 2)
  writeFileSync(f, o)
}

if (!isMainThread) {
  [DUNIA, KABUR] = workerData.dunia; parentPort.on('message', n => { bingkai(n); const s = Uint8Array.from(buf); parentPort.postMessage([n, s], [s.buffer]) }); parentPort.postMessage([-1])
} else if (cuplik) {
  bangunDunia(); const w = cuplik.split(',').map(Number); mkdirSync(dirname(out), { recursive: true })
  const semua = w.map(d => { bingkai(min(N - 1, Math.round(d * FPS))); return Buffer.from(buf) })
  const h = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-i', '-', '-vf', `scale=iw*2:-1:flags=neighbor,tile=${min(3, w.length)}x${Math.ceil(w.length / 3)}`, '-frames:v', '1', out], { input: Buffer.concat(semua), stdio: ['pipe', 'inherit', 'inherit'] }); if (h.status) process.exit(1); console.log(out)
} else {
  const PROSES = fileURLToPath(new URL('../data/proses/kamera.json', import.meta.url)) // dibaca tampilan kantor
  const kabar = p => { try { mkdirSync(dirname(PROSES), { recursive: true }); writeFileSync(PROSES, JSON.stringify({ orang: 'kamera', teks: 'Merender animasi', persen: p, t: Date.now() })) } catch {} }
  const T = mkdtempSync(join(tmpdir(), 'kulit-')), regu = []
  try {
    bangunDunia(); suara(join(T, 'a.wav')); mkdirSync(dirname(out), { recursive: true })
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-i', join(T, 'a.wav'), '-vf', 'scale=1080:1920:flags=neighbor,format=yuv420p', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-maxrate', '14M', '-bufsize', '28M', '-threads', '4', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] })
    const siap = new Map(); let bagi = 0, tulis = 0, bangun = null, gagal = null
    const beri = w => { if (bagi < N && bagi < tulis + 40) { w.sibuk = true; w.postMessage(bagi++) } else w.sibuk = false }
    for (let i = 0; i < 4; i++) { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { arg: [src, out], dunia: [DUNIA, KABUR] } }); w.on('message', ([n, s]) => { if (n >= 0) siap.set(n, s); beri(w); bangun?.() }); w.on('error', e => { gagal = e; bangun?.() }); w.sibuk = true; regu.push(w) }
    while (tulis < N) {
      if (gagal) throw gagal
      const s = siap.get(tulis); if (!s) { await new Promise(o => { bangun = o }); bangun = null; continue }
      siap.delete(tulis); if (tulis % 30 === 0) kabar(Math.round(tulis / N * 100)); tulis++; if (!ff.stdin.write(s)) await once(ff.stdin, 'drain'); for (const w of regu) if (!w.sibuk) beri(w)
    }
    ff.stdin.end(); const [kode] = await once(ff, 'close'); if (kode) throw new Error('ffmpeg gagal, kode ' + kode)
    spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', '2', '-i', out, '-frames:v', '1', '-vf', 'scale=720:-1:flags=neighbor', '-q:v', '2', out.replace(/\.mp4$/, '.jpg')])
    console.log(`${out}  ${DUR.toFixed(1)} detik`)
  } finally { for (const w of regu) w.terminate(); rmSync(PROSES, { force: true }); rmSync(T, { recursive: true, force: true }) }
}
