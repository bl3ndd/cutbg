---
title: "Gambar 512×512: ikon Google Play, stiker Telegram, dan ikon PWA"
updated: 2026-11-23
---

### Apa yang dihasilkan halaman ini

Gambar persegi tepat **512 × 512 piksel**.

- **Isi (potong)**, pilihan bawaan, menskalakan gambar untuk menutupi persegi dan memangkas kelebihannya dari kedua sisi, mempertahankan bagian **tengah**.
- **Muat (tanpa potong)** mempertahankan seluruh gambar dan mengisi sisanya: **transparan** kalau hasilnya PNG atau WebP, **putih** kalau JPG.
- **Format mengikuti file-mu**, dan untuk 512 × 512 ini lebih penting dari mana pun:
  - PNG tetap **PNG**, dengan transparansi.
  - **SVG** dan **GIF** keluar sebagai PNG. SVG digambar dulu pada 2048 px di sisi terpanjang, lalu dikecilkan, jadi logo tetap tajam. GIF animasi hanya menyimpan frame pertamanya.
  - WebP tetap WebP kalau browser bisa menyimpannya (tidak di Safari, di sana menjadi PNG kalau ada transparansi, JPG kalau tidak).
  - **JPG tetap JPG**, dan HEIC dari iPhone menjadi JPG. JPG tidak punya transparansi dan tidak diterima oleh keperluan di bawah yang meminta PNG.
- **Metadata dihapus**; file diberi nama seperti `logo-512x512.png`.

Jadi kalau kamu butuh PNG dan hanya punya JPG, ubah dulu dengan [Konverter Gambar](/convert-image), lalu ubah ukuran di sini.

### Di mana 512 × 512 diwajibkan

Dari dokumentasi resmi, dicek November 2026:

| Keperluan | Spesifikasi resmi | Sumber |
|---|---|---|
| Ikon aplikasi Google Play | 512 × 512 px, PNG 32-bit dengan alpha, maks. 1024 KB | Bantuan Play Console, "Add preview assets to showcase your app" |
| Desain ikon Google Play | sRGB; persegi penuh, tanpa sudut membulat atau bayangan di file: Google Play menerapkan mask (radius sudut 30% dari ukuran ikon) dan bayangannya sendiri; area transparan menampilkan warna latar UI Play | Android Developers, "Google Play icon design specifications" |
| Stiker statis Telegram | satu sisi tepat 512 px, sisi lain 512 px atau kurang; PNG atau WEBP | core.telegram.org/stickers |
| Emoji kustom Telegram | tepat 100 × 100 px (bukan ukuran ini) | halaman yang sama |
| Aplikasi web yang bisa diinstal (PWA) | Chromium butuh setidaknya ikon 192 × 192 dan 512 × 512 di manifest | web.dev, "Add a web app manifest" |
| Ikon PWA maskable | konten penting di dalam lingkaran di tengah dengan radius 40% dari lebar ikon; tepi luar bisa terpotong | web.dev, "Adaptive icon support in PWAs with maskable icons" |

### Ikon Google Play: yang perlu diperhatikan

- **Pakai Isi, atau mulai dari persegi.** Muat pada PNG meninggalkan pita transparan, dan Google menyebut area transparan menampilkan warna latar UI Play. Untuk Play, perseginya harus terisi dari tepi ke tepi.
- **Biarkan sudutnya siku.** Jangan dibulatkan atau diberi bayangan; Play melakukan keduanya.
- **Ukuran file.** Gambar 512 × 512 dengan alpha tanpa kompresi tepat 1.048.576 byte (512 × 512 × 4). Kompresi PNG membuat kebanyakan ikon jauh lebih kecil, tapi foto yang ramai disimpan sebagai PNG bisa mendekati batas 1024 KB. Kartu hasil menampilkan ukuran file, jadi cek sebelum mengunggah.

### Stiker Telegram: resep yang berhasil

1. Proses gambar dengan [Hapus Latar Belakang Gambar](/remove-background). Hasilnya PNG berlatar transparan, yang disarankan halaman stiker Telegram agar stiker menonjol.
2. Lepas PNG itu di sini dan pilih **Muat**. Seluruh potongan dipertahankan dan sisa ruangnya transparan, jadi hasilnya PNG 512 × 512. Kedua sisinya 512, memenuhi aturan "satu sisi tepat 512".
3. Unggah ke paket lewat mini app **@Stickers** di Telegram, yang ditunjuk halaman yang sama.

Isi juga menghasilkan 512 × 512, tapi memotong potongan yang tidak persegi. Muat pilihan yang lebih aman untuk stiker. Stiker animasi (.TGS) dan video (.WEBM) formatnya lain, dan halaman ini tidak membuatnya.

### Ikon PWA: zona aman

Pada 512 px, zona aman maskable adalah lingkaran di tengah dengan diameter sekitar 410 px (radius 40% = 204,8 px). Halaman ini tidak bisa menambahkan margin itu. Isi memotong ke arah tepi dan Muat hanya mengisi sisi yang pendek. Kalau logomu memenuhi seluruh persegi, tambahkan margin di desainnya sebelum mengubah ukuran. Chrome DevTools bisa menampilkannya: di panel **Application**, bagian **Icons** punya opsi "Show only the minimum safe area for maskable icons".

Kalau butuh satu set lengkap untuk situs web, [Pembuat Favicon](/favicon-generator) membuatnya dari satu gambar: PNG 512 × 512 dan 192 × 192, `site.webmanifest` yang menunjuk ke keduanya, dan ikon tab 16–48 px.

### Apa yang dipotong Isi

Untuk sumber yang tidak persegi, Isi menyimpan persegi di tengah: foto 4:3 kehilangan 25% lebarnya, banner 16:9 kehilangan 44%. Pada logo dengan teks, itu biasanya memotong huruf. Pakai Muat atau crop ke 1:1 di [Crop Foto](/crop-image) dulu. Sumber yang lebih kecil dari 512 px diperbesar, dan tepinya jadi lembek. Untuk logo, mulai dari SVG atau ekspor PNG terbesar yang kamu punya.

### Privasi yang bisa kamu cek

Ukuran gambar diubah di canvas di browser-mu. Developer tools → **Network**: lepas file dan kamu tidak akan melihat permintaan unggah. Dengan halaman sudah terbuka, mode pesawat juga tidak menghentikannya (untuk JPG, PNG, WebP, SVG, dan GIF).
