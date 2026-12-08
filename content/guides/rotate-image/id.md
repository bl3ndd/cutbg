---
title: Cara memutar atau membalik gambar, dan kenapa foto jadi miring setelah diunggah
updated: 2026-11-13
---

### Tombol-tombolnya

Lepas sebuah foto dan kamu akan mendapat empat kontrol:

- **Kiri** dan **Kanan** memutar gambar 90° berlawanan arah jarum jam atau searah jarum jam. Klik dua kali untuk 180°. Setiap klik menggambar ulang pratinjau, dan baris ukuran di atasnya ikut berubah (foto 4000 × 3000 menjadi 3000 × 4000 setelah sekali putar).
- **Balik H** mencerminkan gambar dari kiri ke kanan. Ini solusi untuk selfie yang tulisan di bajumu jadi terbalik.
- **Balik V** mencerminkannya dari atas ke bawah.

Tombol balik bisa dinyalakan dan dimatikan, dan yang sedang aktif akan disorot. Kamu bisa menggabungkannya dengan rotasi apa pun.

Satu keanehan yang perlu kamu tahu: tombol balik bekerja pada sumbu **asli** gambar. Setelah diputar 90° atau 270°, posisinya di layar jadi tertukar, sehingga Balik H mencerminkan dari atas ke bawah dan Balik V dari kiri ke kanan. Kalau hasil baliknya salah arah, klik lagi untuk membatalkannya lalu tekan tombol yang satunya.

Setiap klik selalu dimulai lagi dari foto yang kamu muat, bukan dari hasil terakhir. Memutar ke kanan empat kali akan mengembalikanmu persis ke posisi awal, tanpa ada kualitas yang hilang di tengah jalan.

### Kenapa foto tegak di ponsel tapi miring di tempat lain

Kamera ponsel biasanya tidak memutar pikselnya saat kamu memegang ponsel secara vertikal. Kamera menyimpan gambar sesuai yang dilihat sensor, lalu menambahkan tag EXIF bernama **Orientation** yang berisi "tampilkan ini dengan diputar 90° searah jarum jam". Aplikasi Foto, browser modern, dan sebagian besar media sosial membaca tag itu dan menampilkan gambarnya tegak.

Software yang mengabaikan tag itu akan menampilkan piksel mentahnya, dan foto potretmu jadi tergeletak menyamping. Masalah juga muncul saat sebuah program menghapus metadata tanpa menerapkan rotasinya lebih dulu. Instruksinya hilang, dan yang tersisa hanya piksel yang miring. Formulir unggah dan skrip server yang mengubah ukuran gambar biasanya jadi biang keroknya.

Tag Orientation punya delapan kemungkinan nilai:

| Nilai | Yang disampaikan ke penampil |
|---|---|
| 1 | Tampilkan apa adanya (normal) |
| 3 | Putar 180° |
| 6 | Putar 90° searah jarum jam (umum untuk ponsel yang dipegang tegak) |
| 8 | Putar 270° searah jarum jam, alias 90° berlawanan arah jarum jam |
| 2, 4, 5, 7 | Versi cermin dari nilai di atas, kebanyakan dari kamera depan dan pemindai |

Untuk melihat nilai di fotomu, buka foto itu di [Penampil EXIF](/exif-viewer) dan lihat baris Orientasi.

### Apa yang dilakukan alat ini

Alat ini membaca tag tersebut saat membuka foto, sama seperti browser-mu, jadi pratinjaunya dimulai seperti yang kamu lihat di galeri. Rotasimu lalu diterapkan langsung ke pikselnya, dan file disimpan **tanpa** blok EXIF sama sekali. Karena tag Orientation sudah tidak ada, tidak ada lagi yang bisa salah dibaca oleh program lain. Gambarnya terlihat sama di setiap penampil, formulir unggah, dan aplikasi email.

Itu juga yang membuat alat ini jadi solusi andal untuk masalah foto miring setelah diunggah, bahkan saat pratinjaunya sudah terlihat benar. Muat fotonya, jangan tekan apa-apa, lalu unduh. Hasilnya sudah membawa rotasi yang "terpanggang" di pikselnya.

### Apa yang kamu dapatkan

| Yang kamu muat | Yang kamu unduh | Catatan |
|---|---|---|
| JPG | JPG | Dienkode ulang dengan kualitas 92 |
| PNG | PNG | Lossless, transparansi tetap |
| WebP | WebP | PNG atau JPG di Safari, yang tidak bisa menulis WebP |
| HEIC (iPhone) | JPG | Didekode dulu di perangkatmu |
| GIF | PNG | Hanya frame pertama |

Nama file mengikuti nama aslinya dengan tambahan `-rotated`, misalnya `IMG_2041-rotated.jpg`.

Semua metadata dihapus: lokasi GPS, model kamera, tanggal pengambilan. Itu bagus kalau kamu akan memposting foto secara publik. Kalau kamu butuh tanggal pengambilan agar galerimu tetap terurut, putar salinannya saja, atau pakai editor bawaan ponselmu.

Foto di atas sekitar 16,7 megapiksel akan diperkecil agar muat, karena itu ukuran gambar terbesar yang bisa digambar Safari di iPhone. Kamu akan melihat catatan berisi ukuran lama dan baru saat itu terjadi. Banyak ponsel terbaru menyimpan foto 24 megapiksel secara default (misalnya iPhone 15 dan yang lebih baru), jadi wajar kalau catatan itu muncul untuk foto ukuran penuh dari ponsel tersebut.

### Lossless vs. dienkode ulang

JPG tidak bisa diputar 90° di browser tanpa didekode lalu dienkode ulang. Dengan kualitas 92, perbedaannya sangat sulit terlihat, dan karena setiap klik dimulai dari file aslimu, kamu hanya menanggung biaya itu sekali. Tapi jangan lewatkan foto yang sama ke beberapa editor secara berurutan. Setiap kali JPG disimpan ulang, detail halusnya jadi sedikit lebih lembut.

Kalau kamu butuh rotasi yang benar-benar lossless, untuk pindaian arsip atau pekerjaan profesional, dua alat baris perintah ini bisa melakukannya:

- **jpegtran** (bagian dari libjpeg-turbo) memindahkan blok JPG yang terkompresi tanpa mendekodenya: `jpegtran -perfect -rotate 90 in.jpg > out.jpg`. Dengan `-perfect`, alat ini menolak berjalan pada gambar yang lebar atau tingginya bukan kelipatan ukuran blok JPG, alih-alih diam-diam memangkas satu sisinya. Jangan tambahkan `-copy all` untuk foto dari ponsel: itu ikut menyalin tag Orientation yang lama, dan penampil akan memutar gambarnya sekali lagi.
- **ExifTool** bisa mengubah tag tanpa menyentuh pikselnya: `exiftool -Orientation=6 -n photo.jpg`. Hasilnya instan dan lossless, tapi hanya membantu di program yang membaca tag itu, jadi tidak menyelesaikan masalah foto miring setelah diunggah di atas.

Untuk PNG dan format lossless lainnya, tidak ada kompromi. PNG hasil putaran dari alat ini sama persis hingga ke setiap pikselnya.

### Kebutuhan yang sering muncul

- **Halaman atau struk yang dipindai jadi terbalik.** Klik Kanan dua kali, unduh, beres.
- **Foto produk untuk marketplace terus tampil miring.** Muat fotonya, cek pratinjaunya, unduh. Hasil yang rotasinya sudah terpanggang akan terunggah dengan benar di mana saja.
- **Mencerminkan foto dokumen atau papan tulis yang diambil lewat webcam.** Balik H.
- **Banyak foto sekaligus.** Halaman ini menangani satu gambar dalam satu waktu. Untuk banyak foto, tombol putar di aplikasi galerimu (biasanya cuma mengubah tag) atau `jpegtran` dalam sebuah loop akan lebih cepat.

### Alat terkait

Halaman miring di dalam PDF butuh [Putar PDF](/rotate-pdf), yang memutar halaman tanpa mengubahnya menjadi gambar. Kalau gambarnya juga miring beberapa derajat atau ada tepi yang ingin kamu buang, putar dulu di sini, lalu pangkas dengan [Crop Foto](/crop-image). Untuk mengecek orientasi foto dan tag lainnya sebelum kamu membagikannya, gunakan [Penampil EXIF](/exif-viewer).
