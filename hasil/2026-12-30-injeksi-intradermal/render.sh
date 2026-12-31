#!/bin/bash
# Render semua adegan (bisa dilanjutkan bila terputus). bash render.sh FOLDER
set -uo pipefail
cd "$(dirname "$0")"; O="$1"; mkdir -p "$O"
for i in $(seq 90); do pgrep -f "MacOS/Blender -b" >/dev/null || break; sleep 30; done # tunggu render lain, paling lama 45 menit
echo "mulai $(date)"
r(){ blender -b --factory-startup --python "$1" -- "$O/$2" 1 24 "$3" 2>&1 | grep -E "^frame|Error|error" >> "$O/$2.log"; echo "$2 $3 selesai $(date)"; }
r wajah3d.py wajah 0:224
r injeksi3d.py dalam 120:316
r wajah3d.py wajah 404:576
W=$(ls "$O"/wajah/*.json | wc -l); D=$(ls "$O"/dalam/*.json | wc -l); echo "wajah $W/396 dalam $D/196"; [ $W -eq 396 ] && [ $D -eq 196 ]
