# Membuat ulang atau menambah adegan 3D

Tidak diperlukan untuk membuat video sehari-hari. Dipakai hanya bila bentuk, kamera, atau orangnya mau diubah. Perlu Blender 5.x dan `ffmpeg`.

```bash
# adegan dalam kulit: 552 gambar, uji di Mac M3 sekitar 1,5 sampai 2 jam
blender -b --factory-startup --python kulit3d.py -- FOLDER/dalam 1 24 0:552
# orang dan zoom ke pipi: 115 gambar, sekitar 20 menit
blender -b --factory-startup --python orang3d.py -- orang.blend FOLDER/orang 1 24 0:115
# kolagen, pori, pigmen: masing-masing 116 gambar, sekitar 25 menit
ADEGAN=kolagen blender -b --factory-startup --python tambahan3d.py -- FOLDER/kolagen 1 24 semua
# penutup tanpa molekul HA: 94 gambar
TANPA_HA=1 blender -b --factory-startup --python kulit3d.py -- FOLDER/tutup 1 24 458:552
# lihat beberapa detik saja, ukuran setengah
blender -b --factory-startup --python orang3d.py -- orang.blend FOLDER/uji .5 24 0.3,1.6
# serum (tetes, resap, ikat): Three.js, 384 gambar, sekitar 10 menit
node threejs/render.mjs serum FOLDER/serum
# simpan ke bank
bash susun-bank.sh FOLDER   # adegan yang tidak ada di FOLDER dilewati, yang lama tetap
```

Kalau terputus, jalankan perintah yang sama: gambar yang sudah jadi dilewati. Jangan menjalankan dua render bersamaan, keduanya jadi lebih lambat. Laptop harus dicolok ke listrik.

Bentuk dasar kepala: Human Base Meshes v1.4.1, Blender Studio dan komunitas, lisensi CC0 (https://www.blender.org/download/demo-files/). Kulit, mata, rambut, baju, dan semua isi kulit dibuat kode.
