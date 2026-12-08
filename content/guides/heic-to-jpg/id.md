---
title: HEIC ke JPG — yang perlu kamu tahu
updated: 2026-10-07
---

### Apa itu HEIC dan kenapa foto kamu berformat ini

Sejak iOS 11, iPhone menyimpan foto dalam format **HEIC** (High Efficiency Image Container) secara default. Dengan gambar yang sama, ukurannya kira-kira setengah dari JPG, dan bisa menyimpan hal yang tidak bisa disimpan JPG: warna 10-bit, peta kedalaman mode Potret, frame Live Photo, dan di iPhone terbaru juga data HDR.

Masalahnya ada di kompatibilitas. Windows butuh codec tambahan untuk membuka HEIC, banyak situs dan formulir unggah menolaknya, HP Android lama tidak bisa menampilkannya, dan hampir semua formulir yang meminta "foto maksimal 200 KB" mengharapkan JPG. Saat itulah kamu perlu mengubahnya.

### Cara konversi di sini

1. Tarik satu atau beberapa file `.heic` atau `.heif` ke kotak di atas — sekaligus banyak juga bisa.
2. Pilih JPG (lebih kecil, bisa dibuka di mana saja) atau PNG (tanpa kompresi lossy, lebih besar).
3. Unduh file satu per satu, atau semuanya sekaligus dalam satu ZIP.

Proses decoding berjalan **di browser kamu** menggunakan versi WebAssembly dari libheif, decoder open source yang juga dipakai aplikasi desktop. Foto tidak pernah diunggah ke server. Ini penting untuk HEIC, karena foto iPhone biasanya menyimpan lokasi GPS tempat foto diambil.

### Foto iPhone mana yang bisa dikonversi

| Foto | Bisa? | Catatan |
|---|---|---|
| Foto biasa (iOS 11–17) | Ya | Kasus paling umum |
| Foto HDR dari iOS 18 ke atas | Ya | Dikonversi ke JPG rentang standar |
| Mode Potret | Ya | Peta kedalaman dibuang, efek blur tetap ada |
| Live Photo | Ya | Kamu mendapat gambar diamnya; video pendeknya bukan bagian dari HEIC |
| Burst | Ya | Setiap frame adalah file terpisah |
| ProRAW (`.dng`) | Tidak | Itu format lain, bukan HEIC |

### JPG atau PNG?

Pilih **JPG** untuk hampir semua keperluan: berbagi, email, unggah ke formulir, cetak. Foto iPhone 12 MP biasanya berukuran 2–4 MB sebagai JPG kualitas tinggi. Pilih **PNG** hanya kalau kamu masih akan mengedit gambar dan tidak mau ada artefak kompresi sama sekali — ukurannya bisa tiga sampai lima kali lebih besar.

Kalau hasilnya masih terlalu besar untuk formulir, kompres lewat [Kompres Gambar](/compress-image) atau langsung ke ukuran tertentu seperti [100 KB](/compress-image-to-100kb).

### Masalah yang sering muncul

- **"Fotonya jadi miring setelah dikonversi."** HEIC menyimpan orientasi secara terpisah; konverter ini menerapkannya, jadi JPG hasilnya tegak. Kalau aplikasi lain menampilkannya miring, berarti aplikasi itu mengabaikan info orientasi.
- **"Warnanya agak lebih pudar."** Foto HDR dari iOS 18 ke atas harus diturunkan ke rentang standar agar muat di JPG. Ini wajar; fotonya akan terlihat sama seperti di layar non-HDR.
- **"Saya mau menghapus lokasi sebelum membagikan."** Konversi sudah meng-encode ulang gambar tanpa metadata aslinya. Untuk mengecek apa yang tersisa, pakai [EXIF viewer](/exif-viewer), atau [hapus metadata foto](/remove-metadata) apa pun.

### Supaya iPhone tidak menyimpan HEIC lagi

Di iPhone: **Pengaturan → Kamera → Format → Paling Kompatibel**. Foto baru akan disimpan sebagai JPG. Foto yang sudah ada tetap HEIC — untuk itulah konverter ini. Pilihan lain: **Pengaturan → Foto → Transfer ke Mac atau PC → Otomatis** membuat iPhone mengubah foto ke JPG saat kamu menyalinnya lewat kabel.
