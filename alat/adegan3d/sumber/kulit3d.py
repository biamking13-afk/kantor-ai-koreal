# Animasi medis 3D lapisan kulit (Blender, EEVEE). Semua bentuk dibuat kode.
# blender -b --factory-startup --python kulit3d.py -- KELUARAN skala fps daftar|awal:akhir[:langkah]
import bpy, sys, json, os, time
from math import sin, cos, pi, exp, sqrt, hypot, atan2, floor
from random import Random
from mathutils import Vector, Matrix, noise
from bpy_extras.object_utils import world_to_camera_view

arg = sys.argv[sys.argv.index('--') + 1:]
KELUAR, SKALA, FPS, BAGIAN = arg[0], float(arg[1]), int(arg[2]), arg[3]
R = Random(7)
sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
mix = lambda a, b, t: a + (b - a) * t
jepit = lambda x, a=0., b=1.: a if x < a else b if x > b else x
def ss(a, b, x): t = jepit((x - a) / (b - a)); return t * t * (3 - 2 * t)
def nz(x, y=0., z=0.): return noise.noise(Vector((x, y, z)))
def warna(h): # hex sRGB -> linear
    f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(f((h >> s & 255) / 255) for s in (16, 8, 0)) + (1.,)

# ---- bahan
def bahan(nama, w=None, kasar=.4, sss=0., radius=(1, .35, .2), skala=.2, lapis=0., alpha=1., pancar=None, kuat=0., atribut=False, bump=0., bs=8., variasi=0., vs=3., tembus=0., ior=1.4, bintik=None):
    m = bpy.data.materials.new(nama); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; p = n['Principled BSDF']; i = p.inputs
    i['Roughness'].default_value = kasar; i['IOR'].default_value = ior
    if w: i['Base Color'].default_value = warna(w)
    i['Subsurface Weight'].default_value = sss; i['Subsurface Radius'].default_value = radius; i['Subsurface Scale'].default_value = skala
    i['Coat Weight'].default_value = lapis; i['Coat Roughness'].default_value = .12; i['Alpha'].default_value = alpha; i['Transmission Weight'].default_value = tembus
    if pancar: i['Emission Color'].default_value = warna(pancar); i['Emission Strength'].default_value = kuat
    sumber = None
    if atribut: a = n.new('ShaderNodeVertexColor'); a.layer_name = 'warna'; sumber = a.outputs['Color']
    if variasi:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = vs; t.inputs['Detail'].default_value = 5; c = n.new('ShaderNodeTexCoord'); l.new(c.outputs['Object'], t.inputs['Vector'])
        r = n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .3; r.inputs['From Max'].default_value = .7; r.inputs['To Min'].default_value = 1 - variasi; r.inputs['To Max'].default_value = 1 + variasi; l.new(t.outputs['Fac'] if 'Fac' in t.outputs else t.outputs[0], r.inputs['Value'])
        h = n.new('ShaderNodeHueSaturation'); l.new(r.outputs[0], h.inputs['Value'])
        if sumber: l.new(sumber, h.inputs['Color'])
        else: h.inputs['Color'].default_value = warna(w)
        sumber = h.outputs['Color']
    if sumber: l.new(sumber, i['Base Color'])
    if bump:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = bs; t.inputs['Detail'].default_value = 6; c = n.new('ShaderNodeTexCoord'); l.new(c.outputs['Object'], t.inputs['Vector']); b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = .06; l.new(t.outputs[0], b.inputs['Height']); l.new(b.outputs[0], i['Normal'])
    if alpha < 1 or tembus:
        try: m.surface_render_method = 'BLENDED' if alpha < 1 else 'DITHERED'
        except Exception: pass
        if tembus: m.use_raytrace_refraction = True
    return m
def kaca(nama, w, tepi, a0, a1, kasar=.05, kuat=.35): # bening di tengah, berwarna di tepi
    m = bahan(nama, w, kasar, lapis=1., alpha=.5, pancar=tepi, kuat=kuat); n, l = m.node_tree.nodes, m.node_tree.links; p = n['Principled BSDF']
    m.use_backface_culling = True; f = n.new('ShaderNodeLayerWeight'); f.inputs['Blend'].default_value = .35; r = n.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = a0; r.inputs['To Max'].default_value = a1; l.new(f.outputs['Facing'], r.inputs['Value']); l.new(r.outputs[0], p.inputs['Alpha']); return m

def tetesan(nama, tengah, tepi, kuat): # padat tetapi tampak bening: terang di tengah, pekat di tepi; tetap tajam saat latar buram
    m = bahan(nama, tengah, .04, .35, (.4, .7, 1), .1, 1., pancar=tepi, kuat=kuat); n, l = m.node_tree.nodes, m.node_tree.links; p = n['Principled BSDF']; f = n.new('ShaderNodeLayerWeight'); f.inputs['Blend'].default_value = .42; r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    e[0].color = warna(tengah); e[1].color = warna(tepi); e[1].position = .8; l.new(f.outputs['Facing'], r.inputs[0]); l.new(r.outputs[0], p.inputs['Base Color']); return m
def objek(nama, v, f, m, halus=True, sub=0, w=None):
    me = bpy.data.meshes.new(nama); me.from_pydata(v, [], f); me.update()
    if w: a = me.color_attributes.new('warna', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', [k for c in w for k in c])
    if halus: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    o = bpy.data.objects.new(nama, me); me.materials.append(m); sc.collection.objects.link(o)
    if sub: s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = sub
    return o
def tabung(nama, jalur, m, res=6): # jalur: [(titik, jari2)]
    c = bpy.data.curves.new(nama, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 1; c.bevel_resolution = res; c.use_fill_caps = True; c.resolution_u = 4
    for pts in jalur:
        s = c.splines.new('POLY'); s.points.add(len(pts) - 1); s.use_smooth = True
        for q, (p, r) in zip(s.points, pts): q.co = (*p, 1); q.radius = r
    c.materials.append(m); o = bpy.data.objects.new(nama, c); sc.collection.objects.link(o); return o
_bola = {}
def meshbola(m, seg=32):
    if (m.name, seg) not in _bola:
        import bmesh; b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=seg, v_segments=seg // 2, radius=1); me = bpy.data.meshes.new('bola-' + m.name); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.materials.append(m); _bola[m.name, seg] = me
    return _bola[m.name, seg]
def bola(m, p=(0, 0, 0), r=1., seg=32): o = bpy.data.objects.new('b', meshbola(m, seg)); o.location = p; o.scale = (r, r, r) if isinstance(r, (int, float)) else r; sc.collection.objects.link(o); return o

# ---- bentuk dasar kulit: z=0 permukaan, y=0 bidang potong, kamera dari -y
atas = lambda x, y=0.: .16 * sin(x * .8 + .6) + .1 * nz(x * .7, y * .7, 3.) + .05 * nz(x * 2.1, y * 2.1)
batas = lambda x: -2.15 + .5 * sin(x * 1.5 + .4) + .16 * sin(x * 3.1 + 1.) + .1 * nz(x * .8, 7.)
FOL = lambda z: (2.0 + (z + 6.4) * .16, .05) # pusat folikel miring

def potong(poli, a, b): # sisi poligon yang lebih dekat ke a daripada b
    mx, mz, nx, n2 = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, b[0] - a[0], b[1] - a[1]; d = lambda p: (p[0] - mx) * nx + (p[1] - mz) * n2; out = []
    for i, p in enumerate(poli):
        q = poli[(i + 1) % len(poli)]; dp, dq = d(p), d(q)
        if dp <= 0: out.append(p)
        if (dp < 0 < dq) or (dq < 0 < dp): t = dp / (dp - dq); out.append((mix(p[0], q[0], t), mix(p[1], q[1], t)))
    return out

def epidermis():
    sel, hantu = [], []; x = -9.
    while x < 9: # baris basal berdiri rapat mengikuti lekuk
        lr = (batas(x + .05) - batas(x - .05)) / .1; k = sqrt(1 + lr * lr); nx, n2 = -lr / k, 1 / k; z = batas(x); sel.append((x + nx * .17, z + n2 * .17, 0)); hantu.append((x - nx * .17, z - n2 * .17)); x += .25 / k
    z0 = .0
    for baris in range(9):
        tinggi = [.2, .24, .3, .36, .4, .42, .42, .42, .42][baris]; z0 -= tinggi; lebar = mix(.78, .5, min(1, baris / 5)); x = -9 + baris % 2 * lebar / 2
        while x < 9:
            X = x + R.uniform(-.1, .1); Z = z0 - .28 + atas(X) + R.uniform(-.05, .05)
            if Z > batas(X) + .52: sel.append((X, Z, 1))
            x += lebar
    hantu += [(x * .3 - 9, atas(x * .3 - 9) - .16) for x in range(61)]
    semua = [(s[0], s[1]) for s in sel] + hantu; petak = {}
    for q in semua: petak.setdefault((floor(q[0]), floor(q[1])), []).append(q)
    V, F, C, inti = [], [], [], []; w = [warna(c) for c in (0xf7cba4, 0xf3a68c, 0xea8480, 0xdc6276, 0xa83a68)]
    for X, Z, jenis in sel:
        fx = FOL(Z)[0]
        if abs(X - fx) < .52: continue
        p = [(X - .8, Z - .8), (X + .8, Z - .8), (X + .8, Z + .8), (X - .8, Z + .8)]
        for gx in (-1, 0, 1):
            for gz in (-1, 0, 1):
                for q in petak.get((floor(X) + gx, floor(Z) + gz), []):
                    if q != (X, Z) and abs(q[0] - X) < 1.7 and abs(q[1] - Z) < 1.7: p = potong(p, (X, Z), q)
        if len(p) < 3: continue
        # sudut terlalu rapat digabung supaya bantalan sel mulus
        q = [p[0]]; [q.append(a) for a in p[1:] if hypot(a[0] - q[-1][0], a[1] - q[-1][1]) > .07]
        if len(q) > 3 and hypot(q[0][0] - q[-1][0], q[0][1] - q[-1][1]) < .07: q.pop()
        if len(q) < 3: continue
        q = [z for i, a in enumerate(q) for z in (a, ((a[0] + q[(i + 1) % len(q)][0]) / 2, (a[1] + q[(i + 1) % len(q)][1]) / 2))]
        cx = sum(a[0] for a in q) / len(q); cz = sum(a[1] for a in q) / len(q); besar = sum(hypot(a[0] - cx, a[1] - cz) for a in q) / len(q)
        d = jepit((atas(X) - Z) / (atas(X) - batas(X))); t = d * 3.0 + R.uniform(-.22, .22) if jenis else 4; t = jepit(t, 0, 4); i = min(3, int(t)); c = tuple(mix(w[i][k], w[i + 1][k], t - i) for k in range(4)); dasar = len(V); n = len(q)
        for skala, y in ((1.03, .24), (1.03, .05), (.93, -.36 * besar), (.55, -.62 * besar)):
            for a in q: V.append((cx + (a[0] - cx) * skala, y, cz + (a[1] - cz) * skala)); C.append(c)
        for k in range(3):
            for j in range(n): a = dasar + k * n + j; b = dasar + k * n + (j + 1) % n; F.append((a, b, b + n, a + n))
        F.append(tuple(dasar + 3 * n + j for j in range(n)))
        if d > .16: inti.append((cx, cz, besar, jenis))
    objek('sel', V, F, bahan('sel', kasar=.32, sss=.55, skala=.16, lapis=.35, atribut=True, bump=.25, bs=9, variasi=.1, vs=7), sub=2, w=C)
    m = bahan('inti', 0x9c3a5c, .35, .4, skala=.08, lapis=.5, bump=.4, bs=14)
    for cx, cz, b, j in inti: k = b * (.36 if j else .3); bola(m, (cx + R.uniform(-.03, .03), -.5 * b, cz), (k, k * .5, k * (.8 if j else 1.35)), 20)
    # lapisan tanduk: lembar tipis bertumpuk
    m = bahan('tanduk', 0xf3dcb8, .38, .5, skala=.12, lapis=.3, variasi=.12, vs=5, bump=.3, bs=12)
    for k in range(6):
        jal = []; bagian = []; xs = [-9 + i * .1 for i in range(181)]
        for x in xs:
            if abs(x - FOL(-.1)[0]) < .34:
                if len(bagian) > 3: jal.append(bagian)
                bagian = []; continue
            bagian.append(((x, -.06 + .05 * nz(x * 1.3, k * 3.), atas(x) - .03 - k * .062 + .03 * nz(x * 2.2, k * 5., 2.)), .048 + .012 * nz(x * 3, k)))
        jal.append(bagian); tabung('tanduk%d' % k, jal, m, 4)
    # permukaan atas
    NX, NY = 200, 80; V = []; F = []; fx = FOL(0)[0]
    for j in range(NY + 1):
        for i in range(NX + 1): x = -9 + 18 * i / NX; y = -.08 + 11 * (j / NY) ** 1.3; d = hypot(x - fx, y - .05); V.append((x, y, atas(x, y) - .5 * exp(-(d / .3) ** 2) + .05 * exp(-((d - .5) / .2) ** 2)))
    for j in range(NY):
        for i in range(NX): a = j * (NX + 1) + i; F.append((a, a + 1, a + NX + 2, a + NX + 1))
    objek('permukaan', V, F, bahan('permukaan', 0xf6bc98, .34, .75, skala=.45, lapis=.35, variasi=.06, vs=1.5, bump=.3, bs=16))

def membran(): # selaput dasar: pita tipis yang mengikuti lekuk
    bag = []; xs = [-9 + i * .06 for i in range(301)]
    for x in xs:
        if abs(x - FOL(-2)[0]) < .5:
            if len(bag) > 3: yield bag
            bag = []; continue
        bag.append(((x, .1, batas(x) - .02), .085))
    yield bag
def dermis():
    tabung('membran', list(membran()), bahan('membran', 0xf6b8a8, .3, .6, skala=.12, lapis=.5), 6)
    NX, NZ = 180, 110; V = []; F = []
    for j in range(NZ + 1):
        for i in range(NX + 1): x = -9 + 18 * i / NX; z = mix(-.4, -17.5, j / NZ); V.append((x, .34 + .12 * nz(x * 1.1, z * 1.1) + .06 * nz(x * 3, z * 3, 4), z))
    for j in range(NZ):
        for i in range(NX): a = j * (NX + 1) + i; F.append((a, a + NX + 1, a + NX + 2, a + 1))
    objek('dermis', V, F, bahan('dermis', 0xc86a66, .5, .6, skala=.4, variasi=.16, vs=1.2, bump=.6, bs=4))
    # serat kolagen dan elastin
    jal, emas = [], []
    for k in range(430):
        z = R.uniform(-9.6, -1.7); x = R.uniform(-9, 6); p = R.uniform(3, 7); m = R.uniform(-.28, .28); r = .012 + .05 * R.random() ** 2.4; y = R.uniform(.0, .26); f = R.uniform(0, 9); titik = []
        for i in range(34):
            q = i / 33; X = x + p * q; Z = z + m * p * (q - .5) + .22 * sin(X * 1.3 + f) + .3 * nz(X * .5, k * 1.7)
            if Z > batas(X) - .12:
                if titik: break
                continue
            titik.append(((X, y + .1 * nz(X, k * 2.), Z), r * sin(pi * jepit(q * .96 + .02)) ** .4))
        if len(titik) > 6: (emas if k % 9 == 0 else jal).append([(a, b * (.55 if k % 9 == 0 else 1)) for a, b in titik])
    tabung('kolagen', jal, bahan('kolagen', 0xf7bfa9, .28, .7, skala=.2, lapis=.5, variasi=.22, vs=1.4), 4); tabung('elastin', emas, bahan('elastin', 0xe8b04c, .3, .3, lapis=.4), 4)
    # lemak di dasar
    m = bahan('lemak', 0xffd884, .28, .6, (1, .6, .2), .3, .5, variasi=.08, vs=2, bump=.2, bs=5)
    for k in range(520): r = R.uniform(.34, .62); bola(m, (R.uniform(-8.5, 8.5), R.uniform(-.25, .5), -10.1 - R.random() ** 1.3 * 6.5 + .25 * sin(k)), (r, r * .9, r * .92), 24)

# pembuluh: pohon bercabang dan satu pembuluh besar tembus pandang
ALUR = lambda x: Vector((x, -.42, -5.0 + .42 * sin(x * .75 + .5) + .12 * sin(x * 1.9)))
def pembuluh():
    merah = bahan('arteri', 0xb8202c, .22, .3, lapis=.8, bump=.15, bs=6); biru = bahan('vena', 0x2f5cc0, .22, .3, (.3, .5, 1), lapis=.8, bump=.15, bs=6)
    for m, xs, dy in ((merah, (-6.6, -2.7, .35, 4.4, 7.4), -.14), (biru, (-7.5, -3.6, -.5, 3.6, 6.5), -.07)):
        jal = []
        for x0 in xs:
            def cabang(p, arah, r, sisa, tahap):
                pts = [(tuple(p), r)]
                n = 26 if tahap == 0 else 12
                for i in range(n):
                    arah += R.uniform(-.34, .34); arah *= .86; p = p + Vector((sin(arah), 0, cos(arah))) * (sisa / n); 
                    if p.z > batas(p.x) - .3 or abs(p.x - FOL(p.z)[0]) < .75: break
                    q = r * (1 - .6 * (i + 1) / n); pts.append(((p.x, dy + .06 * nz(p.x, p.z), p.z), q))
                    if tahap < 2 and i in ((5, 10, 14, 18, 21) if tahap == 0 else (3, 6, 8)) and i < n - 1: cabang(p.copy(), arah + (1 if (i + tahap + int(x0 * 3)) % 2 else -1) * R.uniform(.5, .85), q * .66, sisa * R.uniform(.24, .42), tahap + 1)
                if len(pts) > 2: pts[-1] = (pts[-1][0], pts[-1][1] * .5); jal.append(pts)
            cabang(Vector((x0, dy, -10.4)), R.uniform(-.2, .2), .125, 7.6, 0)
        tabung('pohon-' + m.name, jal, m)
    xs = [-10 + i * .12 for i in range(168)]
    global DINDING
    DINDING = tabung('dinding', [[(tuple(ALUR(x)), .56) for x in xs]], kaca('dinding', 0xe8404c, 0xff5a50, .06, .95, .06, .15), 12)
    tabung('dalam', [[(tuple(ALUR(x) + Vector((0, .5, 0))), .45) for x in xs]], bahan('dalam', 0x7a0c1c, .5, .3, bump=.3, bs=3), 10)
    # sel darah merah: cakram cekung
    m = bahan('darah', 0xd8242c, .28, .45, lapis=.6, skala=.08); prof = [(0, .07), (.35, .085), (.62, .15), (.85, .17), (.97, .1), (1, 0), (.97, -.1), (.85, -.17), (.62, -.15), (.35, -.085), (0, -.07)]; V, F, S = [], [], 28
    for a, h in prof: V += [(a * cos(2 * pi * k / S), a * sin(2 * pi * k / S), h) for k in range(S)]
    for i in range(len(prof) - 1): F += [(i * S + k, i * S + (k + 1) % S, (i + 1) * S + (k + 1) % S, (i + 1) * S + k) for k in range(S)]
    d = objek('darah0', V, F, m); d.hide_render = True; out = []
    for i in range(96): o = bpy.data.objects.new('darah', d.data); sc.collection.objects.link(o); out.append((o, i * 20 / 96 + R.uniform(-.06, .06), R.uniform(0, 2 * pi), R.uniform(.05, .3), R.uniform(.9, 1.35), Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1))).normalized(), R.uniform(0, 6)))
    return out

def rambut():
    zs = [-6.7 + i * .15 for i in range(80)]; hitam = bahan('rambut', 0x2a1a16, .32, 0, lapis=.7, bump=.5, bs=20); mrh = bahan('selubung', 0xd98088, .35, .6, skala=.2, lapis=.3, variasi=.1, vs=6, bump=.3, bs=9); mr2 = bahan('selubung2', 0xf0b8a8, .35, .6, skala=.2, lapis=.3, bump=.3, bs=9)
    P = lambda z, y: (FOL(z)[0], y, z); bul = lambda z: .24 * exp(-((z + 6.35) / .42) ** 2)
    tabung('batang', [[(P(z, -.2), (.15 + bul(z)) * (1 if z < 2.5 else max(.05, 1 - (z - 2.5) / 3)) * (1 if z > -6.6 else .6)) for z in zs]], hitam, 8)
    dlm = [z for z in zs if z < -.22]; tabung('sarung', [[(P(z, .16), .46 + bul(z) * 1.1) for z in dlm]], mrh, 10); tabung('sarung2', [[(P(z, .02), .33 + bul(z) * 1.05) for z in dlm]], mr2, 10)
    # kelenjar minyak kecil di samping folikel
    m = bahan('kelenjar', 0xf0c070, .25, .6, (1, .6, .2), .2, .6, bump=.15, bs=6)
    for a, b, r in ((-.75, -3.3, .3), (-1.05, -3.6, .32), (-.72, -3.85, .3), (-1.2, -3.2, .24), (-1.0, -4.0, .24), (-.52, -3.02, .16), (.72, -3.2, .26), (.9, -3.5, .28), (.68, -3.7, .22)): bola(m, (FOL(b)[0] + a, -.05, b), r)
    for x, y, t in ((-3.6, 3.2, 3.), (-6, 5, 3.4), (.2, 5.5, 3.2), (5.2, 3.4, 3.)): tabung('halus', [[((x + q * q * .5, y, atas(x, y) - .1 + q * t), .05 * (1 - q) + .006) for q in [i / 16 for i in range(17)]]], hitam, 4)

# ---- HA dan air
PUSAT = Vector((-1.5, -3.6, -7.4)); NM = 11
def benda():
    B = {}; m1 = bahan('ha1', 0x8a70f4, .2, .5, (.5, .4, 1), .2, 1., pancar=0x7a60f0, kuat=.18); m2 = bahan('ha2', 0xf87cb4, .2, .5, lapis=1., skala=.2, pancar=0xf870a8, kuat=.15); m3 = bahan('ikat', 0xdcd0ff, .25, .2, lapis=.6); m4 = bahan('o', 0xff6a48, .2, lapis=1.); m5 = bahan('n', 0x4cd8b0, .2, lapis=1.)
    B['manik'] = [bola(m2 if j % 2 else m1, seg=40) for j in range(NM)]; B['sat'] = [bola(m4 if j % 2 else m5, seg=20) for j in range(NM * 2)]
    import bmesh; b = bmesh.new(); bmesh.ops.create_cone(b, segments=16, radius1=.045, radius2=.045, depth=1, cap_ends=False); me = bpy.data.meshes.new('ikat'); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.materials.append(m3); B['ikat'] = []
    for j in range(NM - 1): o = bpy.data.objects.new('ikat', me); sc.collection.objects.link(o); B['ikat'].append(o)
    air = tetesan('air', 0xc4ecff, 0x1484e4, .1); B['air'] = [bola(air, seg=32) for _ in range(86)]
    gel = kaca('gel', 0x8cd4ff, 0x3ca8ff, .0, .5, .04, .3); o = bola(gel, seg=64); t = bpy.data.textures.new('gel', 'CLOUDS'); t.noise_scale = 1.1; d = o.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = .16; d.texture_coords = 'GLOBAL'; B['gel'] = o; gel.surface_render_method = 'DITHERED'
    embun = kaca('embun', 0xf4fbff, 0xffffff, .06, .7, .02, .18); r2 = Random(3)
    B['embun'] = [(x := r2.uniform(-4.5, 4.5), y := .2 + r2.random() * 4, bola(embun, (x, y, atas(x, y) + .02), (k := r2.uniform(.07, .24), k, k * .8), 32)) for _ in range(34) if True]
    km = bahan('kuman', 0x7cc850, .3, .4, lapis=.6, skala=.1); V = bpy.data.objects; B['kuman'] = []
    for i in range(9):
        inti = bola(km, seg=28); duri = []
        for k in range(16): z = 1 - 2 * (k + .5) / 16; a = k * 2.399; v = Vector((sqrt(1 - z * z) * cos(a), sqrt(1 - z * z) * sin(a), z)); s = bola(km, v * 1.2, .17, 14); s.parent = inti; duri.append(s)
        B['kuman'].append(inti)
    debu = bahan('debu', 0xffe8d0, .5, pancar=0xffd8b8, kuat=2.); B['debu'] = [(bola(debu, r=R.uniform(.008, .022), seg=8), Vector((R.uniform(-5, 5), R.uniform(-4.5, -.9), R.uniform(-10, 4))), R.uniform(0, 9)) for _ in range(90)]
    return B
def manik(j, t, bk): f = j * .82 + t * 1.25; return PUSAT + Vector(((j - 5) * .3 * bk, sin(f) * .25 * bk, cos(f) * .25 * bk + .1 * sin(j * .5 + t) + (j - 5) * .06))
taruh = lambda o, p, r: (setattr(o, 'location', p), setattr(o, 'scale', (r, r, r) if isinstance(r, (int, float)) else r), setattr(o, 'hide_render', (r if isinstance(r, (int, float)) else r[0]) < .003))

# ---- waktu (detik)
T_EPI, T_DER, T_HA, T_AIR, T_AKHIR, DUR = 4.0, 8.0, 12.0, 15.2, 20.0, 23.0
KAM = [ # t, posisi kamera, titik lihat, bukaan lensa
    (0, (-5.2, -19.5, 4.6), (.1, 0, -2.3)), (3.2, (-2.6, -16.5, 3.2), (.0, 0, -2.2)), (4.7, (-1.2, -6.4, 1.15), (-.7, 0, -.55)), (7.6, (.1, -5.9, .5), (-.1, 0, -.95)),
    (9.0, (-.9, -5.6, -4.3), (-.3, 0, -5.0)), (11.6, (.9, -6.4, -4.7), (.35, 0, -5.1)), (12.8, (-1.3, -10.8, -7.1), (-1.5, -3.6, -7.35)), (15.2, (-2.5, -10.9, -7.0), (-1.5, -3.6, -7.35)), (19.0, (-.4, -11.7, -6.8), (-1.5, -3.6, -7.35)), (20.4, (-2.4, -17.5, 1.2), (0, 0, -2.6)), (23, (-1.0, -18.8, 2.6), (0, 0, -2.0))]
def jalur0(t): # Hermite (kemiringan nol di titik henti dihindari supaya kamera terus bergerak)
    n = len(KAM); i = 0
    while i < n - 2 and t > KAM[i + 1][0]: i += 1
    def nilai(k):
        P = lambda a: Vector(KAM[a][k]); m = lambda a: (P(min(n - 1, a + 1)) - P(max(0, a - 1))) / (KAM[min(n - 1, a + 1)][0] - KAM[max(0, a - 1)][0]); h = KAM[i + 1][0] - KAM[i][0]; q = jepit((t - KAM[i][0]) / h); a, b = P(i), P(i + 1); d = (b - a) / h
        ma, mb = m(i), m(i + 1)
        for c in range(3): # tidak melewati titik kunci
            if d[c] == 0: ma[c] = mb[c] = 0
            else: ma[c] = d[c] * jepit(ma[c] / d[c], 0, 2.5); mb[c] = d[c] * jepit(mb[c] / d[c], 0, 2.5)
        return a * (2 * q**3 - 3 * q**2 + 1) + ma * h * (q**3 - 2 * q**2 + q) + b * (-2 * q**3 + 3 * q**2) + mb * h * (q**3 - q**2)
    return nilai(1), nilai(2)
LEMBUT = 7 / 24 # kecepatan kamera berubah bertahap 7 gambar sebelum dan sesudah titik kunci ini
def jalur(t):
    for k in (q[0] for q in KAM[1:-1]):
        if abs(t - k) < LEMBUT:
            a, b, e, h = k - LEMBUT, k + LEMBUT, 1e-3, 2 * LEMBUT; q = (t - a) / h; A, B, A0, B1 = jalur0(a), jalur0(b), jalur0(a - e), jalur0(b + e)
            return tuple(A[j] * (2 * q**3 - 3 * q**2 + 1) + (A[j] - A0[j]) / e * h * (q**3 - 2 * q**2 + q) + B[j] * (3 * q**2 - 2 * q**3) + (B1[j] - B[j]) / e * h * (q**3 - q**2) for j in (0, 1))
    return jalur0(t)

def panggung():
    c = bpy.data.cameras.new('k'); c.lens = 50; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.dof.use_dof = True; o = bpy.data.objects.new('k', c); sc.collection.objects.link(o); sc.camera = o
    def lampu(jenis, p, ke, w, e, uk=6): l = bpy.data.lights.new('l', jenis); l.energy = e; l.color = warna(w)[:3]; (setattr(l, 'size', uk) if jenis == 'AREA' else None); q = bpy.data.objects.new('l', l); q.location = p; q.rotation_euler = (Vector(ke) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(q); return q
    lampu('AREA', (-9, -11, 9), (0, 0, -2), 0xfff0dc, 2600, 4); lampu('AREA', (9, -9, 1), (0, 0, -5), 0xffd0d8, 900, 6); lampu('AREA', (-4, -13, -9), (0, 0, -6), 0xd0dcff, 950, 7); lampu('AREA', (3, 11, 8), (0, 1, 0), 0xffd8a8, 2400, 5)
    w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; n, l = w.node_tree.nodes, w.node_tree.links; bg = n['Background']; bg.inputs['Strength'].default_value = .72
    tc = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); r = n.new('ShaderNodeValToRGB'); mp = n.new('ShaderNodeMapRange'); mp.inputs['From Min'].default_value = -.35; mp.inputs['From Max'].default_value = .5; l.new(tc.outputs['Generated'], sp.inputs[0]); l.new(sp.outputs['Z'], mp.inputs['Value']); l.new(mp.outputs[0], r.inputs[0]); l.new(r.outputs[0], bg.inputs[0])
    e = r.color_ramp.elements; e[0].position = 0; e[0].color = warna(0xf6d4c4); e[1].position = 1; e[1].color = warna(0x3f74bc); k = e.new(.36); k.color = warna(0xffe2d2); k = e.new(.55); k.color = warna(0x86b4ea)
    sc.render.engine = 'BLENDER_EEVEE'; v = sc.eevee
    for a, b in dict(taa_render_samples=int(os.environ.get('SAMPEL', 24)), use_raytracing=os.environ.get('RT', '1') == '1', use_shadows=True, shadow_ray_count=1, shadow_step_count=6, use_fast_gi=True, fast_gi_distance=3.).items():
        try: setattr(v, a, b)
        except Exception as x: print('lewati', a)
    sc.view_settings.view_transform = 'Khronos PBR Neutral'
    sc.view_settings.exposure = .08
    sc.render.resolution_x, sc.render.resolution_y = 1080, 1920; sc.render.resolution_percentage = int(SKALA * 100); sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 96
    return o

def atur(t):
    sc.eevee.taa_render_samples = int(int(os.environ.get('SAMPEL', 20)) * (1.5 if t > T_AIR else 1))
    p, q = jalur(t); KM.location = p; KM.rotation_euler = (q - p).to_track_quat('-Z', 'Y').to_euler(); c = KM.data; j = (q - p).length; dekat = ss(16, 7, j); c.dof.focus_distance = (p - q).length - .35 * dekat; c.dof.aperture_fstop = exp(mix(1.4, mix(-.2, -2.0, ss(T_HA, T_HA + 1, t) * ss(T_AKHIR + .4, T_AKHIR - .8, t)), dekat))
    for o, x0, f, r, s, ax, w in DARAH:
        x = -10 + (x0 + t * 1.7 + .25 * sin(t * .8 + w)) % 20; a = ALUR(x); o.location = a + Vector((0, -.06 + r * .8 * sin(f), r * 1.05 * cos(f) + .04 * sin(t * 3 + w))); k = .2 * s; o.scale = (k, k, k); o.rotation_euler = Matrix.Rotation(w + t * 1.6 * s, 3, ax).to_euler()
    ny = exp(-((t * 1.2) % 1) * 5); DINDING.scale = (1, 1 + .02 * ny, 1)
    # kuman jatuh dan memantul dari permukaan
    for i, o in enumerate(B['kuman']):
        u = t - (3.7 + i * .42); X = -1.9 + (i * 1.37) % 3.7; Y = -.3 + (i * .61) % 1.; r = .13 + .05 * (i % 3) / 2; dasar = atas(X, Y) + r * 1.2
        if u < 0 or u > 2.1: taruh(o, (0, 30, 0), 0); [setattr(d, 'hide_render', True) for d in o.children]; continue
        if u < .8: z = dasar + 3.4 * (1 - (u / .8) ** 1.8); x = X - .3 * (1 - u / .8)
        else: v = u - .8; z = dasar + 3.6 * v - 1.5 * v * v; x = X + (.9 if i % 2 else -.9) * v
        pj = 1 - .25 * exp(-abs(u - .8) * 14); taruh(o, (x, Y, z), (r / sqrt(pj), r / sqrt(pj), r * pj)); o.rotation_euler = (u * 2 + i, u * 1.4, i); [setattr(d, 'hide_render', False) for d in o.children]
    # rantai HA tersusun, lalu air menempel
    air = t - T_AIR; bk = 1 + .1 * ss(0, 3, air); P = []
    for j in range(NM):
        d = abs(j - 5) * .22 + (.1 if j > 5 else 0); q = jepit((t - T_HA + .2 - d) / 1.1); e = 1 - (1 - q) ** 3; a = j * 2.2 + (1 - e) * 3; J = (1 - e) * 5; m = manik(j, t, bk) + Vector((cos(a) * J, -.4 * J * (j % 3 - 1) * .5, sin(a) * J)); s = (.155 if j % 2 else .205) * (1 + .3 * exp(-max(0, t - T_HA + .2 - d - 1.1) * 8) * (q >= 1)) * ss(0, .15, q); P.append((m, q)); taruh(B['manik'][j], m, s)
        for k in (0, 1): f = t * 1.25 + j * .82 + k * pi + .9; taruh(B['sat'][j * 2 + k], m + Vector((.08 * cos(f * 2), sin(f) * .26, cos(f) * .26)) * (1 if j % 2 == 0 else .82), .055 * ss(.2, .6, q))
    for j, o in enumerate(B['ikat']):
        (a, qa), (b, qb) = P[j], P[j + 1]; s = ss(.93, 1, min(qa, qb)); v = b - a; o.location = (a + b) / 2; o.scale = (s, s, v.length); o.hide_render = s < .01; o.rotation_euler = v.to_track_quat('Z', 'Y').to_euler()
    masuk = 0
    for i, o in enumerate(B['air']):
        j = (i * 5) % NM; lr = i // NM; a = lr * 2.399 + j * 1.9 + t * .5; w = (air - i * .034) / .95
        if w <= 0: taruh(o, (0, 30, 0), 0); continue
        q = min(1, w); e = q * q * (3 - 2 * q); jr = (.36 + (.2 if lr > 3 else 0) + hash01(i) * .1) * (1 + .22 * sin((w - 1) * 8) * exp(-(w - 1) * 3) if w > 1 else 1); s2 = i * 1.93 + (1 - e) * 1.6; J = (1 - e) * 5.5; r = .07 + hash01(i + 50) * .06; masuk += q >= 1
        taruh(o, manik(j, t, bk) + Vector((cos(s2) * J + .1 * sin(a * 3), sin(a) * jr - (1 - e) * 1.2, cos(a) * jr + sin(s2) * J)), r * (1.25 - .25 * e))
    for q in B['gel'].active_material.node_tree.nodes:
        if q.type == 'MAP_RANGE': q.inputs['To Max'].default_value = .5 * ss(T_AIR + 1.2, T_AIR + 2.3, t) # gel muncul perlahan
    g = ss(.12, 1, masuk / 86); taruh(B['gel'], PUSAT, (1.95 * bk * (.86 + .14 * g), .62 + .3 * g, .6 + .36 * g) if g > 0 else 0); B['gel'].rotation_euler = (0, -.14, 0)
    for o, p, f in B['debu']: o.location = p + Vector((.3 * sin(t * .5 + f), .1 * cos(t * .4 + f), (t * .12 + f) % 1.2))
    if os.environ.get('TANPA_HA'): # penutup untuk cerita selain hyaluronic acid
        for o in (*B['manik'], *B['sat'], *B['ikat'], *B['air'], B['gel']): o.hide_render = True
hash01 = lambda n: (sin(n * 127.1 + 11.7) * 43758.5453) % 1
TANDA = {'EPIDERMIS': (-1.55, -.3, -1.3), 'DERMIS': (-.75, -.3, -3.1), 'FOLIKEL': (*FOL(-4.6)[:1], -.3, -4.6), 'LEMAK': (-.6, -.5, -10.2), 'LAPISAN': (-.1, -.12, atas(-.1) - .2), 'BASAL': (.3, -.3, batas(.3) + .2), 'DARAH': (.2, -.95, -4.9), 'KOLAGEN': (.1, -.05, -6.2), 'HA': (-1.5, -3.6, -7.4)}

w0 = time.time(); epidermis(); dermis(); DARAH = pembuluh(); rambut(); B = benda(); KM = panggung(); print('bangun', round(time.time() - w0, 1)); os.makedirs(KELUAR, exist_ok=True)
if ':' in BAGIAN: a, b, *l = map(int, BAGIAN.split(':')); daftar = range(a, b, l[0] if l else 1)
else: daftar = [round(float(x) * FPS) for x in BAGIAN.split(',')]
for f in daftar:
    nama = f'{KELUAR}/f{f:04d}'
    if ':' in BAGIAN and os.path.exists(nama + '.json'): continue # lanjutkan yang belum selesai
    if os.environ.get('TITIK'): atur(f / FPS); bpy.context.view_layer.update(); json.dump({k: [round(q, 4) for q in world_to_camera_view(sc, KM, Vector(v))] for k, v in TANDA.items()}, open(nama + '.json', 'w')); continue # hanya letak label
    w0 = time.time(); atur(f / FPS); sc.render.filepath = nama + '.jpg'; bpy.ops.render.render(write_still=True); bpy.context.view_layer.update()
    json.dump({k: [round(q, 4) for q in world_to_camera_view(sc, KM, Vector(v))] for k, v in TANDA.items()}, open(nama + '.json', 'w')); print('frame', f, round(time.time() - w0, 1), flush=True)
