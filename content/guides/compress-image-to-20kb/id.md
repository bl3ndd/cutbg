---
title: Kompres foto atau tanda tangan ke 20 KB untuk formulir pendaftaran
updated: 2026-11-23
---

### Formulir di Indonesia biasanya tidak meminta 20 KB

Sebelum memeras foto sampai 20 KB, cek dulu angka di formulirmu. Portal yang kami cek pada November 2026 memakai batas yang jauh lebih longgar:

| Portal | Ketentuan resmi | Sumber |
|---|---|---|
| SSCASN (CPNS/PPPK), pendaftaran akun | Scan KTP: JPG/JPEG, **maks. 200 KB**. Swafoto diambil langsung lewat kamera di halaman pendaftaran, bukan diunggah | Halaman pendaftaran akun daftar-sscasn.bkn.go.id |
| Sekolah Kedinasan 2024, akun SSCASN | Pas foto latar merah, JPG, **minimal 120 KB, maksimal 200 KB** | Infografis indonesiabaik.id "Cara Daftar Sekolah Kedinasan 2024" |

File 20 KB memang lolos batas "maks. 200 KB", tapi kualitasnya jauh lebih rendah dari yang diizinkan, dan untuk rentang **120–200 KB** file 20 KB justru **ditolak** karena terlalu kecil. Untuk batas seperti itu, pakai [Kompres Gambar](/compress-image) dengan target sekitar 180 KB, atau [100 KB](/compress-image-to-100kb) kalau hanya ada batas maksimal.

Batas 20 KB yang kami temukan berasal dari pengumuman ujian di India, terutama untuk tanda tangan:

| Pengumuman | Foto | Tanda tangan |
|---|---|---|
| SSC (India), CHSL 2025 | diambil langsung di formulir, tidak diunggah | JPEG, **10–20 KB**, sekitar 6,0 × 2,0 cm |
| SSC, Constable (GD) 2026 | diambil langsung di formulir | JPEG, **10–20 KB**, sekitar 6,0 × 2,0 cm pada 300 DPI |
| IBPS, PO/MT-XV | **20–50 KB**, disarankan 200 × 230 px | **10–20 KB**, disarankan 140 × 60 px |
| NTA, CSIR NET Desember 2025 | JPG, **10–200 KB** | JPG, **4–30 KB** |

Kebanyakan batas ini berupa rentang, jadi batas minimal sama pentingnya dengan batas maksimal. Aturannya berubah dari satu pengumuman ke pengumuman lain, jadi selalu cek pengumuman untuk seleksimu.

### Apa yang muat dalam 20 KB: hasil pengukuran

Kami menyimpan gambar uji sebagai JPG dengan encoder canvas Chromium 149, encoder yang sama yang dipakai halaman ini di Chrome dan Edge. Ukuran dalam KB yang setara 1.000 byte. **Tebal** artinya 20 KB atau kurang.

**Foto potret kepala dan bahu** (foto studio berlatar polos, domain publik, dari Wikimedia Commons)

| Ukuran | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 200 × 230 px | **12,8** | **8,4** | **6,0** | **4,9** |
| 320 × 400 px | 26,7 | **16,8** | **11,6** | **9,1** |
| 400 × 500 px | 37,9 | 23,3 | **15,9** | **12,3** |
| 480 × 600 px | 50,4 | 30,4 | 20,4 | **15,6** |

**Tanda tangan** (goresan hitam yang kami gambar di atas putih bersih)

| Ukuran | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 140 × 60 px | **2,3** | **1,9** | **1,6** | **1,4** |
| 709 × 236 px | **11,1** | **8,5** | **6,9** | **6,0** |
| 1400 × 600 px | 31,4 | 24,6 | **19,8** | **17,2** |

Dalam 20 KB, foto wajah tetap bersih di sekitar **320 × 400 px**, atau **400 × 500 px** dengan kualitas lebih rendah. Tanda tangan kami adalah kasus terbaik: foto HP dari kertas asli punya bintik dan bayangan, dan itu menambah byte.

Tabel ini juga menjawab soal pas foto: potret 400 × 500 px, yang lebih besar dari pas foto [3×4 cm](/resize-image-3x4-cm) 354 × 472 px, hanya 37,9 KB pada kualitas 92%. Jadi pas foto 3×4 dari foto seperti ini sudah jauh di bawah 200 KB tanpa dikompres lagi. Untuk batas minimal 120 KB, masalahnya justru kebalikannya: tambah piksel, jangan kompres.

### Bagaimana halaman ini mencapai 20.000 byte

Targetnya **20.000 byte**, jadi file lolos baik formulir menghitung 1 KB sebagai 1.000 maupun 1.024 byte. Halaman ini menampilkan ukuran dalam satuan 1.024 byte, jadi hasilnya biasanya tertulis **19 atau 20 KB**.

Alat ini mencoba kualitas 92% dulu. Kalau terlalu besar, alat ini mencari kualitas tertinggi antara 92% dan 40% yang muat. Kalau 40% pun tidak muat, lebar dan tingginya dikecilkan lalu dicoba lagi. Kualitas tidak pernah turun di bawah 40%.

Hasil dengan pengaturan bawaan:

| Gambar | Hasil | Kualitas |
|---|---|---|
| Potret, 2400 × 3000 | 553 × 691 px, 19.941 byte | sekitar 43% |
| Foto jalan 12 MP (iPhone, 4032 × 3024) | 395 × 296 px | sekitar 50% |
| Foto jalan 12 MP kedua | 487 × 365 px | sekitar 41% |
| Tanda tangan, 2800 × 1200 | 1456 × 624 px | sekitar 53% |

Alat ini mempertahankan piksel sebanyak mungkin, jadi kualitasnya mendekati batas bawah. Formulir toh menampilkan fotomu kecil, jadi kamu bisa menukar piksel dengan kualitas. Di [Kompres Gambar](/compress-image), atur target 20 KB dan *Sisi maks. (px)* ke 600. Potret yang sama lalu keluar 480 × 600 px dengan kualitas sekitar **58%**.

### Rentang: kapan 20 KB adalah jawaban yang salah

- **Tanda tangan 10–20 KB** (SSC, IBPS): halaman ini pas. Scan besar berakhir sedikit di bawah 20.000 byte, di dalam rentang. Jangan pakai halaman [10 KB](/compress-image-to-10kb) untuk ini: hasilnya tepat di atau sedikit di bawah 10.000 byte, jadi bisa gagal batas minimal.
- **Foto 20–50 KB** (IBPS) atau **120–200 KB** (Sekolah Kedinasan 2024): jangan pakai halaman ini. Hasilnya *di bawah* 20.000 byte, jadi gagal batas minimal. Di [Kompres Gambar](/compress-image), ketik target 40–50 KB atau 180 KB.
- **Foto tepat 200 × 230 px**: potret kami hanya 12,8 KB di ukuran itu, bahkan pada 92%. IBPS hanya "menyarankan" ukuran piksel itu, tapi ukuran file-nya rentang 20–50 KB. Jadi foto yang sedikit lebih besar, sekitar 320 × 400 px, adalah cara mencapai batas minimal.
- **Tanda tangan 140 × 60 px dengan minimal 10 KB**: sekitar 2 KB pada 140 × 60. Kompresi tidak bisa menambah byte; piksel tambahan bisa. Pakai [Ubah Ukuran Gambar](/resize-image) ke sekitar 709 × 236, lalu kembali ke sini kalau lebih dari 20 KB.

### Menyiapkan tanda tangan yang lolos

1. **Tanda tangan di kertas putih polos dengan pena hitam.** Itu yang diminta pengumuman SSC dan IBPS. IBPS juga menolak tanda tangan dengan huruf kapital.
2. **Scan, atau foto di siang hari** tanpa bayangan tubuhmu di kertas.
3. **Crop rapat** dengan [Crop Foto](/crop-image), supaya tanda tangan memenuhi bingkai. SSC menolak tanda tangan yang "terlalu kecil", dan tanda tangan yang tenggelam di kertas putih besar terlihat seperti itu.
4. **Kompres di sini.** Kalau formulir menyebut piksel pasti, [ubah ukuran](/resize-image) dulu.

### Kalau masih bermasalah

- **Hasilnya PNG, formulir minta JPG.** Tanda tangan dari aplikasi gambar sering berlatar transparan. File seperti itu tetap PNG di sini dan hanya dikecilkan ukuran pikselnya. Ubah dulu dengan [PNG ke JPG](/convert-image), yang menaruh tanda tangan di atas putih.
- **Formulir bilang file terlalu kecil.** File-mu mungkin sudah di bawah 20 KB. Tanpa EXIF, GPS, atau XMP, file dikembalikan apa adanya. Dengan metadata, file disimpan ulang tanpa metadata dengan ukuran tidak lebih dari aslinya. Jadi file tidak membesar; tambahkan piksel dengan [Ubah Ukuran Gambar](/resize-image).
- **Foto terlihat kotak-kotak.** Batasi ukurannya dengan *Sisi maks. (px)* di [Kompres Gambar](/compress-image), seperti di atas.
- **Foto HEIC dari iPhone** bisa langsung dimasukkan dan keluar sebagai JPG.

Kamu bisa melepas foto dan tanda tangan sekaligus. Masing-masing dikompres terpisah, dan kamu mendapat ZIP. Pastikan tiap file masuk ke kolom yang benar di formulir.

### File-mu tetap di perangkatmu

Ini dokumen identitas, jadi ada baiknya kamu cek sendiri. Buka DevTools (F12), masuk ke tab **Network**, lalu pilih file. Tidak ada permintaan unggah, karena kompresi berjalan di browser. Setelah halaman termuat, kamu bisa menyalakan mode pesawat dan alat ini tetap mengompres JPG, PNG, dan WebP. HEIC mungkin perlu mengunduh dekodernya saat pertama kali. Data EXIF dan GPS dihapus dari setiap file hasil.
