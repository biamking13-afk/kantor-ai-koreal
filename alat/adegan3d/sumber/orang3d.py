# Pembuka: perempuan 3D, lalu kamera masuk ke pipi. Bentuk dasar: Human Base Meshes (CC0, Blender Studio); kulit, mata, rambut, baju dibuat kode.
# blender -b --factory-startup --python orang3d.py -- orang.blend KELUARAN skala fps daftar|awal:akhir
import bpy, sys, os, json, time, numpy as np
from math import sin, cos, pi, exp, log
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from bpy_extras.object_utils import world_to_camera_view
F, KELUAR, SKALA, FPS, BAGIAN = (lambda a: (a[0], a[1], float(a[2]), int(a[3]), a[4]))(sys.argv[sys.argv.index('--') + 1:])
rng = np.random.default_rng(5); sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
with bpy.data.libraries.load(F) as (a, b): b.objects = a.objects
for o in b.objects: sc.collection.objects.link(o)
B = bpy.data.objects['orang']; B.location = (0, 0, 0); me = B.data; me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
nv = len(me.vertices); V = np.empty(nv * 3, 'f'); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); NV = np.empty(nv * 3, 'f'); me.vertices.foreach_get('normal', NV); NV = NV.reshape(-1, 3)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def lin(h): c = np.array([(h >> s & 255) / 255 for s in (16, 8, 0)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
x, y, z = V.T; ax = np.abs(x); depan = ss(-.06, -.10, y)
# ---- senyum halus: sudut bibir naik dan melebar, pipi sedikit terangkat
g = lambda dx, dz, sx, sz: np.exp(-(dx / sx) ** 2 - (dz / sz) ** 2)
k = g(ax - .0255, z - 1.4675, .0105, .0100) * depan; kp = g(ax - .040, z - 1.497, .016, .014) * depan; s = np.sign(x)
V2 = V.copy(); V2[:, 0] += s * (k * .0014 + kp * .0010); V2[:, 2] += k * .0030 + kp * .0026; V2[:, 1] += k * .0022 - kp * .0018
BM = 1.17
for q in [bpy.data.objects['mata.L'], bpy.data.objects['mata.R']]:
    E = np.array(q.location); d = V2 - E; r = np.linalg.norm(d, axis=1); V2 += d * ((BM - 1) * ss(.030, .0135, r) * (V2[:, 1] < -.10))[:, None]; q.data.transform(Matrix.Scale(BM, 4))
a2 = np.abs(V2[:, 0]); z2 = V2[:, 2]; dp = ss(-.085, -.105, V2[:, 1]); ed0 = np.empty(len(me.edges) * 2, 'i'); me.edges.foreach_get('vertices', ed0); ed0 = ed0.reshape(-1, 2); dr0 = np.maximum(np.bincount(ed0.ravel(), minlength=nv), 1)[:, None]
V2[:, 1] += dp * (.0027 * g(a2, z2 - 1.532, .0085, .015) + .0016 * g(a2, z2 - 1.558, .02, .010)); V2[:, 0] *= 1 - .15 * dp * g(a2, z2 - 1.500, .02, .011) # hidung
V2[:, 1] -= dp * (.0040 * g(a2 - .031, z2 - 1.5475, .0165, .0058) + .0020 * g(a2 - .038, z2 - 1.505, .017, .015) + .0018 * g(a2, z2 - 1.434, .010, .010) + .0012 * g(a2 - .033, z2 - 1.5215, .0110, .0028)) # lipatan mata terisi, pipi, dagu
wl = np.clip(dp * g(a2 - .032, z2 - 1.5475, .020, .0060) * 1.25, 0, 1)[:, None] * (z2 > 1.5402)[:, None]
ia, ib = np.r_[ed0[:, 0], ed0[:, 1]], np.r_[ed0[:, 1], ed0[:, 0]]; tetangga = lambda M: np.stack([np.bincount(ia, M[ib, c], nv) for c in range(3)], 1)
for q in range(45): T0 = tetangga(V2); V2 += wl * (T0 / dr0 - V2) * .8
V2[:, 2] += dp * (.0022 * g(a2 - .0465, z2 - 1.5350, .0065, .0070) - .0014 * g(a2 - .0195, z2 - 1.5375, .0045, .0045)); V2[:, 1] -= dp * .0009 * g(a2 - .0195, z2 - 1.5365, .004, .004)
for q in range(170): T0 = tetangga(V2); a2 = np.abs(V2[:, 0]); z2 = V2[:, 2]; wh = dp * (ss(.0095, .0150, a2) * ss(1.5250, 1.5205, z2) * ss(1.4850, 1.4920, z2) + ss(.0290, .0350, a2) * ss(1.4960, 1.4900, z2) * ss(1.440, 1.450, z2)); V2 += np.clip(wh, 0, 1)[:, None] * (T0 / dr0 - V2) * .7
a2 = np.abs(V2[:, 0]); z2 = V2[:, 2]; V2[:, 1] += dp * .0030 * g(a2, z2 - 1.503, .011, .009); V2[:, 0] *= 1 - dp * (.13 * g(a2, z2 - 1.500, .019, .010) + .15 * g(a2, z2 - 1.467, .034, .013))
V2[:, 2] += (1.488 - z2) * .085 * ss(1.488, 1.470, z2) * ss(1.385, 1.425, z2) * ss(.02, -.05, V2[:, 1]); V2[:, 0] *= 1 - .07 * ss(1.445, 1.425, z2) * ss(1.385, 1.405, z2)
rm = ss(1.512, 1.450, V2[:, 2]) * ss(1.405, 1.432, V2[:, 2]) * ss(.0, -.05, V2[:, 1]); V2[:, 0] *= 1 - .20 * rm
for q in [bpy.data.objects['mata.L'], bpy.data.objects['mata.R']]:
    E = np.array(q.location); d = V2 - E; dep = (d[:, 1] < -.002); kl = np.exp(-(d[:, 0] / .0146) ** 4) * np.where(d[:, 2] > .0041, np.exp(-((d[:, 2] - .0064) / .0042) ** 2), np.exp(-((d[:, 2] - .0064) / .0016) ** 2)) * dep * (np.linalg.norm(d, axis=1) < .0250)
    V2[:, 2] -= kl * .0021; kb = np.exp(-(d[:, 0] / .0146) ** 4) * np.exp(-((d[:, 2] + .0072) / .0026) ** 2) * dep * (np.linalg.norm(d, axis=1) < .0250); V2[:, 2] += kb * .0007
    d = V2 - E; r = np.linalg.norm(d, axis=1); dekat = (r < .01445) & ((kl > .05) | (kb > .05)); V2[dekat] = E + d[dekat] / r[dekat][:, None] * .01445
V = V2; me.vertices.foreach_set('co', V.ravel()); me.update(); x, y, z = V.T; ax = np.abs(x)
bvh = BVHTree.FromPolygons([Vector(v) for v in V], [tuple(p.vertices) for p in me.polygons])
def tembak(p, d, jauh=10.): r = bvh.ray_cast(Vector(p), Vector(d), jauh); return r[0], r[1]
# ---- warna kulit per titik
dasar, pipi, bibir, gelap = lin(0xFDD0BC), lin(0xF58E90), lin(0xD4546A), lin(0xE0AE98)
C = np.repeat(dasar[None], nv, 0)
def campur(C, w, m): return C + (w - C) * m[:, None]
C = campur(C, pipi, .40 * np.clip(g(ax - .043, z - 1.506, .023, .014) + .45 * g(ax, z - 1.512, .02, .010), 0, 1) * depan)
C = campur(C, pipi, .34 * g(ax, z - 1.503, .011, .010) * depan); C = campur(C, pipi, .16 * g(ax, z - 1.425, .02, .012) * depan)
C = campur(C, gelap, .30 * g(ax - .033, z - 1.5445, .016, .0050) * depan); C = campur(C, gelap, .20 * g(ax - .032, z - 1.522, .013, .005) * depan)
# bibir: tepi atas berlekuk, tepi bawah membulat
yy = [(zz, tembak((0, -1, zz), (0, 1, 0))[0].y) for zz in np.arange(1.458, 1.480, .0004)]; ZM = max(yy[8:-8], key=lambda q: q[1])[0]; print('celah bibir', round(ZM, 4), [round(q[1] * 1000, 1) for q in yy])
u = np.clip(ax / .0212, 0, 1); atas = ZM + .0072 * (1 - u ** 1.9) + .0014 * np.exp(-((ax - .0062) / .004) ** 2) - .0012 * np.exp(-(ax / .003) ** 2) + .0030 * u ** 2; bawah = ZM - .0098 * np.sqrt(np.clip(1 - u ** 2.2, 0, 1)) + .0030 * u ** 2
mb = ss(-.0009, .0009, atas - z) * ss(-.0012, .0012, z - bawah) * ss(.0222, .0196, ax) * ss(-.10, -.115, y)
C = campur(C, bibir, mb * (.52 + .40 * np.exp(-((z - ZM) / .0042) ** 2)) * (1 - .35 * u ** 3))
for q in [bpy.data.objects['mata.L'], bpy.data.objects['mata.R']]:
    E = q.location; eb = BVHTree.FromPolygons([v.co + E for v in q.data.vertices], [tuple(p_.vertices) for p_ in q.data.polygons]); XS, TS = [], []
    for X in np.linspace(E.x - .0175, E.x + .0175, 71):
        ls = [zz for zz in np.arange(E.z, E.z + .0135, .0003) if (lambda a, b: b[0] and (not a[0] or b[0].y < a[0].y - .0001))(tembak((X, -1, zz), (0, 1, 0)), eb.ray_cast(Vector((X, -1, zz)), Vector((0, 1, 0))))]
        if ls: XS.append(X); TS.append(max(ls))
    tp = np.interp(x, XS, TS) if XS else np.zeros(nv); dl = (x > min(XS) - .003) & (x < max(XS) + .003) & depan.astype(bool); C = campur(C, lin(0x2A1712), .85 * dl * ss(.0014, .0002, z - tp) * ss(-.002, -.0004, z - tp)); lp_ = 1 - .75 * ((x - E.x) / .0185) ** 2
    C = campur(C, lin(0xA8705C), .55 * dl * np.exp(-((z - tp - .0036 * lp_) / .00055) ** 2)); C = campur(C, lin(0xD99C88), .30 * dl * ss(.0045, .0005, z - tp) * (z > tp))
# ---- batas rambut: positif = kulit kepala berambut
garis = -.0010 - .0105 * np.clip(ax / .055, 0, 1.15) ** 2.4 * ss(-.075, -.10, y) + np.interp(y, [-.140, -.128, -.105, -.085, -.066, -.050, -.034, -.018, .0, .02, .06], [1.6015, 1.600, 1.5925, 1.577, 1.553, 1.522, 1.5605, 1.562, 1.520, 1.492, 1.486])
mr = z - garis - .0011 * np.sin(ax * 900) * np.cos(ax * 390 + 1); mr[(ax > .0735) & (z < 1.561) & (y > -.052)] = -.02
C = campur(C, lin(0x1B0F0C), .93 * ss(-.0010, .0140, mr))
def atr(m, nama, c):
    a = m.color_attributes.new(nama, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f').ravel())
def angka(m, nama, v): a = m.attributes.new(nama, 'FLOAT', 'POINT'); a.data.foreach_set('value', v.astype('f'))
atr(me, 'warna', C); angka(me, 'bibir', mb); angka(me, 'rambut', ss(-.001, .006, mr))
# ---- bahan
def mat(nama): m = bpy.data.materials.new(nama); m.use_nodes = True; return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']
m, n, l, p = mat('kulit'); i = p.inputs; a = n.new('ShaderNodeVertexColor'); a.layer_name = 'warna'; co = n.new('ShaderNodeTexCoord')
def tex(jenis, sk, **kw): t = n.new(jenis); l.new(co.outputs['Object'], t.inputs['Vector']); t.inputs['Scale'].default_value = sk; [t.inputs[k].__setattr__('default_value', v) for k, v in kw.items()]; return t
def mt(op, a, b=None, c=None):
    q = n.new('ShaderNodeMath'); q.operation = op
    for k, v in enumerate((a, b, c)):
        if v is None: continue
        if isinstance(v, (int, float)): q.inputs[k].default_value = v
        else: l.new(v, q.inputs[k])
    return q.outputs[0]
bercak = tex('ShaderNodeTexNoise', 95, Detail=6); hs = n.new('ShaderNodeHueSaturation'); l.new(a.outputs['Color'], hs.inputs['Color']); l.new(mt('MULTIPLY_ADD', bercak.outputs[0], .10, .95), hs.inputs['Value']); l.new(mt('MULTIPLY_ADD', bercak.outputs[0], -.12, 1.24), hs.inputs['Saturation'])
pori = tex('ShaderNodeTexVoronoi', 1050); pori.feature = 'SMOOTH_F1'; ret = tex('ShaderNodeTexVoronoi', 1900); ret.feature = 'DISTANCE_TO_EDGE'; hal = tex('ShaderNodeTexNoise', 3200, Detail=3)
lub = n.new('ShaderNodeMapRange'); lub.interpolation_type = 'SMOOTHSTEP'; lub.inputs['From Max'].default_value = .36; l.new(pori.outputs['Distance'], lub.inputs['Value'])
kerut = n.new('ShaderNodeMapRange'); kerut.interpolation_type = 'SMOOTHSTEP'; kerut.inputs['From Max'].default_value = .16; l.new(ret.outputs['Distance'], kerut.inputs['Value'])
tinggi = mt('ADD', mt('ADD', lub.outputs[0], mt('MULTIPLY', kerut.outputs[0], .42)), mt('MULTIPLY', hal.outputs[0], .5)); bp = n.new('ShaderNodeBump'); bp.inputs['Distance'].default_value = .00016; l.new(tinggi, bp.inputs['Height']); l.new(bp.outputs[0], i['Normal']); KUAT = bp.inputs['Strength']
gp = n.new('ShaderNodeMix'); gp.data_type = 'RGBA'; gp.blend_type = 'MULTIPLY'; gp.inputs[7].default_value = (.62, .36, .30, 1); l.new(hs.outputs[0], gp.inputs[6]); GPORI = n.new('ShaderNodeValue'); l.new(mt('MULTIPLY', mt('SUBTRACT', 1., lub.outputs[0]), GPORI.outputs[0]), gp.inputs[0]); l.new(gp.outputs[2], i['Base Color'])
ab = n.new('ShaderNodeAttribute'); ab.attribute_name = 'bibir'; ar = n.new('ShaderNodeAttribute'); ar.attribute_name = 'rambut'
l.new(mt('ADD', mt('MULTIPLY_ADD', ab.outputs['Fac'], -.05, .39), mt('MULTIPLY', ar.outputs['Fac'], .3)), i['Roughness']); i['IOR'].default_value = 1.42
i['Subsurface Weight'].default_value = .55; i['Subsurface Radius'].default_value = (1, .32, .16); i['Subsurface Scale'].default_value = .0055; i['Coat Weight'].default_value = .20; i['Coat Roughness'].default_value = .32
me.materials.clear(); me.materials.append(m)
# mata: iris, pupil, dan putih mata dari sudut terhadap arah pandang
m, n, l, p = mat('mata'); co = n.new('ShaderNodeTexCoord'); pj = n.new('ShaderNodeVectorMath'); pj.operation = 'NORMALIZE'; l.new(co.outputs['Object'], pj.inputs[0]); sp = n.new('ShaderNodeSeparateXYZ'); l.new(pj.outputs[0], sp.inputs[0])
rad = mt('ARCCOSINE', mt('MULTIPLY', sp.outputs[1], -1.)); r = n.new('ShaderNodeValToRGB'); l.new(rad, r.inputs[0]); e = r.color_ramp.elements; c4 = lambda h: (*lin(h), 1)
e[0].position = .20; e[0].color = c4(0x050303); e[1].position = .23; e[1].color = c4(0x4A2A1A)
for po, h in ((.36, 0x351C11), (.49, 0x1E0F0A), (.535, 0x0C0605), (.585, 0xD9CCC8), (.67, 0xEEE6E2), (.95, 0xE3C2BC)): q = e.new(po); q.color = c4(h)
serat = tex('ShaderNodeTexNoise', 1.0, Detail=4); at = mt('ARCTAN2', sp.outputs[0], sp.outputs[2]); cb = n.new('ShaderNodeCombineXYZ'); l.new(mt('MULTIPLY', at, 9.), cb.inputs[0]); l.new(mt('MULTIPLY', rad, 3.), cb.inputs[1]); l.new(cb.outputs[0], serat.inputs['Vector'])
hv = n.new('ShaderNodeHueSaturation'); l.new(r.outputs[0], hv.inputs['Color']); iris = mt('LESS_THAN', rad, .52); l.new(mt('ADD', 1., mt('MULTIPLY', iris, mt('MULTIPLY_ADD', serat.outputs[0], 2.6, -1.2))), hv.inputs['Value']); l.new(hv.outputs[0], p.inputs['Base Color'])
p.inputs['Roughness'].default_value = .25; p.inputs['Coat Weight'].default_value = 1; p.inputs['Coat Roughness'].default_value = .02; p.inputs['Subsurface Weight'].default_value = .15; p.inputs['Subsurface Scale'].default_value = .002
MATA = [bpy.data.objects['mata.L'], bpy.data.objects['mata.R']]
for q in MATA: q.data.materials.clear(); q.data.materials.append(m); q.data.polygons.foreach_set('use_smooth', [True] * len(q.data.polygons)); q.parent = B
def polos(nama, h, kasar, **kw):
    m, n, l, p = mat(nama); p.inputs['Base Color'].default_value = c4(h); p.inputs['Roughness'].default_value = kasar
    for k, v in kw.items(): p.inputs[k.replace('_', ' ')].default_value = v
    return m
HITAM = polos('helai', 0x3B251B, .38, Specular_IOR_Level=.5); ALIS = polos('alis', 0x543A2E, .6); BULU = polos('bulu', 0xF3D3BE, .5)
def helai(nama, daftar, tebal, bahan, ujung=.25): # daftar: (N, T, 3)
    P = np.asarray(daftar, 'f'); N, T = P.shape[:2]; c = bpy.data.hair_curves.new(nama); c.add_curves([T] * N); c.points.foreach_set('position', P.ravel()); t = np.linspace(0, 1, T); w = tebal * (1 - (1 - ujung) * t ** 1.6)
    c.points.foreach_set('radius', (np.tile(w, N) * np.repeat(rng.uniform(.75, 1.2, N), T)).astype('f')); c.materials.append(bahan); o = bpy.data.objects.new(nama, c); sc.collection.objects.link(o); o.parent = B; return o
# ---- rambut disisir ke belakang menuju sanggul
PC = np.array([0, -.045, 1.555]); SANGGUL = np.array([0, .036, 1.652]); calon = np.where((mr > .0005) & (z > 1.47))[0]
bobot = np.where(mr[calon] < .003, .45, np.where(mr[calon] < .02, 1.7, 1.)); akar = rng.choice(calon, 1500, p=bobot / bobot.sum()); lekat = 0
def lintasan(idx, T=15, angkat=.0052, acak=1.):
    d0 = V[idx] - PC; d0 /= np.linalg.norm(d0, axis=1)[:, None]; tj = SANGGUL + rng.normal(0, .010, (len(idx), 3)) - PC; d1 = tj / np.linalg.norm(tj, axis=1)[:, None]; om = np.arccos(np.clip((d0 * d1).sum(1), -1, 1)); H = np.empty((len(idx), T, 3)); f1 = rng.uniform(0, 6.28, len(idx)); ny = rng.random(len(idx))
    for j in range(T):
        t = j / (T - 1); so = np.sin(om) + 1e-6; d = (np.sin((1 - t) * om) / so)[:, None] * d0 + (np.sin(t * om) / so)[:, None] * d1; d /= np.linalg.norm(d, axis=1)[:, None]
        for q in range(len(idx)):
            h, _ = tembak(PC + d[q] * .3, -d[q]); r = (Vector(PC) - h).length if h else .09
            H[q, j] = PC + d[q] * (r + (angkat * (.25 + .75 * ny[q]) * min(1, t * 3.2) + .0001) + .0004 * acak * sin(f1[q] + 7 * t))
    return H
def pandu(p0, sg, lap, fs, N=54, L=.0092):
    p = Vector(p0); P = [p.copy()]; v = Vector((sg, .1, .2)).normalized()
    for j in range(N - 1):
        axx = p.x * sg; muka = 1. if p.y < -.055 else 0.; h, nr, _, dist = bvh.find_nearest(p); luar = (p - h).dot(nr); atas_ = p.z > 1.548 or (p.z > 1.50 and dist < .016)
        if atas_:
            samp = 1 - float(ss(.050, .073, axx)); t_ = Vector((sg * (.25 + 2.6 * samp), .30 if p.y < -.10 else .10, -1.)); t_ = t_ - nr * t_.dot(nr); v = v.lerp(t_.normalized(), .55)
        else: v = v.lerp(Vector((sg * .05 * float(ss(1.54, 1.46, p.z)), .02 if p.y > -.06 else -.02, -1)), .30)
        v.normalize(); p = p + v * L; s_ = j / N; m_ = (.0016 + .0105 * lap * min(1, j / 7)) + (.0065 if p.z < 1.455 else 0); h, nr, _, dist = bvh.find_nearest(p); sd = (p - h).dot(nr)
        if sd < m_: p = p + nr * (m_ - sd)
        if p.z < 1.585 and p.y < -.060:
            bt = .0655 + .006 * float(ss(1.56, 1.50, p.z)) - .010 * float(ss(1.48, 1.40, p.z))
            if p.x * sg < bt: p.x = sg * (p.x * sg + (bt - p.x * sg) * .6)
        g_ = float(ss(8, 26, j)); P.append(p + Vector((sg * .0045 * g_ * sin(j * .33 + fs), .0030 * g_ * sin(j * .29 + fs * 1.3), 0)))
    return P
hs_ = calon[(ax[calon] > .0012)]; ip = rng.choice(hs_, 1500); gp_ = []
for q in ip: gp_.append(pandu(V[q], 1. if x[q] > 0 else -1., .25 + .75 * abs(sin(V[q][1] * 90 + V[q][2] * 60)), 1.2 * sin(V[q][1] * 45) + (0 if x[q] > 0 else 1.7)))
GP = np.array(gp_); AG = V[ip]; akar = rng.choice(hs_, 13000, p=(lambda b_: b_ / b_.sum())(np.where(mr[hs_] < .003, .5, 1.))); anak = []
for q in range(0, len(akar), 500):
    r0 = V[akar[q:q + 500]]; d_ = ((r0[:, None] - AG[None]) ** 2).sum(2) + 1. * (np.sign(r0[:, None, 0]) != np.sign(AG[None, :, 0])); k3 = np.argsort(d_, 1)[:, :3]; w3 = 1 / (np.take_along_axis(d_, k3, 1) + 1e-7); w3 /= w3.sum(1)[:, None]
    br = GP[k3]; br = br - br[:, :, :1]; m_ = (br * w3[:, :, None, None]).sum(1); t_ = np.linspace(0, 1, GP.shape[1]); ac = rng.normal(0, 1, (len(r0), 3)); sb = rng.normal(0, 1, (len(r0), 3)); m_ = m_ + r0[:, None] * 1. + ac[:, None] * (.0022 * np.minimum(1, t_ * 4) + .0030 * t_)[None, :, None] * (1, 1, .3) + sb[:, None] * (.0009 * np.sin(t_ * 9 + ac[:, :1]))[:, :, None]
    anak.append(m_)
anak = np.concatenate(anak); HITAM_W = .00013; RAMBUT = [helai('rambut', anak, HITAM_W * 1.3, HITAM, .45)]
tepi = np.where((mr > -.0015) & (mr < .004) & (z > 1.560))[0]; RAMBUT.append(helai('rambut halus', lintasan(rng.choice(tepi, 350), 8, .004, 3.)[:, :5], .00004, HITAM, .1))
def jatuh(n, x0, x1, L0, L1, buka, tebal, nama): # helai depan: tumbuh dari garis rambut, melengkung mengikuti dahi/pipi
    out = []; tt = np.linspace(0, 1, 18)
    for sgn in (-1, 1):
        for q in range(n):
            a_ = rng.random(); X0 = x0 + (x1 - x0) * a_; zr = 1.6060 - .0135 * np.clip(X0 / .055, 0, 1.2) ** 2.4 + rng.uniform(0, .004); L = rng.uniform(L0, L1); gm = rng.normal(0, 1); P = []; b_ = rng.uniform(0, 6.28)
            for t in tt:
                X = X0 + buka * (t ** 1.5) * (.55 + .45 * a_) + .0011 * gm * t + .0007 * sin(4 * t + b_) - (.010 * max(0, t - .55) ** 1.5 if L0 > .08 else 0); Zz = zr + .006 * sin(min(1, t * 5) * pi) * (1 - t) - L * t ** 1.1; h, nr = tembak((sgn * X, -1, Zz), (0, 1, 0)); jrk = .0008 + (.0085 if L0 < .08 else .0050) * sin(min(1, t * 1.6) * pi / 2) + .0008 * gm * t
                Yh = h.y if h else (P[-1][1] + jrk if P else -.08); Y = Yh - jrk
                if P: Y = min(max(Y, P[-1][1] - .006), P[-1][1] + .006)
                P.append((sgn * X, Y, Zz))
            out.append(P)
    return helai(nama, out, tebal, HITAM, .12)
RAMBUT.append(jatuh(7, .050, .0590, .085, .150, .0135, .00006, 'pembingkai'))
# ---- alis dan bulu mata
al = []
for sgn in (-1, 1):
    for q in range(620):
        t = rng.random() ** .9; xx = .0125 + .043 * t; zz = 1.5552 + .0016 * sin(min(1, t / .66) * pi / 2) - .0034 * max(0, t - .66) / .34; lb = .0025 * (1 - t) ** .45 * min(1, .45 + t * 4) + .0006; zz += rng.uniform(-1, 1) * lb; h, nr = tembak((sgn * xx, -1, zz), (0, 1, 0))
        if not h: continue
        ar_ = Vector((sgn * (.45 + t), 0, (.62 - .95 * t) + rng.normal(0, .16))).normalized(); pj_ = rng.uniform(.0040, .0064) * (1 - .3 * t); ar_ = (ar_ - nr * ar_.dot(nr)).normalized(); al.append([h + ar_ * pj_ * w + nr * (.0002 + .0010 * sin(pi * w * .8)) + Vector((0, 0, -.0010 * w * w)) for w in np.linspace(0, 1, 6)])
helai('alis', al, .00006, ALIS, .15)
bm = []
for q in MATA:
    E = q.location; sgn = 1 if E.x > 0 else -1; me_ = q.data; eb = BVHTree.FromPolygons([v.co + E for v in me_.vertices], [tuple(p_.vertices) for p_ in me_.polygons])
    for xx in np.linspace(-.0168, .0178, 210):
        X = E.x + sgn * xx; ls = [zz for zz in np.arange(E.z - .0125, E.z + .0135, .0003) if (lambda a, b: b[0] and (not a[0] or b[0].y < a[0].y - .0001))(tembak((X, -1, zz), (0, 1, 0)), eb.ray_cast(Vector((X, -1, zz)), Vector((0, 1, 0))))]
        if len(ls) < 2: continue
        for atas_, zb in ((1, max(ls)), (0, min(ls))):
            if not atas_ and rng.random() < .45: continue
            for u_ in range(3 if atas_ else 1):
                h, nr = tembak((X, -1, zb + (.00015 if atas_ else -.0002)), (0, 1, 0))
                if not h: continue
                L = (.0062 + .0018 * (xx / .0178)) * rng.uniform(.75, 1.1) if atas_ else .0040 * rng.uniform(.7, 1.1); kip = xx / .0178; D = Vector((sgn * (.80 * kip + .10) + rng.normal(0, .07), -1, .08 if atas_ else -.55)).normalized()
                bm.append([h + D * L * w + Vector((0, 0, (1 if atas_ else -.25) * L * .55 * w ** 2.1)) for w in np.linspace(0, 1, 7)])
helai('bulu mata', bm, .000075, polos('hitam', 0x0B0605, .5), .1)
# ---- pipi yang dituju kamera dan bulu halusnya
PIPI, NP = tembak((.0445, -1, 1.4985), (0, 1, 0)); NP = (NP * .75 + Vector((0, -1, 0)) * .25).normalized(); vl = []
for q in range(520):
    d = rng.normal(0, .010, 2); h, nr = tembak((PIPI.x + d[0], -1, PIPI.z + d[1]), (0, 1, 0)); nr = nr or Vector((0, -1, 0)); h = h or PIPI; ar_ = Vector((.55 + rng.normal(0, .15), 0, -1 + rng.normal(0, .15))); ar_ = (ar_ - nr * ar_.dot(nr)).normalized(); L = rng.uniform(.0009, .0021); vl.append([h + ar_ * L * w + nr * L * .55 * sin(w * 1.9) for w in np.linspace(0, 1, 6)])
BP = helai('bulu pipi', vl, .000014, BULU, .1)
# ---- baju putih: salinan tubuh yang dihaluskan, tepi leher dipotong lewat bidang angka
bj = me.copy(); bj.name = 'baju'; bo = bpy.data.objects.new('baju', bj); sc.collection.objects.link(bo); bo.parent = B; ed = np.empty(len(bj.edges) * 2, 'i'); bj.edges.foreach_get('vertices', ed); ed = ed.reshape(-1, 2); W = V.copy(); dr = np.bincount(ed.ravel(), minlength=nv)[:, None]
for q in range(160): T_ = tetangga(W); W = T_ / np.maximum(dr, 1)
leher = np.hypot(x / .090, np.maximum(1.452 - z, 0) / (.074 + .008 * ss(-.01, -.08, y))) - 1
W += NV * (.0030 + .0035 * ss(0, .25, leher))[:, None]; W[:, 1] -= .0045 * np.sin(x * 60 + 2.5 * np.sin(z * 34)) * ss(1.39, 1.30, z) * .35; bj.vertices.foreach_set('co', W.astype('f').ravel()); angka(bj, 'leher', leher); bj.update(); bj.materials.clear(); sw = bo.modifiers.new('luar', 'SHRINKWRAP'); sw.target = B; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'OUTSIDE'; sw.offset = .0032
m, n, l, p = mat('kain'); m.surface_render_method = 'DITHERED'; m.use_backface_culling = True; p.inputs['Base Color'].default_value = c4(0xFBF7F3); p.inputs['Roughness'].default_value = .85; p.inputs['Sheen Weight'].default_value = .35; at = n.new('ShaderNodeAttribute'); at.attribute_name = 'leher'; l.new(mt('GREATER_THAN', at.outputs['Fac'], 0.), p.inputs['Alpha'])
co = n.new('ShaderNodeTexCoord'); kn = tex('ShaderNodeTexNoise', 900, Detail=2); jh = mt('PINGPONG', at.outputs['Fac'], .5); bp = n.new('ShaderNodeBump'); bp.inputs['Distance'].default_value = .0012; bp.inputs['Strength'].default_value = .5; l.new(mt('ADD', mt('MULTIPLY', kn.outputs[0], .25), mt('SMOOTH_MIN', mt('MULTIPLY', mt('ABSOLUTE', mt('SUBTRACT', at.outputs['Fac'], .085)), 14.), 1., .2)), bp.inputs['Height']); l.new(bp.outputs[0], p.inputs['Normal']); bj.materials.append(m)
# anting mutiara
MUT = polos('mutiara', 0xF7EFE8, .16, Coat_Weight=1., Subsurface_Weight=.2)
for sgn in (-1, 1):
    ld = np.where((ax > .070) & (z > 1.4885) & (z < 1.4925) & (np.sign(x) == sgn))[0]
    if len(ld): c = V[ld[np.argmax(ax[ld])]]; bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.0036, location=(c[0] + sgn * .0014, c[1] - .003, c[2] + .001)); q = bpy.context.object; q.data.materials.append(MUT); q.parent = B; bpy.ops.object.shade_smooth()
# ---- cahaya, latar, kamera
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; n, l = wd.node_tree.nodes, wd.node_tree.links; bg = n['Background']; tc = n.new('ShaderNodeTexCoord'); sx = n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Window'], sx.inputs[0]); r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].color = (*(lin(0xF8C4B8) * 1.35), 1); e[1].color = (*(lin(0xFFF0EA) * 1.9), 1); e[1].position = .75; l.new(sx.outputs[1], r.inputs[0]); lp = n.new('ShaderNodeLightPath'); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (.25, .22, .21, 1); l.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); l.new(r.outputs[0], mx.inputs[7]); l.new(mx.outputs[2], bg.inputs[0]); bg.inputs[1].default_value = 1.
def lampu(p, tuju, uk, watt, h): d = bpy.data.lights.new('l', 'AREA'); d.size = uk; d.energy = watt; d.color = lin(h); o = bpy.data.objects.new('l', d); o.location = p; o.rotation_euler = (Vector(tuju) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
MK = (0, -.08, 1.52); lampu((-.75, -1.15, 2.15), MK, .5, 17, 0xFFF1E4); lampu((1.0, -1.0, 1.55), MK, .9, 5, 0xFFE3DA); lampu((.55, .75, 2.05), MK, .35, 16, 0xFFE9DC); lampu((-.75, .6, 1.8), MK, .35, 9, 0xFFF0E6)
KM = bpy.data.objects.new('km', bpy.data.cameras.new('km')); sc.collection.objects.link(KM); sc.camera = KM; kd = KM.data; kd.sensor_fit = 'HORIZONTAL'; kd.lens = 110; kd.clip_start = .002; kd.clip_end = 20
sc.render.engine = 'BLENDER_EEVEE'; sc.render.resolution_x, sc.render.resolution_y = 1080, 1920; sc.render.resolution_percentage = int(SKALA * 100); sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 95; ev = sc.eevee; ev.taa_render_samples = 20; ev.use_raytracing = False; ev.use_shadows = True; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = 1.0
sc.render.hair_type = 'STRIP'; sc.render.hair_subdiv = 1
Z0, Z1, W0, W1 = 1.7, 4.3, .305, .0125 # waktu zoom, lebar pandang (meter)
halus = lambda a, b, t: (lambda q: q * q * q * (q * (6 * q - 15) + 10))(min(1, max(0, (t - a) / (b - a))))
def atur(t):
    k = halus(Z0, Z1 + .5, t); w = W0 * (1 - .05 * min(1, t / 2)) * (W1 / W0) ** k; B.rotation_euler = (0, 0, -.30 * (1 - halus(-.4, 1.9, t)) ** 1.); B.location.z = .0012 * sin(t * 2.1) * (1 - halus(1.4, 2.4, t))
    c = B.rotation_euler.to_matrix(); tj = Vector((0, -.09, 1.516)).lerp(c @ PIPI, 1 - (1 - halus(Z0, Z1 - .5, t)) ** 1.6 if t < Z1 - .5 else 1); ar_ = Vector((0, -1, .02)).lerp(c @ NP, halus(Z0 + .3, Z1, t)).normalized(); jr = w * kd.lens / 36
    KM.location = tj + ar_ * jr; KM.rotation_euler = (-ar_).to_track_quat('-Z', 'Y').to_euler(); KUAT.default_value = .22 + .60 * k; GPORI.outputs[0].default_value = .10 + .45 * k
    BP.hide_render = w > .075
    for q in MATA: q.rotation_euler = (0, 0, .26 * (1 - halus(-.4, 1.7, t)))
if os.environ.get('KROP'): a_ = [float(q) for q in os.environ['KROP'].split(',')]; rr = sc.render; rr.use_border = rr.use_crop_to_border = True; rr.border_min_x, rr.border_max_x, rr.border_min_y, rr.border_max_y = a_
fr = [int(float(q) * FPS) for q in BAGIAN.split(',')] if ':' not in BAGIAN else range(*map(int, BAGIAN.split(':'))); os.makedirs(KELUAR, exist_ok=True)
for f in fr:
    nama = f'{KELUAR}/o{f:04d}'
    if ':' in BAGIAN and os.path.exists(nama + '.json'): continue
    w0 = time.time(); atur(f / FPS); bpy.context.view_layer.update(); sc.render.filepath = nama + '.jpg'; bpy.ops.render.render(write_still=True); json.dump({'PIPI': [round(q, 4) for q in world_to_camera_view(sc, KM, B.matrix_world @ PIPI)]}, open(nama + '.json', 'w')); print('frame', f, round(time.time() - w0, 1), flush=True)
