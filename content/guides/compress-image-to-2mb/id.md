---
title: Compress foto ke 2 MB tanpa mengurangi resolusi
updated: 2026-10-07
---

### 2 MB biasanya cukup untuk foto utuh

Berbeda dengan batas kecil seperti 100 KB, batas 2 MB jarang membuat piksel berkurang. Foto HP 12 megapiksel biasa (4.000 × 3.000) yang disimpan sebagai JPG kualitas tinggi beratnya sekitar 2,5–5 MB; membuatnya di bawah 2 MB biasanya hanya berarti kualitas JPG sedikit lebih rendah, yang sulit terlihat tanpa zoom 100%.

Kira-kira yang bisa diharapkan:

- **Foto HP 12 MP**: dalam banyak kasus muat di resolusi penuh, dengan kualitas sekitar 70–85%
- **Foto kamera 24 MP** (6.000 × 4.000): sering muat di ukuran penuh dengan kualitas lebih rendah; foto yang sangat detail sedikit dikecilkan
- **Mode 48–200 MP di HP**: apa pun di atas sekitar 16,7 megapiksel lebih dulu diskalakan ke batas kanvas browser (sekitar 4.700 × 3.500 untuk foto 4:3), lalu dikompres
- **Halaman hasil scan dan screenshot**: sebagai JPG dengan mudah di bawah 2 MB, bahkan di resolusi tinggi

Semua ini perkiraan: foto hutan lebat butuh lebih banyak byte daripada potret di depan tembok.

### Di mana batas 2 MB muncul

Ini angka bawaan yang sangat umum di formulir upload: portal dokumen, pendaftaran yang meminta scan KTP, ijazah, atau sertifikat, tiket layanan, platform sekolah dan kerja, lampiran forum dan chat, serta beberapa kolom foto profil. Sistem seperti ini biasanya menyimpan file aslinya, jadi foto resolusi penuh yang dikompres rapi lebih baik daripada foto yang dikecilkan berlebihan.

### Cara halaman ini kompres foto ke 2 MB

- Targetnya **2.000.000 byte**, jadi 2 MB dihitung dalam satuan desimal. File tetap muat bahkan di situs yang menghitung 1 MB tepat 1.000.000 byte, apalagi yang memakai 1.048.576. Panel hasil memakai satuan 1.024 byte, jadi file seperti itu tampil sekitar **1,91 MB** — itu normal.
- Alat ini mencoba kualitas dari 92% sampai 40% dan memakai yang tertinggi yang muat. Dimensi baru dikecilkan kalau di 40% pun masih terlalu besar — sesuatu yang jarang terjadi di 2 MB.
- JPG, PNG, atau WebP yang sudah di bawah batas dikembalikan tanpa diubah.

### Memilih format

- **JPG** adalah jawaban yang tepat untuk foto dan hasil scan. Diterima di mana saja dan mudah masuk 2 MB.
- **PNG** format yang sering bermasalah. Screenshot Full HD atau hasil scan besar dalam PNG gampang melewati 2 MB. Kalau tidak ada transparansi, halaman ini otomatis menyimpannya sebagai JPG. Kalau ada, tetap PNG dan mungkin dikecilkan — [PNG ke WebP](/convert-image) mempertahankan transparansi dalam file yang lebih kecil, jika situs menerima WebP.
- **HEIC** dari iPhone: ubah dulu dengan [HEIC ke JPG](/heic-to-jpg); banyak formulir tidak menerima HEIC.

### Butuh PDF di bawah 2 MB?

Portal dokumen sering meminta PDF, bukan gambar. Kompres dulu hasil scan atau fotomu di sini, lalu gabungkan dengan [JPG ke PDF](/jpg-to-pdf). JPG dimasukkan ke PDF apa adanya tanpa kompres ulang, jadi halaman yang sudah dikompres menghasilkan PDF yang kecil. Kalau sudah punya PDF yang berat, gunakan [Kompres PDF](/compress-pdf).

### Bisakah membuat file jadi 2 MB?

Tidak. Pencarian seperti "foto 2 MB" kadang berasal dari formulir yang meminta ukuran *minimal*, tapi kompres hanya mengecilkan file. File di bawah 2 MB dikembalikan apa adanya. Untuk memperbesar file, naikkan dimensi pikselnya dengan [Ubah Ukuran Gambar](/resize-image), atau simpan sebagai PNG dengan [JPG ke PNG](/convert-image) yang selalu lebih besar dari JPG.

### Batas lain di sekitarnya

Kalau formulir mengizinkan lebih kecil, [kompres foto 1 MB](/compress-image-to-1mb) tetap menjaga sebagian besar foto tajam di ukuran layar. Kalau boleh lebih besar, [3 MB](/compress-image) atau [5 MB](/compress-image-to-5mb) membiarkanmu mempertahankan kualitas tertinggi. Proses banyak file sekaligus bekerja sama di setiap halaman, dengan satu ZIP di akhir, dan tidak ada yang diunggah — kompresi terjadi di perangkatmu.
