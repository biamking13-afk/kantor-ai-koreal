# Suara AI (Supertonic 3, lisensi OpenRAIL-M di LISENSI-MODEL.txt). Dijalankan oleh alat/video3d.mjs dan alat/suara.mjs.
#   bicara.py ucap minta.json    teks -> satu WAV per kalimat, waktu tiap kata, dan bukaan mulut maskot
#   bicara.py campur minta.json  suara ditaruh di waktunya, musik mengecil saat ada yang bicara, keras akhir -14 LUFS
import sys, os, re, json, hashlib, subprocess, tempfile, random
import numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__)); SR = 44100
# suara tiap tokoh: gaya, laju, dan pengali nada
TOKOH = {'dokter': ('F1', 1.25, 1.0), 'tetesan': ('F4', 1.12, 1.24)}
# cara baca: kata di layar tetap seperti aslinya
BACA = {'hyaluronic': 'haialuronik', 'acid': 'esid', 'booster': 'buster', 'sunscreen': 'sanskrin', 'skincare': 'skinker', 'glass': 'glas', 'barrier': 'barier', 'moisturizer': 'moiscuraiser', 'niacinamide': 'naiasinamaid', 'k-beauty': 'ke biuti', 'beauty': 'biuti', 'review': 'rifyu', 'ga': 'gak', 'nggak': 'enggak', 'filler': 'filer', 'exosome': 'eksosom', 'peptide': 'peptaid', 'ha': 'ha a', 'pdrn': 'pe de er en', 'pn': 'pe en', 'dna': 'de en a', 'ai': 'a i', 'spf': 'es pe ef', 'uv': 'u ve', 'wa': 'we a', 'whatsapp': 'wotsap', 'dm': 'di em', 'hp': 'ha pe', 'pov': 'pi o vi', 'bpom': 'be pe o em', 'lho': 'loh', 'mg/ml': 'miligram per mililiter', 'mg': 'miligram', 'ml': 'mililiter', 'mm': 'milimeter', 'cm': 'sentimeter', '@koreal02': 'koreal nol dua', '&': 'dan', '+': 'plus', '%': 'persen'}
def bilang(n):
    s = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split(); g = lambda a, k, r: (a + ' ' + k + (' ' + bilang(r) if r else '')).strip()
    if n < 12: return s[n]
    if n < 20: return s[n - 10] + ' belas'
    if n < 100: return g(s[n // 10], 'puluh', n % 10)
    if n < 200: return g('', 'seratus', n % 100)
    if n < 1000: return g(s[n // 100], 'ratus', n % 100)
    if n < 2000: return g('', 'seribu', n % 1000)
    if n < 10 ** 6: return g(bilang(n // 1000), 'ribu', n % 1000)
    if n < 10 ** 9: return g(bilang(n // 10 ** 6), 'juta', n % 10 ** 6)
    return ' '.join(s[int(c)] for c in str(n))
def angka(x):
    if re.fullmatch(r'0\d[\d-]{5,}', x): return ' '.join(bilang(int(c)) for c in x if c.isdigit())
    x = re.sub(r'(?<=\d)\.(?=\d{3}\b)', '', x)
    if re.fullmatch(r'\d+[,.]\d+', x): a, b = re.split('[,.]', x); return bilang(int(a)) + ' koma ' + ' '.join(bilang(int(c)) for c in b)
    return bilang(int(x)) if x.isdigit() else x
def lisan(kata):  # satu kata di layar -> cara mengucapkannya
    m = re.fullmatch(r'(\W*)(.*?)([,.!?:;…"”)]*)', kata, re.S); a, k, z = m.groups(); a = a if a in '@&+' and k else ''; k = (a + k) or kata.strip(',.!?:;'); r = k.lower()
    if r in BACA: return BACA[r] + z
    if re.fullmatch(r'rp\.?\d[\d.,]*', r): return angka(re.sub(r'^rp\.?', '', r)) + ' rupiah' + z
    if re.fullmatch(r'ke-\d+', r): return 'ke ' + bilang(int(r[3:])) + z
    k = re.sub(r'(\d+)\s*[-–]\s*(\d+)(?=\D|$)', lambda q: q[0] if re.fullmatch(r'0\d[\d-]{5,}', r) else q[1] + ' sampai ' + q[2], k); k = k.replace('°', ' derajat').replace('%', ' persen').replace('/', ' per ').replace('&', ' dan ')
    return ' '.join(BACA.get(b.lower(), angka(b)) for b in re.sub(r'(?<=\d)(?=[a-zA-Z])|(?<=[a-zA-Z])(?=\d)', ' ', k).split()) + z
def lisan_semua(kata):  # nomor telepon yang dipisah spasi dibaca per angka
    H, telepon = [], False; eja = lambda s: ' '.join(bilang(int(c)) for c in s)
    for k in kata:
        m = re.fullmatch(r'(\+?)(\d{2,5})([,.!?:;)]*)', k)
        if m and (telepon and len(m[2]) > 2 or m[2][0] == '0' and len(m[2]) > 2 or m[1] and m[2] == '62'): H.append(('plus ' if m[1] else '') + eja(m[2]) + m[3]); telepon = not m[3]
        else: H.append(lisan(k)); telepon = False
    return H
def rapikan(w):
    e = np.sqrt(np.convolve(w ** 2, np.ones(441) / 441, 'same')); i = np.where(e > .006)[0]
    if not len(i): raise ValueError('suara kosong')
    a, b = max(0, i[0] - int(.03 * SR)), min(len(w), i[-1] + int(.12 * SR)); w = w[a:b].copy(); k = int(.02 * SR); w[:k] *= np.linspace(0, 1, k); w[-k * 3:] *= np.linspace(1, 0, k * 3); return w
def jeda(w):
    e = np.sqrt(np.convolve(w ** 2, np.ones(1323) / 1323, 'same')) < .012; t = np.flatnonzero(np.diff(np.r_[0, e.astype(int), 0])); return [(a / SR, b / SR) for a, b in zip(t[::2], t[1::2]) if (b - a) / SR > .12 and a > 0 and b < len(w) - 10]
def waktu_kata(teks, w):  # kalimat dipotong di tanda baca dan dicocokkan dengan jeda suaranya
    lama = len(w) / SR; pot = [p.split() for p in re.split(r'(?<=[,.!?:;])\s+', teks.strip()) if p.strip()]; J = sorted(sorted(jeda(w), key=lambda q: q[0] - q[1])[:len(pot) - 1]); beban = lambda p: [len(re.sub(r'[^\w]', '', q)) + 1.6 for q in lisan_semua(p)]; L = [sum(beban(p)) + 1 for p in pot]; bt = [0.]
    if len(J) == len(pot) - 1:
        for a, b in J: bt += [a, b]
    else:
        a = 0
        for x in L[:-1]: a += x; bt += [a / sum(L) * lama] * 2
    bt.append(lama - .08); K = []
    for i, p in enumerate(pot):
        a, b, u, BB = bt[2 * i], bt[2 * i + 1], 0, beban(p); tot = sum(BB)
        for k, B in zip(p, BB): K.append(dict(k=k, a=round(a + (b - a) * u / tot, 3), b=round(a + (b - a) * (u + B) / tot, 3))); u += B
        K[-1]['henti'] = 1
    return K
def mulut(w, fps=60):  # seberapa lebar mulut terbuka, 60 kali per detik
    n = int(SR * .045); x = np.pad(w, n); N = int(len(w) / SR * fps) + 1; buka, leb = np.zeros(N), np.full(N, .5); h = np.fft.rfftfreq(4096, 1 / SR); rd, tg = (h > 250) & (h < 1100), (h > 1700) & (h < 4200)
    for i in range(N):
        c = int(i / fps * SR) + n; f = x[c - n:c + n]; r = np.sqrt((f ** 2).mean())
        if r > .012: s = np.abs(np.fft.rfft(f * np.hanning(len(f)), 4096)) ** 2; buka[i] = min(1, (r - .012) / .15) ** .75; leb[i] = np.clip(.5 + .28 * np.log10((s[tg].sum() + 1e-9) / (s[rd].sum() + 1e-9) * 8), 0, 1)
    k = np.array([1, 2, 3, 4, 3, 2, 1]) / 16; return [round(float(v), 3) for v in np.convolve(buka, k, 'same')], [round(float(v), 3) for v in np.convolve(np.pad(leb, 3, 'edge'), k, 'valid')]
def ucap(q):
    S = os.path.join(tempfile.gettempdir(), 'koreal-suara'); os.makedirs(S, exist_ok=True); os.makedirs(q['folder'], exist_ok=True); T = None; H = []
    for b in q['baris']:
        gaya, laju, nada = TOKOH[b['siapa']]; laju *= b.get('laju', 1); baca = b.get('baca') or ' '.join(lisan_semua(b['teks'].split())); kunci = hashlib.sha1(f'{baca}|{gaya}|{laju:.3f}|{nada}|1'.encode()).hexdigest()[:20]; f = os.path.join(S, kunci + '.wav')
        if not os.path.exists(f):
            if T is None:
                from supertonic import TTS
                T = TTS(model_dir=os.path.join(D, 'model'), auto_download=False)
            np.random.seed(int(kunci[:7], 16)); random.seed(kunci); w, _ = T.synthesize(baca, voice_style=T.get_voice_style(gaya), lang='id', total_steps=16, speed=laju); w = np.asarray(w).squeeze().astype('f')
            if nada != 1:
                a, z = f + '.a.wav', f + '.z.wav'; sf.write(a, w, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-af', f'asetrate={int(SR * nada)},aresample={SR},atempo={.97 / nada:.4f}', z], check=True); w, _ = sf.read(z, dtype='float32'); os.remove(a); os.remove(z)
            w = rapikan(w); w = np.tanh(w * (.115 / np.sqrt((w[abs(w) > .01] ** 2).mean()))); sf.write(f + '.baru.wav', w, SR); os.replace(f + '.baru.wav', f)
        w, _ = sf.read(f, dtype='float32'); o = os.path.join(q['folder'], b['id'] + '.wav'); sf.write(o, w, SR); bk, lb = mulut(w); H.append(dict(id=b['id'], siapa=b['siapa'], berkas=o, lama=round(len(w) / SR, 3), baca=baca, kata=waktu_kata(b['teks'], w), buka=bk, lebar=lb))
    json.dump(H, open(os.path.join(q['folder'], 'hasil.json'), 'w'), ensure_ascii=False); print('✓', len(H), 'kalimat', round(sum(h['lama'] for h in H), 1), 'detik')
def tanggap(f, b, a, sr=48000.): z = np.exp(-2j * np.pi * f / sr); return np.abs(np.polyval(b[::-1], z) / np.polyval(a[::-1], z))
def lufs(y):
    f = np.fft.rfftfreq(len(y), 1 / SR); k = tanggap(f, [1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585]) * tanggap(f, [1, -2, 1], [1, -1.99004745483398, .99007225036621]); z = np.fft.irfft(np.fft.rfft(y, axis=0) * k[:, None], len(y), axis=0); c = np.cumsum(np.r_[0, (z ** 2).sum(1)]); n, h = int(.4 * SR), int(.1 * SR); i = np.arange(0, max(1, len(y) - n), h); p = (c[np.minimum(i + n, len(y))] - c[i]) / n; p = p[p > 10 ** (-69.309 / 10)]
    return -99. if not len(p) else -.691 + 10 * np.log10(p[p > p.mean() * .1].mean())
def ikut(x, naik, turun, h=64):  # mengikuti nilai per blok: cepat naik, pelan turun
    a, r, y, o = np.exp(-h / SR / naik), np.exp(-h / SR / turun), 0., np.empty(len(x))
    for i, v in enumerate(x): k = a if v > y else r; y = v + (y - v) * k; o[i] = y
    return o
def campur(q):
    m, sr = sf.read(q['musik'], always_2d=True); assert sr == SR, 'musik harus 44100 Hz'; m = np.repeat(m, 2, 1) if m.shape[1] == 1 else m; n = len(m); v = np.zeros(n); h = 64; blok = np.arange(0, n, h) + h / 2; pasang = lambda g: np.interp(np.arange(n), blok, g)
    for b in q['baris']: w, _ = sf.read(b['berkas']); i = int(b['mulai'] * SR); w = w[:max(0, n - i)]; v[i:i + len(w)] += w
    f = np.fft.rfftfreq(n, 1 / SR); hp = (f / 85) ** 2 / np.sqrt(1 + (f / 85) ** 4); v = np.fft.irfft(np.fft.rfft(v) * hp * (1 + .26 / (1 + ((f - 3200) / 1600) ** 2)), n); ker = lambda x: 20 * np.log10(np.sqrt(np.add.reduceat(x ** 2, np.arange(0, n, h)) / h) + 1e-6)
    v *= 10 ** (-pasang(ikut(np.maximum(0, ker(v) + 20) * .6, .008, .12)) / 20); v *= 10 ** ((-16 - lufs(np.c_[v, v])) / 20); kecil = ikut(np.clip((ker(v) + 40) / 16, 0, 1), .05, .32) * 10.5
    y = m * .5 * 10 ** (-pasang(kecil) / 20)[:, None] + v[:, None]; k = int(.8 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None] ** .8; y *= 10 ** ((-14 - lufs(y)) / 20); batas = 10 ** (-1.8 / 20); p = np.maximum.reduceat(np.abs(y).max(1), np.arange(0, n, h)); p = np.max([np.roll(p, s) for s in range(-6, 7)], 0); g = np.convolve(np.pad(np.minimum(1, batas / np.maximum(p, 1e-6)), 6, 'edge'), np.ones(13) / 13, 'valid'); y *= pasang(g)[:, None]; sf.write(q['keluar'], np.clip(y, -batas, batas), SR, subtype='PCM_16')
    L = lambda a, b: 20 * np.log10(np.sqrt((y[int(a * SR):int(b * SR)] ** 2).mean()) + 1e-9); dur = n / SR; ekor = L(dur - 2, dur - 1); print(json.dumps(dict(lufs=round(lufs(y), 1), puncak=round(20 * np.log10(np.abs(y).max()), 1), ekor=round(ekor, 1))))
    if ekor < -60: sys.exit('musik terputus sebelum video selesai')
if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ('ucap', 'campur'): sys.exit('pakai: bicara.py ucap|campur minta.json')
    {'ucap': ucap, 'campur': campur}[sys.argv[1]](json.load(open(sys.argv[2])))
