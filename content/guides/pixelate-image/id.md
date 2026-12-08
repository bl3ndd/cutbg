---
title: Cara memikselkan atau memburamkan bagian foto agar benar-benar tersembunyi
updated: 2026-11-13
---

### Cara menutupi satu area

1. Lepas sebuah foto. Kotak hijau akan muncul di bagian tengahnya.
2. Seret kotak itu ke bagian yang ingin kamu sembunyikan. Seret pegangan bulat di sudut kanan bawahnya untuk mengubah ukurannya. Kotak tidak bisa lebih kecil dari 5% lebar atau tinggi gambar.
3. Pilih **Pikselkan** atau **Buramkan**, lalu atur **Kekuatan** (4 sampai 40, default 14).
4. Tekan **Terapkan**. Hasilnya muncul di bawah, lengkap dengan tombol unduh. Nama filenya tetap nama asli ditambah `-censored`.

Setiap kali Terapkan, prosesnya dimulai lagi dari foto yang kamu muat, jadi hanya **satu kotak per hasil** yang diterapkan. Memindahkan kotak lalu menekan Terapkan lagi akan mengganti area sebelumnya, bukan menambah area kedua. Untuk menyembunyikan dua hal (misalnya wajah dan pelat nomor), unduh hasil pertama, muat file itu lewat *Ganti gambar*, lalu tutupi area kedua.

Buat kotaknya sedikit lebih besar dari benda yang kamu sembunyikan. Sepotong piksel yang tidak tersentuh di tepi pelat nomor atau name tag sudah cukup untuk membaca satu atau dua karakter.

### Arti Kekuatan dalam piksel

Kekuatan diukur dalam piksel **foto ukuran penuh**, bukan pratinjau di layarmu.

- **Pikselkan:** kekuatan 14 berarti blok sekitar 14 × 14 piksel, masing-masing diisi satu warna rata yang diambil dari area itu.
- **Buramkan:** kekuatan 14 adalah radius blur dalam piksel.

Jadi pengaturan yang sama terasa kuat di tangkapan layar kecil dan lemah di foto 12 megapiksel. Yang penting adalah berapa banyak blok yang menutupi benda yang kamu sembunyikan:

| Benda yang disembunyikan, lebar di foto | Kekuatan 14 | Kekuatan 40 (maks.) |
|---|---|---|
| Wajah, 120 px | sekitar 9 blok melintang | 3 blok |
| Wajah, 400 px | sekitar 29 blok | 10 blok |
| Satu baris teks, tinggi huruf 20 px | sekitar 1,5 blok per tinggi huruf | kurang dari 1 blok |

Dua puluh blok atau lebih melintasi wajah masih berupa mosaik yang bisa dikenali. Usahakan cukup beberapa blok saja. Kalau kekuatan maksimum masih menyisakan terlalu banyak blok, buat kotaknya lebih besar dari wajah. Itu memang tidak menambah jumlah blok, tapi menyembunyikan garis wajah dan garis rambut. Atau perkecil dulu seluruh foto dengan [Ubah Ukuran Gambar](/resize-image): di setengah lebar, kekuatan yang sama menghasilkan blok yang dua kali lebih besar dibanding wajahnya.

### Pikselkan atau buramkan?

Keduanya menghancurkan detail halus. Tidak satu pun yang setara dengan balok hitam pekat, dan perbedaannya penting untuk beberapa kebutuhan:

| | Pikselkan | Buramkan |
|---|---|---|
| Tampilannya | Kotak-kotak warna besar | Olesan yang lembut |
| Menyembunyikan | Detail halus di dalam setiap blok | Detail halus dalam radiusnya |
| Menyisakan | Warna rata-rata, bentuk kasar | Warna keseluruhan, garis tepi pada kekuatan rendah |
| Cocok untuk | Teks, angka, dokumen, pelat nomor | Wajah dan latar belakang yang boleh terlihat lebih lembut |

Pada kekuatan yang sama, pikselkan biasanya menghapus lebih banyak detail teks yang bisa dibaca, karena setiap blok menjadi satu warna rata. Blur dengan radius kecil bisa menyisakan huruf yang masih bisa ditebak, terutama huruf besar dan tebal.

### Apakah pikselasi atau blur bisa dikembalikan?

Tidak dalam arti "zoom lalu pertajam" seperti di film. Detailnya sudah hilang dari piksel, dan alat ini hanya menyimpan versi yang sudah ditutupi. Tapi ada dua jenis serangan yang bekerja lebih baik dari dugaan kebanyakan orang:

- **Mencocokkan dengan kandidat.** Kalau seseorang bisa menebak apa yang ada di balik mosaik, dia bisa memikselkan setiap tebakan dengan cara yang sama lalu membandingkannya. Depix, sebuah proof of concept open-source, memulihkan teks dari tangkapan layar yang dipikselkan dengan cara ini. Alat itu merender teks kandidat dengan font dan ukuran yang sama lalu mencocokkannya blok per blok. Teks ketikan dengan font yang diketahui (kata sandi, nomor kartu, pesan chat) adalah kasus paling berisiko. String pendek dengan sedikit kemungkinan nilai, seperti kode 4 digit, bahkan lebih mudah.
- **Pengenalan, bukan rekonstruksi.** Dalam sebuah studi tahun 2016 (McPherson, Shokri, dan Shmatikov), jaringan saraf yang dilatih dengan sekumpulan orang yang dikenal bisa mengidentifikasi wajah di balik mosaik dan blur ala YouTube jauh lebih baik daripada tebakan acak. Dengan blok 16 × 16 piksel pada foto wajah 92 × 112 piksel, hanya sekitar 6 sampai 7 blok melintang, jaringan itu tetap memilih orang yang benar 96% dari waktu di antara 40 orang. Makalah yang sama menemukan bahwa blok 8 × 8 pada angka tulisan tangan masih bisa dibaca jaringan tersebut 83% dari waktu.

Aturan praktisnya: **pikselasi menyembunyikan sesuatu dari orang yang sekadar melihat, bukan dari orang yang sudah punya daftar pendek kemungkinannya.** Untuk apa pun yang bisa menimbulkan kerugian nyata kalau terbaca (nomor kartu lengkap, kata sandi, alamat rumah), potong saja dari gambar sepenuhnya dengan [Crop Foto](/crop-image). Untuk dokumen penting, jangan bagikan fotonya sama sekali.

### Yang perlu ditutupi sebelum kamu posting

- **Pelat nomor**, termasuk yang hanya terlihat sebagian dan pelat yang terpantul di kaca toko.
- **Wajah** anak-anak, orang yang kebetulan lewat, dan siapa pun yang tidak setuju difoto untuk diposting.
- **Nomor rumah, papan nama jalan, dan pemandangan dari jendelamu.** Orang sering menemukan lokasi dari hal-hal ini.
- **Dokumen dan layar:** boarding pass (barcode-nya menyimpan detail pemesananmu), tiket, kartu identitas, resep obat, surat di atas meja, layar laptop, dan notifikasi di tangkapan layar ponsel.
- **Name tag, lencana, seragam sekolah** yang ada logonya.
- **Kode QR dan barcode.** Keduanya tetap bisa dibaca meski sangat kecil. Tutupi seluruhnya.

### Metadata di hasilnya

File hasil **tidak berisi metadata**. Gambar digambar ulang di canvas dan disimpan sebagai file baru, jadi lokasi GPS, model kamera, dan tanggal dari file asli tidak ikut terbawa. Ini penting, karena menutupi nomor rumah tidak ada gunanya kalau tag GPS foto itu menunjuk ke rumah yang sama. Untuk mengecek sisa tag di gambar apa pun, gunakan [Penampil EXIF](/exif-viewer). Untuk menghapus metadata foto tanpa mengeditnya, gunakan [Hapus Metadata Foto](/remove-metadata).

Formatnya tetap sama sebisa mungkin. JPG kembali sebagai JPG (kualitas 92). PNG tetap PNG dengan transparansi yang dipertahankan. WebP tetap WebP, kecuali di Safari, yang tidak bisa menyimpan WebP dan memberimu PNG atau JPG sebagai gantinya. HEIC dari iPhone kembali sebagai JPG. Foto di atas sekitar 16,7 megapiksel diperkecil agar muat dalam batas canvas browser, dan halaman akan memberi tahu saat itu terjadi.

### Kapan ini bukan alat yang tepat

- **Menyensor PDF.** Memikselkan tangkapan layar sebuah halaman tidak menghapus lapisan teks dari PDF aslinya. Bagikan gambarnya saja, atau gunakan fitur redaksi sungguhan di editor PDF.
- **Video.** Alat ini hanya untuk gambar diam.
- **Banyak foto.** Alat ini mengerjakan satu gambar dan satu area dalam satu waktu.
