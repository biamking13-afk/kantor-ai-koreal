# Adegan luar di wajah: spuit masuk ke pipi, wheal terbentuk. Waktu = waktu video (0-9.4 dan 16.8-24). Satuan meter.
# blender -b --factory-startup --python wajah3d.py -- KELUARAN skala fps daftar|awal:akhir[:langkah]
import sys, os
AR = sys.argv[sys.argv.index('--') + 1:]; SB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'alat', 'adegan3d', 'sumber')
A = {'__name__': 'alat'}; sys.argv = ['x', '--', *AR]; k1 = open(os.path.join(SB, 'kulit3d.py')).read().split('\nw0 = time.time(); epidermis()'); assert len(k1) == 2; exec(k1[0], A)
sys.argv = ['x', '--', os.path.join(SB, 'orang.blend'), *AR]; k2 = open(os.path.join(SB, 'orang3d.py')).read().split("\nif os.environ.get('KROP')"); assert len(k2) == 2; exec(k2[0])
import bmesh
from math import hypot
bahan, kaca, tetesan, tabung, objek, SS, mix = (A[k] for k in ('bahan', 'kaca', 'tetesan', 'tabung', 'objek', 'ss', 'mix'))
B.rotation_euler = (0, 0, 0); P0, N0 = tembak((.043, -1, 1.494), (0, 1, 0)); N0 = N0.normalized()
T0_ = Vector((-.30, 0, 1)); T0_ = (T0_ - N0 * T0_.dot(N0)).normalized(); TH = 12 * pi / 180; SK = .0065
F_ = T0_ * cos(TH) - N0 * sin(TH); U_ = T0_ * sin(TH) + N0 * cos(TH); K_ = U_.cross(F_); DALAM = .85 * SK; PW = P0 + T0_ * DALAM * 1.05; samp = N0.cross(T0_).normalized()
if samp.x > 0: samp = -samp # arah ke tengah wajah

def rapatkan(): # tambah titik di sekitar pipi lalu buat benjolan
    b = bmesh.new(); b.from_mesh(me); b.verts.ensure_lookup_table()
    for r, cut in ((.018, 3), (.0100, 2)):
        fs = [f for f in b.faces if (f.calc_center_median() - PW).length < r]; es = list({e for f in fs for e in f.edges}); bmesh.ops.subdivide_edges(b, edges=es, cuts=cut, use_grid_fill=True)
        vs = [v for v in b.verts if (v.co - PW).length < r * .97]
        for _ in range(14): bmesh.ops.smooth_vert(b, verts=vs, factor=.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    bmesh.ops.triangulate(b, faces=[f for f in b.faces if len(f.verts) > 4]); b.normal_update(); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.update()
    B.shape_key_add(name='dasar', from_mix=False); w = B.shape_key_add(name='wheal', from_mix=False); c = B.shape_key_add(name='lekuk', from_mix=False); n = 0
    for i, v in enumerate(me.vertices):
        d = v.co - PW; r = (d - N0 * d.dot(N0)).length
        if d.length < .02 and r < .009: w.data[i].co = v.co + N0 * .0023 * (max(0, 1 - (r / .0050) ** 2.4) ** .95 * .8 + .2 * exp(-(r / .0040) ** 2)); n += 1
        d = v.co - P0; r = (d - N0 * d.dot(N0)).length
        if d.length < .02 and r < .008: c.data[i].co = v.co - N0 * .00045 * exp(-(r / .0022) ** 2)
    print('titik wheal', n); return w, c
def spuit():
    induk = bpy.data.objects.new('spuit', None); sc.collection.objects.link(induk); induk.rotation_mode = 'QUATERNION'; induk.rotation_quaternion = Matrix((F_, K_, U_)).transposed().to_quaternion(); induk.scale = (SK,) * 3
    baja = bahan('baja', 0xc9d2dc, .22, lapis=.5); baja.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = .8; lubang = bahan('lubang', 0x20262e, .5)
    S, r1, r2, L = 48, .062, .038, .34; uj = lambda a: -(1 + sin(a)) / 2 * L; V, Fc = [], []
    for r, s in ((r1, lambda a: -2.7), (r1, uj), (r2, uj), (r2, lambda a: -1.4)):
        for k in range(S): a = 2 * pi * k / S; V.append((s(a), r * cos(a), r * sin(a)))
    for i in range(3):
        for k in range(S): b = (k + 1) % S; Fc.append((i * S + k, i * S + b, (i + 1) * S + b, (i + 1) * S + k))
    n = objek('jarum', V, Fc, baja); n.data.materials.append(lubang)
    for p in n.data.polygons[2 * S:]: p.material_index = 1
    for p in n.data.polygons[S:2 * S]: p.use_smooth = False
    T = lambda nama, pts, m, res=12: tabung(nama, [[((x, 0, 0), r) for x, r in pts]], m, res)
    oranye = bahan('hub', 0xff8a3c, .25, lapis=.8); bening = kaca('bening', 0xf2f8ff, 0xffffff, .10, .7, .05, .10); karet = bahan('karet', 0x23272e, .45, lapis=.3); putih = bahan('putih', 0xeef2f6, .35, lapis=.5); biru = tetesan('isi', 0xcdeeff, 0x6cc4f4, .05); biru.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value = 0
    bag = [n, T('hub', [(-4.1, .3), (-3.5, .28), (-3.4, .22), (-2.75, .17), (-2.62, .1), (-2.5, .07)], oranye), T('leher', [(-4.6, .36), (-4.05, .36)], putih), T('tabung', [(-10.6, .46), (-4.75, .46), (-4.55, .34)], bening, 16), T('sayap', [(-10.75, .8), (-10.6, .8)], putih)]
    for i in range(9): x = -5.2 - i * .5; q = .9 if i % 2 == 0 else .5; bag.append(tabung('garis', [[((x, .468 * sin(a), .468 * cos(a)), .012) for a in [mix(-q, q, j / 12) for j in range(13)]]], karet, 2))
    pl = bpy.data.objects.new('plunger', None); sc.collection.objects.link(pl); pl.parent = induk
    for o in (T('karet', [(-7.7, .43), (-7.3, .43), (-7.1, .2)], karet), T('batang', [(-13.2, .2), (-7.7, .2)], putih), T('tekan', [(-13.35, .62), (-13.2, .62)], putih)): o.parent = pl
    cair = T('cair', [(0, .42), (1, .42)], biru); bag.append(cair)
    for o in bag: o.parent = induk
    return induk, pl, cair
arah = lambda n, s, t: (N0 * n + samp * s + T0_ * t).normalized()
MKA = Vector((.006, -.09, 1.500)); DP = Vector((0, -1, .02)).normalized()
KAM = [ # t, titik lihat, arah kamera, lebar pandang
    (0, MKA, DP, .240), (1.9, MKA, DP, .228), (3.5, P0 - F_ * .006, arah(1, .12, .30), .030), (5.4, P0 - F_ * .006, arah(1, .20, .24), .027), (6.9, P0 - F_ * .003, arah(.10, 1, .03), .044), (9.5, P0 - F_ * .003, arah(.10, 1, .03), .044),
    (16.8, PW - F_ * .022, arah(.62, .72, .12), .070), (18.2, PW - F_ * .018, arah(.60, .74, .12), .064), (19.6, PW - F_ * .002, arah(.38, .92, .16), .030), (20.6, PW - F_ * .002, arah(.38, .92, .16), .028), (22.4, MKA, DP, .228), (24, MKA, DP, .240)]
def kamera(t):
    i = 0
    while i < len(KAM) - 2 and t > KAM[i + 1][0]: i += 1
    a, b = KAM[i], KAM[i + 1]; q = min(1, max(0, (t - a[0]) / (b[0] - a[0]))); q = q * q * (3 - 2 * q); return a[1].lerp(b[1], q), a[2].lerp(b[2], q).normalized(), exp(log(a[3]) * (1 - q) + log(b[3]) * q)
def atur(t):
    tj, ar_, w = kamera(t); jr = w * kd.lens / 36; KM.location = tj + ar_ * jr; KM.rotation_euler = (-ar_).to_track_quat('-Z', 'Y').to_euler(); k = 1 - SS(.03, .2, w); KUAT.default_value = .22 + .45 * k; GPORI.outputs[0].default_value = .10 + .30 * k
    BP.hide_render = w > .075; kd.dof.use_dof = w < .15; kd.dof.focus_distance = jr; kd.dof.aperture_fstop = mix(9, 22, SS(.03, .12, w))
    if t < 12: maju = -7 * (1 - SS(.2, 2.3, t)) - 1.25 * (1 - SS(5.6, 7.1, t)) + .85 * SS(7.5, 9.2, t); naik = .22 * (1 - SS(5.6, 7.1, t)); isi = 0; dl = SS(7.3, 7.8, t)
    else: k = SS(19.9, 22.0, t); maju = .85 - 24 * k; naik = .6 * SS(20.3, 22, t); isi = .45 + .55 * SS(16.9, 19.2, t); dl = 1 - SS(20, 20.4, t)
    for o in SP.children_recursive: o.hide_render = t > 21 # sudah keluar layar; jangan muncul lagi di penutup (revisi pemilik)
    SP.location = P0 + F_ * maju * SK + N0 * naik * SK; g_ = 2.1 * isi; PL.location = (g_, 0, 0); a, b = -7.15 + g_, -4.7; CAIR.location = (a, 0, 0); CAIR.scale = (max(.01, b - a), 1, 1); SL.energy = float(os.environ.get('SL', .06)) * SS(17.6, 19.2, t) * (1 - SS(20.6, 22, t)); WH.value = isi if t > 12 else 0; LK.value = dl
def bekukan(): # baju dihitung sekali saja, bukan di setiap gambar
    dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(bo.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); bo.modifiers.clear(); bo.data = m2
w0 = time.time(); bekukan(); WH, LK = rapatkan(); SP, PL, CAIR = spuit(); _n = set(bpy.data.objects); lampu(PW + T0_ * .11 + N0 * .035 + samp * .03, PW, .025, 1., 0xFFF4EA); SL = (set(bpy.data.objects) - _n).pop().data
print('normal pipi', N0, 'bangun', round(time.time() - w0, 1)); sc.view_settings.exposure = float(os.environ.get('EV', 1.55)); os.makedirs(KELUAR, exist_ok=True)
daftar = [round(float(q) * FPS) for q in BAGIAN.split(',')] if ':' not in BAGIAN else range(*map(int, BAGIAN.split(':')))
for f in daftar:
    nama = f'{KELUAR}/f{f:04d}'
    if ':' in BAGIAN and os.path.exists(nama + '.json'): continue
    w0 = time.time(); atur(f / FPS); bpy.context.view_layer.update(); sc.render.filepath = nama + '.jpg'; bpy.ops.render.render(write_still=True)
    T = {'UJUNG': SP.location - F_ * .15 * SK, 'MASUK': P0, 'KULIT': P0 - T0_ * .016, 'POROS': P0 - F_ * .016, 'WHEAL': PW + N0 * .0018}; json.dump({k: [round(q, 4) for q in world_to_camera_view(sc, KM, v)] for k, v in T.items()}, open(nama + '.json', 'w')); print('frame', f, round(time.time() - w0, 1), flush=True)
