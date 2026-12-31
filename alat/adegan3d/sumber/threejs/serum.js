// Adegan proses produk: tetes jatuh -> mahkota -> meresap di lapisan tanduk -> HA mengikat air -> kamera mundur.
import { T, Mesin, W, H } from './mesin.js'
const { sin, cos, PI, exp, min, max, abs, sqrt, floor, pow, atan2, hypot } = Math, V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const jep = (x, a = 0, b = 1) => min(b, max(a, x)), ss = (a, b, x) => { const t = jep((x - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a, b, t) => a + (b - a) * t, acak = n => { const x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x) }
export const DUR = 16
const TI = 1.75, X0 = -1.0, Y0 = 1.7, R0 = .30, VJ = 6.4, NS = 14 // saat menyentuh kulit, titik jatuh, jari-jari tetes, laju, jumlah lidah mahkota
const T1 = 5.0, T2 = 7.75, T3 = 11.9 // meresap, HA, mundur
// waktu fisik setelah kontak: melambat tepat saat benturan, lalu kembali cepat
const LAJU = [[-.12, 1], [.06, .17], [1.3, .17], [2.6, .42], [4, .8], [99, .8]], fisik = (() => { const N = 4000, d = 8 / N, a = new Float64Array(N + 1); const l = t => { let i = 0; while (i < LAJU.length - 2 && t > LAJU[i + 1][0]) i++; return mix(LAJU[i][1], LAJU[i + 1][1], ss(LAJU[i][0], LAJU[i + 1][0], t)) }; for (let i = 1; i <= N; i++) a[i] = a[i - 1] + l((i - .5) * d - 1) * d; const o = a[N / 8]; return t => { const q = jep((t + 1) / d, 0, N - 1), i = floor(q); return mix(a[i], a[i + 1], q - i) - o } })()
const KAM = [ // t, kamera, titik lihat, sudut (rad), bukaan, miring
  [0, [-1.62, -.62, 3.32], [-1.0, 1.7, 3.02], .60, .012, .05], [.95, [-1.42, -.75, 3.05], [-1.0, 1.7, 2.86], .60, .012, .03], [1.6, [-1.9, -1.9, 1.75], [-1.0, 1.7, 1.05], .66, .012, 0], [2.0, [-2.15, -2.5, 1.22], [-1.0, 1.7, .34], .62, .014, -.03], [3.6, [-.35, -2.55, .98], [-1.0, 1.7, .26], .56, .014, .03],
  [4.35, [-.75, -2.2, .62], [-1.0, .35, .06], .60, .012, .02], [5.0, [-1.3, -1.95, .06], [-1.08, 0, -.09], .52, .010, 0], [6.4, [-1.0, -1.72, -.02], [-.9, 0, -.17], .50, .010, .0], [7.55, [-.62, -1.8, -.20], [-.72, 0, -.33], .52, .008, .02],
  [7.95, [-2.5, -2.75, .28], [-.95, -1.25, -.2], .60, .007, .04], [9.6, [-1.5, -3.15, .16], [-.95, -1.25, -.2], .60, .012, 0], [11.7, [.35, -2.95, .36], [-.95, -1.25, -.2], .60, .012, -.04],
  [12.9, [-1.3, -8.8, 1.7], [-.7, 0, -.8], .64, .012, 0], [14.2, [-3.6, -17.2, 3.7], [-.1, 0, -2.0], .69, .016, 0], [16.2, [-2.6, -17.9, 3.7], [-.1, 0, -2.0], .69, .016, 0]]
const datar = k => [...k[1], ...k[2], k[3], Math.log(k[4]), k[5]], KD = KAM.map(datar)
const kasarKam = t => { const n = KAM.length; let i = 0; while (i < n - 2 && t > KAM[i + 1][0]) i++; const h = KAM[i + 1][0] - KAM[i][0], q = jep((t - KAM[i][0]) / h), m = (a, k) => a <= 0 || a >= n - 1 ? 0 : (KD[a + 1][k] - KD[a - 1][k]) / (KAM[a + 1][0] - KAM[a - 1][0]); return KD[0].map((_, k) => KD[i][k] * (2 * q ** 3 - 3 * q * q + 1) + m(i, k) * h * (q ** 3 - 2 * q * q + q) + KD[i + 1][k] * (3 * q * q - 2 * q ** 3) + m(i + 1, k) * h * (q ** 3 - q * q)) }
const potongan = t => t < T2 ? 0 : 1 // satu perpindahan tertutup tetes besar; sisanya satu tarikan kamera
export const kamHalus = t => { const s = KD[0].map(() => 0); let w = 0; for (let i = -6; i <= 6; i++) { const u = t + i * .03, k = exp(-i * i / 14); if (u < 0 || u > DUR + .2 || potongan(u) !== potongan(t)) continue; const p = kasarKam(potongan(t) ? max(u, 7.95) : min(u, 7.55 + (u - 7.55) * .4)); p.forEach((v, j) => s[j] += v * k); w += k } return s.map(v => v / w) }
export class Serum {
  constructor(kanvas) { this.m = new Mesin(kanvas) }
  async muat(a = 'kulit') {
    const m = this.m; await m.muat(a); const g = this.g = {}; for (const o of m.grup) (g[o.nama] ??= []).push(o)
    const P = g.permukaan[0].geometry.attributes.position.array, NX = 200, NY = 80; this.atas = (x, y) => { const u = jep((x + 9) / 18 * NX, 0, NX - 1.001), v = jep(NY * pow(max(0, y + .08) / 11, 1 / 1.3), 0, NY - 1.001), i = floor(u), j = floor(v), q = (a, b) => P[(b * (NX + 1) + a) * 3 + 2]; return mix(mix(q(i, j), q(i + 1, j), u - i), mix(q(i, j + 1), q(i + 1, j + 1), u - i), v - j) }
    const bola = this.bola = new T.SphereGeometry(1, 48, 32), kecil = new T.SphereGeometry(1, 28, 20)
    // tetes utama: berdenyut selama jatuh
    this.tetes = m.cairan(new T.SphereGeometry(1, 128, 96), 1, { jauh: 1.6, serap: [.42, .10, .02], pijar: [.01, .04, .07] }); this.tetes.geometry.userData.awal = this.tetes.geometry.attributes.position.array.slice()
    // mahkota: permukaan putar yang dibentuk ulang setiap saat
    const NT = this.NT = 224, NU = this.NU = 96, id = []; for (let j = 0; j < NU - 1; j++) for (let i = 0; i < NT; i++) { const a = j * NT + i, b = j * NT + (i + 1) % NT; id.push(a, b, b + NT, a, b + NT, a + NT) }
    const gm = new T.BufferGeometry; gm.setAttribute('position', new T.BufferAttribute(new Float32Array(NT * NU * 3), 3)); gm.setAttribute('normal', new T.BufferAttribute(new Float32Array(NT * NU * 3), 3)); gm.setIndex(id); this.mahkota = m.cairan(gm, 1, { bola: false, tebal: .06, jauh: .12, serap: [.5, .15, .05], pijar: [.16, .26, .34], tepian: 16 }); this.mahkota.setMatrixAt(0, new T.Matrix4)
    this.lidah = [...Array(NS)].map((_, i) => ({ a: (i + (acak(i + 3) - .5) * .5) / NS * 2 * PI, k: .72 + .5 * acak(i + 60), w: 9 + 5 * acak(i + 80) }))
    this.percik = m.cairan(kecil, 90, { jauh: .4, serap: [.6, .15, .04], pijar: [.1, .3, .45] }); this.resap = m.cairan(kecil, 170, { jauh: .06, serap: [3.2, .5, .0], pijar: [.3, 1.3, 2.4] }); this.embun = m.cairan(bola, 34, { jauh: .12, serap: [.16, .05, .02], pijar: [.03, .05, .06] }); this.air = m.cairan(kecil, 72, { jauh: .45, serap: [2.2, .7, .25], pijar: [.03, .10, .16] }); this.sapu = m.cairan(new T.SphereGeometry(1, 96, 64), 1, { serap: [.5, .16, .05], lensa: true })
    // embun: bentuk yang sudah ada, sekarang bening sungguhan
    const e = g.embun[0], M = new T.Matrix4; e.visible = false; for (let i = 0; i < e.count; i++) { e.getMatrixAt(i, M); this.embun.setMatrixAt(i, M) } this.embun.count = e.count
    // rantai HA dan potongannya
    const B = m.D.bahan, b = (n, k = .4) => m.bahan(n, { ...B[n], skala: B[n].skala * k }, false); this.NM = 11; this.manik = [0, 1].map(k => m.benda(bola, b(k ? 'ha2' : 'ha1'), 6 + (k ? 0 : 0))); this.sat = [0, 1].map(k => m.benda(kecil, b(k ? 'o' : 'n'), 11)); this.ikat = m.benda(new T.CylinderGeometry(.045, .045, 1, 18, 1, true).rotateX(PI / 2), b('ikat'), 10); this.keping = [0, 1].map(k => m.benda(kecil, b(k ? 'ha2' : 'ha1', .15), 40))
    for (const o of g.inti) { o.geometry.computeBoundingSphere(); const r = o.geometry.boundingSphere.radius; o.geometry = new T.SphereGeometry(r, 56, 40) }
    this.montok = m.M['sel+'].uniforms.uMontok; m.M['sel+'].uniforms.uLembap.value = .55; m.M.tanduk.uniforms.uLembap.value = .9; this.montokT = m.M.tanduk.uniforms.uMontok; this.montokI = m.M.inti.uniforms.uMontok; m.M.rambut.uniforms.uBump.value = .12; this.kulit = m.M.permukaan.uniforms; m.M.tanduk.uniforms.uBump.value = .6; this.rad = ['tanduk', 'permukaan', 'sel+', 'inti'].map(n => [m.M[n].uniforms.uRad, m.M[n].uniforms.uRad.value, { tanduk: .22, permukaan: .3, 'sel+': .4, inti: .5 }[n]]); this.dalamnya = ['lemak', 'kelenjar', 'darah', 'dinding', 'dalam', 'arteri', 'vena', 'kolagen', 'elastin', 'debu']; return m.D.grup.length
  }
  taruh(o, i, p, r, q) { this._M ??= new T.Matrix4; this._Q ??= new T.Quaternion; this._S ??= V3(); typeof r === 'number' ? this._S.set(r, r, r) : this._S.copy(r); o.setMatrixAt(i, this._M.compose(p, q ?? this._Q.identity(), this._S)) }
  kamera(t) {
    const k = kamHalus(t), g = .006, p = V3(k[0] + g * sin(t * 1.7) * .8, k[1], k[2] + g * sin(t * 2.3 + 1)), l = V3(k[3], k[4], k[5]), M = new T.Matrix4().lookAt(p, l, V3(sin(k[8]), 0, cos(k[8]))).setPosition(p), D = p.distanceTo(l); let f = D
    if (t < TI) { const q = this.pTetes(t); f = mix(p.distanceTo(q) - R0 * .55, D, ss(TI - .25, TI, t)) } else if (t < 4.1) f = mix(D, D - .25, 1)
    if (t > T2) f = mix(D - .05, D, ss(T3 + .3, T3 + 1.5, t)); this.fokusnya = f; return { m: M, fov: k[6], fokus: f, lensa: exp(k[7]) }
  }
  pTetes(t) { const z0 = this.atas(X0, Y0) + R0, tj = t - TI, tm = 2.55 / VJ * 1.0; let z; const h = 2.62 + .05 * sin(t * 1.6); if (tj < -tm * 2) z = z0 + h; else { const u = 1 + tj / (tm * 2); z = tj < 0 ? z0 + h * (1 - u * u) : z0 - VJ * fisik(tj) } return V3(X0, Y0, z) }
  atur(t) {
    const m = this.m, { atas } = this, sek = fisik(t - TI), dekat = t > 2.2 && t < T3 + .35
    for (const n of this.dalamnya) for (const o of this.g[n] ?? []) o.visible = !dekat && t > 5 && (n !== 'debu' || t > 13.2)
    // tetes jatuh
    const pt = this.pTetes(t), A = this.tetes.geometry.userData.awal, G = this.tetes.geometry.attributes.position; this.tetes.visible = sek < .14 && t < T1; if (this.tetes.visible) { const u = jep(1 + (t - TI) / .8), a2 = .055 * sin(t * 8.5) * (1 - .4 * u) + .05 * u * (sek <= 0), a3 = .035 * sin(t * 12.1 + 1), E = .1 * ss(.0, .5, u) * (1 - ss(.75, 1, u)); for (let i = 0; i < A.length; i += 3) { const x = A[i], y = A[i + 1], z = A[i + 2], c = z, r = 1 + a2 * (1.5 * c * c - .5) + a3 * (2.5 * c ** 3 - 1.5 * c) + E * max(0, c) ** 3 + .012 * sin(5 * x + t * 6) * sin(4 * y - t * 5); G.array[i] = x * r; G.array[i + 1] = y * r; G.array[i + 2] = z * r } G.needsUpdate = true; this.tetes.geometry.computeVertexNormals(); this.jahit(this.tetes.geometry, 128); this.taruh(this.tetes, 0, pt, R0); this.tetes.instanceMatrix.needsUpdate = true }
    // mahkota
    const hidup = sek > .004 && t < T1 - .1; this.mahkota.visible = hidup; const s = max(sek, 0), dz = VJ * s, a0 = dz < 2 * R0 ? sqrt(max(0, R0 * R0 - (R0 - dz) ** 2)) : 0, Rc = max(dz < R0 ? a0 * 1.04 : 0, R0 * .9 * min(1, s * 14) + .50 * (1 - exp(-s * 3.1))), Hm = .44 * pow(s / .19, 1.1) * exp(1.1 * (1 - s / .19)), tipis = .035 * exp(-s * 1.3) + .012 - .06 * ss(4.0, 4.75, t); this.Rc = Rc
    if (hidup) {
      const { NT, NU } = this, p = this.mahkota.geometry.attributes.position.array, UI = 52, UW = 72, UB = 80
      const lid = new Float32Array(NT), gel = new Float32Array(NT); for (let i = 0; i < NT; i++) { const a = i / NT * 2 * PI; let l = 0; for (const q of this.lidah) { let d = abs(a - q.a); d = min(d, 2 * PI - d); l += q.k * exp(-((d * NS / 2 / PI) ** 2) * mix(3.2, 9, ss(.03, .2, s))) } lid[i] = l; gel[i] = .03 * sin(3 * a + 1 + s * 4) + .02 * sin(7 * a + 2 - s * 6) }
      for (let j = 0; j < NU; j++) for (let i = 0; i < NT; i++) {
        const a = i / NT * 2 * PI, rc = Rc * (1 + gel[i] * min(1, s * 8)), h = Hm * (.62 + .55 * lid[i] * ss(.02, .14, s)), fl = .30 * h + .10 * h * lid[i], tb = .016 + .012 * lid[i]; let r, z
        if (j < UI) { const u = pow(j / (UI - 1), .8); r = rc * u; z = tipis * (1 - .3 * u) + .022 * exp(-s * 2.4) * sin(r * 22 - s * 30) * ss(0, .1, s) * u * (1 - u * .4) + .13 * exp(-(((s - .46) / .13) ** 2)) * exp(-((r / .16) ** 2)) + h * .10 * pow(u, 12); if (dz < 2 * R0) { const d = abs(r - a0) / .07; z += .05 * exp(-d * d) * ss(0, .02, s) } }
        else if (j < UW) { const u = (j - UI + 1) / (UW - UI), k = 1 - (1 - u) ** 1.6; r = rc + fl * k * k * u; z = tipis * .7 + h * (.10 + .90 * u) }
        else if (j < UB) { const u = (j - UW + 1) / (UB - UW + 1) * PI; r = rc + fl + tb * (1 - cos(u)) * .9; z = tipis * .7 + h + tb * 1.25 * sin(u) }
        else { const u = (j - UB + 1) / (NU - UB); const k = 1 - u; r = rc + tb * 2 * k + fl * k * k * k + (.05 + .06 * u) * u; z = (tipis * .7 + h) * pow(k, 1.25) - .02 * u * u }
        const x = X0 + r * cos(a), y = Y0 + r * sin(a), q = (j * NT + i) * 3; p[q] = x; p[q + 1] = y; p[q + 2] = z + atas(x, y)
      }
      const c = this.mahkota.geometry; c.attributes.position.needsUpdate = true; c.computeVertexNormals()
    }
    // percikan dari ujung lidah
    let n = 0; if (s > 0 && t < T1) for (let i = 0; i < NS; i++) for (let k = 0; k < 4; k++) { const L = this.lidah[i], h = acak(i * 7 + k * 31), s0 = .07 + .055 * k + .05 * h; if (s < s0) continue; const u = s - s0, Rk = R0 * .9 * min(1, s0 * 14) + .50 * (1 - exp(-s0 * 3.1)), Hk = .44 * pow(s0 / .19, 1.1) * exp(1.1 * (1 - s0 / .19)) * (.62 + .55 * L.k), a = L.a + (h - .5) * .12, vr = .75 + .7 * h - .08 * k, vz = 1.45 - .16 * k + .7 * acak(i + k * 9); let r = Rk + Hk * .42 + vr * u, z = Hk + vz * u - 4.4 * u * u; const x = X0 + r * cos(a), y = Y0 + r * sin(a), rr = (.018 + .03 * acak(i * 3 + k * 5)) * ss(0, .03, u), d = atas(x, y); if (y < .02) continue; if (z < rr * .5) { this.taruh(this.percik, n++, V3(x - (r - Rk) * 0, y, d + rr * .3), V3(rr * 1.25, rr * 1.25, rr * .7)) } else { const e = 1 + .18 * sin(L.w * 5 * u + h * 6) * exp(-u * 3); this.taruh(this.percik, n++, V3(x, y, d + z), V3(rr / sqrt(e), rr / sqrt(e), rr * e)) } }
    this.percik.count = n; this.percik.instanceMatrix.needsUpdate = true; m.u.uBasah.value.set(X0, Y0, max(0, Rc) + .02, t < TI ? 0 : 1); if (t > T1 - .3) m.u.uBasah.value.set(X0, Y0, 30, 1 - .45 * ss(T3, T3 + 1.5, t))
    // meresap di sela lapisan tanduk
    n = 0; const nk = [0, 0]; if (t > 3.9 && t < T3 + 1) for (let i = 0; i < 170; i++) {
      const w = t - 4.0 - i * .017 - .4 * acak(i + 7), x0 = -2.0 + 2.1 * acak(i + 300), rr = .012 + .026 * acak(i + 200) ** 2; if (w < 0) continue; const tahap = min(5.6, w * (1.5 + acak(i) * .9)), g0 = floor(tahap), q = ss(0, 1, tahap - g0), arah = (acak(i * 3 + g0) - .5) * .34, arL = [...Array(g0)].reduce((a, _, k) => a + (acak(i * 3 + k) - .5) * .34, 0), x = x0 + arL + arah * q, turun = q < .55 ? 0 : (q - .55) / .45, z = atas(x, 0) + .035 - (g0 + ss(0, 1, turun)) * .066, serap = 1 - .5 * jep(tahap / 5.6) - .5 * ss(5.0, 5.6, tahap), e = 1 + .35 * (q < .55 ? sin(q / .55 * PI) : -.5 * sin(turun * PI)); if (serap < .03) continue
      if (i % 9 === 4) { for (let k = 0; k < 3; k++) { const a = w * 1.3 + i; this.taruh(this.keping[k % 2], nk[k % 2]++, V3(x + (k - 1) * .036 * cos(a * .5), -.165 - .01 * sin(a + k), z + (k - 1) * .02 * sin(a * .5)), .017 * min(1, w * 3)) } continue }
      this.taruh(this.resap, n++, V3(x, -.138 - .014 * acak(i + 9), z), V3(rr * serap * e, rr * serap * .8, rr * serap / sqrt(e)))
    }
    this.resap.count = n; this.resap.instanceMatrix.needsUpdate = true; this.keping.forEach((o, i) => { o.count = nk[i]; o.instanceMatrix.needsUpdate = true })
    const fr = mix(.35, -.55, ss(4.3, 7.2, t)) - 2.0 * ss(T3 - .6, T3 + 2.2, t); m.u.uFront.value.set(fr, .16); this.montokT.value = .010; { const k = ss(T3 - 1, T3 + 1, t); this.kulit.uLapis.value = mix(.10, .35, k); this.kulit.uKasar.value = mix(.46, .34, k); this.kulit.uVar.value = .10 } this.montok.value = this.montokI.value = .017; for (const [u, a, k] of this.rad) u.value = a * mix(k, 1, ss(T3 + .2, T3 + 1.8, t))
    // tetes besar menyapu lensa: menutupi perpindahan ke dunia molekul
    const us = (t - T2) / .30; this.sapu.visible = abs(us) < 1; if (this.sapu.visible) { const c = this.kamera(t), X = V3(), Y = V3(), Z = V3(), p = V3().setFromMatrixPosition(c.m); c.m.extractBasis(X, Y, Z); const d = .5, h = d * Math.tan(c.fov / 2), r = h * 1.75; this.taruh(this.sapu, 0, p.addScaledVector(Z, -d - r * .55).addScaledVector(X, us * (r + h) * .95).addScaledVector(Y, -us * abs(us) * h * .8 + h * .1), V3(r, r, r * .92)); this.sapu.instanceMatrix.needsUpdate = true }
    // rantai HA tersusun lalu air menempel, gerak lambat
    const ha = t >= T2; for (const o of [...this.manik, ...this.sat, this.ikat, this.air]) o.visible = ha; if (ha) {
      const pudar = 1 - ss(T3 + .1, T3 + .65, t), w = t - T2, SK = .25, PS = V3(-.95, -1.25, -.2), bk = 1 + .1 * ss(1.4, 3.6, w), tt = w * 1.0, mt = 1.02, rot = (x, y, z) => V3(x * cos(mt) + z * sin(mt), y, -x * sin(mt) + z * cos(mt)), man = j => { const f = j * .82 + tt * 1.1; return rot((j - 5) * .3 * bk, sin(f) * .25 * bk, cos(f) * .25 * bk + .1 * sin(j * .5 + tt)).multiplyScalar(SK * 1.12).add(PS) }, P = [], ct = [0, 0], cs = [0, 0]
      for (let j = 0; j < 11; j++) { const d = abs(j - 5) * .10 + (j > 5 ? .05 : 0), q = jep((w + .25 - d) / .85), e = 1 - (1 - q) ** 3, a = j * 2.2 + (1 - e) * 3, J = (1 - e) * 1.6, p = man(j).add(V3(cos(a) * J, -.3 * J * (j % 3 - 1), sin(a) * J)), pop = q >= 1 ? 1 + .3 * exp(-(w + .25 - d - .85) * 8) : 1; P.push([p, q]); const k = j % 2; this.taruh(this.manik[k], ct[k]++, p, (k ? .155 : .205) * SK * pop * ss(0, .15, q) * max(.001, pudar)); for (const h of [0, 1]) { const f = tt * 1.1 + j * .82 + h * PI + .9; this.taruh(this.sat[h], cs[h]++, V3(.08 * cos(f * 2), sin(f) * .26, cos(f) * .26).multiplyScalar(SK * (k ? .82 : 1)).add(p), .055 * SK * ss(.2, .6, q) * max(.001, pudar)) } }
      this.manik.forEach((o, k) => { o.count = ct[k]; o.instanceMatrix.needsUpdate = true }); this.sat.forEach(o => o.instanceMatrix.needsUpdate = true)
      const Q = new T.Quaternion, zz = V3(0, 0, 1); for (let j = 0; j < 10; j++) { const [a, qa] = P[j], [b, qb] = P[j + 1], k = ss(.9, 1, min(qa, qb)) * pudar, v = b.clone().sub(a), l = v.length(); Q.setFromUnitVectors(zz, v.divideScalar(l)); this.taruh(this.ikat, j, a.clone().add(b).multiplyScalar(.5), V3(SK * k + 1e-4, SK * k + 1e-4, l), Q) } this.ikat.instanceMatrix.needsUpdate = true
      let c = 0; for (let i = 0; i < 72; i++) { const j = (i * 5) % 11, lr = floor(i / 11), a = lr * 2.399 + j * 1.9 + tt * .5, u = (w - 1.05 - i * .022) / .8; if (u <= 0) continue; const q = min(1, u), e = q * q * (3 - 2 * q), jr = (.36 + (lr > 3 ? .2 : 0) + acak(i) * .1) * (u > 1 ? 1 + .22 * sin((u - 1) * 7) * exp(-(u - 1) * 2.4) : 1), s2 = i * 1.93 + (1 - e) * 1.6, J = (1 - e) * 1.9, r = (.075 + acak(i + 50) * .075) * SK * 1.25, g = 1 + .16 * (u > 1 ? sin((u - 1) * 11) * exp(-(u - 1) * 2.6) : 0), l = ss(T3 - .15, T3 + .7, t); const p = man(j).add(rot(.1 * sin(a * 3) * SK, sin(a) * jr * SK, cos(a) * jr * SK)).add(V3(cos(s2) * J, -(1 - e) * .3, sin(s2) * J)); p.y = mix(p.y, -.2, l); p.x += l * (acak(i + 5) - .5) * 1.6; p.z += l * (acak(i + 6) - .7) * .9; this.taruh(this.air, c++, p, V3(r * g, r / sqrt(g), r / sqrt(g)).multiplyScalar(max(.001, (1.2 - .2 * e) * (1 - ss(.5, 1, l))))) } this.air.count = c; this.air.instanceMatrix.needsUpdate = true
    }
    const em = t > T3; this.embun.visible = em
    m.u.uDalam.value = 0; m.kamera(this.kamera(t))
  }
  titik(t) { // tempat label di layar (0..1, dari kiri bawah)
    this.atur(t); const c = this.m.c, V = c.m.clone().invert(), P = new T.PerspectiveCamera(c.fov * 180 / PI, W / H, .02, 120).projectionMatrix, M = new T.Matrix4, r = {}, taruh = (n, q) => { q.applyMatrix4(V); if (q.z > -.02) return; q.applyMatrix4(P); r[n] = [+(q.x * .5 + .5).toFixed(4), +(q.y * .5 + .5).toFixed(4)] }, dari = (o, i) => { o.getMatrixAt(i, M); return V3().setFromMatrixPosition(M) }
    if (t >= T2) { taruh('HA', dari(this.manik[1], 2)); taruh('AIR', t > T2 + 1.85 ? dari(this.air, 1) : dari(this.manik[1], 2)) } return r
  }
  jahit(g, n) { const a = g.attributes.normal.array, w = n + 1; for (let i = 0; i < a.length / 3 / w; i++) { const p = i * w * 3, q = p + n * 3; for (let k = 0; k < 3; k++) a[p + k] = a[q + k] = (a[p + k] + a[q + k]) / 2 } g.attributes.normal.needsUpdate = true }
  gambar(t, N = 32, fps = 24) { this.atur(t); const f = this.fokusnya; this.m.gambar(N, { cakup: jep(f * .8 + 1.1, 2.2, 9.5), saat: u => this.atur(max(0, t + (u - .5) * .5 / fps)) }) }
}
