---
title: Kompres foto ke 1 MB untuk email, formulir, dan portal
updated: 2026-11-23
---

### 1 MB cukup untuk foto HP resolusi penuh

1 MB terdengar sempit dibanding foto HP yang 3–4 MB, tapi umumnya cukup. Kami menyimpan dua foto jalan asli 12 megapiksel dari iPhone (4032 × 3024, dari Wikimedia Commons) sebagai JPG dengan encoder canvas Chromium 149, encoder yang sama yang dipakai halaman ini di Chrome dan Edge. Ukuran dalam KB yang setara 1.000 byte. **Tebal** artinya di bawah 1 MB.

**Jalanan Shibuya, iPhone 12 Pro**

| Sisi terpanjang | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (asli) | 3.266 | 1.777 | 1.128 | **833** |
| 3200 px | 1.890 | 1.130 | **741** | **560** |
| 2400 px | 1.158 | **706** | **471** | **358** |
| 2000 px | **841** | **521** | **350** | **266** |
| 1600 px | **580** | **364** | **246** | **187** |

**Jalanan Milwaukee, iPhone SE**

| Sisi terpanjang | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (asli) | 2.873 | 1.616 | 1.026 | **759** |
| 3200 px | 1.742 | 1.024 | **665** | **497** |
| 2400 px | 1.055 | **627** | **412** | **309** |
| 2000 px | **756** | **457** | **302** | **227** |
| 1600 px | **514** | **313** | **208** | **156** |

Jadi kira-kira: dalam 1 MB, foto 12 MP bisa mempertahankan **semua pikselnya dengan kualitas sedang**, atau sekitar **2.000–2.400 px di sisi terpanjang dengan kualitas tinggi**. Safari dan Firefox memakai encoder JPEG yang berbeda, jadi angkanya akan sedikit lain.

### Apa yang dilakukan halaman ini pada foto 12 MP

Targetnya **1.000.000 byte**. Formulir bisa menghitung 1 MB sebagai 1.000.000 byte atau 1.048.576, dan target ini lolos untuk keduanya. Alat ini mencoba kualitas 92% dulu, lalu mencari kualitas tertinggi antara 92% dan 40% yang muat. Lebar dan tinggi baru dikecilkan kalau 40% pun terlalu besar. Dengan foto HP biasa pada 1 MB, itu tidak terjadi.

| Foto | Hasil | Ukuran |
|---|---|---|
| Jalanan Shibuya | 4032 × 3024 px, kualitas sekitar 51% | 978.829 byte |
| Jalanan Milwaukee | 4032 × 3024 px, kualitas sekitar 58% | 981.812 byte |
| Potret studio (2400 × 3000, 7,2 MP) | 2400 × 3000 px, kualitas sekitar 87% | 969.112 byte |

Panel hasil menghitung dalam satuan 1.024 byte. Apa pun di bawah 1.048.576 byte ditampilkan dalam KB. Hasil Shibuya kami tertulis **956 KB** di sana, bukan "1 MB", dan file tepat 1.000.000 byte pun akan tertulis 977 KB. Windows Explorer menghitung dengan cara yang sama. Finder di macOS memakai satuan 1.000 byte dan menampilkan file Shibuya sebagai 979 KB. File-nya baik-baik saja.

### Lebih sedikit piksel, kualitas lebih tinggi

Pengaturan bawaan mempertahankan semua piksel dengan kualitas yang agak rendah. Portal dan pratinjau email biasanya menampilkan foto jauh lebih kecil dari 4032 px, jadi sering lebih baik mengorbankan sebagian piksel dan menjaga kualitas. Di [Kompres Gambar](/compress-image), atur target **1000 KB** dan *Sisi maks. (px)*:

- **2400**: foto Shibuya keluar dengan kualitas sekitar **89%** (984 KB), Milwaukee **90%** (950 KB)
- **2000**: keduanya muat di pengaturan tertinggi, **92%**, pada 841 KB dan 756 KB

### Di mana batas 1 MB muncul

Satu contoh yang kami cek (November 2026): portal **e-Visa India** meminta foto **JPEG 10 KB sampai 1 MB**, dengan tinggi dan lebar sama. Foto HP berasio 4:3, jadi crop ke persegi dulu dengan [Crop Foto](/crop-image). Portal yang sama meminta halaman biodata paspor sebagai **PDF 10–300 KB**; untuk itu pakai [Kompres PDF](/compress-pdf).

Untuk portal di Indonesia, batasnya sering jauh di bawah 1 MB. Pendaftaran akun SSCASN, misalnya, meminta scan KTP JPG/JPEG maks. **200 KB** (daftar-sscasn.bkn.go.id, dicek November 2026). File 1 MB tidak akan lolos di sana; pakai [100 KB](/compress-image-to-100kb) atau ketik target 200 KB di [Kompres Gambar](/compress-image).

Batas lampiran dan unggahan berbeda dari situs ke situs dan bisa berubah, jadi selalu ikuti angka yang tertulis di formulir.

### Sudah di bawah 1 MB?

Foto yang disimpan dari aplikasi chat biasanya sudah dikompres, jadi cek ukurannya dulu. JPG, PNG, atau WebP di bawah batas tanpa EXIF, GPS, atau XMP dikembalikan apa adanya. Kalau ada metadata, file disimpan ulang tanpa metadata, dengan ukuran tidak lebih dari aslinya. Bagaimanapun, file tidak dibesarkan mendekati 1 MB.

### Screenshot dan scan PNG

PNG tidak punya pengaturan kualitas, jadi alat ini menanganinya berdasarkan transparansi:

- **Tanpa piksel transparan** (kebanyakan screenshot dan scan): disimpan sebagai JPG. Perhatikan teks kecil, karena JPG bisa meninggalkan noda samar di sekitar huruf.
- **Dengan transparansi** (logo, potongan objek): tetap PNG dan hanya dikecilkan ukuran pikselnya sampai muat. Kalau situsnya menerima WebP, [PNG ke WebP](/convert-image) mempertahankan transparansi dalam file yang jauh lebih kecil.

WebP tetap WebP di sini. Kalau formulir hanya menerima JPG, ubah dengan [WebP ke JPG](/convert-image). Foto HEIC dari iPhone bisa langsung dimasukkan dan keluar sebagai JPG.

### Mengirim banyak foto

Kamu bisa melepas satu set foto sekaligus. Masing-masing dikompres terpisah sampai di bawah 1 MB, dan kamu mengunduh ZIP. Ingat bahwa batasnya per file. Kalau layanan email membatasi seluruh pesan, sepuluh foto 1 MB tetap berjumlah 10 MB. Untuk banyak halaman, [Gambar ke PDF](/image-to-pdf) menyatukannya dalam satu dokumen. Butuh ruang lebih atau kurang? Coba [2 MB](/compress-image-to-2mb), [250 KB](/compress-image-to-250kb), atau angka apa pun di [Kompres Gambar](/compress-image).

### File-mu tetap di perangkatmu

Kompresi berjalan di browser, dan kamu bisa mengeceknya sendiri. Buka DevTools (F12), masuk ke tab **Network**, lalu pilih file. Tidak ada permintaan unggah. Setelah halaman termuat, alat ini tetap bekerja dalam mode pesawat untuk JPG, PNG, dan WebP. HEIC mungkin perlu mengunduh dekodernya saat pertama kali. Data GPS dan kamera dihapus dari setiap file hasil.
