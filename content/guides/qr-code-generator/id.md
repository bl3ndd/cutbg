---
title: "Kode QR yang tidak pernah kedaluwarsa: jenis, ukuran cetak, dan isinya"
updated: 2026-11-30
---

### Apa yang dibuat generator ini

Pilih jenis, isi kolomnya, dan pratinjau digambar ulang saat kamu mengetik. Ada enam jenis:

- **Link** — alamat web. Kalau kamu mengetik `example.com` tanpa `https://`, bagian itu ditambahkan otomatis; kalau tidak, banyak kamera ponsel menampilkan kodenya sebagai teks biasa, bukan menawarkan untuk membukanya.
- **Teks** — apa pun selain itu, dikodekan persis seperti yang diketik: catatan, nomor seri, pesan singkat.
- **Wi-Fi** — nama jaringan, kata sandi, dan jenis keamanan. Ponsel menawarkan untuk bergabung ke jaringan tanpa ada yang perlu mengetik kata sandi.
- **Kontak** — kartu kontak (vCard 3.0): nama, telepon, email, perusahaan, jabatan, situs web, alamat. Ponsel menawarkan untuk menyimpannya sebagai kontak baru.
- **Email** — membuka email baru dengan alamat, dan kalau mau subjek dan isinya, yang sudah terisi.
- **SMS** — membuka pesan teks ke sebuah nomor, kalau mau dengan pesan yang sudah ditulis.

Kamu bisa mengunduh **PNG** (1024 × 1024 px) atau **SVG**, yang tetap tajam di ukuran berapa pun. Kamu bisa mengubah warna kode dan latar, margin, dan koreksi kesalahan, serta menambahkan logo di tengah.

Yang tidak dilakukannya, supaya kamu tidak repot mencarinya:

- **Tidak ada kode dinamis.** Kamu tidak bisa mengubah tujuan kode setelah dicetak (alasannya di bawah).
- **Tidak ada statistik pemindaian.** Tidak ada yang menghitung pemindaian — bukan kami, bukan link pelacak.
- **Tidak ada pembuatan massal** ratusan kode dari spreadsheet. Satu kode setiap kali.

### Statis vs. dinamis: kenapa kode ini tidak pernah kedaluwarsa

Ada dua jenis kode QR. Kode **statis** menyimpan isinya langsung: link, kata sandi Wi-Fi, atau kartu kontak ditulis ke dalam pola hitam-putihnya. Kode **dinamis** menyimpan link pendek ke sebuah layanan, lalu layanan itu mengalihkan ke alamatmu yang sebenarnya. Pengalihan itulah yang membuatmu bisa mengubah tujuan nanti dan menghitung pemindaian — dan itu juga alasan kodenya berhenti berfungsi kalau layanannya tutup, atau kalau masa uji coba gratis berakhir dan pengalihannya dimatikan.

Semua kode di sini statis. Tidak ada apa pun di antara kode dan isinya, jadi kode berfungsi selama isinya berfungsi: link berfungsi selama halamannya online, kode Wi-Fi berfungsi sampai kamu mengganti kata sandinya. Sisi lainnya, salah ketik jadi permanen. Pindai pratinjau dengan ponselmu sebelum mencetak banyak.

### Apa sebenarnya isi tiap jenis

Formatnya standar dan dipahami kamera ponsel, jadi kamu bisa mengecek apa yang disimpan sebuah kode:

| Jenis | Dikodekan sebagai |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Kontak | `BEGIN:VCARD` … `END:VCARD`, versi 3.0 |
| Email | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Beberapa detail yang membuat kode terpindai dengan benar:

- Di kode Wi-Fi, karakter `\ ; , : "` di dalam nama jaringan atau kata sandi di-escape dengan garis miring terbalik. Tanpa itu, kata sandi seperti `cafe;2024` akan terpotong di titik koma, dan ponsel akan mencoba kata sandi yang salah.
- **Jaringan tersembunyi** menambahkan `H:true` supaya ponsel mencari jaringan yang tidak menyiarkan namanya.
- Jaringan terbuka (keamanan "Tidak ada") sama sekali tidak diberi kata sandi.
- Kolom kontak yang kosong dilewati, jadi kodenya tetap lebih kecil. Spasi, tanda hubung, dan tanda kurung dihapus dari nomor telepon.

### Seberapa besar kodenya

Makin banyak yang dikodekan, makin banyak kotak (modul) yang dibutuhkan kode. Diukur di generator ini:

| Isi | Ukuran | L | M | Q | H |
|---|---|---|---|---|---|
| Link pendek | 23 byte | 25 | 25 | 29 | 29 |
| Link halaman | 39 byte | 29 | 29 | 33 | 37 |
| Link dengan parameter pelacakan | 108 byte | 41 | 45 | 49 | 57 |
| Jaringan Wi-Fi | 44 byte | 29 | 33 | 33 | 37 |
| Kontak dengan nama, perusahaan, telepon, email, situs web | 157 byte | 49 | 53 | 61 | 69 |

Angkanya adalah jumlah modul per sisi, tanpa margin. Batas maksimum satu kode adalah 2.953 byte di L dan 1.273 di H. Lebih dari itu, generator akan memberi tahu bahwa datanya terlalu panjang.

Huruf di luar alfabet Latin memakan lebih banyak tempat: satu karakter Thailand atau Jepang berukuran 3 byte, jadi kalimat bahasa Thailand menghasilkan kode yang lebih padat daripada kalimat bahasa Inggris dengan panjang yang sama.

### Mencetak: ukuran, margin, kontras

**Patokan 10:1.** Ponsel bisa memindai dari jarak kira-kira sepuluh kali lebar kode. Kode yang dibaca dari 30 cm (kartu nama, menu) butuh sekitar 3 cm; dari 1 m (poster), sekitar 10 cm; dari 3 m (etalase toko), sekitar 30 cm. Itu minimum. Di cahaya redup atau untuk ponsel lama, buat lebih besar.

**Ukuran modul lebih penting daripada ukuran kode.** Dengan lebar 3 cm, kode link 29 modul punya modul sekitar 1 mm, sangat aman. Kartu kontak 69 modul di level H mendapat modul sekitar 0,43 mm, mepet untuk printer murah. Kalau kode kontak jadi padat, buang kolom yang tidak perlu, turunkan koreksi kesalahan, atau cetak lebih besar.

**PNG atau SVG.** PNG-nya selebar 1024 px, cukup untuk layar dan untuk cetakan sampai sekitar 8,7 cm di 300 dpi. Untuk yang lebih besar, atau kalau percetakan meminta file vektor, pakai SVG.

**Sisakan margin.** Standarnya meminta tepi kosong selebar empat modul di sekeliling kode, dan itu nilai default di sini. Pemindai memakainya untuk menemukan tepi kode. Memotongnya, atau menaruh teks atau bingkai menempel ke kode, adalah alasan umum kode cetak tidak bisa dipindai. Setel ke 0 hanya kalau kamu sendiri akan menambahkan ruang putih di layout-mu.

**Gelap di atas terang.** Pemindai membandingkan kecerahan, bukan warna. Generator memperingatkanmu kalau kode lebih terang dari latar (kode terbalik yang tidak bisa dibaca banyak pemindai) atau kalau kontrasnya di bawah 3:1. Kode biru dongker di atas putih tidak masalah. Kode biru sedang di atas abu-abu sedang bermasalah, walaupun kelihatannya terbaca olehmu.

### Koreksi kesalahan dan logo

Koreksi kesalahan adalah data cadangan yang membuat pemindai bisa membangun ulang bagian kode yang rusak atau tertutup: sekitar **7% di L, 15% di M, 25% di Q, dan 30% di H**. Makin tinggi koreksinya, makin padat kodenya. M jadi default karena tahan keausan biasa tanpa membuat kodenya terlalu ramai.

Saat kamu menambahkan logo, logo itu memakan 20% lebar kode dan duduk di atas alas berwarna latar. Koreksi kesalahan lalu beralih ke **H** dan tetap di situ sampai kamu menghapus logonya. Logo dipotong jadi persegi dari tengah. Logo yang punya latar sendiri biasanya terlihat lebih bagus kalau kamu [menghapus latarnya](/remove-background) dulu atau membuat [versi bulatnya](/circle-crop).

Logo memakai sebagian jatah koreksi kesalahan, jadi ruang untuk kotoran, lipatan, dan pantulan cahaya berkurang. Selalu tes pindai kode yang sudah dicetak, bukan cuma di layar.

### Privasi

Semuanya terjadi di browser-mu. Kata sandi Wi-Fi, nomor telepon, dan link tidak dikirim ke mana pun: tidak ada server yang membuat kode dan tidak ada akun.

Untuk menaruh beberapa kode di satu lembar cetak, unduh sebagai PNG lalu gabungkan dengan [gambar ke PDF](/image-to-pdf).
