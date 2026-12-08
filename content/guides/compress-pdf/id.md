---
title: Cara kerja kompresor PDF ini, dan kapan ia tidak bisa membantu
updated: 2026-11-13
---

### Apa yang sebenarnya terjadi pada file kamu

Kebanyakan kompresor PDF mencoba memampatkan gambar di dalam PDF dan membiarkan sisanya. Alat ini bekerja dengan cara lain, dan ini perlu kamu tahu sebelum mengirim hasilnya ke siapa pun:

1. Setiap halaman digambar ("dirender") menjadi sebuah gambar dengan resolusi sesuai tingkat yang kamu pilih.
2. Gambar itu disimpan sebagai JPEG.
3. PDF baru dibuat dengan satu JPEG per halaman, dengan ukuran halaman persis sama seperti aslinya.

Jadi hasilnya adalah PDF berisi **gambar halaman**. Untuk dokumen hasil pindaian, ini sama sekali tidak merugikan, karena halamannya memang sudah berupa gambar. Untuk dokumen yang diketik di Word atau diekspor dari Google Docs, sifat file-nya berubah: teks berubah menjadi piksel.

### Empat tingkat dalam angka

Halaman PDF diukur dalam poin (72 per inci), jadi skala render langsung sama dengan DPI.

| Tingkat | Resolusi render | Kualitas JPEG | Cocok untuk |
|---|---|---|---|
| Rendah (kualitas lebih baik) | 144 DPI | 82 | Pindaian yang mungkin dicetak lagi, tulisan kecil, gambar teknik |
| **Disarankan** (bawaan) | 108 DPI | 65 | Membaca di layar, email, portal unggah |
| Tinggi | 86 DPI | 50 | Lolos dari batas ukuran yang ketat |
| Ekstrem | 72 DPI | 40 | Upaya terakhir. Teks kecil jadi sulit dibaca |

Kalau kamu mengganti tingkat, file langsung dikompres ulang, jadi kamu bisa mencoba semuanya dan memilih yang terkecil yang masih enak dibaca. Perbesar ke 100% dan periksa teks terkecil di halaman, seperti catatan kaki, stempel, dan angka di tabel. Di situlah tingkat rendah paling dulu rusak.

### Ukuran yang bisa kamu harapkan

Kami mengukurnya pada file uji yang dibuat menyerupai hasil scan kantor biasa: 5 halaman US Letter yang dipindai pada 300 DPI di kertas putih gading, disimpan sebagai JPEG, total **10,0 MB**. Kami menjalankannya dengan kode yang sama seperti yang dipakai halaman ini, di Chromium:

| Tingkat | Hasil | Hemat |
|---|---|---|
| Rendah | 1,81 MB | −82% |
| Disarankan | 0,87 MB | −91% |
| Tinggi | 0,53 MB | −95% |
| Ekstrem | 0,29 MB | −97% |

Jadi hasilnya kira-kira 60 sampai 380 KB per halaman, tergantung tingkatnya. Halaman berisi foto atau banyak bintik (grain) berada di batas atas tiap rentang, sedangkan halaman hitam-putih yang bersih di batas bawah. Angka kamu sendiri akan berbeda, tapi hasil pindaian biasanya menyusut beberapa kali lipat.

Uji yang sama pada PDF 5 halaman **yang hanya berisi teks** (6 KB) memberi hasil kebalikannya. Hasilnya 0,46 sampai 2,1 MB, seratus kali *lebih besar*, karena gambar sebuah halaman jauh lebih berat daripada beberapa karakter yang mendeskripsikannya.

### "PDF ini sudah ringkas"

Kalau file terkompres berukuran sama atau lebih besar dari aslinya, kamu akan melihat pesan ini, bukan tombol unduh. Hampir selalu artinya PDF tersebut berbasis teks, atau sudah dikompres dengan baik. Hal-hal yang tidak akan membantu:

- **Tingkat yang lebih kuat.** Kalau Ekstrem saja tidak lebih kecil dari aslinya, tidak ada tingkat lain di sini yang bisa.
- **Menjalankannya dua kali.** Proses kedua merender ulang gambar dari gambar. Kualitasnya turun dan penghematannya kecil.

Yang berhasil untuk PDF penuh teks yang masih terlalu besar:

- **Ekspor ulang dari aplikasi pembuatnya.** Word, Pages, dan Google Docs semuanya bisa mengekspor PDF. PDF teks yang besar biasanya berisi foto berukuran raksasa, jadi kecilkan foto-foto itu dulu dengan [Kompres Gambar](/compress-image) lalu ekspor lagi.
- **Di Mac, filter bawaan Preview:** File → Export → Quartz Filter → *Reduce File Size*. Apple memperingatkan hasilnya bisa berkualitas lebih rendah dari aslinya, jadi periksa gambarnya.
- **Pisahkan.** Kalau masalahnya batas lampiran (Gmail pribadi mengizinkan 25 MB), mengirim dua bagian yang dibuat dengan [Pisahkan PDF](/split-pdf) sering kali lebih mudah.

### Apa yang hilang di file terkompres

Saat mengunduh, kamu akan melihat peringatan soal ini, dan berikut daftar lengkapnya:

- **Teks tidak bisa dipilih, dicari, atau disalin.** Ctrl+F tidak menemukan apa-apa, dan pembaca layar tidak punya apa pun untuk dibacakan.
- **Tautan tidak berfungsi**, baik tautan web maupun tautan "ke halaman" di daftar isi.
- **Kolom formulir diratakan.** Isian yang sudah diketik tetap terlihat, tapi tidak bisa diedit lagi.
- **Bookmark, lampiran, dan info dokumen** (judul, penulis) tidak ikut terbawa, karena file baru dibuat dari nol.
- **Tanda tangan digital hilang.** Tanda tangan berbasis sertifikat tidak bisa bertahan di file yang dibangun ulang, jadi jangan pernah mengompres PDF yang tanda tangannya harus tetap valid.

Yang tetap ada: jumlah dan urutan halaman, ukuran dan orientasi setiap halaman, serta *tampilan* semuanya, termasuk sorotan dan komentar yang terlihat di halaman.

### Kapan sebaiknya tidak memakai alat ini

- **CV untuk lamaran kerja online.** Sistem pelacak pelamar (ATS) membaca lapisan teks, dan CV yang sudah dirasterisasi tidak punya lapisan itu.
- **Kontrak dan manual yang perlu dicari isinya**, atau formulir yang masih harus diisi orang lain.
- **Apa pun untuk cetak profesional.** 108 DPI cukup di layar tapi kurang tajam di kertas. Kalau terpaksa, pakai *Rendah* (144 DPI).

Untuk hasil pindaian, dokumen yang difoto dengan kamera HP, brosur penuh gambar, dan album foto yang dijadikan PDF, ini alat yang paling pas.

### Error yang mungkin muncul

- **PDF yang dilindungi kata sandi.** Alat ini tidak bisa membuka file terenkripsi. Buka file dengan kata sandinya di aplikasi pembaca PDF, pakai Cetak → Simpan sebagai PDF untuk membuat salinan yang tidak terkunci, lalu kompres salinan itu.
- **"Halaman N tidak dapat dirender."** Browser membatasi seberapa besar canvas bisa dibuat (sekitar 16,7 megapiksel di iPhone). Halaman yang sangat besar seperti poster dan gambar teknik dirender dengan resolusi lebih rendah agar muat, dan di HP dengan memori kecil sebuah halaman tetap bisa gagal. Coba di komputer.

File diunduh sebagai `compressed.pdf`. Semua proses terjadi di tab browser kamu, jadi tidak ada yang diunggah.

### Alat terkait

- Kecilkan foto *sebelum* dimasukkan ke PDF: [Kompres Gambar](/compress-image)
- Buat PDF dari foto atau hasil pindaian: [JPG ke PDF](/jpg-to-pdf)
- Buang dulu halaman yang tidak kamu perlukan: [Hapus Halaman PDF](/delete-pdf-pages)
