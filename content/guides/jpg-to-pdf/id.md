---
title: Jadikan hasil pindaian, struk, dan foto dokumen satu PDF
updated: 2026-11-13
---

### Alat ini untuk apa

Kasus yang paling sering: kamu memotret atau memindai beberapa halaman, misalnya formulir yang sudah ditandatangani, struk untuk laporan pengeluaran, atau halaman KTP maupun sertifikat, lalu seseorang meminta **satu PDF**. Pilih file JPG atau PNG-nya, dan masing-masing akan jadi satu halaman dalam satu PDF yang diunduh sebagai `images.pdf`.

### Langkah-langkah

1. Klik **Pilih gambar** dan pilih semua halaman sekaligus (Ctrl/Cmd-klik atau Shift-klik), atau seret ke dalam kotak.
2. Cek baris di bawah tombol: di situ tertulis berapa gambar yang dipilih, masing-masing satu halaman.
3. Pilih ukuran halaman (lihat di bawah). PDF dibuat ulang setiap kali kamu mengubahnya.
4. Unduh, lalu buka PDF-nya dan periksa halaman demi halaman sebelum mengirimnya.

### Supaya urutan halamannya benar

Halaman muncul **sesuai urutan browser menyerahkan file-nya**. Tidak ada layar seret-untuk-mengurutkan, jadi atur urutannya sebelum memilih file:

- **Beri nama file dengan nol di depan**, seperti `01.jpg`, `02.jpg` … `10.jpg`. Tanpa nol, `10.jpg` bisa terurut sebelum `2.jpg`.
- **Pilih file di folder yang diurutkan berdasarkan nama**, lalu pilih semuanya sekaligus.
- **Cek hasilnya.** Kalau ada satu halaman yang salah tempat, biasanya lebih cepat membetulkan namanya dan memilih ulang file-nya daripada mengedit PDF setelahnya.
- **Ada halaman yang terlewat?** Pilih ulang seluruh set. Pilihan baru menggantikan yang lama, bukan menambahkannya.

Untuk menyatukan PDF ini dengan PDF lain (misalnya surat lamaran ditambah lampiran hasil pindaian), buat PDF ini dulu, lalu gabungkan keduanya dengan [Gabungkan PDF](/merge-pdf).

### Ukuran halaman: A4, Letter, atau "Sama dengan gambar"

| Opsi | Halaman | Posisi gambar |
|---|---|---|
| **A4** (bawaan) | 210 × 297 mm | Dimuat di dalam margin 0,5″ (12,7 mm), di tengah, rasio aspek tetap |
| **US Letter** | 8,5 × 11 inci | Sama, di kertas Letter |
| **Sama dengan gambar** | Persis mengikuti bentuk gambar | Memenuhi halaman dari tepi ke tepi, tanpa margin |

Dengan A4 dan Letter, halaman **otomatis berubah jadi landscape** kalau gambarnya lebih lebar daripada tingginya, jadi struk yang miring atau foto spreadsheet yang lebar tidak dikecilkan ke halaman tegak.

Pakai **A4/Letter** kalau PDF-nya mungkin dicetak atau penerimanya mengharapkan halaman normal. Semua halaman jadi berukuran sama, apa pun bentuk fotonya. Pakai **Sama dengan gambar** untuk hasil pindaian yang sudah dipangkas rapi dan kamu tidak mau ada pinggiran putih. Ukuran halaman dihitung seolah gambar ditampilkan pada 96 DPI, jadi hasil pindaian 1240 × 1754 px menjadi halaman 12,9 × 18,3 inci. Tidak masalah di layar, dan opsi "fit to page" akan menanganinya saat dicetak.

### Kualitas dan ukuran file

File JPG **dimasukkan ke PDF apa adanya**, byte demi byte, tanpa kompresi ulang. Ada dua konsekuensinya:

- **Halaman terlihat sama tajamnya dengan fotomu.** Tidak ada blur tambahan atau artefak JPEG.
- **Ukuran PDF kurang lebih sama dengan total ukuran semua gambarmu.** Sepuluh foto HP 3 MB menghasilkan PDF sekitar 30 MB. Itu terlalu besar untuk banyak formulir unggah, dan melewati batas lampiran 25 MB di Gmail pribadi.

Untuk mendapatkan PDF yang lebih kecil, kecilkan dulu fotonya dengan [Kompres Gambar](/compress-image) (foto dokumen dengan sisi terpanjang 1600 px biasanya masih terbaca), atau buat PDF-nya lalu jalankan lewat [Kompres PDF](/compress-pdf), yang merender ulang setiap halaman dengan resolusi lebih rendah.

File PNG dikemas ulang tanpa kehilangan kualitas, jadi ukurannya bisa lebih besar atau lebih kecil dari PNG aslinya, tapi kualitasnya tidak pernah turun.

### Foto yang diambil miring

HP sering menyimpan foto dalam posisi miring di dalam file, dengan penanda yang memberi tahu aplikasi penampil untuk memutarnya. Alat ini membaca penanda itu (orientasi EXIF) pada JPG dan memutar halamannya agar sesuai, tetap tanpa encode ulang. Kalau halamannya masih miring, berarti fotonya memang diambil miring. Putar gambarnya dengan [Putar & Balik Gambar](/rotate-image) lalu buat PDF lagi, atau putar file jadinya dengan [Putar PDF](/rotate-pdf).

### Tips untuk dokumen yang difoto

- **Pangkas sampai batas kertas.** Meja, tangan, atau bayangan di sekitar halaman membuang tempat dan terlihat berantakan saat dicetak. [Crop Foto](/crop-image) hanya butuh beberapa detik per halaman.
- **Foto lurus dari atas** dengan cahaya yang merata. Alat ini tidak meluruskan halaman atau membetulkan perspektif.
- **Teksnya tidak bisa dicari.** Alat ini membuat PDF yang hanya berisi gambar, tanpa OCR. Kalau penerimanya perlu menyalin teks dari situ, itu butuh alat lain.

### Bukan cuma JPG?

Pemilih file menampilkan JPG dan PNG. Untuk WebP, GIF, foto HEIC dari iPhone, atau campuran format dalam satu PDF, pakai [Gambar ke PDF](/image-to-pdf). Mesinnya sama, tapi menerima gambar apa pun yang bisa dibuka browser kamu.
