---
title: Cara membaca data EXIF, field demi field, termasuk GPS
updated: 2026-11-13
---

### Apa yang ditampilkan penampil ini

Lepas sebuah foto dan kamu akan mendapat laporan singkat di samping pratinjaunya. Setiap baris hanya muncul kalau file itu memang punya datanya:

| Baris | Sumbernya | Apa yang disampaikan |
|---|---|---|
| **Dimensi** | Gambar itu sendiri | Lebar × tinggi dalam piksel, sesuai tampilan (rotasi sudah diterapkan) |
| **Kamera** | `Make` + `Model` | Ponsel atau kameranya, misalnya "Apple iPhone 13 Pro" |
| **Lensa** | `LensModel` | Lensa yang dipakai untuk memotret. Ponsel menyebut nama modulnya, misalnya "back triple camera 5.7mm f/1.5" |
| **Tanggal diambil** | `DateTimeOriginal`, atau `CreateDate`, atau `ModifyDate` | Kapan rana ditekan, menurut jam kamera |
| **Eksposur** | `FNumber`, `ExposureTime`, `ISO`, `FocalLength` | Ditampilkan sebagai `f/1.5 · 1/120s · ISO 50 · 6mm` |
| **Perangkat lunak** | `Software` | Versi firmware (di iPhone, versi iOS) atau aplikasi terakhir yang menyimpan file itu |
| **Orientasi** | `Orientation` | Bagaimana penampil harus memutar piksel yang tersimpan, misalnya "Rotate 90 CW" |
| **Pembuat / Hak cipta** | `Artist`, `Copyright` | Diisi oleh fotografer di kamera atau di Lightroom |
| **Lokasi GPS** | `GPSLatitude`, `GPSLongitude` | Tempat foto diambil, dengan tautan ke peta |

Foto HEIC dari iPhone juga bisa. Tag dibaca dari file aslinya, bukan dari salinan hasil konversi, jadi tidak ada yang hilang di tengah jalan.

### Membaca field-fieldnya

**Tanggal diambil** tidak punya zona waktu. EXIF menyimpan tanggal dan jam sesuai yang ditunjukkan jam kamera. Ponsel yang lebih baru menambahkan tag offset terpisah, tapi penampil ini tidak menampilkannya. Foto yang diambil pukul 14.22 di Paris akan tampil 14.22, di mana pun kamu membukanya. Kalau jam kameranya salah (hal yang umum pada kamera setelah ganti baterai atau habis bepergian), tanggal ini juga salah.

Penampil ini memakai tanggal lain kalau waktu pengambilan tidak ada. Kalau sebuah file hanya punya tanggal *modifikasi*, itulah yang muncul di baris ini, jadi pada file yang sudah diedit atau diekspor, "tanggal diambil" bisa saja sebenarnya tanggal terakhir file itu disimpan.

**Eksposur** adalah resep teknisnya:

- **f-number** (`f/1.5`): bukaan lensa. Makin kecil angkanya, makin banyak cahaya dan makin buram latar belakangnya.
- **Kecepatan rana** (`1/120s`): berapa lama sensor terkena cahaya. Di bawah sekitar 1/30 detik, foto yang dipegang tangan cenderung blur.
- **ISO** (`ISO 50`): penguatan sensor. Nilai tinggi (1600 ke atas) berarti cahaya rendah dan noise lebih banyak.
- **Panjang fokus** (`6mm`): panjang fokus lensa yang sebenarnya, dibulatkan ke milimeter terdekat. Lensa ponsel sangat kecil, jadi angkanya cuma beberapa milimeter. Ini bukan angka "setara 26 mm" yang diiklankan produsen ponsel.

**Orientasi** menjelaskan banyak masalah "kenapa fotoku miring". Ponsel sering menyimpan pikselnya dalam posisi menyamping lalu menambahkan tag ini alih-alih memutar gambarnya. "Horizontal (normal)" berarti tidak perlu diputar. Panduan [Putar & Balik Gambar](/rotate-image) menjelaskan nilai-nilai lainnya dan cara "memanggang" rotasi ke dalam piksel.

**Perangkat lunak** bisa membongkar bahwa foto sudah diedit. Foto langsung dari ponsel menampilkan versi sistemnya. Foto yang sudah melewati editor sering menampilkan nama aplikasi itu.

### Membaca koordinat GPS

Lokasi ditampilkan dalam derajat desimal, lintang lebih dulu:

```
48.85837, 2.29448
```

- **Lintang positif** berarti di utara khatulistiwa, negatif berarti di selatan.
- **Bujur positif** berarti di timur Greenwich, negatif berarti di barat. Sebagian besar benua Amerika bernilai negatif.
- Penampil menampilkan **5 angka di belakang koma**. Satu satuan di desimal kelima kira-kira 1,1 m arah utara–selatan, lebih presisi daripada GPS ponsel pada umumnya.

Untuk menempelkannya ke Google Maps atau Apple Maps, salin pasangan angka itu persis seperti yang ditampilkan (dengan titik sebagai pemisah desimal). Kedua aplikasi menerima derajat desimal. Kalau ada yang meminta derajat, menit, dan detik, kalikan bagian desimalnya dengan 60 untuk menit, lalu sisanya dengan 60 untuk detik: 48,85837 adalah 48° 51′ 30,1″ LU.

**Lihat di peta** membuka titik itu di OpenStreetMap di tab baru. Hanya saat itulah koordinatnya keluar dari perangkatmu, dan hanya kalau kamu mengekliknya.

Anggap titik itu sebagai "tempat ponsel mengira dirinya berada". Di dalam ruangan dan di antara gedung tinggi, selisihnya bisa puluhan meter. Foto dari layar atau hasil cetak membawa lokasi foto kedua, bukan foto pertama. Selain itu, aplikasi bisa menulis koordinat apa saja, jadi tag GPS adalah petunjuk, bukan bukti.

### Saat yang terlihat hanya "Dimensi"

Kalau laporannya hanya berisi satu baris Dimensi, file itu tidak membawa EXIF yang bisa dibaca. Ada beberapa kemungkinan penyebabnya:

- **Dihapus di tengah jalan.** Banyak aplikasi pesan dan media sosial menghapus metadata saat kamu mengirim foto sebagai foto. Panduan [Hapus Metadata Foto](/remove-metadata) punya tabel aplikasi mana saja yang melakukannya.
- **Memang tidak pernah punya.** Tangkapan layar, gambar yang disimpan dari situs web, gambar buatan AI, dan grafis yang diekspor dari aplikasi desain biasanya tidak punya data kamera.
- **Sengaja dibersihkan**, dengan penghapus metadata atau opsi "ekspor tanpa metadata" di editor.
- **Formatnya tidak dibaca di sini.** Penampil ini membaca JPG, PNG, HEIC, AVIF, dan TIFF. Penampil ini tidak membaca metadata dari **WebP** atau **GIF**, jadi untuk format itu, laporan kosong tidak membuktikan bahwa filenya bersih.

Baris GPS yang tidak ada padahal baris kamera ada biasanya berarti lokasi dimatikan untuk kamera, atau dihapus saat dibagikan.

### Yang tidak ditampilkan penampil ini

Penampil ini menampilkan field yang paling sering dikhawatirkan orang, bukan setiap tag di file. Penampil ini tidak menampilkan ketinggian, arah kompas kamera, offset zona waktu, nomor seri kamera, maker notes, keterangan IPTC, riwayat edit XMP, atau thumbnail yang tersemat, meski semuanya ada. Untuk daftar lengkapnya, gunakan salah satu dari ini:

- **ExifTool**, OS apa saja: `exiftool -a -G1 -s photo.jpg` mencetak setiap tag beserta blok asalnya.
- **iPhone**: buka foto di Foto lalu geser ke atas, atau ketuk tombol (i).
- **Mac**: buka foto di Preview, pilih Tools → Show Inspector, lalu tab (i).
- **Windows**: klik kanan file, lalu Properties → Details.

### Cek, bersihkan, cek lagi

1. Lihat fotonya di sini sebelum kamu membagikannya. GPS dan tanggal pengambilan adalah dua hal yang paling penting.
2. Kalau ingin menghapusnya, proses foto itu lewat [Hapus Metadata Foto](/remove-metadata). Alat itu menghapus semua tag, bukan hanya GPS.
3. Lepas file yang sudah bersih ke sini lagi. Seharusnya kamu hanya melihat Dimensi.

Ingat, metadata hanya separuh masalahnya. Nomor rumah atau pelat mobil yang terlihat di foto memberi tahu sebanyak GPS. Tutupi semua itu dengan [Buramkan & Piksel Gambar](/pixelate-image), yang juga menyimpan file tanpa metadata.
