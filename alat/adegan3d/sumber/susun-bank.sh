#!/bin/bash
# Mengubah hasil render menjadi bank adegan. Pakai: bash susun-bank.sh FOLDER
# FOLDER berisi satu atau beberapa subfolder adegan (dalam, orang, kolagen, pori, pigmen, tutup, injeksi, serum). Yang tidak ada dilewati.
set -euo pipefail
F=$(cd "$1" && pwd); O=$(cd "$(dirname "$0")/.." && pwd); ada=0
# pewarnaan pembuka: kulit lebih hidup, baju tetap putih
WARNA="format=gbrp,curves=master='0/0 .25/.25 .6/.665 1/1',vibrance=intensity=.12,colorbalance=rm=.02:gm=-.022:bm=.012:rh=.012:gh=-.018:bh=.008,"
proses(){ # nama jumlah huruf-depan nomor-awal crf pewarnaan
  local d="$F/$1"; [ -d "$d" ] || return 0
  for ((i = $4; i < $4 + $2; i++)); do n=$(printf '%s%04d' "$3" "$i"); [ -s "$d/$n.jpg" ] && [ -s "$d/$n.json" ] || { echo "BATAL: $1/$n belum ada"; exit 1; }; done
  ffmpeg -v error -y -framerate 24 -start_number "$4" -i "$d/$3%04d.jpg" -frames:v "$2" -vf "${6:-}scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf "$5" -g 24 -colorspace bt709 -color_primaries bt709 -color_trc bt709 "$O/$1.baru.mp4"
  [ "$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$O/$1.baru.mp4")" = "$2" ] || { rm -f "$O/$1.baru.mp4"; echo "BATAL: $1 tidak lengkap"; exit 1; }
  node -e 'const f=require("fs"),[d,h,a,j,t,n]=process.argv.slice(1),T=f.existsSync(t)?JSON.parse(f.readFileSync(t)):{};T[n]=Object.fromEntries(Array.from({length:+j},(_,i)=>[i,Object.fromEntries(Object.entries(JSON.parse(f.readFileSync(`${d}/${h}${String(+a+i).padStart(4,"0")}.json`))).map(([k,v])=>[k,v.slice(0,2)]))]));f.writeFileSync(t+".baru",JSON.stringify(T));f.renameSync(t+".baru",t)' "$d" "$3" "$4" "$2" "$O/titik.json" "$1"
  mv "$O/$1.baru.mp4" "$O/$1.mp4"; ada=1; echo "✓ $1 · $2 gambar · $(du -h "$O/$1.mp4" | cut -f1)"
}
proses dalam 552 f 0 14; proses orang 115 o 0 13 "$WARNA"
for a in kolagen pori pigmen; do proses $a 116 f 0 14; done
proses tutup 94 f 458 14; proses injeksi 196 f 120 14; proses serum 384 s 0 14
[ $ada = 1 ] || { echo "BATAL: tidak ada adegan di $F"; exit 1; }
