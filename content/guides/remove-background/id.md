---
title: Cara hapus background foto — panduan praktis
updated: 2026-11-25
---

### Apa yang sebenarnya dilakukan alat ini

Penghapus background ini menjalankan model segmentasi (IS-Net) langsung di browser kamu. Model memeriksa setiap piksel, menghitung seberapa besar kemungkinan piksel itu bagian dari objek utama — orang, produk, hewan peliharaan, logo — lalu membuat sisanya transparan. Piksel di tepi dibuat semi-transparan, makanya rambut dan pinggiran yang lembut tidak terlihat seperti digunting.

Tidak ada yang dikirim ke server. Yang diunduh hanya mesinnya sendiri: sekitar 56 MB (model beserta runtime-nya), cukup sekali. Di ponsel, unduhan baru dimulai saat kamu mengetuk kotak unggah, menyeret file ke sana, atau mencoba contoh. Di komputer, unduhan juga bisa dimulai saat kursor diarahkan ke kotak unggah atau setelah beberapa detik di halaman, supaya hasil pertama lebih cepat; ini dilewati jika browser-mu memakai mode hemat data atau koneksinya lambat. Penggunaan berikutnya di browser yang sama biasanya jauh lebih cepat.

### Langkah demi langkah

1. Ketuk **Pilih gambar** atau jatuhkan file. JPG, PNG, dan WebP langsung masuk ke model; HEIC dari iPhone, AVIF, dan format lain yang bisa dibaca browser kamu otomatis diubah ke PNG dulu.
2. Tunggu hasil potongannya. Di laptop cuma beberapa detik; di HP lama bisa jauh lebih lama. Bar akan terus bergerak selama model bekerja.
3. Pilih latar: **transparan**, **putih**, **hitam**, atau warna apa pun dari pemilih warna.
4. Unduh. Hasilnya selalu PNG dengan nama `fotokamu-nobg.png`.

Satu gambar setiap kali: modelnya berat, dan memproses satu per satu menjaga tab di HP tidak kehabisan memori.

### Foto seperti apa yang hasilnya paling rapi

Model paling bagus untuk satu objek jelas yang terpisah dari sekitarnya. Tepi paling bersih kalau:

- objek fokus dan latarnya lebih blur atau sederhana;
- ada kontras warna atau terang antara objek dan latar (jaket gelap di depan tembok gelap itu sulit);
- objek tidak terpotong aneh di pinggir foto.

Hasilnya kurang bagus untuk kaca, asap, bulu halus di depan latar yang ramai, benda tipis seperti jari-jari sepeda, dan foto ramai-ramai yang tidak jelas mana "objek utamanya". Bayangan di lantai biasanya ikut hilang, jadi foto produk bisa terlihat melayang — tambahkan bayangan halus belakangan kalau perlu.

### Transparan, putih, atau berwarna?

| Untuk keperluan | Pilih | Alasannya |
|---|---|---|
| Logo, stiker, desain | Transparan | Bisa ditaruh di latar apa saja |
| Foto produk marketplace, pas foto | Putih | Banyak toko dan formulir minta latar polos terang |
| Warna brand, sampul profil | Warna kustom | Pas persis dengan desain |

Kalau ada aplikasi yang menampilkan PNG transparan kamu dengan latar **hitam**, filenya tidak rusak: beberapa aplikasi chat dan galeri HP memang menampilkan transparansi sebagai hitam. Pilih Putih kalau gambarnya akan dilihat di aplikasi seperti itu.

### Ganti latar pas foto jadi merah: kapan itu diminta

Di Indonesia, warna latar pas foto ditentukan oleh dokumen, bukan selera. Yang kami temukan di sumber resmi (dicek November 2026):

| Keperluan | Warna latar | Sumber |
|---|---|---|
| SKCK, pemohon WNI | **Merah** | Perpol No. 1 Tahun 2026, Pasal 5 ayat (4) dan Pasal 14 ayat (4) |
| SKCK, pemohon WNA | **Kuning** | Pasal yang sama |
| SSCASN (CPNS/PPPK) | **Merah** | FAQ sscasn.bkn.go.id untuk PPPK Guru Sekolah Rakyat 2026 ("Pas foto digital berlatar belakang merah"); pengumuman pemberkasan CPNS 2024 dari BKN dan Kemhan |
| Ijazah SD/SMP/SMA | tidak disebut; fotonya boleh "hitam putih atau berwarna" | Permendikbudristek No. 58 Tahun 2024, Lampiran I |

Kami tidak menemukan sumber resmi yang mewajibkan latar **biru** untuk dokumen-dokumen ini. Kalau formulirmu meminta biru, ikuti formulirnya.

Caranya di sini: setelah background terhapus, pilih **Warna khusus** dan ambil merah (atau warna yang diminta). Hasilnya selalu PNG, jadi lanjutkan ke [pas foto 3×4](/resize-image-3x4-cm) atau [4×6](/resize-image-4x6-cm) untuk ukurannya, lalu [ubah ke JPG](/convert-image) kalau portal hanya menerima JPG. Tepi rambut yang halus bisa terlihat kasar di atas merah pekat; memotret di depan dinding polos berwarna yang benar tetap memberi hasil paling rapi.

### Gambar besar dan ukuran file

Foto yang sangat besar diperkecil dulu sebelum diproses: yang sisi panjangnya di atas 4096 px atau sekitar 16 megapiksel. Jadi foto HP 48 MP akan kembali lebih kecil dari aslinya — tetap lebih dari cukup untuk web, media sosial, dan cetak ukuran biasa.

PNG transparan lebih besar dari JPG. Kalau kamu memilih latar polos dan butuh file kecil untuk formulir, ubah dengan [PNG ke JPG](/convert-image), lalu kompres ke target seperti [200 KB](/compress-image). Logo transparan sebaiknya tetap PNG: JPG tidak bisa menyimpan transparansi dan akan mengisinya.

### Setelah background terhapus

- Buang ruang kosong di sekitar objek dengan [Crop Foto](/crop-image).
- Untuk foto profil bulat, proses hasilnya di [Potong Lingkaran](/circle-crop).
- Atur ukuran pasti dengan [Ubah Ukuran Gambar](/resize-image) atau preset seperti [Foto profil](/resize-image).
- Sebelum memposting foto diri atau rumah, cek apa yang tersimpan di file aslinya dengan [Penampil EXIF](/exif-viewer). PNG yang kamu unduh di sini adalah gambar yang di-encode ulang: data kamera dan GPS dari file asli tidak ikut terbawa.

### Kalau ada masalah

- **"Mesin tidak bisa dimuat."** Unduhan 56 MB terputus — biasanya karena sinyal lemah atau pemblokir konten. Ketuk *Coba lagi* dengan koneksi yang stabil.
- **Tab di HP memuat ulang atau crash.** Tutup tab lain, atau perkecil foto dulu dengan [Ubah Ukuran Gambar](/resize-image); modelnya butuh banyak memori.
- **Sebagian objek ikut hilang.** Model salah menebak mana yang harus disimpan. Crop foto lebih rapat di sekitar bagian yang ingin kamu pertahankan, lalu coba lagi.
