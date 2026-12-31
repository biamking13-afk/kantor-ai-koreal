# Simulasi injeksi intradermal 3D. Memakai bentuk kulit dari alat/adegan3d/sumber/kulit3d.py (hanya dibaca).
# blender -b --factory-startup --python injeksi3d.py -- KELUARAN skala fps daftar|awal:akhir[:langkah]
import os
SUMBER = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'alat', 'adegan3d', 'sumber', 'kulit3d.py')
kode = open(SUMBER).read().split('\nw0 = time.time(); epidermis()')
assert len(kode) == 2, 'kulit3d.py berubah, titik potong tidak ditemukan'
exec(kode[0])
# epidermis dibuat lebih tipis supaya jarum 15 derajat sampai ke dermis atas dalam satu gambar
batas = lambda x: -1.35 + .28 * sin(x * 1.5 + .4) + .1 * sin(x * 3.1 + 1.) + .08 * nz(x * .8, 7.)

SUDUT = 15 * pi / 180
ARAH = Vector((cos(SUDUT), 0, -sin(SUDUT))); UJUNG = Vector((.4, -.32, -1.95)); DEPO = Vector((.75, -.3, -1.9))
T_MASUK, T_SAMPAI, T_ISI, T_PENUH, T_TARIK, T_LEPAS, T_SEBAR, DUR = 3.6, 7.4, 8.2, 12.4, 13.2, 15.2, 14.6, 20.0

def jarum():
    baja = bahan('baja', 0xc9d2dc, .2, lapis=.5); baja.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = .85
    lubang = bahan('lubang', 0x27303a, .5); S, r1, r2, L = 48, .15, .095, .8
    s_ujung = lambda a: -(1 + sin(a)) / 2 * L # sisi bawah paling depan = lubang menghadap ke atas
    V, F = [], []
    for r, s in ((r1, lambda a: -13.), (r1, s_ujung), (r2, s_ujung), (r2, lambda a: -3.)):
        for k in range(S): a = 2 * pi * k / S; V.append((s(a), r * cos(a), r * sin(a)))
    for i in range(3):
        for k in range(S): b = (k + 1) % S; F.append((i * S + k, i * S + b, (i + 1) * S + b, (i + 1) * S + k))
    o = objek('jarum', V, F, baja); o.data.materials.append(lubang)
    for p in o.data.polygons[2 * S:]: p.material_index = 1
    for p in o.data.polygons[S:2 * S]: p.use_smooth = False
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Matrix.Rotation(SUDUT, 3, 'Y').to_quaternion()
    pangkal = tabung('pangkal', [[((-13.9, 0, 0), .42), ((-13, 0, 0), .34), ((-12.6, 0, 0), .2)]], bahan('pangkal', 0x3f8fd8, .3, .3, lapis=.6), 10)
    tab = tabung('tabung', [[((-20, 0, 0), .8), ((-14.2, 0, 0), .8), ((-13.8, 0, 0), .45)]], kaca('tabung', 0xe8f4ff, 0xffffff, .12, .8), 12)
    for q in (pangkal, tab): q.parent = o
    return o

def geser(p): # jaringan terdorong oleh cairan: ke atas di atas depo, sedikit ke bawah di bawahnya
    G = exp(-((p[0] - DEPO.x) / 1.2) ** 2 - (max(0, p[1]) / 1.7) ** 2); h = (p[2] - DEPO.z) / .45; a = (exp(h) - exp(-h)) / (exp(h) + exp(-h)) if abs(h) < 20 else (1 if h > 0 else -1)
    return G * (.8 * a if a > 0 else .5 * a * exp(-((p[2] - DEPO.z) / 1.3) ** 2))
def siapkan_benjolan():
    kunci = []
    for o in bpy.data.objects:
        if o.name.split('.')[0].rstrip('0123456789') not in ('sel', 'permukaan', 'tanduk', 'membran', 'kolagen', 'elastin'): continue
        o.shape_key_add(name='dasar', from_mix=False); k = o.shape_key_add(name='benjol', from_mix=False)
        for d in k.data:
            c = d.co; z = geser(c)
            if abs(z) > 1e-4: d.co = (c[0], c[1], c[2] + z)
        kunci.append(k)
    inti = [(o, o.location.copy(), geser(o.location)) for o in bpy.data.objects if o.type == 'MESH' and o.data.name == 'bola-inti']
    return kunci, [i for i in inti if abs(i[2]) > 1e-3]

def cairan():
    air = tetesan('cairan', 0xc4ecff, 0x1c8ae6, .12); r = Random(11); T = []
    for i in range(110):
        while True:
            v = Vector((r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(-1, 1)))
            if v.length < 1: break
        T.append((bola(air, (0, 30, 0), .01, 24), v, T_ISI + (T_PENUH - T_ISI - .5) * (i / 110), r.uniform(.05, .115), r.uniform(0, 6)))
    m = kaca('genangan', 0x8cd4ff, 0x3ca8ff, .3, .85, .04, .3); g = bola(m, (0, 30, 0), .01, 64); t = bpy.data.textures.new('gen', 'CLOUDS'); t.noise_scale = .8; d = g.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = .14; d.texture_coords = 'GLOBAL'
    return T, g

KAM = [(0, (-1.8, -23.5, 5.2), (-3.4, 0, -1.6)), (3.0, (-2.2, -20.5, 4.0), (-3.5, 0, -1.2)), (5.2, (-2.6, -13.5, 2.0), (-2.6, 0, -1.1)), (7.6, (.2, -9.2, .6), (.5, 0, -1.65)),
       (10, (1.6, -8.6, .3), (1.0, 0, -1.55)), (12.8, (.2, -10.2, 1.5), (.9, 0, -1.4)), (15.4, (-.8, -13.5, 2.4), (.2, 0, -1.7)), (17.6, (.6, -15.5, 2.0), (.3, 0, -2.4)), (20, (-.6, -18.5, 3.0), (0, 0, -2.6))]

def atur(t):
    p, q = jalur(t); KM.location = p; KM.rotation_euler = (q - p).to_track_quat('-Z', 'Y').to_euler(); c = KM.data; c.dof.focus_distance = (q - p).length - .3; c.dof.aperture_fstop = mix(1.6, 4, ss(8, 18, (q - p).length))
    masuk = ss(T_MASUK, T_SAMPAI, t); mundur = 8.9 * (1 - masuk) + 2.2 * (1 - ss(0, 2.6, t)) + 11 * ss(T_TARIK, T_LEPAS, t); JR.location = UJUNG - ARAH * mundur
    isi = ss(T_ISI, T_PENUH, t); sebar = ss(T_SEBAR, 19.5, t); b = isi * (1 - .6 * sebar)
    for k in KUNCI: k.value = b
    for o, l, z in INTI: o.location = l + Vector((0, 0, z * b))
    lub = UJUNG + ARAH * -.4 + Vector((0, 0, .06)); T, g = AIR
    for o, v, t0, r, f in T:
        u = (t - t0) / .8
        if u <= 0: taruh(o, (0, 30, 0), 0); continue
        e = 1 - (1 - min(1, u)) ** 3; R1 = Vector((1.25, .16, .55)) * (.45 + .55 * isi); R1 = Vector((R1.x * (1 + .95 * sebar), R1.y, R1.z * (1 + .9 * sebar))); tuju = DEPO + Vector((v.x * R1.x, v.y * R1.y - .06, v.z * R1.z + .06 * sin(t * 1.3 + f)))
        taruh(o, lub.lerp(tuju, e), r * (.4 + .6 * e) * (1 - .35 * sebar))
    k = ss(T_ISI + .2, T_PENUH, t) ** .5 * (1 - ss(T_SEBAR, 17.6, t)); taruh(g, DEPO + Vector((0, .02, 0)), (1.35 * k, .3 * k, .66 * k) if k > .01 else 0)
    for o, x0, f, r, s, ax, w in DARAH:
        x = -10 + (x0 + t * 1.7 + .25 * sin(t * .8 + w)) % 20; o.location = ALUR(x) + Vector((0, -.06 + r * .8 * sin(f), r * 1.05 * cos(f) + .04 * sin(t * 3 + w))); k = .2 * s; o.scale = (k, k, k); o.rotation_euler = Matrix.Rotation(w + t * 1.6 * s, 3, ax).to_euler()
TANDA = {'JARUM': None, 'EPIDERMIS': (3.6, -.3, -.75), 'DERMIS': (-1.2, -.3, -3.2), 'CAIRAN': tuple(DEPO), 'BENJOL': (1.35, -.1, .75), 'LEMAK': (-.6, -.5, -10.2), 'MASUK': (-6.6, -.3, .1)}

w0 = time.time(); epidermis(); dermis(); DARAH = pembuluh(); rambut(); JR = jarum(); AIR = cairan(); KUNCI, INTI = siapkan_benjolan(); KM = panggung(); print('bangun', round(time.time() - w0, 1), len(KUNCI), len(INTI)); os.makedirs(KELUAR, exist_ok=True)
if ':' in BAGIAN: a, b, *l = map(int, BAGIAN.split(':')); daftar = range(a, b, l[0] if l else 1)
else: daftar = [round(float(x) * FPS) for x in BAGIAN.split(',')]
for f in daftar:
    nama = f'{KELUAR}/f{f:04d}'
    if ':' in BAGIAN and os.path.exists(nama + '.json'): continue
    w0 = time.time(); atur(f / FPS); TANDA['JARUM'] = tuple(JR.location - ARAH * 1.5); sc.render.filepath = nama + '.jpg'; bpy.ops.render.render(write_still=True); bpy.context.view_layer.update()
    json.dump({k: [round(q, 4) for q in world_to_camera_view(sc, KM, Vector(v))] for k, v in TANDA.items()}, open(nama + '.json', 'w')); print('frame', f, round(time.time() - w0, 1), flush=True)
