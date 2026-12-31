#!/bin/bash
# Membuat ZIP untuk laptop/akun lain. Rahasia dan status sesi tidak ikut.
set -euo pipefail
cd "$(dirname "$0")"
N=$(basename "$PWD"); O="../$N-$(date +%Y%m%d).zip"; rm -f "$O"
( cd .. && zip -qr "$(basename "$O")" "$N" -x "$N/.env" "$N/data/*" "$N/.git/*" "*.DS_Store" "*__pycache__*" "$N/.claude/settings.local.json" "$N/alat/suara/env/*" "$N/alat/suara/model/*" )
if unzip -Z1 "$O" | grep -E '(^|/)\.env$'; then rm -f "$O"; echo "BATAL: .env ikut terkemas."; exit 1; fi
echo "$O"; shasum -a 256 "$O"
