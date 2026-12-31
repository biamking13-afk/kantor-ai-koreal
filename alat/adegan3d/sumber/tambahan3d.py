# Adegan tambahan untuk bank: kolagen, pori, pigmen. Memakai kulit dari kulit3d.py.
# ADEGAN=kolagen blender -b --factory-startup --python tambahan3d.py -- KELUARAN skala fps daftar|awal:akhir[:langkah]
import os
SUMBER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kulit3d.py')
kode = open(SUMBER).read().split('\nw0 = time.time(); epidermis()'); assert len(kode) == 2, 'titik potong kulit3d.py tidak ditemukan'
exec(kode[0])
ADEGAN = os.environ['ADEGAN']; r3 = Random(21)
keluar = lambda q: 1 - (1 - jepit(q)) ** 3

def sel_bintang(nama, pusat, lengan, badan, m, res=.05): # sel bercabang yang menyatu mulus. lengan: [[(titik, jari2), ...]]
    d = bpy.data.metaballs.new(nama); d.resolution = d.render_resolution = res; d.threshold = .12
    def isi(p, r): e = d.elements.new(); e.co = p; e.radius = r * 1.55
    for p, r in badan: isi(p, r)
    for L in lengan:
        for (a, ra), (b, rb) in zip(L, L[1:]):
            a, b = Vector(a), Vector(b); n = max(2, int((b - a).length / (min(ra, rb) * .55)))
            for i in range(n): isi(a.lerp(b, i / n), mix(ra, rb, i / n))
    o = bpy.data.objects.new(nama, d); o.location = pusat; sc.collection.objects.link(o); bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); me.materials.clear(); me.materials.append(m); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    o = bpy.data.objects.new(nama, me); o.location = pusat; sc.collection.objects.link(o); return o
def lengkung(titik, n): # Catmull-Rom
    P = [Vector(p) for p in titik]; P = [P[0] * 2 - P[1], *P, P[-1] * 2 - P[-2]]; o = []
    for i in range(1, len(P) - 2):
        for k in range(n): t = k / n; a, b, c, d = P[i - 1:i + 3]; o.append((b * 2 + (c - a) * t + (a * 2 - b * 5 + c * 4 - d) * t * t + (b * 3 - a - c * 3 + d) * t ** 3) / 2)
    return o + [P[-2]]
def lengan_halus(L, n=8): # titik dan jari-jari dihaluskan
    p = lengkung([a for a, _ in L], n); return [(tuple(q), mix(L[min(len(L) - 2, i // n)][1], L[min(len(L) - 2, i // n) + 1][1], i / n - min(len(L) - 2, i // n))) for i, q in enumerate(p)]
def depan(o, dx, dz, r=.12): # y permukaan terdepan sel di titik (dx, dz)
    return o.location.y + min(v.co.y for v in o.data.vertices if hypot(v.co.x - dx, v.co.z - dz) < r)
def lunak(nama, terang, tepi): # sel hidup: terang di tengah, pekat di tepi, permukaan tidak rata
    m = bahan(nama, terang, .3, .6, (.5, .8, 1), .3, .45, pancar=tepi, kuat=.06, bump=.35, bs=7); n, l = m.node_tree.nodes, m.node_tree.links; f = n.new('ShaderNodeLayerWeight'); f.inputs['Blend'].default_value = .4; r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].color = warna(terang); e[1].color = warna(tepi); e[1].position = .85
    l.new(f.outputs['Facing'], r.inputs[0]); l.new(r.outputs[0], n['Principled BSDF'].inputs['Base Color']); return m
def noda(nama, pusat, jari, w): # bercak warna yang bisa diatur kuatnya pada bahan yang sudah ada
    m = bpy.data.materials[nama]; n, l = m.node_tree.nodes, m.node_tree.links; inp = n['Principled BSDF'].inputs['Base Color']; c = n.new('ShaderNodeTexCoord'); v = n.new('ShaderNodeVectorMath'); v.operation = 'DISTANCE'; v.inputs[1].default_value = pusat; l.new(c.outputs['Object'], v.inputs[0])
    tx = n.new('ShaderNodeTexNoise'); tx.inputs['Scale'].default_value = 2.6; l.new(c.outputs['Object'], tx.inputs['Vector']); ad = n.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = jari * .7; ad.inputs[2].default_value = -jari * .35; l.new(tx.outputs[0], ad.inputs[0]); jm = n.new('ShaderNodeMath'); jm.operation = 'ADD'; l.new(v.outputs['Value'], jm.inputs[0]); l.new(ad.outputs[0], jm.inputs[1])
    r = n.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs['From Min'].default_value = jari; r.inputs['From Max'].default_value = jari * .45; r.inputs['To Max'].default_value = 0; l.new(jm.outputs[0], r.inputs['Value'])
    x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; A, Bw, H = x.inputs[6], x.inputs[7], x.outputs[2]; Bw.default_value = warna(w); l.new(r.outputs[0], x.inputs[0])
    if inp.links: l.new(inp.links[0].from_socket, A)
    else: A.default_value = inp.default_value
    l.new(H, inp); return r.inputs['To Max']
def darah(t):
    for o, x0, f, r, s, ax, w in DARAH:
        x = -10 + (x0 + t * 1.7 + .25 * sin(t * .8 + w)) % 20; o.location = ALUR(x) + Vector((0, -.06 + r * .8 * sin(f), r * 1.05 * cos(f) + .04 * sin(t * 3 + w))); k = .2 * s; o.scale = (k, k, k); o.rotation_euler = Matrix.Rotation(w + t * 1.6 * s, 3, ax).to_euler()
def debu_():
    m = bahan('debu', 0xffe8d0, .5, pancar=0xffd8b8, kuat=2.); c = Vector(KAM[1][2]); return [(bola(m, r=r3.uniform(.008, .02), seg=8), c + Vector((r3.uniform(-3.5, 3.5), r3.uniform(-4, -1), r3.uniform(-5, 5))), r3.uniform(0, 9)) for _ in range(46)]

# ---- kolagen: fibroblas menghasilkan serat berpilin tiga
def bangun_kolagen():
    global SERAT, FIB, INTI, BUTIR
    P = Vector((-1.0, -2.6, -7.3)); m = lunak('fibro', 0xa8e4dc, 0x2a9ca4)
    L = [[((-.4, 0, .05), .26), ((-1.0, .1, .32), .15), ((-1.75, .2, .42), .085), ((-2.5, .3, .8), .035)], [((-.35, 0, -.1), .24), ((-.95, .05, -.5), .13), ((-1.5, .1, -1.0), .07), ((-2.1, .2, -1.2), .03)], [((.4, 0, .05), .26), ((1.05, -.05, .1), .16), ((1.8, 0, .42), .085), ((2.5, .1, .5), .035)], [((.35, 0, -.1), .22), ((.9, 0, -.55), .12), ((1.4, .1, -1.05), .065), ((2.0, .2, -1.15), .03)], [((0, 0, .2), .2), ((.15, .1, .75), .1), ((-.05, .2, 1.35), .035)]]
    FIB = sel_bintang('fibroblas', P, [lengan_halus(q) for q in L], [((-.34, 0, 0), .3), ((.34, 0, .02), .3), ((0, -.03, .02), .36)], m, .04); INTI = bola(bahan('inti fibro', 0x6a48ac, .3, .4, lapis=.6, bump=.4, bs=9), (P.x - .02, depan(FIB, -.02, .02) + .03, P.z + .02), (.3, .13, .2), 36)
    ws = [bahan('pilin%d' % i, w, .3, .6, skala=.2, lapis=.5, pancar=w, kuat=.04, bump=.25, bs=8) for i, w in enumerate((0xff9c8c, 0xffd8b4, 0xf47c98))]; SERAT = []
    for j, (pts, t0) in enumerate([([(-.75, -2.62, -7.15), (-.35, -3.0, -6.6), (.3, -3.25, -6.1), (1.6, -3.0, -5.75), (3.4, -2.7, -5.2), (5.2, -2.4, -5.0)], .3), ([(-.7, -2.62, -7.45), (-.2, -3.0, -8.05), (.5, -3.35, -8.55), (1.9, -3.1, -8.8), (3.6, -2.7, -9.5), (5.4, -2.5, -9.8)], .55), ([(-1.25, -2.62, -7.15), (-1.65, -2.95, -6.5), (-2.2, -3.1, -5.9), (-3.5, -2.9, -5.5), (-5.0, -2.6, -4.7), (-6.2, -2.5, -4.4)], .8), ([(-1.3, -2.62, -7.45), (-1.8, -2.95, -8.1), (-2.4, -3.2, -8.7), (-3.7, -2.9, -9.0), (-5.2, -2.7, -9.9), (-6.4, -2.5, -10.1)], 1.05)]):
        J = lengkung(pts, 44); n = len(J); U = []; s = 0
        for i in range(n): T = (J[min(n - 1, i + 1)] - J[max(0, i - 1)]).normalized(); a = T.cross(Vector((0, 1, 0))).normalized(); U.append((J[i], a, T.cross(a), s)); s += (J[min(n - 1, i + 1)] - J[i]).length
        for k in range(3):
            o = tabung('serat%d%d' % (j, k), [[(tuple(p + (a * cos(q := s_ * 5.2 + k * 2 * pi / 3) + b * sin(q)) * .105 * (w := .25 + .75 * ss(0, 1.1, s_))), .092 * w) for p, a, b, s_ in U]], ws[k], 6); o.data.bevel_factor_mapping_start = o.data.bevel_factor_mapping_end = 'SPLINE'; SERAT.append((o, t0 + k * .06))
    mb = bahan('butir', 0xffe4a8, .2, .4, lapis=1., pancar=0xffd890, kuat=.35); BUTIR = [(bola(mb, seg=20), j % 4, r3.random(), r3.uniform(0, 6)) for j in range(36)]
def atur_kolagen(t):
    ny = 1 + .02 * sin(t * 3.4); FIB.scale = (ny, ny, 2 - ny); INTI.scale = (.3 * ny, .13, .2 * ny)
    for o, t0 in SERAT: q = jepit((t - t0) / 3.1); o.data.bevel_factor_end = max(.0001, q * q * (3 - 2 * q)); o.hide_render = q <= 0
    asal = [Vector(p) for p in ((-.75, -2.95, -6.9), (-.7, -2.95, -7.8), (-1.35, -2.9, -6.85), (-1.4, -2.9, -7.8))]
    for o, j, h, f in BUTIR: u = (t * .8 + h) % 1; a = asal[j]; c = Vector((-1.0, -2.95, -7.3)); s = ss(0, .2, u) * ss(1, .75, u) * ss(.3, .9, t); taruh(o, c.lerp(a, u) + Vector((sin(f + t * 2), 0, cos(f * 2 + t * 2))) * .1, .034 * s)

# ---- pori: minyak dari kelenjar naik lewat pori ke permukaan
def bangun_pori():
    global TETES, KOLAM, LOBUS
    mk = bahan('kelenjar besar', 0xf6bc50, .2, .65, (1, .7, .25), .25, .9, bump=.12, bs=5, variasi=.08, vs=4); mi = bahan('inti minyak', 0xe89c4c, .35, .5, lapis=.4); LOBUS = []
    for sisi in (-1, 1):
        for k in range(17):
            a = k * 2.399; q = sqrt((k + .5) / 17); x = sisi * (1.06 + q * cos(a) * .55); z = -3.35 + q * sin(a) * .85; r = .3 - .05 * q; p = Vector((FOL(z)[0] + x, -.34 - .22 * (1 - q), z)); LOBUS.append((bola(mk, p, r, 32), p, r, r3.uniform(0, 6)))
            if k % 2 == 0: bola(mi, p + Vector((.02, -r * .86, 0)), (r * .26, r * .16, r * .26), 16)
    sal = bahan('saluran', 0xf0a868, .25, .6, (1, .6, .3), .2, .7)
    for sisi in (-1, 1): tabung('saluran', [[((FOL(-2.9)[0] + sisi * .95, -.3, -3.0), .2), ((FOL(-2.6)[0] + sisi * .62, -.32, -2.62), .15), ((FOL(-2.3)[0] + sisi * .36, -.3, -2.3), .12)]], sal, 8)
    mt_ = tetesan('minyak', 0xfff0a8, 0xf0a010, .16); TETES = [(bola(mt_, (0, 30, 0), .01, 24), 1 if i % 2 else -1, i / 64 + r3.uniform(-.012, .012), .04 + .085 * r3.random() ** 1.6, r3.uniform(0, 6), r3.uniform(-1, 1)) for i in range(64)]
    x = FOL(.1)[0]; KOLAM = [(noda('permukaan', (x, .1, atas(x)), 1.7, 0xffc850), 1.), (noda('tanduk', (x, 0, atas(x)), 1.15, 0xffc850), .85)]
def atur_pori(t):
    for o, p, r, f in LOBUS: k = r * (1 + .05 * sin(t * 2.6 + f)); o.scale = (k, k, k)
    for o, sisi, h, r, f, g in TETES:
        w = (t - .5) * .42 - h * 1.05; u = w % 1 if w > 0 else -1
        if u < 0: taruh(o, (0, 30, 0), 0); continue
        zs = -3.0; s = ss(0, .06, u) * ss(1, .93, u)
        if u < .22: q = u / .22; p = Vector((FOL(-2.9)[0] + sisi * .95, -.55, -3.0)).lerp(Vector((FOL(-2.3)[0] + sisi * .27, -.48, -2.3)), q) + Vector((0, 0, .08 * sin(q * pi)))
        elif u < .72: q = (u - .22) / .5; z = mix(-2.3, .12, q ** .9); p = Vector((FOL(z)[0] + sisi * (.27 + .085 * g + .02 * sin(t * 3 + f)), -.46 - .07 * abs(g), z))
        else: q = (u - .72) / .28; e = keluar(q); x = FOL(.1)[0] + sisi * mix(.27, .55 + 1.1 * abs(g), e); p = Vector((x, -.42 + .1 * g, atas(x) + .07 + .2 * sin(q * pi)))
        taruh(o, p, (r * s * (1 + .15 * sin(t * 5 + f)), r * s, r * s * (1 - .1 * sin(t * 5 + f))))
    for q, k in KOLAM: q.default_value = k * ss(1.6, 4.4, t) # permukaan makin berminyak

# ---- pigmen: melanosit mengirim butir melanin ke sel di sekitarnya
MEL = Vector((-1.35, -.55, batas(-1.35) + .46))
def bangun_pigmen():
    global MELA, INTI, CABANG, BUTIR, NODA
    ujung = [[(-.2, 0, .15), (-.75, -.08, .5), (-1.0, -.02, .85), (-1.45, .05, 1.1)], [(-.1, 0, .25), (-.25, -.1, .8), (-.08, -.05, 1.1), (-.2, .05, 1.42)], [(.15, 0, .2), (.5, -.1, .65), (.82, -.05, .9), (1.0, .05, 1.3)], [(.25, 0, .1), (.8, -.08, .3), (1.35, -.02, .55), (1.95, .05, .75)], [(-.25, 0, 0), (-.8, -.05, .1), (-1.4, 0, .45), (-2.0, .06, .55)]]
    CABANG = [[MEL + p for p in lengkung(u, 10)] for u in ujung]; rr = (.17, .1, .068, .036)
    m = lunak('melanosit', 0xccb0f0, 0x7a4cc4)
    MELA = sel_bintang('melanosit', MEL, [lengan_halus(list(zip(u, rr))) for u in ujung], [((0, 0, 0), .27), ((0, 0, -.12), .24), ((0, -.02, .1), .25)], m, .035); INTI = bola(bahan('inti mela', 0x4c2a86, .3, .4, lapis=.6, bump=.3, bs=12), (MEL.x, depan(MELA, 0, .05) + .03, MEL.z + .05), (.145, .09, .16), 32)
    mb = bahan('melanin', 0x6a3416, .5, .3, lapis=.12, pancar=0x5a2c12, kuat=.05); BUTIR = []
    for i in range(170): c = i % 5; e = CABANG[c][-1]; a = r3.uniform(0, 2 * pi); d = r3.random() ** .5; BUTIR.append((bola(mb, (0, 30, 0), .01, 16), c, i / 170, e + Vector((cos(a) * d * .62, -.12 - r3.random() * .1, sin(a) * d * .34 - .04)), r3.uniform(.036, .06), r3.uniform(0, 6)))
    NODA = [(noda('sel', MEL + Vector((0, .3, 1.2)), 2.6, 0xb07848), .85), (noda('tanduk', MEL + Vector((0, .4, 1.9)), 2.1, 0xa86c3c), .8), (noda('permukaan', MEL + Vector((0, .6, 1.9)), 2.2, 0xa0623a), .9)]
def atur_pigmen(t):
    ny = 1 + .025 * sin(t * 3); MELA.scale = (ny, 1, ny)
    for o, c, h, tuju, r, f in BUTIR:
        u = (t - .55 - h * 2.5) / 1.35
        if u <= 0: taruh(o, (0, 30, 0), 0); continue
        J = CABANG[c]; q = jepit(u / .72)
        if u < .72: x = q * (len(J) - 1); i = min(len(J) - 2, int(x)); p = J[i].lerp(J[i + 1], x - i); lb = mix(.17, .05, q); p = p + Vector((sin(f * 3) * lb * .7, -lb - .05, cos(f * 2) * lb * .7))
        else: e = keluar((u - .72) / .28 if u < 1 else 1); p = (J[-1] + Vector((0, -.12, 0))).lerp(tuju, e) + Vector((0, 0, .015 * sin(t * 2 + f)))
        k = r * ss(0, .12, u); taruh(o, p, (k * 1.35, k, k)); o.rotation_euler = (0, f + t * .4, 0)
    for s, k in NODA: s.default_value = k * ss(1.9, 4.5, t)

DATA = { # kamera, durasi gambar, dan letak label
    'kolagen': dict(n=116, kam=[(0, (-2.6, -10.6, -6.7), (-1.0, -2.6, -7.25)), (1.6, (-1.6, -10.9, -7.0), (-.8, -2.6, -7.25)), (3.4, (.1, -12.6, -7.1), (-.5, -2.6, -7.3)), (4.9, (1.2, -13.4, -6.9), (-.4, -2.6, -7.3))], tanda={'FIBROBLAS': (-1.0, -3.0, -7.2), 'SERAT': (.55, -3.35, -6.02)}),
    'pori': dict(n=116, kam=[(0, (-.4, -11.8, 1.6), (1.9, 0, -1.7)), (1.7, (.9, -11.0, .5), (2.2, 0, -1.9)), (3.4, (1.7, -10.4, .9), (2.4, 0, -1.35)), (4.9, (2.9, -9.8, 1.6), (2.5, 0, -.9))], tanda={'KELENJAR': (1.42, -.7, -3.35), 'PORI': (2.75, -.5, -1.0), 'MINYAK': (3.35, -.4, atas(3.35) + .12)}),
    'pigmen': dict(n=116, kam=[(0, (-2.7, -7.6, -.5), (-1.35, 0, -1.25)), (1.7, (-1.7, -7.7, -.7), (-1.3, 0, -1.15)), (3.4, (-1.0, -9.0, .5), (-1.3, 0, -.75)), (4.9, (-.6, -10.4, 1.7), (-1.25, 0, -.45))], tanda={'MELANOSIT': tuple(MEL + Vector((0, -.35, -.05))), 'MELANIN': tuple(MEL + Vector((.85, -.25, .85))), 'BERCAK': (-1.3, -.1, atas(-1.3))})}[ADEGAN]
KAM = DATA['kam']; TANDA = DATA['tanda']; LUBANG = {'kolagen': (1.8, 2.8), 'pori': (3.2, 3.2), 'pigmen': (3.4, 3.4)}[ADEGAN]
def atur(t):
    p, q = jalur(t); KM.location = p; KM.rotation_euler = (q - p).to_track_quat('-Z', 'Y').to_euler(); c = KM.data; j = (q - p).length; c.dof.focus_distance = j - .35; c.dof.aperture_fstop = mix(*LUBANG, ss(0, 4.5, t)) * (.12 if ADEGAN == 'kolagen' else .5)
    darah(t); globals()['atur_' + ADEGAN](t)
    for o, p, f in DB: o.location = p + Vector((.3 * sin(t * .5 + f), .1 * cos(t * .4 + f), (t * .12 + f) % 1.2))

w0 = time.time(); epidermis(); dermis(); DARAH = pembuluh(); rambut(); globals()['bangun_' + ADEGAN](); DB = debu_(); KM = panggung(); print('bangun', round(time.time() - w0, 1), flush=True); os.makedirs(KELUAR, exist_ok=True)
if BAGIAN == 'semua': daftar = range(DATA['n']); BAGIAN = '0:'
elif ':' in BAGIAN: a, b, *l = map(int, BAGIAN.split(':')); daftar = range(a, b, l[0] if l else 1)
else: daftar = [round(float(x) * FPS) for x in BAGIAN.split(',')]
for f in daftar:
    nama = f'{KELUAR}/f{f:04d}'
    if ':' in BAGIAN and os.path.exists(nama + '.json'): continue
    w0 = time.time(); atur(f / FPS); sc.render.filepath = nama + '.jpg'; bpy.ops.render.render(write_still=True); bpy.context.view_layer.update()
    json.dump({k: [round(q, 4) for q in world_to_camera_view(sc, KM, Vector(v))] for k, v in TANDA.items()}, open(nama + '.json', 'w')); print('frame', f, round(time.time() - w0, 1), flush=True)
