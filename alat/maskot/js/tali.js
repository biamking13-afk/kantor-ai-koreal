// Pipa berserabut untuk rambut, kerah, dan stetoskop maskot.
import { T } from './mesin.js'
const { sin, cos, PI, min, max, abs, pow } = Math, V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), jep = (x, a = 0, b = 1) => min(b, max(a, x))
// pipa berserabut: jalur [(x,y,z)], jari-jari, jumlah untaian
export function tali(daftar, { NR = 24, langkah = .07, untai = 7, dalam = .13, pilin = .62 } = {}) {
  const p = [], n = [], s = [], tg = [], w = [], id = []; let o = 0
  daftar.forEach((d, k) => {
    const c = new T.CatmullRomCurve3(d.p.map(q => V3(...q))), Lp = c.getLength(), N = max(8, Math.round(Lp / langkah)), P = c.getSpacedPoints(N), R = d.r, tw = pilin / R; let n0 = V3(0, 0, 1)
    for (let j = 0; j <= N; j++) {
      const a = P[max(0, j - 1)], b = P[min(N, j + 1)], t = b.clone().sub(a).normalize(); n0.addScaledVector(t, -n0.dot(t)).normalize(); const b1 = t.clone().cross(n0), u = j / N, rr = R * (d.lancip ? pow(sin(PI * jep(u * .98 + .01)), d.lancip) : 1) * (1 + .07 * sin(u * Lp * 1.7 + k)), sl = u * Lp
      for (let i = 0; i <= NR; i++) { const f = i / NR * 2 * PI, ph = f + sl * tw, g = abs(cos(ph * untai / 2)), r = rr * (1 - dalam + dalam * pow(g, .7) * 1.5), dr = rr * dalam * 1.05 * pow(max(g, .15), -.3) * -Math.sign(cos(ph * untai / 2)) * sin(ph * untai / 2) * untai / 2, er = n0.clone().multiplyScalar(cos(f)).addScaledVector(b1, sin(f)), et = n0.clone().multiplyScalar(-sin(f)).addScaledVector(b1, cos(f)), q = P[j].clone().addScaledVector(er, r), m = er.clone().multiplyScalar(r).addScaledVector(et, -dr).normalize(); p.push(q.x, q.y, q.z); n.push(m.x, m.y, m.z); s.push(sl, ph, rr + 1e-4, k * .37 % 1 * 9); tg.push(t.x, t.y, t.z); if (d.w2) { const e = jep((u - .40) / .2), z = e * e * (3 - 2 * e); w.push(...d.w.map((v, i) => v + (d.w2[i] - v) * z)) } else w.push(...d.w) }
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < NR; i++) { const a = o + j * (NR + 1) + i, b = a + 1, c2 = a + NR + 1; id.push(a, b, c2 + 1, a, c2 + 1, c2) } o += (N + 1) * (NR + 1)
  })
  const g = new T.BufferGeometry, A = (nm, a, k) => g.setAttribute(nm, new T.BufferAttribute(new Float32Array(a), k)); A('position', p, 3); A('normal', n, 3); A('aS', s, 4); A('aT', tg, 3); A('warna', w, 3); g.setIndex(id); return g
}
