// Maskot tetesan Koreal: melayang di kiri bawah, dirender berlatar bening seperti dokternya.
import { T } from './mesin.js'
import { Maskot, lin } from './maskot.js'
import { Bening } from './bening.js'
const { sin, cos, exp, min, max } = Math, V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), jep = (x, a = 0, b = 1) => min(b, max(a, x)), ss = (a, b, x) => { const t = jep((x - a) / (b - a)); return t * t * (3 - 2 * t) }, mix = (a, b, t) => a + (b - a) * t
export class Tokoh extends Bening {
  async muat() {
    const m = this.m, L = this.lampu; await this.jadwal('tetesan')
    m.L = [L([-5.5, -10, 7], [0, 0, -.2], 1.7, 1700, 0xFFF4EA), L([8, -9, 1], [0, 0, -.2], 2.6, 640, 0xE6EEFF), L([5.5, 7.5, 5], [0, 0, 0], 1.8, 1500, 0xFFE0C4), L([-6.5, 6.5, 3.5], [0, 0, 0], 1.8, 1250, 0xD6E6FF)]
    ;[[0, 0xEFD2CC], [.34, 0xFFF0EA], [.62, 0xD6E6F6], [1, 0xA6C6EA]].forEach(([p, h], i) => m.u.uLg.value[i].set(p, ...lin(h))); m.u.uLs.value.set(.86, -.35, .5); m.u.uPantul.value.set(.42, .36, .38); m.warna.kilau = 0; m.warna.tepi = 0; m.warna.kontras = .10
    this.mk = new Maskot(m); this.bidik(7.5, 1.60, 3.40); return 1
  }
  atur(t) {
    const D = this.D, w = this.sikap(t), S = n => w[n] ?? 0, [bb, lb] = this.suara(t); let bal = 0, ada = 0, lh = 9; for (const [a, b] of D.hadir) if (t >= a) { const u = t - a, k = 1 - ss(b, b + .38, t), q = (1 - exp(-u * 6.5) * cos(u * 13)) * k; if (k > 0) { bal = max(bal, q); ada = max(ada, min(1, u * 12) * k); lh = min(lh, u) } } this.ada = ada
    const tgn = s => {
      const sg = s ? 1 : -1, cam = (a, b, k) => k <= 0 ? a : { si: a.si.map((v, i) => mix(v, b.si[i], k)), tu: a.tu.map((v, i) => mix(v, b.tu[i], k)), ar: a.ar.map((v, i) => mix(v, b.ar[i], k)), j: mix(a.j, b.j, k) }
      let r = { si: [sg * 1.30, -.18, -.50], tu: [sg * 1.12, -.48, -.74], ar: [sg * .12, -.25, -1], j: .8 }; if (s) { r = cam(r, { si: [1.48, -.25, -.18], tu: [1.38, -.55, .42], ar: [.20 + .62 * sin(t * 11), -.10, 1], j: 1 }, S('lambai')); r = cam(r, { si: [1.44, -.36, -.10], tu: [1.36, -.74, .72 + .05 * sin(t * 3.1)], ar: [.50, -.12, .95], j: 1 }, S('tunjuk')) }
      r = cam(r, s ? { si: [1.44, -.36, -.16], tu: [1.34, -.76, .62 + .05 * sin(t * 4.2)], ar: [.62, -.25, .85], j: 1 } : { si: [-1.36, -.35, -.55], tu: [-1.34, -.80, -.02 + .04 * sin(t * 4.2 + 2)], ar: [-.70, -.35, .70], j: 1 }, S('buka')); r = cam(r, { si: [sg * 1.40, -.30, -.40], tu: [sg * 1.36, -.60, .30 + .07 * sin(t * 6 + s * 2)], ar: [sg * -.25, -.15, 1], j: 1 }, S('jari')); r = cam(r, { si: [sg * 1.25, -.45, -.62], tu: [sg * .92, -.98, -.42 + .05 * sin(t * 4 + s * 3)], ar: [sg * .35, -.55, .75], j: .9 }, S('tanya')); return { siku: r.si, tuju: [r.tu[0], r.tu[1], r.tu[2] + .04 * sin(t * 2.3 + s)], arah: r.ar, jari: r.j }
    }
    const angguk = D.angguk.reduce((s, a) => s + exp(-(((t - a) / .22) ** 2)), 0)
    this.mk.atur({ waktu: t, pos: V3(.03 * sin(t * 1.3), 0, .055 * sin(t * 2.1) - .5 * (1 - jep(bal))), skala: 1.16 * max(0, bal), putar: [.07 * sin(t * 1.1) + .10 * bb * sin(t * 3.1) + .16 * S('tunjuk'), -.09 + .05 * sin(t * 2.7) * bb + .10 * angguk, .06 * sin(t * 1.6) + .06 * S('lambai') * sin(t * 5.5) + .12 * S('tanya')], mulut: [.20 + .15 * lb + .02 * bb, .02 + .40 * bb, mix(.17, .07, bb) + .03 * S('lambai')], kedip: this.kejap(t), lirik: [mix(.10 * sin(t * .7), .42, S('tunjuk')), .03 + .22 * S('tunjuk') + .14 * S('tanya')], alis: [.45 + .8 * bb + .6 * S('lambai') + .5 * S('jari') + .7 * S('tanya'), .10], tangan: [tgn(0), tgn(1)], gepeng: -.18 * exp(-lh * 4) * cos(lh * 13) + .025 * sin(t * 4.2) + .06 * (bb - .3), ayun: .22 * sin(t * 1.9), pipi: .5 + .25 * S('lambai') })
  }
  static BESAR = [0, 530, 1080, 870]
  besar() { this.bidik(4.75, 0, .25) }
}
