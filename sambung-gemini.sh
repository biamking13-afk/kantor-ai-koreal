#!/bin/bash
# Menyimpan API key Gemini di Keychain Mac. Dijalankan pemilik di Terminal; ketikan kunci tidak terlihat dan tidak lewat Claude.
# Hanya membaca daftar model untuk memastikan kunci benar. Tidak membuat video dan tidak memakai saldo.
set -euo pipefail
[ -t 0 ] || { echo "Jalankan di Terminal, bukan lewat Claude."; exit 1; }
stty -echo; trap 'stty echo' EXIT # ketikan tersembunyi selama skrip berjalan
echo "Tempel API key dari aistudio.google.com/apikey, lalu tekan Enter. Kunci tidak akan terlihat di layar."
for i in 1 2 3; do
  read -rsp "API key: " T; echo; T="$(printf %s "$T" | tr -d '[:space:]')"
  if ! [[ "$T" =~ ^[A-Za-z0-9._-]{30,200}$ ]]; then echo "Itu bukan bentuk API key. Salin ulang seluruhnya."; continue; fi
  # kunci dikirim lewat stdin, supaya tidak terlihat di daftar proses
  J="$(printf 'url = "https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000"\nheader = "x-goog-api-key: %s"\n' "$T" | curl -s -m 20 -K - || true)"
  case "$J" in
    *'"models"'*)
      printf 'add-generic-password -U -a koreal -s koreal-gemini -w "%s"\n' "$T" | security -i >/dev/null
      [ "$(security find-generic-password -a koreal -s koreal-gemini -w 2>/dev/null)" = "$T" ] || { echo "Kunci benar, tetapi gagal disimpan di Keychain."; exit 1; }
      unset T; echo "Kunci benar dan tersimpan di Keychain."
      case "$J" in *gemini-omni-1.2-flash*) echo "Model video ditemukan. Kabari Claude lewat Telegram: sudah." ;; *) echo "Catatan: model video belum terlihat di kunci ini. Pastikan penagihan sudah aktif di AI Studio." ;; esac
      exit 0 ;;
    *'"error"'*) echo "Google menolak kunci ini. Salin yang terbaru dari AI Studio." ;;
    *) echo "Tidak bisa menghubungi Google. Cek internet, lalu coba lagi." ;;
  esac
done
echo "Kunci belum tersimpan. Jalankan lagi: ./sambung-gemini.sh"; exit 1
