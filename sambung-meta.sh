#!/bin/bash
# Menyimpan token Meta Ads. Dijalankan pemilik di Terminal; ketikan token tidak terlihat dan tidak lewat Claude.
# Hanya membaca nama akun iklan untuk memastikan token benar. Tidak membuat atau mengubah iklan.
set -euo pipefail
cd "$(dirname "$0")"
export PATH="$HOME/.local/bin:$PATH"
[ -t 0 ] || { echo "Jalankan di Terminal, bukan lewat Claude."; exit 1; }
command -v meta >/dev/null || { echo "Meta Ads CLI belum ada. Jalankan ./pasang.sh dulu."; exit 1; }
[ -f .env ] || cp .env.contoh .env
chmod 600 .env
AKUN="$(sed -n "s/^AD_ACCOUNT_ID=//p" .env | tr -d "\"' " | head -1)"
[ -n "$AKUN" ] || AKUN="$(sed -n 's/^AD_ACCOUNT_ID=//p' .env.contoh | head -1)"
stty -echo; trap 'stty echo' EXIT # ketikan tersembunyi selama skrip berjalan
echo "Akun iklan: $AKUN"
echo "Tempel token system user Meta, lalu tekan Enter. Token tidak akan terlihat di layar."
for i in 1 2 3; do
  read -rsp "Token: " T; echo; T="$(printf %s "$T" | tr -d '[:space:]')"
  if ! [[ "$T" =~ ^[A-Za-z0-9_-]{50,}$ ]]; then echo "Itu bukan bentuk token Meta. Salin ulang seluruhnya."; continue; fi
  if J="$(ACCESS_TOKEN="$T" AD_ACCOUNT_ID="$AKUN" meta --no-input --no-color -o json ads adaccount get 2>&1)"; then
    ( umask 077; { printf 'ACCESS_TOKEN=%s\nAD_ACCOUNT_ID=%s\n' "$T" "$AKUN"; grep -vE '^(ACCESS_TOKEN|AD_ACCOUNT_ID)=' .env || true; } > .env.baru )
    mv .env.baru .env; unset T
    N="$(printf %s "$J" | sed -nE 's/.*"name": *"([^"]+)".*/\1/p' | head -1)"
    echo "Token benar dan tersimpan. Akun iklan: ${N:-$AKUN}"
    echo "Batas budget tidak berubah. Selama masih 0, iklan tidak bisa diaktifkan."; exit 0
  fi
  case "$J" in
    *"(190)"*) echo "Meta menolak token ini. Mungkin salah salin atau sudah kedaluwarsa." ;;
    *"API error"*) echo "Token terbaca, tetapi belum punya akses ke akun iklan $AKUN. Tambahkan system user ke akun itu, lalu coba lagi." ;;
    *) echo "Tidak bisa menghubungi Meta. Cek internet, lalu coba lagi." ;;
  esac
done
echo "Token belum tersimpan. Jalankan lagi: ./sambung-meta.sh"; exit 1
