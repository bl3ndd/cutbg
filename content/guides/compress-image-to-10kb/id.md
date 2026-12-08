---
title: "Kompres foto ke 10 KB: apa yang masih terlihat dan apa yang tidak"
updated: 2026-11-23
---

### Apa yang muat dalam 10 KB: hasil pengukuran

10 KB itu ukuran thumbnail. Untuk melihat sebanyak apa gambar yang muat, kami menyimpan gambar uji sebagai JPG dengan encoder canvas Chromium 149, encoder yang sama yang dipakai halaman ini di Chrome dan Edge. Ukuran dalam KB yang setara 1.000 byte. **Tebal** artinya di bawah 10 KB.

**Foto potret kepala dan bahu** (foto studio berlatar polos, domain publik, dari Wikimedia Commons)

| Ukuran | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 184 × 230 px | 12,0 | **7,9** | **5,7** | **4,5** |
| 240 × 300 px | 17,6 | 11,4 | **8,0** | **6,4** |
| 320 × 400 px | 26,7 | 16,8 | 11,6 | **9,1** |
| 400 × 500 px | 37,9 | 23,3 | 15,9 | 12,3 |

**Tanda tangan** (goresan hitam yang kami gambar di atas putih bersih)

| Ukuran | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 140 × 60 px | **2,3** | **1,9** | **1,6** | **1,4** |
| 350 × 150 px | **5,6** | **4,4** | **3,6** | **3,1** |
| 709 × 304 px | 12,9 | 10,1 | **8,1** | **7,0** |
| 1400 × 600 px | 31,4 | 24,6 | 19,8 | 17,2 |

Patokan kasar: dalam 10 KB, foto wajah masih layak di sekitar **240 × 300 px**, dan tanda tangan bisa selebar sekitar **700 px**. Tanda tangan kami adalah kasus terbaik. Foto HP dari kertas asli punya bintik dan bayangan, dan itu menambah byte pada ukuran yang sama.

### Apa yang tidak bertahan

Pemandangan utuh. Alat ini memeras dua foto jalan 12 megapiksel dari iPhone (4032 × 3024, dari Wikimedia Commons) menjadi **264 × 199** dan **302 × 226 px**. Itu pratinjau, bukan foto. Halaman dokumen hasil scan juga tidak bisa: pada lebar sekitar 300 px, teks biasa hanya setinggi beberapa piksel, jadi tidak terbaca. Kalau formulir butuh dokumen yang terbaca, batasnya mungkin lebih dari 10 KB, atau yang diminta PDF. Cek dulu sebelum mengecilkan.

Portal Indonesia yang kami cek tidak memakai batas sekecil ini. Pendaftaran akun SSCASN, misalnya, meminta scan KTP JPG/JPEG maks. **200 KB** (daftar-sscasn.bkn.go.id, dicek November 2026). Untuk batas seperti itu, [100 KB](/compress-image-to-100kb) menyimpan jauh lebih banyak detail dan KTP-mu tetap terbaca.

### Bagaimana halaman ini mencapai 10.000 byte

Targetnya **10.000 byte**, jadi file lolos baik situs menghitung 1 KB sebagai 1.000 maupun 1.024 byte. Hasilnya tertulis sekitar **10 KB** karena halaman ini menghitung dalam satuan 1.024 byte.

Alat ini mencoba kualitas 92% dulu. Kalau masih terlalu besar, alat ini mencari kualitas tertinggi antara 92% dan 40% yang muat. Kalau 40% pun terlalu besar, lebar dan tingginya dikecilkan lalu dicari lagi. Kualitas tidak pernah turun di bawah 40%. Di bawah itu, JPEG berubah menjadi kotak-kotak yang terlihat, dan gambar kecil yang bersih lebih baik dari gambar besar yang berantakan.

Hasil pengaturan bawaan pada gambar uji kami:

| Gambar | Hasil | Kualitas |
|---|---|---|
| Potret, 2400 × 3000 | 325 × 406 px, 9.980 byte | sekitar 45% |
| Foto jalan 1 | 264 × 199 px | sekitar 50% |
| Foto jalan 2 | 302 × 226 px | sekitar 48% |
| Tanda tangan, 2800 × 1200 | 944 × 405 px | sekitar 40% |

Alat ini mempertahankan piksel sebanyak mungkin, jadi kualitasnya berakhir dekat batas bawah. Kalau formulir hanya menampilkan gambar kecil, batasi ukurannya sendiri. Di [Kompres Gambar](/compress-image), atur target 10 KB dan *Sisi maks. (px)* ke 300. Tabel di atas menunjukkan potret 240 × 300 muat pada 60% tapi tidak pada 80%, jadi hasilnya di antara keduanya.

### "10–20 KB" bukan tugas halaman ini

Banyak formulir memberi rentang, dan batas minimal juga penting. Ini dari pengumuman resmi yang kami cek pada November 2026:

- **SSC** (India), pengumuman CHSL 2025: tanda tangan JPEG **10 sampai 20 KB**, sekitar 6,0 × 2,0 cm.
- **IBPS**, pengumuman PO/MT-XV: tanda tangan **10–20 KB**, disarankan 140 × 60 px.
- **e-Visa India**: foto JPEG **10 KB sampai 1 MB**.

Halaman ini berhenti tepat di atau sedikit di bawah 10.000 byte, dan itu bisa gagal "minimal 10 KB". Untuk rentang itu, pakai [20 KB](/compress-image-to-20kb): hasilnya sedikit di bawah 20 KB, aman di dalam rentang. Untuk foto e-Visa, [1 MB](/compress-image-to-1mb) menyimpan jauh lebih banyak detail.

Di mana 10 KB memang cukup: buletin CSIR NET Desember 2025 dari NTA meminta tanda tangan JPG **4–30 KB**, jadi file 10 KB lolos. Foto di buletin yang sama harus **10–200 KB**, jadi jangan pakai halaman ini untuk foto.

### Menyiapkan tanda tangan untuk 10 KB

1. **Tanda tangan di kertas putih polos dengan pena hitam.** Itu yang diminta pengumuman SSC dan IBPS, dan latar putih bersih paling murah dikompres.
2. **Foto atau scan dengan cahaya rata.** Bayangan dan kertas keabu-abuan menambah byte tanpa manfaat.
3. **Crop rapat** dengan [Crop Foto](/crop-image). Tepi kosong tidak memakan banyak byte, tapi memakan piksel. Alat ini mengecilkan seluruh gambar, jadi tanda tangannya ikut mengecil.
4. **Baru kompres di sini.**

### Kalau tidak berhasil

- **Formulir minta 140 × 60 px dan minimal 10 KB.** Tanda tangan bersih kami pada 140 × 60 hanya sekitar 2 KB bahkan pada 92%. Kompresi tidak bisa menambah byte; hanya piksel tambahan yang bisa. Perbesar dengan [Ubah Ukuran Gambar](/resize-image) (versi 709 × 304 kami 12,9 KB pada 92%), lalu pakai halaman 20 KB kalau lebih.
- **Hasilnya tetap PNG.** Gambarmu punya piksel transparan, umum pada tanda tangan dari aplikasi gambar. File tetap PNG dan hanya dikecilkan ukuran pikselnya. Kalau formulir minta JPG, ubah dulu dengan [PNG ke JPG](/convert-image).
- **"Gambar ini tidak bisa dibuat di bawah 10 KB bahkan dalam ukuran sangat kecil."** Kamu mendapat file terkecil yang bisa dibuat alat ini. Ini jarang terjadi pada JPG, karena alat terus mengecilkannya sampai muat. Kalau muncul, kemungkinan besar file-nya PNG transparan: ubah ke JPG dan coba lagi.
- **File-mu sudah di bawah 10 KB.** Tanpa EXIF, GPS, atau XMP, file dikembalikan apa adanya. Kalau ada, file disimpan ulang tanpa metadata dengan ukuran tidak lebih dari aslinya.
- **HEIC dari iPhone** bisa langsung dimasukkan dan keluar sebagai JPG.

Kamu bisa melepas beberapa file sekaligus. Masing-masing dicari terpisah, dan kamu mengunduh ZIP.

### File-mu tetap di perangkatmu

Kompresi berjalan di browser. Mau cek? Buka DevTools (F12), masuk ke tab **Network**, lalu pilih file. Tidak ada permintaan unggah. Setelah halaman termuat, kamu bahkan bisa menyalakan mode pesawat dan tetap mengompres JPG, PNG, atau WebP. Pengecualiannya HEIC: saat pertama kali, dekodernya mungkin perlu diunduh. Data kamera dan GPS dihapus dari setiap file hasil.
