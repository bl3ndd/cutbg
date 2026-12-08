---
title: Crop foto online — rasio, ukuran, dan jebakannya
updated: 2026-10-07
---

### Crop tidak sama dengan resize

Dua hal ini sering tertukar. **Crop** (memangkas) membuang sebagian gambar: kamu menyimpan satu persegi panjang dari piksel asli dan membuang sisanya. **Resize** (ubah ukuran) mempertahankan seluruh gambar tapi mengubah jumlah pikselnya. Kalau formulir meminta "1080 × 1080", biasanya kamu butuh keduanya: crop ke bentuk yang tepat (1:1), lalu resize ke jumlah piksel yang pas.

Alat ini mengerjakan bagian pertama, tanpa resampling: piksel di dalam kotak disalin satu per satu, jadi area yang di-crop tetap setajam aslinya.

### Cara crop di sini

1. Jatuhkan foto JPG, PNG, WebP, atau HEIC dari iPhone.
2. Pilih rasio: **Bebas**, **1:1**, **4:3**, **3:2**, atau **16:9**.
3. Seret bagian dalam kotak untuk memindahkannya; seret pegangan bulat di pojok kanan bawah untuk memperbesar atau memperkecil. Kalau rasio dipilih, kotak tetap mempertahankan bentuknya.
4. Perhatikan keterangan di bawah gambar: menunjukkan seleksi dalam piksel asli, misalnya `2400×1800 px`.
5. Tekan **Pangkas**, cek pratinjaunya, lalu unduh. File-nya diberi akhiran `-cropped`.

Kotak tidak bisa lebih kecil dari 5% lebar gambar — potongan super kecil dari foto besar toh akan terlihat buram di ukuran normal.

### Rasio mana untuk apa

| Rasio | Kegunaan umum |
|---|---|
| 1:1 | Avatar, foto profil, postingan persegi, thumbnail produk |
| 4:3 | Kebanyakan foto HP memang sudah 4:3; proyektor lama |
| 3:2 | Cetak foto 4R (10×15 cm), foto kamera DSLR |
| 16:9 | Thumbnail video, slide layar lebar, wallpaper, banner situs |
| Bebas | Membuang tepi, menyisakan satu jendela di screenshot, dokumen |

Preset rasio di sini semuanya mendatar (lebih lebar daripada tinggi). Untuk format tegak seperti 4:5 atau 9:16, pakai **Bebas** dan atur kotak lewat angka piksel — untuk 4:5, tingginya harus 1,25 kali lebarnya. Kalau ukuran piksel yang pas itu penting, preset resize akan meng-crop untukmu: [Instagram potret](/resize-image) (1080 × 1350) dan [Instagram Story](/resize-image-instagram-story) (1080 × 1920) mengisi bingkai dari bagian tengah.

### Apa yang terjadi pada format dan kualitas

- **JPG tetap JPG**, disimpan ulang dengan kualitas 92%. Sekali simpan di level ini tidak terlihat; hindari crop JPG yang sama sepuluh kali berturut-turut.
- **PNG tetap PNG**, tanpa penurunan kualitas, dan area transparan tetap transparan.
- **WebP tetap WebP** di browser yang bisa menulisnya; Safari menyimpan PNG (kalau ada transparansi) atau JPG.
- **HEIC** didekode di browser lalu disimpan sebagai JPG.

Karena gambar digambar ulang di kanvas, file hasil crop tidak lagi membawa data EXIF maupun lokasi GPS. Gambar yang sangat besar (di atas sekitar 16,7 megapiksel) diperkecil saat dibuka, karena browser tidak bisa menggambar kanvas yang lebih besar; akan muncul pemberitahuan kalau itu terjadi.

### Tips crop yang lebih bagus

- **Aturan sepertiga.** Letakkan mata, garis cakrawala, atau objek utama sepertiga dari tepi, bukan persis di tengah — biasanya terlihat lebih natural.
- **Beri ruang untuk avatar.** Banyak situs menampilkan foto profil dalam lingkaran, yang memotong sudut-sudutnya. Taruh wajah di tengah dengan sedikit ruang di sekelilingnya.
- **Crop dulu, baru kompres.** Piksel lebih sedikit berarti file lebih kecil, jadi crop dulu memudahkan mencapai target seperti [50 KB](/compress-image) tanpa artefak yang terlihat.
- **Luruskan dulu.** Kalau fotonya miring ke samping, perbaiki dengan [Putar Gambar](/rotate-image) sebelum di-crop.

### Alat terkait

- [Ubah Ukuran Gambar](/resize-image) — atur lebar dan tinggi pasti setelah crop.
- [Potong Lingkaran](/circle-crop) — avatar bulat dengan sudut transparan; crop 1:1 di sini dulu untuk memilih bagian yang masuk lingkaran.
- [Hapus Background](/remove-background) — potong objeknya, bukan memangkas di sekelilingnya.
- [Buramkan & Piksel Gambar](/pixelate-image) — sembunyikan detail yang tidak bisa di-crop keluar.
- [Grid Instagram](/instagram-grid) — bagi satu foto lebar jadi beberapa potongan untuk profilmu.
