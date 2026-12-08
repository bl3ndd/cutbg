---
title: Cara memutar PDF dan menyimpannya secara permanen
updated: 2026-11-13
---

### Kenapa rotasimu terus kembali seperti semula

Ada dua hal berbeda yang bisa disebut "putar" oleh aplikasi PDF:

- **Memutar tampilan.** Aplikasi hanya memutar halaman di layarmu. Tidak ada yang berubah di file, jadi saat dibuka lagi (oleh kamu atau orang lain), halamannya miring lagi.
- **Memutar halaman.** Setiap halaman di PDF punya entri `/Rotate`, angka yang selalu kelipatan 90. Angka ini memberi tahu setiap aplikasi pembaca cara memutar halaman sebelum menampilkannya. Ubah angka itu, simpan, dan orientasi baru akan ikut ke mana pun file itu dikirim.

Kalau ada yang bilang "Sudah saya putar tapi tidak tersimpan," hampir pasti aplikasinya melakukan cara pertama. Alat ini melakukan cara kedua. Alat ini mengatur `/Rotate` di halaman dan menulis file baru, `rotated.pdf`.

### Cara kerja alat ini

1. Lepas PDF ke kotak di atas. Jumlah halaman muncul dan file langsung diproses dengan pengaturan bawaan, **90° ke kanan**.
2. Kalau perlu, pilih arah lain dari menu: **90° ke kanan**, **180°**, atau **90° ke kiri**. Setiap pilihan dimulai lagi dari file aslimu, jadi berganti dari 90° ke 180° memberi total 180°, bukan 270°.
3. Unduh `rotated.pdf`.

Beberapa detail yang penting:

- **Semua halaman berputar ke arah yang sama.** Alat ini belum bisa memilih halaman tertentu (cara membetulkan satu halaman ada di bawah).
- **Putaran ditambahkan ke rotasi yang sudah ada.** Kalau sebuah halaman sudah tersimpan di 90° dan kamu memilih 90° ke kanan, hasilnya 180°. Itu memang yang kamu mau saat penampil menampilkan halaman miring: putar ke arah yang terlihat salah.
- **Tidak ada yang dirender ulang.** Hanya angka rotasinya yang berubah. Teks tetap bisa dipilih, hasil pindaian tetap dengan resolusinya, dan kualitas sama sekali tidak turun.

### Apa yang ikut terbawa ke file hasil rotasi

Alat ini mengedit PDF kamu secara langsung, bukan membangunnya ulang, jadi lebih banyak yang bertahan dibanding kebanyakan pengeditan PDF:

| Bagian PDF | Setelah diputar |
|---|---|
| Teks, gambar, grafik vektor | Tidak berubah |
| Bookmark (outline) | Tetap ada |
| Kolom formulir yang bisa diisi | Tetap ada |
| Label halaman (i, ii, iii…) | Tetap ada |
| Judul dan penulis | Tetap ada |
| Kolom "Producer" | Diubah menjadi pdf-lib, library yang menyimpan file |
| Tanda tangan digital | **Tidak valid lagi.** Seluruh file ditulis ulang, jadi byte yang ditandatangani berubah |

Kalau dokumen butuh tanda tangan yang valid, putar dulu baru tanda tangani. Kamu bisa menandatanganinya setelahnya dengan [Tanda Tangani PDF](/sign-pdf) kalau tanda tangan yang digambar sudah cukup.

PDF terenkripsi ditolak dengan pesan yang jelas. Termasuk file yang bisa dibuka tanpa kata sandi tapi punya batasan "tidak boleh diedit", karena file seperti itu juga terenkripsi. Cetak dulu file-nya ke PDF baru, tapi perlu diingat: mencetak menghilangkan tautan, bookmark, dan kolom formulir.

### Apa yang sebenarnya dilakukan aplikasi lain

| Aplikasi | Apa yang dilakukan tombol putarnya |
|---|---|
| **Adobe Acrobat Reader (gratis)** | Hanya memutar tampilan. Jawaban di forum Adobe sendiri menyebutkan rotasi permanen butuh Acrobat berbayar (Organize Pages). |
| **Preview di Mac** | Memutar halamannya sendiri. Klik Rotate (Option-klik untuk ke kanan). Untuk beberapa halaman, pilih dulu di View → Thumbnails. Preview menyimpan perubahan otomatis. |
| **Aplikasi Files di iPhone/iPad** | Buka PDF, geser dari tepi kiri untuk menampilkan thumbnail, tekan lama sebuah halaman lalu pilih Rotate Left atau Rotate Right. Berlaku untuk halaman itu. |
| **Penampil PDF di browser (Chrome, Edge, Firefox)** | Perilakunya tergantung browser dan versinya. Anggap hanya memutar tampilan sampai uji buka ulang di bawah membuktikan sebaliknya. |

Di Mac atau iPhone, kamu mungkin sama sekali tidak perlu alat ini, dan aplikasi-aplikasi itu bisa memutar satu halaman saja, yang tidak bisa dilakukan alat ini.

### Pastikan rotasinya benar-benar tersimpan

Jangan langsung percaya pada layar setelah memutar. Lakukan tiga pengecekan ini pada file yang diunduh:

1. **Tutup lalu buka lagi** di aplikasi yang sama. Rotasi yang hanya mengubah tampilan sudah hilang di titik ini.
2. **Buka di aplikasi lain**, misalnya browser kalau tadi kamu pakai aplikasi pembaca desktop, atau sebaliknya. Semua aplikasi membaca `/Rotate` dengan cara yang sama.
3. **Kirim ke dirimu sendiri** dan buka di HP. Kalau di sana sudah tegak, file itu juga akan tegak bagi siapa pun yang kamu kirimi.

Kalau file terlihat benar di ketiganya, beres.

### Hanya beberapa halaman yang miring

Scanner sering mencampurnya: kebanyakan halaman tegak, beberapa tabel landscape miring. Karena alat ini memutar semuanya, begini cara mengakalinya:

1. Di [Pisahkan PDF](/split-pdf), ambil halaman yang miring ke file tersendiri (dan sisanya ke file lain, atau sebagai rentang).
2. Putar file itu saja di sini.
3. Satukan kembali potongannya dengan [Gabungkan PDF](/merge-pdf). Cek urutan file di daftar sebelum mengunduh.

Di Mac atau iPhone, lebih cepat membetulkan halaman-halaman itu di Preview atau Files, seperti dijelaskan di atas.

### Mengatasi masalah

- **Hasilnya terbalik.** Jalankan `rotated.pdf` sekali lagi dengan 180°, atau mulai lagi dari file asli dengan arah sebaliknya.
- **Di sini terlihat benar tapi miring di aplikasi lain.** Kemungkinan kamu sedang melihat file asli, bukan `rotated.pdf`. Cek nama file di folder Downloads.
- **Nomor halaman berakhir di samping.** Putar dulu, lalu pakai [Tambahkan Nomor Halaman ke PDF](/add-page-numbers). Alat itu menempatkan nomor berdasarkan tampilan halaman setelah diputar, jadi nomornya jatuh di bagian bawah halaman sesuai yang kamu lihat.
