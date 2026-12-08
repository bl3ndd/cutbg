---
title: PDF ke PNG, dengan ukuran piksel persis untuk slide, poster, dan setiap format halaman
updated: 2026-11-13
---

### Apa yang dilakukan halaman ini

Halaman ini merender setiap halaman PDF menjadi PNG, satu gambar per halaman. PNG dipilih secara default, dengan kualitas **Tinggi**. Satu halaman diunduh sebagai satu file, sedangkan dua halaman atau lebih dikemas sebagai `pages.zip` dengan nama seperti `deck-page-1.png`, `deck-page-2.png`. Panelnya menampilkan pratinjau enam halaman pertama.

Konverter yang sama bisa menghasilkan JPG lewat menu Format. Untuk tahu mana dari keduanya yang lebih kecil untuk halaman teks dan hasil pindaian, serta tabel ukuran halaman umum untuk Letter dan A4, lihat [panduan PDF ke JPG](/pdf-to-jpg). Halaman ini membahas kapan PNG jadi pilihan yang tepat dan berapa ukuran yang benar-benar akan kamu dapatkan.

### Kenapa PNG untuk slide, diagram, dan teks

PNG bersifat lossless. Setiap piksel di file sama persis dengan yang digambar renderer PDF. JPG dengan kualitas 92 terlihat sama kalau dilihat sekilas, tapi JPG mengubah piksel di sepanjang setiap tepi yang tegas, karena JPG menyimpan gambar sebagai blok 8 × 8 yang halus, dan tepi tajam tidak cocok dengan model itu.

Kami mengukurnya pada slide 16:9 berisi judul, diagram batang, dan label. Kami merendernya dengan mesin yang sama dengan yang dipakai halaman ini (pdf.js di Chromium), lalu membandingkan setiap piksel JPG dengan render PNG yang persis:

| Pengaturan | Ukuran PNG | Ukuran JPG | Piksel JPG yang meleset lebih dari 8 level | Piksel terburuk |
|---|---|---|---|---|
| Standar | 29 KB | 24 KB | 1,32% | 63 dari 255 |
| Tinggi | 79 KB | 53 KB | 0,66% | 63 dari 255 |
| Maksimal | 148 KB | 100 KB | 0,45% | 63 dari 255 |

Piksel yang berubah ada tepat di tempat yang penting: tepi huruf, batang diagram, dan garis. Pada ukuran tampilan normal kamu tidak akan menyadarinya. Kamu akan menyadarinya saat:

- **Memperbesar atau memotong sebagian halaman.** Lingkaran samar di sekitar teks akan terlihat.
- **Mengedit gambarnya.** Mengganti warna batang, menghapus label, atau memotong diagram hanya bisa rapi kalau area yang rata benar-benar rata.
- **Mengompresnya lagi nanti.** Setiap generasi JPG menambah noise. Mulai dari PNG berarti satu kali kehilangan, bukan dua.
- **Menjalankan OCR atau pengenalan teks** pada hasilnya. Tepi yang bersih lebih mudah dibaca.

Sisi sebaliknya: PNG lebih besar dari JPG di setiap pengaturan, bahkan pada slide sederhana ini. Untuk foto dan halaman hasil pindaian, PNG jauh lebih besar. Angkanya ada di panduan PDF ke JPG. Kalau sebuah halaman sebagian besar berupa foto, pilih JPG.

### Ukuran piksel yang persis

Halaman PDF diukur dalam poin (72 per inci). Standar, Tinggi, dan Maksimal merender 1×, 2×, dan 3× ukuran itu, jadi 72, 144, dan 216 DPI. Panduan PDF ke JPG mencantumkan US Letter dan A4. Berikut format umum lainnya:

| Halaman | Standar | Tinggi | Maksimal |
|---|---|---|---|
| Slide layar lebar PowerPoint (13,33 × 7,5 in) | 960 × 540 | **1920 × 1080** | 2880 × 1620 |
| Slide Google Slides 16:9 (10 × 5,625 in) | 720 × 405 | 1440 × 810 | 2160 × 1215 |
| US Legal | 612 × 1008 | 1224 × 2016 | 1836 × 3024 |
| Tabloid / Ledger (11 × 17 in) | 792 × 1224 | 1584 × 2448 | 2376 × 3672 |
| A3 | 841 × 1190 | 1683 × 2381 | 2525 × 3571 |
| Poster A2 | 1190 × 1683 | 2381 × 3367 | 3440 × 4866 (208 DPI) |
| Poster A1 | 1683 × 2383 | 3367 × 4767 | 3438 × 4868 (147 DPI) |
| Poster A0 | 2383 × 3370 | 3441 × 4865 (104 DPI) | 3441 × 4865 (104 DPI) |
| Gambar teknik Arch D (24 × 36 in) | 1728 × 2592 | 3341 × 5011 (139 DPI) | 3341 × 5011 (139 DPI) |

Ada dua hal yang menonjol:

- **Slide PowerPoint di pengaturan Tinggi menghasilkan tepat 1920 × 1080**, full HD. Cocok untuk editor video, papan iklan digital, atau frame YouTube. Presentasi yang diekspor dari Google Slides punya ukuran halaman lebih kecil, jadi pilih Maksimal di sana agar lebarnya lewat dari 2000 px.
- **Halaman besar punya batas atas.** Setiap halaman dibatasi sekitar 16,7 megapiksel (dan 16.384 px di sisi panjangnya), karena itu batas maksimal yang bisa digambar Safari di iPhone. Pada poster dan gambar teknik yang besar, Tinggi dan Maksimal memberi gambar yang sama. Gambar hasil render selalu lengkap, tidak pernah terpotong. Hanya saja pikselnya lebih sedikit dari yang dijanjikan pengaturannya. Untuk gambar yang lebih tajam dari sebagian gambar teknik yang besar, PDF itu sendiri yang diperbesar di aplikasi pembacamu adalah sumber yang lebih baik.

Halaman dengan ukuran atau rotasi berbeda mengikuti hitungan yang sama: lebar dan tinggi dalam poin × 1, 2, atau 3.

### Latar transparan? Tidak, latarnya putih

PDF sebenarnya tidak punya warna halaman. Kebanyakan aplikasi pembaca menggambar halaman di atas putih. Konverter ini melakukan hal yang sama, jadi **setiap PNG punya latar putih yang tidak transparan**, bahkan saat halaman PDF-nya tidak berisi apa pun. Itu yang kamu inginkan untuk dokumen. Halaman transparan akan tampil kotak-kotak di editor gambar, atau gelap di atas latar gelap.

Kalau kamu butuh logo atau diagram dari PDF dengan latar transparan:

1. Konversi halamannya di sini dengan pengaturan Maksimal.
2. Potong hanya bagian yang kamu butuhkan dengan [Crop Foto](/crop-image).
3. Coba [Hapus Latar Belakang Gambar](/remove-background) pada hasil potongannya. Hasilnya paling bagus kalau objeknya kontras dengan latar putih.

Untuk logo yang akan kamu perbesar, minta saja file vektor aslinya (SVG, EPS, atau PDF sumbernya). Piksel hasil render tidak bisa diperbesar dengan rapi.

### Membuat file jadi lebih kecil

Halaman teks dalam PNG biasanya berukuran puluhan sampai beberapa ratus KB, tapi hasil pindaian dan foto cepat sekali jadi berat. Kalau formulir unggah punya batas ukuran:

- Ganti menu Format ke JPG lalu konversi ulang. Halamannya sama, tapi jauh lebih kecil untuk foto.
- Atau ubah satu PNG nanti dengan [PNG ke JPG](/convert-image).
- Untuk mengonversi hanya beberapa halaman dari dokumen yang panjang, ambil dulu halaman itu dengan [Pisahkan PDF](/split-pdf). Halaman ini selalu mengonversi semua halaman.

### Teks di PNG hanyalah piksel

PNG dari sebuah halaman tidak bisa dicari atau dipilih teksnya, dan tautannya tidak berfungsi lagi. Untuk mengutip isinya, salin teks dari PDF-nya langsung. Untuk menggabungkan halaman kembali menjadi PDF, gunakan [Gambar ke PDF](/image-to-pdf). PDF yang dilindungi kata sandi sama sekali tidak bisa dibuka di sini. Simpan dulu salinan yang tidak terkunci dari aplikasi pembacamu.
