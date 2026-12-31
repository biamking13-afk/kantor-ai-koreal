# Ekspor satu gambar adegan ke Three.js: bentuk, resep bahan, lampu, langit, lensa.
# SUMBER=../kulit3d.py blender -b --factory-startup --python ekspor3.py -- KELUARAN 1 24 1.0   -> a0024.json dan a0024.bin (disimpan di sini sebagai kulit.json/.bin)
import os, inspect, struct, numpy as np
SB = os.environ['SUMBER']; kode = open(SB).read().split('\nw0 = time.time(); epidermis()'); assert len(kode) == 2; exec(kode[0])
META = {}; _b, _k, _t = bahan, kaca, tetesan
def bahan(nama, *a, **k):
    q = inspect.signature(_b).bind(nama, *a, **k); q.apply_defaults(); d = dict(q.arguments); m = _b(nama, *a, **k)
    META[m.name] = {i: (list(v) if isinstance(v, tuple) else v) for i, v in d.items()}; return m
def kaca(nama, w, tepi, a0, a1, kasar=.05, kuat=.35): m = _k(nama, w, tepi, a0, a1, kasar, kuat); META[m.name]['kaca'] = [a0, a1]; return m
def tetesan(nama, tengah, tepi, kuat): m = _t(nama, tengah, tepi, kuat); META[m.name]['tetes'] = [list(warna(tengah)[:3]), list(warna(tepi)[:3])]; return m
epidermis(); dermis(); DARAH = pembuluh(); rambut(); B = benda(); KM = panggung(); os.makedirs(KELUAR, exist_ok=True)
for f in [round(float(x) * FPS) for x in BAGIAN.split(',')]:
    w0 = time.time(); atur(f / FPS); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); buf = bytearray(); GEO, GR = {}, {}
    def tulis(a): o = len(buf); buf.extend(a.tobytes()); return [o, len(a.ravel())]
    for it in dg.object_instances:
        o = it.object
        if o.type not in ('MESH', 'CURVE') or o.hide_render: continue
        mt = o.material_slots[0].material if o.material_slots else None
        if not mt: continue
        kg = o.original.data.name if o.type == 'MESH' and not o.modifiers else 'o:' + o.name
        if kg not in GEO:
            try: me = o.to_mesh()
            except Exception: continue
            if not me or not len(me.polygons): continue
            me.calc_loop_triangles(); nt = len(me.loop_triangles); VI = np.empty(nt * 3, 'i'); me.loop_triangles.foreach_get('vertices', VI); P = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', P); N = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('normal', N)
            GEO[kg] = dict(p=tulis(P), n=tulis(N), i=tulis(VI.astype('u4'))); ca = me.color_attributes.get('warna')
            if ca and ca.domain == 'POINT': C = np.empty(len(me.vertices) * 4, 'f'); ca.data.foreach_get('color', C); GEO[kg]['c'] = tulis(C.reshape(-1, 4)[:, :3].copy())
            o.to_mesh_clear()
        GR.setdefault((kg, mt.name), []).append([round(v, 6) for r in it.matrix_world for v in r])
    for m in bpy.data.materials:
        if m.name not in META: continue
        p = m.node_tree.nodes['Principled BSDF'].inputs; META[m.name].update(dasar=list(p['Base Color'].default_value)[:3], pancar=list(p['Emission Color'].default_value)[:3], kuat=p['Emission Strength'].default_value)
        if 'kaca' in META[m.name]: q = [n for n in m.node_tree.nodes if n.type == 'MAP_RANGE'][-1].inputs; META[m.name]['kaca'] = [q['To Min'].default_value, q['To Max'].default_value]
    c = KM.data; bg = [n for n in sc.world.node_tree.nodes if n.type == 'VALTORGB'][0].color_ramp.elements
    json.dump(dict(geo=GEO, grup=[dict(g=k[0], m=k[1], x=v) for k, v in GR.items()], bahan=META, kam=dict(m=[v for r in KM.matrix_world for v in r], fov=c.angle_y, fokus=c.dof.focus_distance, lensa=c.lens / 1000 / 2 / c.dof.aperture_fstop),
        lampu=[dict(m=[v for r in o.matrix_world for v in r], w=list(o.data.color), e=o.data.energy, s=o.data.size) for o in sc.objects if o.type == 'LIGHT'], langit=dict(kuat=.72, dari=-.35, sampai=.5, warna=[[e.position, *list(e.color)[:3]] for e in bg])), open(f'{KELUAR}/a{f:04d}.json', 'w'))
    open(f'{KELUAR}/a{f:04d}.bin', 'wb').write(buf); print('ekspor', f, 'bentuk', len(GEO), 'grup', len(GR), 'benda', sum(map(len, GR.values())), 'segitiga', sum(g['i'][1] // 3 * len(v) for (k, m), v in GR.items() for g in [GEO[k]]), len(buf) // 1000000, 'MB', round(time.time() - w0, 1), 'detik')
