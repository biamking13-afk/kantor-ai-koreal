# Adegan Three.js

Untuk proses produk: cairan, molekul, kamera yang bergerak bebas, gerak lambat, peralihan. Orang, wajah, dan gerakan mengoleskan produk tetap dibuat di Blender.

- `mesin.js`: mesin gambar (cahaya, bayangan lembut, kulit tembus cahaya, pantulan, air yang membiaskan latar, blur lensa dan gerak).
- `serum.js`: adegan serum 16 detik. Urutan kamera ada di `KAM`, waktu tiap bagian di `TI`, `T1`, `T2`, `T3`, gerak lambat di `LAJU`.
- `kulit.json` dan `kulit.bin`: bentuk kulit dari Blender. Diekspor ulang dengan `ekspor3.py`.
- `three.module.js`, `three.core.js`: Three.js r187, lisensi MIT (https://threejs.org).

```bash
node render.mjs serum FOLDER/uji 16 0.5,2.5,9   # lihat beberapa detik dulu
node render.mjs serum FOLDER/serum              # semua gambar
bash ../susun-bank.sh FOLDER                    # simpan ke bank
```
