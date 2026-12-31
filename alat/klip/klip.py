# Klip wajah dari Google Flow -> tiga adegan siap pakai (jarum, muka, akhir) + klip utuh. Dipanggil oleh alat/klip.mjs
#   klip.py FOLDER video.mp4 '{"pipi":[.35,.50],"awal":0}'
import numpy as np, subprocess as sp, sys, json, os
W, H, FPS = 1080, 1920, 24; D = os.path.dirname(os.path.abspath(__file__)); S = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1))
KE = f'scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},unsharp=5:5:.4'
def ff(a, **k): r = sp.run(['ffmpeg', '-v', 'error', '-y', *a], capture_output=True, **k); assert r.returncode == 0, r.stderr.decode()[-300:]; return r.stdout
def baca(f, a, n): v = np.frombuffer(ff(['-ss', str(a), '-i', f, '-vf', f'fps={FPS},{KE}', '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']), np.uint8).reshape(-1, H, W, 3); assert len(v) >= 2, 'klip terlalu pendek'; return v
def tulis(f): return sp.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', f], stdin=sp.PIPE)
def bingkai(g, z, asal, tuju): # titik asal (0..1) dibawa ke titik tuju, diperbesar z kali
    x = np.clip((asal[0] + ((np.arange(W) + .5) / W - tuju[0]) / z) * W - .5, 0, W - 1.001); y = np.clip((asal[1] + ((np.arange(H) + .5) / H - tuju[1]) / z) * H - .5, 0, H - 1.001)
    a = y.astype(int); t = (y - a).astype(np.float32)[:, None, None]; r = g[a] * (1 - t) + g[a + 1] * t; a = x.astype(int); t = (x - a).astype(np.float32)[None, :, None]; return r[:, a] * (1 - t) + r[:, a + 1] * t
def tuju(asal, z, mau): # titik tujuan dibatasi supaya pinggir gambar tidak pernah terlihat
    return tuple(min(max(m, a0 * z - (z - 1)), a0 * z) if z > 1 else a0 for m, a0 in zip(mau, [asal[0], asal[1]]))
def spuit(): q = np.frombuffer(ff(['-i', os.path.join(D, 'spuit.png'), '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']), np.uint8).reshape(500, 2200, 4).astype(np.float32).copy(); q[..., :3] *= q[..., 3:] / 255; return q
def kabur(m, r):
    for _ in range(2):
        for ax in (0, 1): c = np.cumsum(np.pad(m, [(r + 1, r) if a == ax else (0, 0) for a in range(m.ndim)]), ax, dtype=np.float64); n = m.shape[ax]; m = ((np.take(c, range(2 * r + 1, n + 2 * r + 1), ax) - np.take(c, range(0, n), ax)) / (2 * r + 1)).astype(np.float32)
    return m
def tempel(g, q, tip, s, sud, gelap=0): # q: spuit (ujungnya di 2000,250); gelap > 0 = bayangannya
    c, d = np.cos(sud), np.sin(sud); P = [(tip[0] + s * (c * x - d * y), tip[1] + s * (d * x + c * y)) for x in (-2000, 200) for y in (-250, 250)]; x0, x1 = int(max(0, min(p[0] for p in P))), int(min(W, max(p[0] for p in P) + 2)); y0, y1 = int(max(0, min(p[1] for p in P))), int(min(H, max(p[1] for p in P) + 2))
    if x1 <= x0 or y1 <= y0: return g
    Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32); X = (X - tip[0]) / s; Y = (Y - tip[1]) / s; u = c * X + d * Y + 2000; v = -d * X + c * Y + 250; m = (u >= 0) & (u < 2198) & (v >= 0) & (v < 498); u = np.clip(u, 0, 2198); v = np.clip(v, 0, 498); a = u.astype(int); b = v.astype(int); p = (u - a)[..., None]; r = (v - b)[..., None]
    o = ((q[b, a] * (1 - p) + q[b, a + 1] * p) * (1 - r) + (q[b + 1, a] * (1 - p) + q[b + 1, a + 1] * p) * r) * m[..., None]; k = g[y0:y1, x0:x1]
    if gelap: k *= 1 - o[..., 3:] / 255 * np.array([.75, 1, 1.05], np.float32) * gelap
    else: k[:] = k * (1 - o[..., 3:] / 255) + o[..., :3]
    return g
PANJANG = dict(jarum=62, muka=62, akhir=68)
def buat(folder, video, pipi, awal):
    os.makedirs(folder, exist_ok=True); V = baca(video, awal, 21); n = len(V); q = spuit(); by = q.copy(); by[..., 3] = kabur(q[..., 3], 9); T = {}; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); balik = pipi[0] > .5 # jarum selalu datang dari sisi pipi yang dipilih
    def sumber(i): f = (n - 1) / 2 * (1 + np.sin(i / FPS * 1.05 - 1.4)); a = int(f); t = f - a; return V[a].astype(np.float32) if t < .03 or a + 1 >= n else V[a].astype(np.float32) * (1 - t) + V[a + 1] * t
    for nama, j in PANJANG.items():
        o = tulis(f'{folder}/{nama}.mp4'); T[nama] = {}
        for i in range(j):
            g = sumber(i)
            if balik: g = g[:, ::-1]
            p0 = (1 - pipi[0], pipi[1]) if balik else tuple(pipi)
            if nama == 'akhir': g = bingkai(g, 1.10 - .10 * S(i / 62), (.5, .42), (.5, .42))
            elif nama == 'muka': z = 1 + .55 * (i / (j - 1)) ** 1.6; t = tuju(p0, z, (p0[0] + (.46 - p0[0]) * S(i / j), p0[1])); g = bingkai(g, z, p0, t); T[nama][i] = dict(PIPI=[round(t[0], 4), round(1 - t[1], 4)])
            else:
                k = i + 49; z = 1.35 + .95 * S(k / 88); e = S((z - 1.35) / .95); t = tuju(p0, z, (.42 + .10 * e, .50 + .02 * e)); g = bingkai(g, z, p0, t); tip = np.array([t[0] * W, t[1] * H]); s = .30 * z; ar = np.array([np.cos(.24), np.sin(.24)]); maju = 1 - S((k - 14) / 56); tekan = S((k - 70) / 10); p = tip - ar * maju * 1500 * s + ar * 10 * tekan
                if tekan > 0: g *= 1 - (.20 * tekan * np.exp(-(((xx - tip[0] - 6) / 30) ** 2 + ((yy - tip[1]) / 18) ** 2)))[..., None] * np.array([.6, 1, 1], np.float32); kul = g[int(tip[1]) - 8:int(tip[1]) + 8, int(tip[0]) + 34:int(tip[0]) + 56].mean((0, 1))
                g = tempel(g, by, p + np.array([6, 10 + 60 * maju]), s, .165, .42 * (1 - maju * .6)); g = tempel(g, q, p, s, .24)
                if tekan > 0: m = np.clip(((xx - tip[0]) * ar[0] + (yy - tip[1]) * ar[1] + 7) / 9, 0, 1) * np.exp(-(((yy - tip[1]) / 16) ** 2 + ((xx - tip[0]) / 40) ** 2)) * tekan; g = g * (1 - m[..., None]) + kul * .93 * m[..., None]
                T[nama][i] = dict(UJUNG=[round(float(p[0]) / W, 4), round(1 - float(p[1]) / H, 4)])
            o.stdin.write(np.clip(g + .5, 0, 255).astype(np.uint8).tobytes())
        o.stdin.close(); assert o.wait() == 0
    ff(['-i', video, '-an', '-vf', f'fps={FPS},{KE}' + (',hflip' if balik else ''), '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', f'{folder}/utuh.mp4']); json.dump(T, open(f'{folder}/titik.json', 'w'))
if __name__ == '__main__': o = json.loads(sys.argv[3]); buat(sys.argv[1], sys.argv[2], o['pipi'], o.get('awal', 0)); print('ok')
