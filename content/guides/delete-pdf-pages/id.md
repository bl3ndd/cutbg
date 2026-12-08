---
title: Cara menghapus halaman dari PDF tanpa Acrobat
updated: 2026-11-13
---

### Cara kerjanya

1. Lepas PDF ke kotak di atas. Kamu akan melihat berapa jumlah halamannya.
2. Di kolom **Hapus halaman**, ketik halaman yang ingin dibuang, misalnya `2,5-7`.
3. Klik **Hapus halaman**. Alat ini membuat PDF baru dari semua halaman yang tidak kamu sebutkan dan memberi tahu berapa halaman yang tersisa.
4. Unduh `edited.pdf`. File aslimu tidak berubah.

Nomor halaman dihitung mulai dari 1, sama seperti kotak nomor halaman di aplikasi pembaca PDF kamu. Nomor ini tidak selalu sama dengan nomor yang tercetak di footer.

### Mengetik halaman yang mau dihapus

| Tujuan | Ketik (di file 20 halaman) |
|---|---|
| Buang sampul | `1` |
| Buang halaman terakhir | `20` |
| Buang tiga halaman pertama dan yang terakhir | `1-3,20` |
| Buang halaman kosong setelah tiap bab | `6,11,17` |
| Buang satu blok di tengah | `8-12` |

Cara kolom ini membaca input kamu:

- Spasi tidak berpengaruh, urutan juga tidak (`7,2` sama saja dengan `2,7`). Rentang yang diketik terbalik, seperti `7-5`, tetap berarti halaman 5 sampai 7.
- Menyebut halaman yang sama dua kali tidak masalah. Halaman itu hanya dihapus sekali.
- Nomor halaman yang melewati akhir file memunculkan error yang menunjukkan rentang yang valid, jadi kamu tidak akan mendapat file yang setengah teredit.
- Kamu tidak bisa menghapus semua halaman. Sisakan minimal satu.

### Menghapus halaman kosong

Alat ini tidak mendeteksi halaman kosong sendiri. Kamu yang menentukan halaman mana yang dibuang. Cara cepat menemukannya adalah lewat deretan thumbnail di aplikasi pembaca: di Preview, pilih View → Thumbnails. Di Acrobat Reader atau penampil PDF di browser, buka sidebar. Catat nomor halaman yang kosong, lalu ketik sebagai daftar.

Scanner yang memindai bolak-balik sering menambahkan halaman belakang kosong setelah setiap lembar. Pada hasil pindaian 10 lembar, halaman kosong itu jatuh di halaman genap, jadi daftarnya `2,4,6,8,10,12,14,16,18,20`. Tapi cek thumbnail-nya dulu. Halaman belakang yang berisi satu baris teks tidak kelihatan kosong dalam ukuran thumbnail.

### Apa yang terjadi pada bookmark, tautan, dan formulir

File baru dibuat hanya dari halaman yang kamu simpan, bukan dengan memotong halaman dari file lama. Hasilnya jadi bersih, tapi apa pun yang menjadi milik dokumen secara keseluruhan tidak ikut terbawa:

| Bagian PDF | Di `edited.pdf` |
|---|---|
| Isi halaman: teks, gambar, hasil pindaian | Tidak berubah, teks tetap bisa dipilih |
| Ukuran dan orientasi halaman | Tidak berubah, per halaman |
| Bookmark (outline) | Dihapus, termasuk yang menunjuk ke halaman yang kamu simpan |
| Tautan yang bisa diklik ke halaman lain | Tidak berfungsi lagi, meskipun halaman tujuannya masih ada |
| Tautan ke situs web | Tetap berfungsi |
| Kolom formulir yang bisa diisi | Tidak lagi menjadi formulir yang berfungsi. Kotaknya mungkin masih menampilkan isiannya |
| Label halaman (i, ii, iii…) | Dihapus. Penampil hanya menghitung 1, 2, 3 |
| Judul dan penulis | Dihapus |
| Tanda tangan digital | Hilang. Tanda tangani ulang dokumen yang sudah dipersingkat kalau perlu |

Kalau kamu perlu mempertahankan formulir yang berfungsi atau bookmark, hapus halamannya di Preview atau Acrobat saja. Aplikasi itu mengedit dokumen yang sudah ada.

### Menghapus bukan berarti menyensor

Halaman yang kamu hapus tidak muncul di hasil. Tapi alat ini menyalin apa pun yang dirujuk oleh halaman yang kamu simpan, jadi ada satu jebakan. Kalau halaman yang disimpan punya **tautan yang bisa diklik ke halaman yang kamu hapus**, misalnya entri daftar isi, data halaman yang terhapus itu bisa ikut tersalin ke file sebagai sisa yang tersembunyi. Data itu tidak akan tampil di aplikasi pembaca mana pun, tapi orang yang mengutak-atik isi mentah file bisa menemukannya.

Jadi kalau kamu menghapus halaman *karena* isinya rahasia, dan dokumennya punya tautan internal (halaman daftar isi, tautan "lihat halaman 12"), jangan langsung menghapusnya di sini. Buat salinan datar dulu dengan Cetak → Simpan sebagai PDF, lalu hapus halaman dari salinan itu. Untuk teks rahasia *di* halaman yang tetap kamu simpan, yang kamu butuhkan adalah redaksi sungguhan, bukan menghapus halaman.

### Pakai yang sudah ada di perangkatmu

- **Mac (Preview):** View → Thumbnails, pilih halamannya (Command-klik untuk beberapa halaman), tekan Delete. Preview menyimpan perubahan otomatis, jadi duplikat file dulu kalau kamu ingin menyimpan aslinya.
- **iPhone/iPad (Files):** buka PDF, geser dari tepi kiri untuk menampilkan thumbnail, tekan lama sebuah halaman lalu ketuk Delete.
- **Windows:** tidak ada editor halaman bawaan. Trik yang umum adalah **Print → Microsoft Print to PDF** dengan hanya memasukkan halaman yang kamu inginkan di rentang halaman. Cara ini berhasil untuk dokumen sederhana, tapi salinan cetakannya kehilangan tautan, bookmark, dan kolom isian, sama seperti alat ini.

### Hapus, pisahkan, atau ambil?

- Membuang beberapa halaman dan tetap satu file: alat ini.
- Menyimpan hanya beberapa halaman dari banyak halaman: lebih mudah mengetik halaman yang kamu *simpan* di [Pisahkan PDF](/split-pdf) (Ambil halaman) daripada menyebut semua yang mau dibuang.
- Memecah satu file menjadi beberapa file yang lebih kecil: juga [Pisahkan PDF](/split-pdf).
- Membetulkan halaman yang miring alih-alih menghapusnya: [Putar PDF](/rotate-pdf).

### File yang terkunci

Kalau PDF-nya terenkripsi, alat ini langsung memberi tahu begitu kamu memilihnya, sebelum kamu mengetik apa pun. Ini juga berlaku untuk file yang bisa dibuka tanpa kata sandi tapi memblokir pengeditan. Buka file di aplikasi pembaca yang bisa menampilkannya, cetak ke PDF baru, lalu hapus halaman dari salinan itu.

### Apakah file-nya jadi lebih kecil?

Biasanya iya, karena hanya font dan gambar yang dipakai halaman tersisa yang ikut disalin. Tapi ini tergantung cara file aslinya dibuat, jadi cek ukurannya sebelum mengandalkannya. Kalau file masih terlalu besar untuk dikirim lewat email, lanjutkan dengan [Kompres PDF](/compress-pdf).
