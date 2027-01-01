# Suara AI (Supertonic 3, lisensi OpenRAIL-M di LISENSI-MODEL.txt). Dijalankan oleh alat/video3d.mjs dan alat/suara.mjs.
#   bicara.py ucap minta.json    teks -> satu WAV per kalimat, waktu tiap kata, dan bukaan mulut maskot
#                                tiap kalimat direkam 2 sampai 3 kali, lalu dipilih yang paling wajar (laju, jeda, nada, tidak terpotong)
#   bicara.py cocok minta.json   suara di video jadi dibandingkan dengan jadwalnya: terlambat, kecepetan, atau hilang
#   bicara.py campur minta.json  suara ditaruh di waktunya, musik mengecil saat ada yang bicara, keras akhir -14 LUFS
import sys, os, re, json, hashlib, subprocess, tempfile, random, difflib, shutil
import numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__)); SR = 44100
# suara tiap tokoh: gaya, laju, dan pengali nada
# narator: dipilih 1 Jan 2027 dari pengukuran lima suara; nadanya paling hidup (rentang 10 semitone) dan lajunya sekitar 6 suku kata per detik
TOKOH = {'narator': ('F3', 1.25, 1.0), 'dokter': ('F1', 1.25, 1.0), 'tetesan': ('F4', 1.12, 1.24)}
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
def suku(t): return max(1, sum(len(re.findall(r'ai|au|oi|[aiueo]', k.lower())) for k in t.split()))
def nada(w):  # rentang naik turun nada, dalam semitone. Di bawah 3 terdengar datar seperti robot
    n, h, o = int(.04 * SR), int(.02 * SR), []; a, b = int(SR / 420), int(SR / 110); j = np.hanning(n)
    for i in range(0, len(w) - n, h):
        x = w[i:i + n] * j
        if np.sqrt((x ** 2).mean()) < .012: continue
        r = np.fft.irfft(np.abs(np.fft.rfft(x, 2 * n)) ** 2)[:n]; k = a + np.argmax(r[a:b])
        if r[k] > .45 * r[0]: o.append(SR / k)
    if len(o) < 8: return 0.
    st = 12 * np.log2(np.array(o) / np.median(o)); return float(np.percentile(st, 90) - np.percentile(st, 10))
def mutu(w, baca):  # ukuran satu rekaman, dan daftar cacatnya
    J = jeda(w); diam = sum(b - a for a, b in J); laju = suku(baca) / max(.2, len(w) / SR - diam - .15); tanda = len(re.findall(r'[,.!?:;]\s', baca)); m = dict(laju=round(laju, 1), jeda=round(max([b - a for a, b in J] + [0]), 2), nada=round(nada(w), 1)); c = []
    if laju > 8.6: c.append('terlalu cepat')
    if laju < 3.8: c.append('terlalu lambat, atau ada kata yang terulang')
    if m['jeda'] > .65: c.append('ada jeda panjang di tengah kalimat')
    if len([1 for a, b in J if b - a > .28]) > tanda: c.append('berhenti di tempat yang tidak ada tanda bacanya')
    if m['nada'] < 2.5 and suku(baca) > 8: c.append('nadanya datar')
    if np.sqrt((w[-int(.02 * SR):] ** 2).mean()) > .05 and np.sqrt((w[-int(.14 * SR):-int(.1 * SR)] ** 2).mean()) > .12: c.append('ujungnya terpotong')
    return {**m, 'cacat': c}
def rekam(T, baca, gaya, laju, kunci, n):
    np.random.seed((int(kunci[:7], 16) + n * 7919) % 2 ** 32); random.seed(kunci + str(n)); w, _ = T.synthesize(baca, voice_style=T.get_voice_style(gaya), lang='id', total_steps=16, speed=laju); return np.asarray(w).squeeze().astype('f')
def pilih(T, baca, gaya, laju, kunci):  # dua rekaman; yang ketiga hanya bila keduanya berbeda jauh atau ada cacatnya
    R = []
    for n in range(3):
        w = rapikan(rekam(T, baca, gaya, laju, kunci, n)); R.append((w, mutu(w, baca))); L = [len(x) for x, _ in R]
        if n == 1 and not any(m['cacat'] for _, m in R) and max(L) / min(L) < 1.06: break
    t = np.median([len(x) for x, _ in R]); return min(R, key=lambda r: len(r[1]['cacat']) * 10 + abs(len(r[0]) - t) / t * 5 - min(r[1]['nada'], 11) * .03)
# Telinga: rekaman didengarkan model dikte Apple di Mac ini, lalu dicocokkan dengan kalimatnya. Diukur 1 Jan 2027 dengan 48 kalimat Koreal: 31 terdengar persis, sisanya istilah medis, bentuk santai, atau kata yang memang kurang jelas
# Istilah, merek, dan angka tidak dinilai, karena model diktenya tidak mengenalnya
ISTILAH = set('hyaluronic acid fibroblas dermis epidermis kolagen elastin keratin melanin melanosit sebum serum botox filer filler booster skin pdrn exosome peptide niacinamide retinol ceramide glowing koreal chat'.split())
try: ISTILAH |= {k for p in json.load(open(os.path.join(D, '../../pengetahuan/produk.json')))['produk'] for k in re.findall('[a-z]{3,}', p['nama'].lower())}  # semua merek yang dijual
except (OSError, KeyError, ValueError): pass
def telinga():  # alat pendengarnya, dirakit sekali. None: bukan Mac, atau modelnya belum diunduh
    if sys.platform != 'darwin': return None
    a, b = os.path.join(D, 'telinga.swift'), os.path.join(D, 'telinga')
    try:
        if not os.path.exists(b) or os.path.getmtime(b) < os.path.getmtime(a): t = f'{b}.{os.getpid()}'; subprocess.run(['swiftc', '-O', '-o', t, a], check=True, capture_output=True, timeout=90); os.replace(t, b)
        return b if subprocess.run([b, '--siap'], capture_output=True, text=True, timeout=20).stdout.strip() == 'ya' else None
    except (OSError, subprocess.SubprocessError): return None
def dengar(alat, W):  # diberi hening di kedua ujung; tanpa itu kata terakhirnya sering tidak tertulis
    P = tempfile.mkdtemp('-telinga'); F = []
    for n, w in enumerate(W): F.append(os.path.join(P, f'{n}.wav')); sf.write(F[-1], np.r_[np.zeros(int(.3 * SR), 'f'), w, np.zeros(int(.9 * SR), 'f')], SR)
    try: return [json.loads(l)['teks'] for l in subprocess.run([alat, *F], capture_output=True, text=True, timeout=60, check=True).stdout.splitlines()]
    except (OSError, ValueError, subprocess.SubprocessError): return [None] * len(W)
    finally: shutil.rmtree(P, ignore_errors=True)
def kurang_jelas(teks, hasil):  # kata biasa di kalimat yang tidak ada di yang terdengar
    if hasil is None: return []
    hasil = re.sub(r'\d+', lambda m: bilang(int(m[0])), hasil)  # pendengarnya menulis "lima" sebagai 5
    rata = lambda t: re.sub(r'[^a-z0-9]', '', re.sub(r'\b(ga|gak|nggak|enggak)\b', 'enggak', t.lower())); K = teks.split(); R = [rata(k) for k in K]; cocok = np.zeros(sum(map(len, R)), bool)
    for m in difflib.SequenceMatcher(None, ''.join(R), rata(hasil), autojunk=False).get_matching_blocks(): cocok[m.a:m.a + m.size] = True
    X, n, N = [], 0, np.cumsum([0] + [len(r) for r in R]); asing = lambda r: bool({r, re.sub('nya$', '', r)} & (ISTILAH | set(BACA) - {'ga', 'nggak'})); luput = [asing(r) and cocok[N[i]:N[i + 1]].mean() < .7 for i, r in enumerate(R)]  # istilah yang tidak dikenali menyeret kata di sebelahnya
    for i, (k, r) in enumerate(zip(K, R)):
        c = cocok[n:n + len(r)]; n += len(r); nama = i and k[:1].isupper() and not re.search(r'[.!?]$', K[i - 1])
        if len(r) > 2 and c.mean() < .7 and not nama and not re.search(r'\d', k) and not asing(r) and not any(luput[max(0, i - 1):i + 2]): X.append(re.sub(r'[^\w-]', '', k))
    return X
# Satu tarikan: beberapa kalimat direkam sekaligus, jadi nadanya mengalir seperti orang bercerita, lalu dipotong di jedanya (pemilik, 1 Jan 2027: suara per kalimat "aneh feel nya, jeda nya terlalu lama")
ALUR_LAJU = 1.08  # dipercepat sedikit dari laju narator: sekitar 6,5 sampai 7 suku kata per detik, seperti pengisi suara iklan
JEDA_DALAM = .2  # jeda di tengah kalimat paling lama segini
def kelompok(B, maks=230):  # kalimat dibagi jadi tarikan yang panjangnya seimbang; lebih dari 300 huruf dipotong sendiri oleh modelnya
    n = len(B); g = max(1, -(-sum(map(len, B)) // maks)); tot = sum(map(len, B)); K, kini, t = [], [], 0
    for i, b in enumerate(B):
        kini.append(i); t += len(b)
        if len(K) < g - 1 and t >= tot * (len(K) + 1) / g: K.append(kini); kini = []
    return K + ([kini] if kini else [])
def belah(w, B):  # letak jeda antar kalimat: yang waktunya paling dekat dengan hitungan suku kata, dan yang panjang didahulukan
    N = len(B) - 1
    if not N: return [w]
    J = jeda(w); M = len(J)
    if M < N: return None
    S = np.cumsum([suku(b) for b in B]); diam = np.cumsum([0] + [b - a for a, b in J]); bicara = len(w) / SR - diam[-1]; p = [a - diam[i] for i, (a, _) in enumerate(J)]; harap = S[:-1] / S[-1] * bicara
    D = np.full((N + 1, M + 1), np.inf); D[0] = 0; A = np.zeros((N + 1, M + 1), int)
    for k in range(1, N + 1):
        for j in range(k, M + 1):
            x = D[k - 1][j - 1] + (p[j - 1] - harap[k - 1]) ** 2 - (J[j - 1][1] - J[j - 1][0]) * .6; D[k][j], A[k][j] = (x, 1) if x <= D[k][j - 1] else (D[k][j - 1], 0)
    X, j = [], M
    for k in range(N, 0, -1):
        while not A[k][j]: j -= 1
        X.append(j - 1); j -= 1
    X = X[::-1]
    if max(abs(p[x] - h) for x, h in zip(X, harap)) > .7: return None
    T = [0, *[int(sum(J[x]) / 2 * SR) for x in X], len(w)]; return [w[a:b] for a, b in zip(T, T[1:])]
def rapatkan(w):  # jeda di tengah kalimat dipendekkan dari bagian senyapnya
    for a, b in reversed(jeda(w)):
        if b - a > JEDA_DALAM + .03: m, k = (a + b) / 2, (b - a - JEDA_DALAM) / 2; i, j = int((m - k) * SR), int((m + k) * SR); n = int(.008 * SR); x = w[i - n:i] * np.linspace(1, 0, n) + w[j - n:j] * np.linspace(0, 1, n); w = np.r_[w[:i - n], x, w[j:]]
    return w
def ratakan(w, b):  # kalimat yang jauh lebih pelan dari yang lain dipercepat paling banyak 12 persen, nadanya tetap
    k = min(1.12, 6. / mutu(w, b)['laju'])
    if k < 1.03: return w
    a, z = tempfile.mktemp('.wav'), tempfile.mktemp('.wav'); sf.write(a, w, SR)
    try: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-af', f'atempo={k:.4f}', z], check=True); return sf.read(z, dtype='float32')[0]
    finally: [os.remove(x) for x in (a, z) if os.path.exists(x)]
def alur(buat, teks, baca, khusus, alat):  # dua sampai enam tarikan, dipakai yang semua kalimatnya jelas dan nadanya paling hidup. None: tidak ada yang bisa dipotong dengan pasti
    baik = None; layak = 0
    for n in range(6):
        w = rapikan(buat(n)); K = belah(w, baca)
        if not K: continue
        w0 = .115 / np.sqrt((w[abs(w) > .01] ** 2).mean()); K = [np.tanh(ratakan(rapatkan(rapikan(k)), b) * w0) for k, b in zip(K, baca)]; h = dengar(alat, K) if alat else [None] * len(K); C = [mutu(k, b)['cacat'] for k, b in zip(K, baca)]; X = [[] if c else kurang_jelas(t, x) for t, x, c in zip(teks, h, khusus)]; nilai = sum(map(len, C)) * 20 + sum(map(len, X)) * 10 - min(nada(w), 12); layak += not (any(C) or any(X))
        if baik is None or nilai < baik[0]: baik = (nilai, K, X, h)
        if n and layak >= 2: break
    return baik
def ucap(q):
    S = os.path.join(tempfile.gettempdir(), 'koreal-suara'); os.makedirs(S, exist_ok=True); os.makedirs(q['folder'], exist_ok=True); T = None; H = []; alat = telinga()
    baca_ = lambda b: b.get('baca') or ' '.join(lisan_semua(b['teks'].split())); ALUR = {}
    if q.get('alur'):
        Q = q['baris']; B = [baca_(b) for b in Q]; gaya, laju, _ = TOKOH[Q[0]['siapa']]; laju = round(laju * ALUR_LAJU * Q[0].get('laju', 1), 3)
        for G in kelompok(B):
            b = [B[i] for i in G]; kunci = hashlib.sha1(f'alur4|{"|".join(b)}|{gaya}|{laju}'.encode()).hexdigest()[:20]; F = [os.path.join(S, f'{kunci}-{i}.wav') for i in range(len(G))]; catat = os.path.join(S, kunci + ('.dengar' if alat else '.ukur'))
            if not (os.path.exists(catat) and all(map(os.path.exists, F))):
                if T is None:
                    from supertonic import TTS
                    T = TTS(model_dir=os.path.join(D, 'model'), auto_download=False)
                H_ = alur(lambda n: rekam(T, ' '.join(b), gaya, laju, kunci, n), [Q[i]['teks'] for i in G], b, [bool(Q[i].get('baca')) for i in G], alat)
                if not H_: continue  # kembali ke rekaman per kalimat
                for f, w in zip(F, H_[1]): sf.write(f + '.baru.wav', w, SR); os.replace(f + '.baru.wav', f)
                json.dump([dict(hilang=x, terdengar=h) for x, h in zip(H_[2], H_[3])], open(catat + '.baru', 'w'), ensure_ascii=False); os.replace(catat + '.baru', catat)
            for i, f, x in zip(G, F, json.load(open(catat))): ALUR[i] = (f, x)
    for no, b in enumerate(q['baris']):
        gaya, laju, nada_ = TOKOH[b['siapa']]; laju *= b.get('laju', 1); baca = baca_(b); kunci = hashlib.sha1(f'{baca}|{gaya}|{laju:.3f}|{nada_}|{"1" if b["siapa"] != "narator" else "2"}'.encode()).hexdigest()[:20]; f = os.path.join(S, kunci + '.wav')
        def buat(cepat, n=None):  # satu kalimat jadi: direkam, diberi nada tokohnya, lalu dirapikan. n kosong: yang terbaik dari dua atau tiga rekaman
            nonlocal T
            if T is None:
                from supertonic import TTS
                T = TTS(model_dir=os.path.join(D, 'model'), auto_download=False)
            w = pilih(T, baca, gaya, cepat, kunci)[0] if n is None else rekam(T, baca, gaya, cepat, kunci, n)
            if nada_ != 1:
                a, z = f + '.a.wav', f + '.z.wav'; sf.write(a, w, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-af', f'asetrate={int(SR * nada_)},aresample={SR},atempo={.97 / nada_:.4f}', z], check=True); w, _ = sf.read(z, dtype='float32'); os.remove(a); os.remove(z)
            w = rapikan(w); return np.tanh(w * (.115 / np.sqrt((w[abs(w) > .01] ** 2).mean())))
        def taruh(w): sf.write(f + '.baru.wav', w, SR); os.replace(f + '.baru.wav', f)
        def nilai(w): h = dengar(alat, [w])[0] if alat else None; return mutu(w, baca)['cacat'], [] if b.get('baca') else kurang_jelas(b['teks'], h), h
        if no in ALUR: f = ALUR[no][0]
        if not os.path.exists(f): taruh(buat(laju, None if b['siapa'] == 'narator' else 0))
        catat = f + ('.dengar' if alat else '.ukur')
        if no not in ALUR and not os.path.exists(catat):  # rekaman yang cacat atau kurang jelas diulang sendiri, paling banyak lima kali, lalu yang terbaik dipakai
            c, x, h = nilai(sf.read(f, dtype='float32')[0]); pelan = .92 if 'terlalu cepat' in c else 1.06 if any('lambat' in k for k in c) else 1.
            for n, k in enumerate((.97, .93, 1., .95, .9), 3):
                if not c and not x: break
                w = buat(laju * pelan * k, n); c2, x2, h2 = nilai(w)
                if len(c2) * 2 + len(x2) < len(c) * 2 + len(x): taruh(w); c, x, h = c2, x2, h2
            json.dump(dict(hilang=x, terdengar=h), open(catat + '.baru', 'w'), ensure_ascii=False); os.replace(catat + '.baru', catat)
        x = ALUR[no][1] if no in ALUR else json.load(open(catat)); w, _ = sf.read(f, dtype='float32'); o = os.path.join(q['folder'], b['id'] + '.wav'); sf.write(o, w, SR); bk, lb = mulut(w); m = mutu(w, baca); m['cacat'] += [f'kurang jelas di kata "{k}". Ganti dengan kata lain' for k in x['hilang']]
        H.append(dict(id=b['id'], siapa=b['siapa'], berkas=o, lama=round(len(w) / SR, 3), baca=baca, terdengar=x['terdengar'], mutu=m, kata=waktu_kata(b['teks'], w), buka=bk, lebar=lb))
    json.dump(H, open(os.path.join(q['folder'], 'hasil.json'), 'w'), ensure_ascii=False); print('✓', len(H), 'kalimat', round(sum(h['lama'] for h in H), 1), 'detik' + ('' if alat else ' · ucapannya belum didengar ulang: jalankan alat/suara/pasang-suara.sh di Mac'))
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
def cocok(q):  # geser berapa detik suara di video dibanding jadwalnya, dan seberapa jelas terdengar di atas musik
    f = tempfile.mktemp('.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', q['video'], '-vn', '-ac', '1', '-ar', str(SR), f], check=True); y, _ = sf.read(f, dtype='float32'); os.remove(f); H = []; e = lambda x: np.sqrt(np.convolve(x ** 2, np.ones(441) / 441, 'same'))[::147]; E = e(y); fps = SR / 147
    for b in q['baris']:
        w = e(sf.read(b['berkas'], dtype='float32')[0]); i = int(b['mulai'] * fps); j = int(.5 * fps); w = w - w.mean(); S = []
        for d in range(-j, j + 1):
            x = E[max(0, i + d):max(0, i + d) + len(w)]
            S.append(-1 if i + d < 0 or len(x) < len(w) * .97 else float(np.corrcoef(x, w[:len(x)])[0, 1]))
        k = int(np.argmax(S)); H.append(dict(id=b['id'], geser=round((k - j) / fps, 3), mirip=round(S[k], 2)))
    json.dump(H, open(q['keluar'], 'w'))
if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ('ucap', 'campur', 'cocok'): sys.exit('pakai: bicara.py ucap|campur|cocok minta.json')
    {'ucap': ucap, 'campur': campur, 'cocok': cocok}[sys.argv[1]](json.load(open(sys.argv[2])))
