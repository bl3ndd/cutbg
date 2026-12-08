---
title: PDF ke JPG, lengkap dengan resolusi di balik tiap pengaturan kualitas
updated: 2026-11-13
---

### Apa yang kamu dapat

Setiap halaman PDF dirender menjadi gambar, JPG atau PNG. Satu halaman diunduh sebagai satu gambar. Dua halaman atau lebih dikembalikan sebagai `pages.zip`, dengan nama file mengikuti nama PDF kamu: `report-page-1.jpg`, `report-page-2.jpg`, dan seterusnya. Panel hasil menampilkan pratinjau enam halaman pertama, jadi kamu bisa mengeceknya sebelum mengunduh.

Alat ini mengubah **halaman utuh** menjadi gambar, lengkap dengan teks, gambar, dan semuanya. Alat ini tidak mengeluarkan foto yang tertanam di dalam PDF dalam resolusi aslinya.

### Arti "Standar", "Tinggi", dan "Maksimal"

Halaman PDF diukur dalam poin, 72 per inci. Pengaturan kualitas mengalikan angka itu, jadi setiap tingkat setara dengan DPI tertentu:

| Pengaturan | DPI | Halaman US Letter | Halaman A4 |
|---|---|---|---|
| Standar | 72 | 612 × 792 px | 595 × 841 px |
| **Tinggi** (bawaan) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Maksimal | 216 | 1836 × 2376 px | 1785 × 2525 px |

Mana yang dipilih:

- **Standar (72 DPI):** thumbnail, pratinjau di chat atau slide, atau melihat halaman sekilas di HP. Teks kecil jadi buram.
- **Tinggi (144 DPI):** pilihan sehari-hari. Teks isi terbaca jelas dalam layar penuh, dan cocok untuk formulir unggah yang meminta "foto dokumen" maupun untuk menempelkan halaman ke presentasi.
- **Maksimal (216 DPI):** memperbesar tulisan kecil, tabel, dan gambar teknik, memotong sebagian halaman saja, atau mencetak di rumah dalam ukuran yang wajar.

Tidak ada opsi 300 DPI. Untuk cetak profesional, kirim PDF-nya langsung. Hasil cetaknya lebih tajam daripada gambar apa pun yang dibuat dari PDF itu.

Mengganti format atau kualitas langsung merender ulang seluruh dokumen.

### JPG atau PNG?

JPG disimpan dengan kualitas 92, pengaturan tinggi yang artefak kompresinya sulit terlihat. PNG bersifat lossless. Keduanya tidak mempertahankan transparansi: keduanya mendapat latar halaman putih seperti yang ditampilkan aplikasi pembaca PDF.

Kami mengukur kedua format pada dua jenis halaman, di Chromium dengan kode render yang sama seperti halaman ini. Satu halaman berisi teks ketikan yang padat, satu lagi hasil pindaian bergaya kantor 300 DPI, keduanya US Letter:

| Pengaturan | Halaman teks: JPG | Halaman teks: PNG | Halaman pindaian: JPG | Halaman pindaian: PNG |
|---|---|---|---|---|
| Standar | 196 KB | 209 KB | 163 KB | 835 KB |
| Tinggi | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Maksimal | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

Kesimpulannya:

- Untuk **hasil pindaian dan halaman berisi foto**, JPG 4 sampai 6 kali lebih kecil tanpa perbedaan yang terlihat. Pakai JPG.
- Untuk **teks, grafik, dan screenshot slide**, ukurannya hampir sama, dan PNG menjaga tepi huruf tetap tajam sempurna. Pilih PNG kalau kamu akan mengedit atau memperbesar gambarnya. [PDF ke PNG](/pdf-to-png) adalah konverter yang sama dengan hasil PNG.
- Kebanyakan formulir unggah yang meminta "hanya JPG" menerima JPG Tinggi. Kalau formulirmu membatasi ukuran file, bandingkan dengan tabel di atas. JPG Tinggi satu halaman dari dokumen biasa umumnya jauh di bawah 1 MB.

### Mengonversi sebagian halaman saja

Alat ini selalu mengonversi semua halaman. Untuk satu halaman dari dokumen panjang, potong dulu dengan [Pisahkan PDF](/split-pdf) (pakai *Ambil halaman*, ketik nomor halamannya), lalu konversi file kecil itu. Cara ini juga lebih cepat, karena dokumen 200 halaman di pengaturan Maksimal bisa lama diproses di browser, apalagi di HP.

### Supaya hasilnya bersih

- **Teks di gambar buram?** Ganti ke Maksimal, atau cek apakah PDF-nya memang hasil pindaian beresolusi rendah sejak awal. Render tidak bisa menambahkan detail yang memang tidak ada.
- **Gambarnya miring?** Halaman punya rotasi yang sama seperti yang tampil di aplikasi pembaca PDF kamu. Betulkan PDF-nya dulu dengan [Putar PDF](/rotate-pdf), atau putar gambarnya setelahnya dengan [Putar & Balik Gambar](/rotate-image).
- **"Halaman N tidak dapat dirender."** Browser membatasi ukuran gambar (sekitar 16,7 megapiksel di iPhone). Halaman yang terlalu besar seperti poster, peta, dan gambar CAD otomatis diperkecil agar muat. Kalau masih ada yang gagal, berarti perangkatnya kehabisan memori. Coba pengaturan yang lebih rendah atau pakai komputer.
- **PDF dilindungi kata sandi?** File itu tidak bisa dibuka di sini. Buka dengan kata sandinya di aplikasi pembaca, simpan salinan yang tidak terkunci dengan Cetak → Simpan sebagai PDF, lalu konversi salinan itu.
- **Font hilang atau karakter aneh?** Perender sudah dilengkapi font standar dan peta karakter Asia, jadi dokumen berbahasa Mandarin, Jepang, atau Korea tetap tampil dengan benar meskipun font-nya tidak disematkan.

### Di HP

Di iPhone, unduhan masuk ke Files → Downloads. Ketuk file ZIP di sana untuk mengekstraknya, lalu bagikan gambarnya ke Photos kalau kamu ingin menyimpannya di galeri. Di Android, semuanya masuk ke Downloads.

### Arah sebaliknya

Sudah mengubah gambarnya dan butuh PDF lagi? [JPG ke PDF](/jpg-to-pdf) menyatukannya kembali, satu gambar per halaman. Untuk memperkecil PDF yang penuh hasil pindaian tanpa mengonversinya, pakai [Kompres PDF](/compress-pdf).
