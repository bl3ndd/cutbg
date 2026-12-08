---
title: Format campuran dan foto iPhone dalam satu PDF
updated: 2026-11-13
---

### Gambar apa pun yang bisa dibuka browser kamu

Halaman ini membuat satu PDF dengan satu gambar per halaman, seperti [JPG ke PDF](/jpg-to-pdf). Bedanya ada di format yang diterima. Kamu bisa melepas **HEIC, WebP, GIF, BMP, AVIF, PNG, dan JPG sekaligus** dalam satu batch, dan setiap file diubah ke format yang bisa disimpan PDF tanpa kamu perlu mengonversi apa pun lebih dulu.

Begini cara tiap format ditangani:

| Yang kamu tambahkan | Yang masuk ke PDF | Kualitas |
|---|---|---|
| JPG | File aslinya, tanpa perubahan | Identik dengan sumbernya |
| PNG | Piksel yang sama, dikemas ulang tanpa kehilangan kualitas | Identik, transparansi tetap ada |
| HEIC / HEIF (iPhone) | Didekode di perangkatmu, lalu jadi JPG atau PNG (lihat di bawah) | Secara visual sama |
| WebP, GIF, BMP, AVIF, dan lainnya | Diubah ke PNG lebih dulu | Lossless dari hasil dekode browser |

Konversi ini punya beberapa batasan: **GIF** hanya menyumbang frame pertamanya. **WebP animasi** juga begitu. File yang sama sekali tidak bisa didekode browser kamu (file RAW kamera, PSD, TIFF di kebanyakan browser) menghentikan proses dengan error, bukan meninggalkan halaman kosong. Keluarkan file itu, atau ubah dulu dengan [Konverter Gambar](/convert-image).

### Foto iPhone (HEIC) langsung ke PDF

iPhone menyimpan foto sebagai HEIC secara bawaan, dan kebanyakan alat PDF menolaknya atau memintamu mengubahnya ke JPG dulu. Di sini kamu bisa langsung melepasnya apa adanya:

- **Di Chrome, Edge, dan Firefox**, yang tidak bisa membaca HEIC, halaman ini mendekode setiap foto dengan dekoder bawaan dan mengubahnya menjadi JPG berkualitas tinggi (kualitas 92) sebelum membuat PDF. Format HEIC bergaya HDR yang lebih baru, yang dihasilkan iOS 18 ke atas, juga bisa dibaca.
- **Di Safari**, yang bisa membaca HEIC secara langsung, foto diubah menjadi PNG lossless. Tampilan halamannya sama, tapi PDF-nya bisa jauh lebih besar dibanding di Chrome.
- **Frame yang sangat besar diperkecil.** Browser membatasi ukuran canvas, dan di iPhone batasnya sekitar 16,7 megapiksel. Foto 48 MP dari iPhone terbaru diperkecil menjadi sekitar 16,7 MP (kira-kira 4700 × 3500 px). Itu masih jauh lebih detail daripada yang dibutuhkan halaman A4.

Bagaimanapun juga, PDF-nya akan lebih besar dari file HEIC awal kamu. HEIC adalah format yang sangat efisien, dan PDF tidak bisa menyimpannya secara langsung. Kalau ukuran itu penting, lihat bagian terakhir.

Mengonversi puluhan file HEIC butuh sedikit waktu, karena tiap file didekode bergiliran supaya HP tidak kehabisan memori. Batch besar tetap lancar, hanya saja tidak instan.

### Memilih ukuran halaman

| Pengaturan | Hasil |
|---|---|
| **A4** (bawaan) | Semua halaman berukuran A4. Gambar dimuat di dalam margin 0,5″ dan diletakkan di tengah |
| **US Letter** | Sama, di halaman 8,5 × 11 inci |
| **Sama dengan gambar** | Setiap halaman mengikuti bentuk gambarnya sendiri, tanpa margin |

Kalau sumbernya campuran, pilihan ini lebih penting dari biasanya. Batch berisi foto HP yang tinggi, screenshot yang lebar, dan PNG persegi di **A4 atau Letter** menghasilkan dokumen rapi dengan ukuran halaman yang seragam. Gambar yang lebar otomatis mendapat halaman landscape, jadi tidak ikut mengecil.

Dengan **Sama dengan gambar**, setiap halaman mempertahankan proporsi gambarnya, jadi PDF-nya terasa seperti album foto, dan ukuran halaman ikut berbeda kalau ukuran gambarmu berbeda. Ukuran halaman dihitung seolah gambar ditampilkan pada 96 DPI. Foto iPhone 4032 × 3024 menghasilkan halaman 42 × 31,5 inci. Tidak masalah di layar, tapi pakai A4 atau Letter kalau akan ada yang mencetaknya.

PNG dan logo transparan tetap mempertahankan transparansinya, jadi di penampil mana pun yang terlihat di belakangnya adalah warna putih halaman.

### Urutan dan rotasi

Halaman mengikuti urutan pilihan kamu, dan pilihan baru menggantikan pilihan sebelumnya, bukan menambahkannya. Tidak ada layar untuk mengatur ulang urutan, jadi beri nama file `01`, `02`, `03`… lalu pilih dalam keadaan terurut berdasarkan nama.

Foto HP yang miring ditegakkan memakai penanda orientasinya. Kalau masih ada halaman yang miring, betulkan di file jadinya dengan [Putar PDF](/rotate-pdf).

### Di HP

Halaman ini bekerja sama saja di Safari iOS dan Chrome Android. Pilih foto langsung dari Photos atau Files, dan PDF jadinya masuk ke Downloads. Kalau batch yang sangat besar gagal di HP, buat dalam dua atau tiga bagian lalu satukan dengan [Gabungkan PDF](/merge-pdf).

### Menjaga PDF tetap kecil

Ukuran PDF kurang lebih sama dengan ukuran gambar di dalamnya setelah dikonversi. Supaya tetap ramah email:

1. **Kecilkan fotonya dulu** dengan [Kompres Gambar](/compress-image), misalnya ke 2000 px di sisi terpanjang. Itu sudah lebih dari cukup untuk satu halaman.
2. **Atau kompres PDF jadinya** dengan [Kompres PDF](/compress-pdf). Alat itu merender ulang setiap halaman sebagai JPEG, yang cocok untuk PDF berisi foto saja seperti ini.

Kalau kamu cuma butuh fotonya sebagai file JPG dan bukan PDF, [HEIC ke JPG](/heic-to-jpg) adalah jalan yang lebih cepat.
