#!/bin/bash
# Memasang suara AI (Supertonic 3) di komputer ini: Python khusus (130 MB) dan modelnya (400 MB) dari huggingface.co/Supertone/supertonic-3.
# Aman diulang: yang sudah ada dan utuh tidak diunduh lagi. Lisensi model: LISENSI-MODEL.txt.
set -euo pipefail
cd "$(dirname "$0")"
command -v uv >/dev/null || { command -v brew >/dev/null && brew install uv || { echo "GAGAL: uv belum ada. Pasang dari https://docs.astral.sh/uv/"; exit 1; }; }
if ! env/bin/python -c 'import supertonic, onnxruntime, soundfile, numpy' 2>/dev/null; then
  echo "→ menyiapkan Python untuk suara"; uv venv -q --clear --python 3.12 env
  uv pip install -q --python env/bin/python supertonic==1.3.1 onnxruntime==1.32.0 numpy==2.6.0 soundfile==0.14.0
fi
env/bin/python - <<'PY'
import hashlib, os, sys
REPO, VERSI = 'Supertone/supertonic-3', '724fb5abbf5502583fb520898d45929e62f02c0b'
SIDIK = {'onnx/duration_predictor.onnx': 'c3eb91414d5ff8a7a239b7fe9e34e7e2bf8a8140d8375ffb14718b1c639325db', 'onnx/text_encoder.onnx': 'c7befd5ea8c3119769e8a6c1486c4edc6a3bc8365c67621c881bbb774b9902ff', 'onnx/tts.json': '42078d3aef1cd43ab43021f3c54f47d2d75ceb4e75f627f118890128b06a0d09', 'onnx/unicode_indexer.json': '9bf7346e43883a81f8645c81224f786d43c5b57f3641f6e7671a7d6c493cb24f', 'onnx/vector_estimator.onnx': '883ac868ea0275ef0e991524dc64f16b3c0376efd7c320af6b53f5b780d7c61c', 'onnx/vocoder.onnx': '085de76dd8e8d5836d6ca66826601f615939218f90e519f70ee8a36ed2a4c4ba', 'voice_styles/F1.json': 'bbdec6ee00231c2c742ad05483df5334cab3b52fda3ba38e6a07059c4563dbc2', 'voice_styles/F3.json': '12f6ef2573baa2defa1128069cb59f203e3ab67c92af77b42df8a0e3a2f7c6ab', 'voice_styles/F4.json': 'c2fa764c1225a76dfc3e2c73e8aa4f70d9ee48793860eb34c295fff01c2e032b'}
def utuh(f): p = os.path.join('model', f); return os.path.exists(p) and hashlib.file_digest(open(p, 'rb'), 'sha256').hexdigest() == SIDIK[f]
if not all(map(utuh, SIDIK)):
    print('→ mengunduh model suara', flush=True); os.environ['HF_HUB_DISABLE_TELEMETRY'] = '1'
    from huggingface_hub import snapshot_download
    snapshot_download(REPO, revision=VERSI, local_dir='model', allow_patterns=['onnx/*', 'voice_styles/*', 'LICENSE', 'config.json'])
rusak = [f for f in SIDIK if not utuh(f)]
if rusak: sys.exit('GAGAL: berkas suara tidak utuh: ' + ', '.join(rusak))
print('✓ Suara AI siap')
PY
# Pemeriksa salah ucap: model dikte bahasa Indonesia dari Apple (sekitar 330 MB), hanya di macOS 26 ke atas. Tanpa ini suaranya tetap jadi, hanya tidak didengar ulang
if [ "$(uname)" = Darwin ] && [ "$(sw_vers -productVersion | cut -d. -f1)" -ge 26 ] && command -v swiftc >/dev/null; then
  swiftc -O -o telinga telinga.swift && { [ "$(./telinga --siap)" = ya ] && echo "✓ Pemeriksa ucapan siap" || { echo "→ mengunduh model dikte Indonesia dari Apple"; ./telinga --unduh; }; } || echo "Pemeriksa ucapan belum terpasang; suara tetap bisa dipakai"
fi
