---
title: "Ukuran Story Instagram 1080×1920: membuat foto memenuhi layar 9:16"
updated: 2026-11-23
---

### Apa yang dihasilkan halaman ini

Gambar tepat **1080 × 1920 piksel**: 9:16, bentuk layar HP penuh yang dipegang tegak.

- **Isi (potong)**, pilihan bawaan, menskalakan foto untuk menutup seluruh bingkai dan memangkas kelebihannya sama rata dari kedua sisi, mempertahankan bagian **tengah**.
- **Muat (tanpa potong)** mempertahankan seluruh foto di dalam bingkai dan mengisi sisanya: **putih** di JPG, **transparan** di PNG atau WebP.
- **Format mengikuti file-mu:** JPG tetap JPG dengan kualitas 92%, PNG tetap PNG, HEIC dari iPhone menjadi JPG. Safari tidak bisa menyimpan WebP, jadi di sana WebP menjadi JPG (atau PNG kalau ada transparansi).
- **Metadata (EXIF, GPS) dihapus**; file diberi nama seperti `liburan-instagram-story.jpg`.
- Foto yang lebih kecil **diperbesar** untuk memenuhi 1080 × 1920. Memperbesar tidak bisa menambah detail.

### Apa yang sebenarnya dipublikasikan Meta soal ukuran Story

Dicek November 2026:

| Sumber | Isinya |
|---|---|
| Pusat Bantuan Instagram, "Resolusi gambar foto yang kamu bagikan di Instagram" | foto diunggah dengan lebar hingga 1080 px (halaman ini membahas foto secara umum dan tidak menyebut Story) |
| Meta for Developers, Instagram Ads API, persyaratan media, "Instagram Story Ads" | 9:16 disarankan untuk gambar dan video; 1,91:1, 4:5, dan apa pun di antaranya juga didukung; lebar minimal 600 px |
| Halaman yang sama, aturan pemotongan untuk **iklan** Story | gambar yang lebih lebar dari 1,91:1 dipotong ke 1,91:1; gambar antara 4:5 dan 9:16 tanpa spesifikasi crop dipotong ke 4:5 |

Pusat Bantuan Instagram tidak mempublikasikan ukuran piksel untuk Story biasa (bukan iklan). 1080 × 1920 adalah 9:16 dengan lebar 1080 px yang sama seperti di halaman resolusi foto, makanya ini target yang umum: bingkainya sesuai bentuk layar, dan tidak ada yang perlu dikecilkan Instagram.

File 1080 × 1920 yang sama juga cocok untuk format vertikal layar penuh lain, seperti wallpaper HP. Itu bingkai [1920 × 1080](/resize-image-1920x1080) yang diputar.

### Isi atau Muat untuk Story

Bingkai Story tinggi dan sempit, jadi kebanyakan foto kehilangan banyak bagian dengan Isi:

| Asli | Isi (potong) | Muat (tanpa potong) |
|---|---|---|
| Foto HP tegak 3024 × 4032 (3:4) | 25% lebar dipotong, 12,5% tiap sisi | 1080 × 1440, pita 240 px di atas dan bawah |
| Screenshot iPhone 1170 × 2532 | sekitar 18% tinggi dipotong, atas dan bawah | sekitar 887 × 1920, pita 96 px di kiri dan kanan |
| Post feed 1080 × 1350 (4:5) | sekitar 30% lebar dipotong | 1080 × 1350, pita 285 px di atas dan bawah |
| Persegi 1080 × 1080 | 44% lebar dipotong, diperbesar 1,78 kali | 1080 × 1080, pita 420 px di atas dan bawah |
| Foto HP mendatar 4032 × 3024 (4:3) | 58% lebar dipotong | 1080 × 810, pita 555 px di atas dan bawah |

Cara memilih:

- **Foto tegak dan screenshot:** Isi. Bentuknya sudah dekat 9:16, dan potongannya kecil.
- **Foto persegi dan mendatar:** Muat, kecuali objeknya berupa jalur vertikal sempit di tengah. Isi pada foto mendatar hanya menyisakan 42% lebar di tengah, dan persegi diregangkan 1,78 kali untuk menutupi tinggi, jadi terlihat buram.
- **Pita Muat sebagai latar:** di JPG pitanya putih, memberimu bingkai bersih untuk ditulisi di editor Story. Pita PNG transparan bergantung pada cara aplikasi menggambar transparansi, jadi kalau ingin warna yang pasti, mulai dari JPG atau ubah dulu dengan [Konverter Gambar](/convert-image).

Kalau objeknya tidak di tengah, crop dulu. [Crop Foto](/crop-image) tidak punya preset 9:16 (rasionya mendatar), jadi pilih **Bebas** dan buat kotaknya 16/9 ≈ 1,78 kali lebih tinggi dari lebarnya dengan bantuan angka pikselnya. Lalu lepas hasil crop di sini: sisa yang terpotong hanya tipis.

Jauhkan teks penting dan wajah dari tepi paling atas dan paling bawah. Penampil Story menggambar kontrolnya sendiri di area itu.

### Langkah demi langkah

1. Lepas JPG, PNG, WebP, atau HEIC.
2. Pilih **Isi** atau **Muat**. Pratinjau berubah begitu kamu berganti.
3. Cek baris di bawah pratinjau: `1080 × 1920 px` dan ukuran file.
4. Unduh, lalu tambahkan ke Story dari galeri.

### Masalah umum

- **Story buram.** Sumbernya terlalu kecil, atau persegi diregangkan oleh Isi. Post 1080 × 1080 yang diisi sampai tinggi 1920 px hanya punya 1080 baris detail asli. Pakai Muat, atau mulai dari foto asli, bukan salinan unduhan.
- **Kepala terpotong.** Isi mengambil bagian tengah; objekmu dekat tepi. Crop dulu seperti di atas.
- **Pita tipis di screenshot.** Layar HP baru lebih tinggi dari 9:16. Muat menyisakan pita samping tipis, Isi memangkas sedikit di atas dan bawah. Keduanya tidak salah.
- **File terlalu besar untuk aplikasi lain.** Pakai [Kompres Gambar](/compress-image); ukuran file mengecil tanpa mengubah 1080 × 1920.

### Privasi yang bisa kamu cek

Foto digambar di canvas di browser-mu dan disimpan dari sana. Buka developer tools → **Network**, lepas foto, dan lihat: tidak ada yang dikirim bersama gambarmu. Kamu juga bisa membuka halaman, menyalakan mode pesawat, lalu mengubah ukuran JPG atau PNG; hasilnya sama.
