---
title: TinyPNG vs cutbg, perbandingan yang jujur
updated: 2026-11-13
---

### Versi singkatnya

TinyPNG adalah kompresor yang sangat bagus, dan untuk beberapa pekerjaan jelas lebih unggul dari cutbg. Kedua alat ini berbeda dalam tiga hal yang menentukan sebagian besar kasus:

1. **Tempat prosesnya berjalan.** TinyPNG mengunggah gambarmu ke servernya. cutbg mengompresnya di tab browser-mu.
2. **Apa yang bisa kamu atur.** TinyPNG tidak punya pengaturan: kamu lepas file dan terima apa pun hasilnya. cutbg membiarkanmu memilih tingkat kualitas, sisi maksimal dalam piksel, atau ukuran file yang persis seperti 200 KB.
3. **Cara PNG diperkecil.** TinyPNG mengubah PNG menjadi gambar palet 8-bit. cutbg mempertahankan jauh lebih banyak warna, jadi PNG-nya lebih aman untuk gradasi dan foto, tapi biasanya lebih besar untuk logo dan grafis datar.

### Batasan dan harga, dicek 13 November 2026

| | TinyPNG | cutbg |
|---|---|---|
| Alat web gratis | 20 gambar sekaligus, masing-masing 5 MB | Tanpa batas jumlah atau ukuran, hanya memori perangkatmu |
| Konversi format gratis | 3 gambar | Tanpa batas, di [Konverter Gambar](/convert-image) |
| Paket web berbayar | Web Pro $3,25/bulan ditagih tahunan (75 MB per gambar), Web Ultra $12,42/bulan ditagih tahunan (150 MB, unggah folder) | Tidak ada |
| API | 500 kompresi gratis per bulan, lalu $0,009 per gambar sampai 10.000, lalu $0,002 | Tidak ada |
| Format hasil | AVIF, JPEG XL, WebP, JPG, PNG, plus optimasi SVG dan PNG animasi | JPG, PNG, dan WebP (WebP kalau browser-mu bisa mengenkodenya) |
| Unggah | Ya. Gambar dihapus dalam 48 jam, log request dalam 31 hari | Tanpa unggah |

### Kapan TinyPNG jadi pilihan yang lebih baik

- **Logo, ikon, dan ilustrasi datar dalam PNG.** Pendekatan palet TinyPNG memang dibuat untuk ini, dan transparansinya tetap terjaga. Mode PNG di cutbg, dengan pengaturan default 70%, menyimpan sampai sekitar 2.900 warna. Itu lebih lembut untuk gradasi, tapi menyisakan lebih banyak byte di logo sederhana. Kalau PNG-nya tidak harus tetap PNG, [PNG ke WebP](/convert-image) di cutbg sering kali memberi hasil yang lebih kecil.
- **AVIF, JPEG XL, SVG, atau PNG animasi.** Kompresor cutbg tidak menghasilkan AVIF, cutbg sama sekali tidak menghasilkan JPEG XL, tidak mengoptimasi kode SVG, dan mengubah gambar animasi menjadi satu frame diam.
- **Build situs web atau situs WordPress.** API TinyPNG (yang juga bisa mengubah ukuran) dan plugin WordPress resminya, dengan 500 kompresi gratis per bulan, bekerja tanpa ada yang perlu membuka tab browser. cutbg adalah alat manual.
- **File yang sangat besar.** API-nya menerima file sampai 500 MB dan 256 megapiksel. Browser ponsel yang menjalankan cutbg bisa kehabisan memori jauh sebelum itu.

### Kapan cutbg jadi pilihan yang lebih baik

- **Formulir unggah dengan batas ketat.** Portal lowongan kerja, formulir visa, dan sistem sekolah sering menulis "maks. 200 KB" atau "di bawah 1 MB". TinyPNG tidak bisa membidik angka tertentu. Mode target cutbg mencoba tingkat kualitas dari 92% turun ke 40% dan menyimpan yang tertinggi yang masih muat. Kalau 40% masih terlalu besar, cutbg mengecilkan ukuran pikselnya alih-alih membuat gambar jadi kotak-kotak. Ada halaman siap pakai untuk batas yang umum, seperti [kompres ke 100 KB](/compress-image-to-100kb), [200 KB](/compress-image), dan [1 MB](/compress-image-to-1mb).
- **Lebih dari 20 gambar, atau file di atas 5 MB.** Enam puluh foto ponsel 8 MB sama sekali tidak bisa lewat alat gratis TinyPNG, karena masing-masing melebihi batas 5 MB. Di cutbg, cukup satu kali pilih dan satu ZIP.
- **Foto yang tidak ingin kamu unggah.** Pindaian paspor, gambar medis, foto anak-anakmu atau rumahmu.

### Fitur demi fitur

**Kontrol kualitas.** TinyPNG yang memutuskan untukmu. Praktis dan biasanya tepat, tapi kamu tidak bisa menukar sedikit kualitas dengan ukuran atau sebaliknya. cutbg memakai kualitas 70% secara default, dan kamu bisa menggesernya ke mana saja. **Sisi maks.** membatasi sisi terpanjang, misalnya 1.600 px untuk blog.

**Penamaan file.** cutbg menambahkan `-min` ke setiap nama (`IMG_2041-min.jpg`), jadi file asli tidak pernah tertimpa. Dua file atau lebih diunduh bersama dalam satu ZIP.

**Metadata.** TinyPNG mengaku menghapus metadata yang tidak perlu. cutbg mengenkode ulang gambar, jadi blok EXIF asli, termasuk lokasi GPS, tidak ikut terbawa. Untuk mengecek isi file lebih dulu, gunakan [Penampil EXIF](/exif-viewer).

**Format masuk, format keluar.** Dalam mode kualitas, JPG tetap JPG, PNG tetap PNG, dan WebP tetap WebP kalau browser bisa mengenkodenya. Dalam mode target, PNG tanpa transparansi menjadi JPG, karena itu yang membuat foto muat di batas yang kecil. Untuk foto iPhone, ubah dulu dengan [Konverter HEIC ke JPG](/heic-to-jpg).

### Mana yang cocok untuk tugas apa

| Tugas | Pilihan yang lebih baik |
|---|---|
| Membuat foto di bawah batas 200 KB sebuah portal | cutbg, ukuran target |
| Mengompres 50 foto liburan untuk email | cutbg, mode kualitas dengan sisi maks. 2.000 px |
| Mengecilkan logo PNG transparan untuk situs web | TinyPNG |
| Menyajikan gambar AVIF di situs | TinyPNG |
| Mengompres setiap unggahan di situs WordPress secara otomatis | Plugin atau API TinyPNG |
| Mengompres pindaian kartu identitasmu | cutbg, tanpa unggah |

### Pindah dari TinyPNG

- **Mulai dengan mode kualitas di 70%** untuk pengalaman "pokoknya bikin lebih kecil" yang mirip, lalu bandingkan ukuran sebelum/sesudah di daftar hasil.
- **Atur sisi maksimal.** Alat web TinyPNG mempertahankan dimensi pikselmu. Kalau gambarmu hanya tampil di layar, sisi maks. 1.600 sampai 2.000 px biasanya menghemat lebih banyak daripada pengaturan kualitas apa pun.
- **Tetap pakai TinyPNG untuk aset PNG-mu** kalau situsmu punya banyak grafis datar. Memakai keduanya itu wajar.

### Perbedaan privasinya, secara konkret

Ketentuan TinyPNG menyebutkan bahwa gambar yang diunggah "temporarily stored, optimized and deleted within 48 hours" (disimpan sementara, dioptimasi, dan dihapus dalam 48 jam). Log request, yang berisi alamat IP-mu, kunci API-mu kalau kamu memakainya, dan sidik jari file, disimpan sampai 31 hari. Hak atas gambar tetap milikmu, dan Tinify hanya mendapat hak untuk menyimpan dan mengubahnya sementara demi menyediakan layanan. Kebijakannya jelas dan masuk akal. Tapi tetap saja, artinya ada salinan yang tersimpan di server orang lain sampai dua hari.

cutbg tidak pernah mengirim gambar ke mana pun. Kompresi berjalan di perangkatmu, jadi tidak ada masa penyimpanan yang perlu kamu baca.
