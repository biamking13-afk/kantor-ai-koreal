# Adegan luar: spuit, bantalan kulit, wheal. Waktu = waktu video (0-9.3 dan 16.9-24).
# blender -b --factory-startup --python luar3d.py -- KELUARAN skala fps daftar|awal:akhir[:langkah]
import os
SUMBER = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'alat', 'adegan3d', 'sumber', 'kulit3d.py')
kode = open(SUMBER).read().split('\nw0 = time.time(); epidermis()'); assert len(kode) == 2; exec(kode[0])
TH = 12 * pi / 180; F = Vector((0, -cos(TH), -sin(TH))); U = Vector((0, -sin(TH), cos(TH))); K = U.cross(F)
MASUK = Vector((0, -.35, 0)); DALAM = .85; WHEAL = Vector((0, -1.25, 0)); rot = Matrix((F, K, U)).transposed().to_quaternion()

def bantalan():
    A, Bq, H, RR, fil = 5., 6.6, 1.5, 1.1, .38; S = 360
    def tepi(a, kecil): # titik pada persegi bersudut bulat, arah a
        hx, hy, r = A - kecil, Bq - kecil, max(.05, RR - kecil); dx, dy = cos(a), sin(a); lo, hi = 0, 20
        for _ in range(40):
            m = (lo + hi) / 2; qx, qy = abs(dx * m) - hx + r, abs(dy * m) - hy + r; d = hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r
            lo, hi = (m, hi) if d < 0 else (lo, m)
        return dx * lo, dy * lo
    dalam = [tepi(2 * pi * k / S, fil) for k in range(S)]; V, Fc, C = [], [], []; kulit, bintik = warna(0xf3bd98), warna(0xe08a88); titik = [(x, y) for x in (-2.7, 0, 2.7) for y in (-4.2, -1.25, 1.7)]
    def tambah(x, y, z):
        d = min(hypot(x - a, y - b) for a, b in titik); s = ss(.82, .6, d) * .75; V.append((x, y, z)); C.append(tuple(mix(kulit[i], bintik[i], s) for i in range(4)))
    N = 170
    for i in range(1, N + 1):
        for x, y in dalam: q = i / N; tambah(x * q, y * q, .012 * nz(x * q * 1.5, y * q * 1.5))
    for i in range(1, 9):
        a = i / 8 * pi / 2
        for k in range(S): x, y = tepi(2 * pi * k / S, fil * (1 - sin(a))); tambah(x, y, -fil * (1 - cos(a)))
    for k in range(S): x, y = tepi(2 * pi * k / S, 0); tambah(x, y, -H)
    baris = len(V) // S
    for i in range(baris - 1):
        for k in range(S): b = (k + 1) % S; Fc.append((i * S + k, (i + 1) * S + k, (i + 1) * S + b, i * S + b))
    Fc.append(tuple(range(S)))
    o = objek('bantal', V, Fc, bahan('bantal', kasar=.38, sss=.7, skala=.4, lapis=.25, atribut=True, variasi=.05, vs=1.5, bump=.12, bs=14), w=C)
    o.shape_key_add(name='dasar', from_mix=False); k = o.shape_key_add(name='wheal', from_mix=False)
    for d in k.data:
        r = hypot(d.co[0] - WHEAL.x, d.co[1] - WHEAL.y)
        if d.co[2] > -.2 and r < 1.6: d.co = (d.co[0], d.co[1], d.co[2] + .42 * (max(0, 1 - (r / .95) ** 2.4) ** .9 * .85 + .15 * exp(-(r / .8) ** 2)))
    c = o.shape_key_add(name='lekuk', from_mix=False) # kulit sedikit tertekan di titik masuk
    for d in c.data:
        r = hypot(d.co[0], d.co[1] - MASUK.y)
        if d.co[2] > -.2 and r < 1.2: d.co = (d.co[0], d.co[1], d.co[2] - .07 * exp(-(r / .3) ** 2))
    return k, c
def spuit():
    induk = bpy.data.objects.new('spuit', None); sc.collection.objects.link(induk); induk.rotation_mode = 'QUATERNION'; induk.rotation_quaternion = rot
    baja = bahan('baja', 0xc9d2dc, .2, lapis=.5); baja.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = .85; lubang = bahan('lubang', 0x20262e, .5)
    S, r1, r2, L = 48, .062, .038, .34; uj = lambda a: -(1 + sin(a)) / 2 * L; V, Fc = [], []
    for r, s in ((r1, lambda a: -2.7), (r1, uj), (r2, uj), (r2, lambda a: -1.4)):
        for k in range(S): a = 2 * pi * k / S; V.append((s(a), r * cos(a), r * sin(a)))
    for i in range(3):
        for k in range(S): b = (k + 1) % S; Fc.append((i * S + k, i * S + b, (i + 1) * S + b, (i + 1) * S + k))
    n = objek('jarum', V, Fc, baja); n.data.materials.append(lubang)
    for p in n.data.polygons[2 * S:]: p.material_index = 1
    for p in n.data.polygons[S:2 * S]: p.use_smooth = False
    T = lambda nama, pts, m, res=12: tabung(nama, [[((x, 0, 0), r) for x, r in pts]], m, res)
    oranye = bahan('hub', 0xff8a3c, .25, .4, skala=.1, lapis=.8); bening = kaca('bening', 0xf2f8ff, 0xffffff, .1, .75, .05, .12); karet = bahan('karet', 0x23272e, .45, lapis=.3); putih = bahan('putih', 0xeef2f6, .35, .2, lapis=.5); biru = tetesan('isi', 0xcdeeff, 0x6cc4f4, .05)
    bag = [n, T('hub', [(-4.1, .3), (-3.5, .28), (-3.4, .22), (-2.75, .17), (-2.62, .1), (-2.5, .07)], oranye), T('leher', [(-4.6, .36), (-4.05, .36)], putih), T('tabung', [(-10.6, .46), (-4.75, .46), (-4.55, .34)], bening, 16), T('sayap', [(-10.75, .8), (-10.6, .8)], putih)]
    for i in range(9): # garis ukur di sisi atas
        x = -5.2 - i * .5; lebar = .9 if i % 2 == 0 else .5; bag.append(tabung('garis', [[((x, .468 * sin(a), .468 * cos(a)), .012) for a in [mix(-lebar, lebar, j / 12) for j in range(13)]]], karet, 2))
    pl = bpy.data.objects.new('plunger', None); sc.collection.objects.link(pl); pl.parent = induk
    for o in (T('karet', [(-7.7, .43), (-7.3, .43), (-7.1, .2)], karet), T('batang', [(-13.2, .2), (-7.7, .2)], putih), T('tekan', [(-13.35, .62), (-13.2, .62)], putih)): o.parent = pl
    cair = T('cair', [(0, .42), (1, .42)], biru); cair.parent = induk; bag.append(cair)
    for o in bag: o.parent = induk
    return induk, pl, cair
def lantai():
    objek('meja', [(-60, -60, -1.5), (60, -60, -1.5), (60, 60, -1.5), (-60, 60, -1.5)], [(0, 1, 2, 3)], bahan('meja', 0xb9d4ee, .55, lapis=.15), halus=False)
KAM = [(0, (1.6, -13.8, 14.5), (0, 1.6, .2)), (2.4, (1.0, -12.2, 12.6), (0, 1.5, .3)), (3.8, (.9, -3.3, 3.0), (0, .55, .3)), (5.4, (1.3, -3.0, 2.5), (0, .55, .3)), (6.9, (9.6, -2.6, 1.5), (0, .5, .35)), (9.4, (9.0, -3.2, 1.7), (0, .1, .2)),
       (16.8, (3.4, -8.6, 5.2), (0, -.2, .1)), (19.4, (2.6, -7.8, 4.4), (0, -.7, .1)), (21.5, (.8, -11.5, 9.6), (0, -.2, .1)), (24, (0, -13.4, 13.2), (0, 0, 0))]
def atur(t):
    p, q = jalur(t); KM.location = p; KM.rotation_euler = (q - p).to_track_quat('-Z', 'Y').to_euler(); c = KM.data; c.dof.focus_distance = (q - p).length; c.dof.aperture_fstop = mix(2.8, 5, ss(4, 15, (q - p).length))
    if t < 12: maju = mix(-1.35, 0, ss(5.6, 7.2, t)) + DALAM * ss(7.4, 9.2, t); angkat = .16 * (1 - ss(5.6, 7.1, t)) + .05 * sin(t * 1.6) * (1 - ss(5, 6, t)); isi = 0; dalam = ss(7.2, 7.7, t)
    else: k = ss(19.5, 21.2, t); maju = DALAM - 9.5 * k; angkat = .5 * ss(20, 21.2, t); isi = .55 + .45 * ss(16.9, 19, t); dalam = 1 - ss(19.6, 20, t)
    SP.location = MASUK + F * maju + Vector((0, 0, angkat)); g = 2.1 * isi; PL.location = (g, 0, 0); a, b = -7.15 + g, -4.7; CAIR.location = (a, 0, 0); CAIR.scale = (max(.01, b - a), 1, 1)
    WH.value = isi if t > 12 else 0; LK.value = dalam
w0 = time.time(); bg_ = lantai(); WH, LK = bantalan(); SP, PL, CAIR = spuit(); KM = panggung()
l = bpy.data.lights.new('atas', 'AREA'); l.energy = 700; l.size = 7; o = bpy.data.objects.new('atas', l); o.location = (-5, 3, 11); o.rotation_euler = (Vector((0, 0, 0)) - o.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
print('bangun', round(time.time() - w0, 1)); os.makedirs(KELUAR, exist_ok=True)
if ':' in BAGIAN: a, b, *l = map(int, BAGIAN.split(':')); daftar = range(a, b, l[0] if l else 1)
else: daftar = [round(float(x) * FPS) for x in BAGIAN.split(',')]
for f in daftar:
    nama = f'{KELUAR}/f{f:04d}'
    if ':' in BAGIAN and os.path.exists(nama + '.json'): continue
    w0 = time.time(); atur(f / FPS); bpy.context.view_layer.update(); sc.render.filepath = nama + '.jpg'; bpy.ops.render.render(write_still=True)
    T = {'UJUNG': SP.location - F * .15 + U * .05, 'MASUK': MASUK, 'WHEAL': WHEAL + Vector((0, 0, .4))}
    json.dump({k: [round(q, 4) for q in world_to_camera_view(sc, KM, Vector(v))] for k, v in T.items()}, open(nama + '.json', 'w')); print('frame', f, round(time.time() - w0, 1), flush=True)
