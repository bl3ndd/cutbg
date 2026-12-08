---
title: Metadata foto — apa yang tersembunyi dan cara menghapusnya
updated: 2026-11-13
---

### Apa saja yang dibawa foto HP sungguhan

Ini JPG asli dari iPhone 13 Pro berisi foto jalan, dibaca dengan ExifTool:

- **14 tag GPS**: lintang dan bujur, ditambah ketinggian (27,8 m), arah kompas kamera saat memotret, dan perkiraan akurasi dari HP itu sendiri (8,4 m). Itu sudah cukup untuk menemukan gedungnya dan sisi jalannya.
- **Kamera dan waktu**: model, lensa ("back triple camera 5.7mm f/1.5"), versi iOS, dan waktu pengambilan lengkap dengan selisih zona waktu.
- **25 tag maker note Apple**: kolom privat yang hanya didokumentasikan Apple.
- **Thumbnail 160 × 120**: salinan mungil gambar yang disimpan di dalam blok EXIF.
- **Gain map HDR 2016 × 1512**: gambar kedua yang dipakai iPhone untuk mencerahkan bagian terang di layar HDR.
- **Profil warna Display P3.**

File lain juga bisa menyimpan **IPTC/XMP** (pembuat, hak cipta, keterangan, riwayat edit dari Lightroom atau Photoshop) dan **chunk teks PNG** (nama perangkat lunak, komentar, kadang prompt generator AI).

### Jebakan thumbnail

Thumbnail yang tersemat adalah JPG kecil tersendiri. Sebagian editor memangkas atau memburamkan gambar utama tapi membiarkan thumbnail lama apa adanya. Issue tracker GIMP dan forum XnView sama-sama punya laporan tentang hal ini, dan kasus ini bahkan tercatat sebagai satu kelas kerentanan: JPEG yang sudah diedit tapi thumbnail-nya masih menampilkan bagian yang dipotong. Siapa pun bisa mengeluarkannya dengan satu perintah:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Alat ini tidak mencoba membetulkan atau membuat ulang thumbnail. Alat ini membuangnya, bersama semua yang lain.

### Cara kerja pembersihnya

1. Lepas satu foto. Alat ini membaca setiap blok metadata dan menampilkan apa yang ditemukan: koordinat GPS, kamera, lensa, tanggal diambil, perangkat lunak, eksposur, orientasi, dan pembuat/hak cipta, masing-masing ditandai sebagai dihapus.
2. Pikselnya digambar ulang ke canvas kosong lalu disimpan sebagai file baru. Canvas hanya berisi piksel, jadi EXIF, GPS, maker note, thumbnail, XMP, dan IPTC tidak bisa ikut terbawa.
3. File baru diperiksa ulang. Kalau tidak ada yang tersisa, baris hijau memastikan bahwa file unduhan berisi **0** tag metadata yang terbaca. Ini pengecekan terhadap hasil yang sebenarnya.
4. Unduh file-nya. File disimpan dengan akhiran `-clean`.

Pembersihan terjadi di perangkatmu. Untuk mengeceknya, muat halaman ini, nyalakan mode pesawat, lalu lepas sebuah foto.

### Apa yang berubah selain metadata

| Yang kamu unggah | Yang kamu dapat | Catatan |
|---|---|---|
| JPG | JPG | Disimpan ulang dengan kualitas 95% |
| PNG | PNG | Lossless, transparansi tetap ada |
| WebP | WebP | PNG atau JPG di browser yang tidak bisa menulis WebP (Safari) |
| HEIC (iPhone) | JPG | Tag dibaca dulu dari HEIC asli, lalu gambar didekode di perangkatmu |
| GIF | PNG | Hanya frame pertama |

Beberapa efek samping yang perlu kamu tahu:

- **Ukuran file bisa naik.** JPG iPhone 3,76 MB tadi menjadi 4,05 MB. iPhone menyimpan dengan kualitas lebih rendah dari 95%, dan encode ulang tidak membuat file mengecil kembali. Kalau perlu lebih kecil, kompres salinan yang sudah bersih setelahnya.
- **HDR hilang.** Gain map dibuang, jadi foto terlihat seperti gambar standar (SDR) di layar HDR.
- **Warna diubah ke sRGB.** Hasil di Chrome membawa profil sRGB generik, bukan Display P3. Kebanyakan foto terlihat sama. Merah dan hijau yang sangat pekat bisa tampak sedikit lebih kusam.
- **Orientasi ditanamkan.** Gambar disimpan sesuai tampilannya, jadi tidak butuh tag orientasi.
- **Gambar besar diperkecil.** Apa pun di atas sekitar 16,7 megapiksel diperkecil dulu, karena browser (terutama Safari di iPhone) tidak bisa menggambar canvas yang lebih besar. Alat ini memberi tahu kalau hal itu terjadi.

### Bisakah aku menghapus GPS saja?

Tidak di sini. Semuanya atau tidak sama sekali: semua tag dibuang, termasuk hak cipta dan detail kamera. Kalau kamu ingin menyimpan sisanya:

- **iPhone, saat membagikan**: di Photos, pilih fotonya, ketuk Share, lalu **Options**, dan matikan **Location**. Tulisan "Location Not Included" muncul di atas tombol Options. Apple mencatat bahwa metadata lain, seperti tanggal dan perangkat, masih bisa ikut terkirim.
- **iPhone, secara permanen**: buka fotonya, ketuk tombol **(i)**, lalu **Adjust Info → Adjust Location → No Location**.
- **Photos di Mac**: pilih fotonya, lalu **Image → Location → Hide Location**.
- **Preview di Mac**: **Tools → Show Inspector**, lalu tab **(i)**, lalu **GPS**, lalu **Remove Location Info**, dan simpan. Cara ini hanya membersihkan GPS. Tab EXIF tetap seperti semula.
- **Windows**: klik kanan file-nya, pilih **Properties → Details → Remove Properties and Personal Information**. Kamu bisa mencentang kolom satu per satu, atau membuat salinan dengan "all possible properties removed". Cara ini bisa untuk JPG, tapi tidak semua format mendukungnya, jadi cek hasilnya.
- **ExifTool** (OS apa pun): `exiftool -gps:all= photo.jpg` hanya menghapus blok GPS.

Periksa hasilnya dengan [Penampil EXIF](/exif-viewer) untuk memastikan GPS-nya benar-benar hilang.

### Apakah aplikasi menghapusnya untukmu?

Hanya sebagian. Dicek November 2026, memakai sumber yang mencantumkan tanggal:

| Saluran | Apa yang sampai | Sumber |
|---|---|---|
| Lembar bagikan iPhone (Messages, Mail, AirDrop) | Lokasi ikut terkirim kecuali kamu mematikannya di Options | Panduan Personal Safety Apple, Sept 2026 |
| WhatsApp, kirim foto biasa | Blok EXIF dihapus. Gambar dikompres ulang | Tesis forensik University of Colorado Denver, 2020 |
| WhatsApp "Dokumen" | File yang kamu pilih dikirim sebagai file, tanpa kompresi ulang. Anggap semua metadata ikut terkirim | — |
| Unggahan Facebook | Sebagian besar EXIF dan semua XMP dihapus. Beberapa kolom hak (pembuat, hak cipta) dipertahankan | Uji IPTC, musim semi 2019 |
| Lampiran email, tautan cloud drive | File persis seperti yang kamu lampirkan | — |

Untuk Telegram ("kirim sebagai file" vs foto), Discord, dan Instagram, kami tidak menemukan uji yang bertanggal dan bisa diulang, jadi kami tidak mau menebak. Aplikasi mengubah perilakunya antar versi, dan apa pun yang dikirim sebagai *file* atau *dokumen* terkirim sebagai file asli. Bersihkan fotonya dulu, dan kamu tidak perlu tahu semua itu.

### Apa yang tidak bisa dilakukan penghapusan metadata

Penghapusan metadata tidak mengubah apa yang **terlihat** di gambar. Papan nama jalan, nomor rumah, pelat nomor, pantulan, atau surat di atas meja bisa membocorkan sama banyaknya dengan GPS. Tutupi area-area itu dengan [Buramkan & Piksel Gambar](/pixelate-image) sebelum kamu membagikannya.

Penghapusan metadata juga tidak bisa membatalkan apa pun. Kalau foto aslinya sudah diposting di tempat yang menyimpan metadata, satu-satunya solusi adalah menghapusnya di sana.

### Alat lain yang juga menghapusnya

[Ubah Ukuran Gambar](/resize-image), [Crop Foto](/crop-image), dan [HEIC ke JPG](/heic-to-jpg) juga menghasilkan file tanpa metadata, karena mereka menggambar ulang gambar dengan cara yang sama. [Kompres ke 100 KB](/compress-image-to-100kb) juga menghapusnya, bahkan kalau foto sudah di bawah batas.

Supaya foto baru tidak diberi tag lokasi: di iPhone, buka **Settings → Privacy & Security → Location Services → Camera → Never**. Di Android, matikan tag lokasi di pengaturan aplikasi Kamera (namanya berbeda-beda tergantung produsen).
