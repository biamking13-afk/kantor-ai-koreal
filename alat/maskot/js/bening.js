// Dasar kedua maskot: jadwal bicara, sikap, kedip, dan gambar berlatar bening yang bisa ditempel di video atau desain mana pun.
import { T, Mesin, W, H } from './mesin.js'
import { lin } from './maskot.js'
const { sin, exp, min, max, floor } = Math, V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), jep = (x, a = 0, b = 1) => min(b, max(a, x)), ss = (a, b, x) => { const t = jep((x - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a, b, t) => a + (b - a) * t
export class Bening {
  // besar: satu sikap untuk gambar dan carousel; biasa: sudut kiri bawah video, 620x840
  constructor(kanvas, besar) { this.m = new Mesin(kanvas, besar ? this.constructor.BESAR : [0, 1080, 620, 840]); this.k = kanvas; this.m.latar.material.uniforms.uPolos.value.set(0, 0, 0, 2); this.lampu = (p, ke, h, e, w) => { const C = V3(...p), N = V3(...ke).sub(C).normalize(), U = N.clone().cross(V3(0, 0, 1)).normalize(), V = U.clone().cross(N); return { C, U, V, N, h, c: V3(...lin(w)).multiplyScalar(e * .25), e } } }
  // jadwal dari alat/maskot/gerak.mjs: hadir [[dari, sampai]], sikap [[dari, sampai, nama]], angguk [detik], mulut { fps, buka, lebar }
  async jadwal(nama) { this.J = await (await fetch('waktu.json')).json(); this.pakai(this.J.tokoh[nama], this.J.dur) }
  pakai(D, dur) { this.D = D; this.mul = D.mulut; this.kedip = []; for (let t = 1.1, i = 0; t < dur + 2; i++) { this.kedip.push(t); if (i % 4 === 2) this.kedip.push(t + .28); t += 2.1 + 1.7 * (sin(i * 12.9) * .5 + .5) } }
  suara(t) { const M = this.mul, x = t * M.fps, i = floor(x), q = x - i, n = M.buka.length - 1, a = k => M.buka[jep(k, 0, n)] ?? 0, b = k => M.lebar[jep(k, 0, n)] ?? .5; return [mix(a(i), a(i + 1), q), mix(b(i), b(i + 1), q)] }
  sikap(t) { const w = {}; for (const [a, b, n] of this.D.sikap) w[n] = max(w[n] ?? 0, ss(a - .22, a + .22, t) * (1 - ss(b - .22, b + .22, t))); return w }
  kejap(t, d = .075) { return max(0, ...this.kedip.map(q => exp(-(((t - q) / d) ** 2)))) }
  bidik(w, x, z, f = .20) { const d = w / (2 * Math.tan(f / 2) * W / H), T_ = V3(x, 0, z), p = T_.clone().add(V3(0, -d, 0)); this.m.kamera({ m: new T.Matrix4().lookAt(p, T_, V3(0, 0, 1)).setPosition(p), fov: f, fokus: d, lensa: 0 }) }
  gambar(t, N = 8) { this.atur(t); this.kosong = this.ada < .004; if (!this.kosong) this.m.gambar(N, { cakup: 5.2, saat: u => this.atur(max(0, t + (u - .5) * .4 / 24)) }) }
}
