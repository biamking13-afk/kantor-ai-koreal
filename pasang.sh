#!/bin/bash
# Installer Kantor AI Koreal (macOS). "./pasang.sh --cek" hanya memeriksa, tanpa memasang apa pun.
set -euo pipefail
cd "$(dirname "$0")"
CEK=0; [ "${1:-}" = "--cek" ] && CEK=1
KURANG=0
[ "$(uname)" = Darwin ] || { echo "Installer ini baru untuk macOS."; exit 1; }
perlu(){ # nama, perintah uji, perintah pasang
  if eval "$2" >/dev/null 2>&1; then echo "✓ $1"; return; fi
  if [ $CEK = 1 ]; then echo "✗ $1 belum ada"; KURANG=$((KURANG+1)); return; fi
  echo "→ memasang $1"; eval "$3"; hash -r
  eval "$2" >/dev/null 2>&1 || { echo "GAGAL: $1 belum terbaca setelah dipasang."; exit 1; }
}
export PATH="$HOME/.bun/bin:$HOME/.local/bin:$PATH"
if ! command -v brew >/dev/null; then echo "✗ Homebrew belum ada. Pasang dari https://brew.sh lalu ulangi."; [ $CEK = 1 ] && KURANG=$((KURANG+1)) || exit 1; fi
perlu "Node.js 20+" 'node -e "process.exit(+process.versions.node.split(\".\")[0]>=20?0:1)"' 'brew install node'
perlu "ffmpeg" 'command -v ffmpeg' 'brew install ffmpeg'
perlu "Google Chrome" '[ -d "/Applications/Google Chrome.app" ]' 'brew install --cask google-chrome'
perlu "Claude Code" 'command -v claude' 'npm install -g @anthropic-ai/claude-code'
perlu "Bun" 'command -v bun' 'brew install bun'
perlu "Suara AI" "[ -x alat/suara/env/bin/python ] && [ -s alat/suara/model/onnx/vector_estimator.onnx ]" "./alat/suara/pasang-suara.sh"
perlu "Meta Ads CLI resmi" 'command -v meta' 'command -v uv >/dev/null || brew install uv; uv tool install --python 3.12 meta-ads'
[ -x "/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex" ] && echo "✓ Aplikasi ChatGPT (pembuat foto)" || echo "! Aplikasi ChatGPT belum ada. Pasang dari https://chatgpt.com/download lalu login, supaya foto bahan bisa dibuat. Tanpa ini, desain tetap jalan memakai foto yang sudah ada"
SISA=$(df -g . | awk 'NR==2{print $4}'); [ "$SISA" -ge 15 ] && echo "✓ Disk kosong ${SISA} GB" || echo "! Disk tinggal ${SISA} GB, kosongkan dulu"
echo; echo "Uji pengaman:"; node alat/uji.mjs
[ $CEK = 1 ] && { echo; echo "Belum ada: $KURANG"; exit 0; }
[ -f .env ] || { cp .env.contoh .env; chmod 600 .env; }
echo; echo "Selesai. Lanjutkan ke BACA-DULU.md bagian 2 (login dan Telegram)."
