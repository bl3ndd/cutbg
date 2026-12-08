---
title: "JPG, PNG, WebP, atau AVIF: memilih format gambar"
updated: 2026-10-07
---

### Format mana untuk apa

- **JPG** — foto untuk dibagikan, dicetak, atau diunggah ke mana saja. File kecil, bisa dibuka di mana pun, tanpa transparansi.
- **PNG** — screenshot, logo, grafik berisi teks, apa pun yang berlatar transparan. Lossless, jadi besar untuk foto.
- **WebP** — gambar untuk situs web. Jauh lebih kecil dari JPG dengan kualitas serupa dan mendukung transparansi. Semua browser terkini bisa menampilkannya, tetapi sebagian program lama dan formulir unggah masih menolaknya.
- **AVIF** — lebih kecil lagi, tetapi dukungan encoding-nya terbatas dan banyak aplikasi belum bisa membukanya.
- **GIF** — format lama untuk animasi sederhana, terbatas 256 warna.

| Format | Transparansi | Ukuran untuk foto | Bisa dibuka di | Cocok untuk |
|---|---|---|---|---|
| JPG | Tidak | Kecil | Semua | Foto |
| PNG | Ya | Besar (lossless) | Semua | Grafik, screenshot, logo |
| WebP | Ya | Lebih kecil dari JPG | Browser modern, sebagian besar aplikasi | Situs web |
| AVIF | Ya | Paling kecil | Browser modern, lebih sedikit aplikasi | Situs web yang mendukung |
| GIF | Hanya ya/tidak | Besar, 256 warna | Semua | Animasi sederhana |

### Apa yang bisa dihasilkan konverter ini

Anda bisa mengonversi ke JPG, PNG, WebP, dan AVIF. Encoding dilakukan oleh browser Anda, jadi pilihan yang tersedia bergantung padanya:

- **JPG dan PNG** berfungsi di semua browser.
- **WebP** berfungsi di Chrome, Edge, dan Firefox. Di beberapa browser, terutama Safari, pilihan ini abu-abu karena browser tidak bisa menulis WebP.
- **AVIF** bisa ditampilkan sebagian besar browser tetapi tidak bisa dibuat, jadi pilihannya biasanya nonaktif dan ditandai tidak didukung. Konverter ini tidak pernah memberi Anda PNG yang hanya diganti namanya menjadi `.avif` — jika browser tidak bisa membuat format aslinya, Anda akan diberi tahu.

Sebagai input, apa pun yang bisa dibuka browser bisa dipakai: JPG, PNG, WebP, GIF, BMP, SVG, ICO, dan AVIF. GIF animasi dikonversi dari frame pertamanya. SVG dirender dengan sisi terpanjang 2048 px. Untuk foto iPhone berformat HEIC, gunakan konverter khusus [HEIC ke JPG](/heic-to-jpg).

### Transparansi

JPG tidak punya transparansi. Saat logo PNG atau gambar hasil potong latar dikonversi ke JPG, area transparan menjadi **putih** (bukan hitam seperti di sebagian konverter). PNG, WebP, dan AVIF mempertahankan transparansi apa adanya.

Kalau Anda butuh latar transparan sejak awal, buat dengan [Hapus latar belakang](/remove-background) lalu simpan sebagai PNG atau WebP.

### Kualitas dan konversi berulang

JPG, WebP, dan AVIF bersifat lossy; konverter menyimpannya dengan kualitas 92%, sehingga foto tetap terlihat bersih. Setiap penyimpanan lossy berikutnya membuang sedikit lagi, jadi konversilah dari file asli terbaik, bukan dari salinan dari salinan.

Mengubah JPG ke PNG tidak mengembalikan kualitas yang hilang — hanya membuat file beberapa kali lebih besar. Lakukan hanya jika editor atau formulir memang mewajibkan PNG. Sebaliknya, foto yang tersimpan sebagai PNG biasanya menyusut banyak saat diubah ke JPG atau WebP.

Di sini tidak ada slider kualitas. Jika file harus muat dalam batas tertentu, konversi dulu, lalu gunakan [Kompres gambar](/compress-image).

### Konversi massal

Pilih beberapa file sekaligus: semuanya dikonversi ke format yang sama dan diunduh sebagai satu ZIP. File dengan nama yang sama diberi nomor alih-alih saling menimpa. Mengganti format tujuan akan memproses ulang seluruh batch.

### Batasan yang perlu diketahui

- Gambar di atas sekitar 16,7 megapiksel diperkecil ke ukuran itu (batas canvas Safari di iPhone, diterapkan di semua perangkat); akan ada catatan saat ini terjadi.
- Metadata EXIF — kamera, tanggal, GPS — tidak ikut disalin. Untuk menghapusnya dengan sengaja tanpa konversi, gunakan [Hapus metadata](/remove-metadata).
- Semua terjadi di browser; file tidak pernah diunggah.

Untuk pasangan format tertentu, halaman khususnya lebih cepat: [PNG ke JPG](/convert-image), [JPG ke PNG](/convert-image), [WebP ke JPG](/convert-image), [JPG ke WebP](/convert-image), [AVIF ke JPG](/convert-image).
