#!/bin/bash
# Menyimpan token bot untuk kantor ini. Dijalankan pemilik di Terminal; ketikan token tidak terlihat dan tidak lewat Claude.
set -euo pipefail
D="${TELEGRAM_STATE_DIR:-$HOME/.claude/channels/telegram-koreal}"; F="$D/.env"
[ -t 0 ] || { echo "Jalankan di Terminal, bukan lewat Claude."; exit 1; }
stty -echo; trap 'stty echo' EXIT # ketikan tersembunyi selama skrip berjalan
echo "Tempel token bot dari @BotFather, lalu tekan Enter. Token tidak akan terlihat di layar."
for i in 1 2 3; do
  read -rsp "Token: " T; echo; T="$(printf %s "$T" | tr -d '[:space:]')"
  if ! [[ "$T" =~ ^[0-9]{6,}:[A-Za-z0-9_-]{30,}$ ]]; then echo "Itu bukan bentuk token bot. Coba lagi."; continue; fi
  # token dikirim ke Telegram lewat stdin curl, supaya tidak terlihat di daftar proses
  J="$(printf 'url = "https://api.telegram.org/bot%s/getMe"\n' "$T" | curl -s -m 15 -K - || true)"
  case "$J" in
    *'"ok":true'*) N="$(printf %s "$J" | sed -E 's/.*"username":"([^"]+)".*/\1/')"
      mkdir -p "$D"; chmod 700 "$D"; ( umask 077; printf 'TELEGRAM_BOT_TOKEN=%s\n' "$T" > "$F.baru" ); mv "$F.baru" "$F"; unset T
      echo "Token benar dan tersimpan. Bot Anda: @$N"; exit 0 ;;
    *'"ok":false'*) echo "Telegram menolak token ini. Mungkin sudah diganti di @BotFather, salin yang terbaru." ;;
    *) echo "Tidak bisa menghubungi Telegram. Cek internet, lalu coba lagi." ;;
  esac
done
echo "Token belum tersimpan. Jalankan lagi: ./sambung-telegram.sh"; exit 1
