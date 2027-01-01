#!/bin/bash
# Menyalakan dashboard dan Claude + Telegram. Tutup dengan Ctrl+C / /exit.
set -euo pipefail
cd "$(dirname "$0")"
export PATH="$HOME/.bun/bin:$HOME/.local/bin:$PATH"
command -v claude >/dev/null || { echo "Jalankan ./pasang.sh dulu."; exit 1; }
export PORT="${PORT:-4173}"
kantor(){ curl -fs -m 2 "http://localhost:$PORT/api/keadaan" 2>/dev/null | grep -q '"bisnis":"Koreal"'; }
if kantor; then echo "Dashboard sudah menyala, dipakai yang itu."
else
  node dashboard/server.mjs >/dev/null 2>&1 & D=$!
  trap 'kill $D 2>/dev/null || true' EXIT
  sleep 1
fi
if kantor; then open "http://localhost:$PORT"; else echo "Dashboard belum menyala: alamat $PORT dipakai program lain. Coba: PORT=4180 ./mulai.sh"; fi
# Video yang diunduh dari Google Flow langsung tersimpan di folder kontennya. Ikut mati saat kantor ditutup
mkdir -p data; node alat/unduhan.mjs jaga >>data/unduhan.log 2>&1 & U=$!
trap 'kill ${D:-} $U 2>/dev/null || true' EXIT
# Bot kantor memakai folder sendiri, supaya sesi Claude dari proyek lain tidak merebut botnya
export TELEGRAM_STATE_DIR="$HOME/.claude/channels/telegram-koreal"
if ! claude plugin list 2>/dev/null | grep -q 'telegram@claude-plugins-official'; then
  echo "Memasang plugin Telegram resmi dari Anthropic"
  claude plugin marketplace add anthropics/claude-plugins-official || true
  claude plugin install telegram@claude-plugins-official || echo "Plugin belum terpasang. Di Claude ketik: /plugin install telegram@claude-plugins-official"
fi
[ -s "$TELEGRAM_STATE_DIR/.env" ] || ./sambung-telegram.sh || echo "Telegram belum tersambung, kantor tetap dibuka di sini."
# caffeinate: Mac tidak tidur selama kantor buka (colok charger, layar laptop tetap terbuka)
# Plugin Telegram tidak selalu menyala sendiri saat Claude dibuka, jadi langsung disambungkan
caffeinate -is claude "/mcp reconnect plugin:telegram:telegram" --channels plugin:telegram@claude-plugins-official
