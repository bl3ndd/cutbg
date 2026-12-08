---
title: Smallpdf vs cutbg, dan kapan batas hariannya terasa
updated: 2026-11-13
---

### Apa yang sebenarnya dibatasi paket gratis

Paket gratis Smallpdf memberimu 30+ alatnya, tapi dengan "limited document downloads" (unduhan dokumen terbatas). Di halaman harganya (dicek 13 November 2026), sebagian besar alat gratis punya **batas unduhan harian**: gabungkan, pisahkan, putar, hapus halaman, PDF ke gambar, PDF ke Word, OCR, nomor halaman, watermark, tanda tangan, dan lainnya. Halaman itu tidak menyebutkan angkanya, dan situs pihak ketiga mengutip angka yang berbeda-beda, jadi kami tidak akan menebak.

Pro menghapus batasan itu dan membuka fitur edit teks, OCR, kompresi **kuat**, dan alat AI tanpa batas. Ada uji coba gratis 7 hari, dan kalau kamu membatalkannya, akun kembali ke paket gratis. Akun gratis juga mendapat Sign.com untuk 2 dokumen per bulan.

cutbg tidak punya paket dan tidak punya penghitung. Setiap alat PDF berjalan di browser-mu, jadi tidak ada yang perlu dihitung.

### Kapan Smallpdf jadi pilihan yang lebih baik

Smallpdf bisa melakukan banyak hal yang tidak bisa dilakukan cutbg, dan sebaiknya kita spesifik:

- **Mengedit teks di dalam PDF.** cutbg tidak bisa mengubah teks yang sudah ada.
- **PDF ke Word, Excel, atau PowerPoint, dan file Office ke PDF.** cutbg hanya mengonversi antara PDF dan gambar.
- **OCR pada hasil pindaian,** supaya teksnya bisa dicari dan disalin.
- **Mengompres PDF berbasis teks.** Kompresor cutbg dibuat untuk hasil pindaian (penjelasannya ada di bawah).
- **Permintaan tanda tangan.** Mengirim dokumen ke orang lain untuk ditandatangani, lengkap dengan catatan siapa menandatangani kapan, adalah wilayah Sign.com. [Tanda Tangani PDF](/sign-pdf) di cutbg menempatkan tanda tangan yang *kamu* gambar, satu halaman per proses.
- **Redaksi, proteksi, buka kunci, flatten, dan isi formulir.** Smallpdf punya alat untuk masing-masing. cutbg tidak punya satu pun.
- **Ringkasan AI dan chat dengan PDF,** dengan batas file 50 MB.
- **Penyimpanan cloud dan aplikasi pemindai di ponsel.**

Kalau minggumu penuh dengan pekerjaan seperti itu, Smallpdf Pro adalah yang kamu cari, dan cutbg hanya tambahan yang berguna.

### Kapan cutbg jadi pilihan yang lebih baik

Pekerjaan sehari-hari yang hanya menyusun ulang atau merender halaman sama sekali tidak butuh server:

| Pekerjaan | Alat cutbg | Detail yang perlu diketahui |
|---|---|---|
| Menggabungkan file | [Gabungkan PDF](/merge-pdf) | Urutannya mengikuti pilihanmu. Beri nama file `01`, `02`… untuk mengaturnya |
| Mengambil halaman | [Pisahkan PDF](/split-pdf) | Rentang seperti `1-3,7`, atau setiap halaman jadi file sendiri dalam ZIP |
| Membuang halaman | [Hapus Halaman PDF](/delete-pdf-pages) | Disimpan sebagai `edited.pdf`. File aslimu tidak tersentuh |
| Membetulkan orientasi | [Putar PDF](/rotate-pdf) | Lossless. Hanya penanda rotasinya yang berubah |
| Mengecilkan hasil pindaian | [Kompres PDF](/compress-pdf) | Empat level dari 144 turun ke 72 DPI |
| Tanda tangan sendiri | [Tanda Tangani PDF](/sign-pdf) | Tanda tangan yang digambar, ditempatkan di sudut halaman yang kamu pilih |
| Halaman ke gambar | [PDF ke PNG](/pdf-to-png) atau [PDF ke JPG](/pdf-to-jpg) | 72, 144, atau 216 DPI |

Kalau semua itu sudah mencakup kebutuhan harianmu, tidak ada alasan untuk menghabiskan jatah unduhan harian untuknya, atau membayar untuk menghapus batasnya.

### Soal kompresi

"Compress PDF" adalah alasan paling umum orang mentok di batas Smallpdf, jadi berikut perbedaannya secara jujur. Kompresor cutbg merender setiap halaman lalu menyimpannya sebagai JPEG. Kami mengukurnya pada hasil pindaian ala kantor berukuran 10 MB, 5 halaman: **1,81 MB** di level Rendah, **0,87 MB** di Disarankan, **0,53 MB** di Tinggi, dan **0,29 MB** di Ekstrem. Untuk hasil pindaian, struk, dan foto dokumen dari ponsel, itu persis yang kamu butuhkan.

Pada PDF berisi teks saja berukuran 6 KB, proses yang sama membuat file jadi seratus kali lebih besar, jadi cutbg menampilkan "PDF ini sudah ringkas" alih-alih tombol unduh. Kalau filemu adalah CV, buku panduan, atau apa pun yang perlu bisa dicari, jangan dirasterisasi. Pakai kompresor yang mempertahankan teks, atau Preview di Mac (File → Export → Quartz Filter → Reduce File Size).

### Mana yang cocok untuk tugas apa

| Tugas | Pilihan yang lebih baik |
|---|---|
| Memisahkan kontrak 40 halaman dan mengirim halaman 4–6 | cutbg |
| Membuat berkas lamaran hasil pindaian di bawah batas ukuran portal | cutbg, Kompres PDF |
| Menggabungkan sepuluh rekening koran untuk pengajuan KPR | cutbg, tanpa unggah |
| Mengubah PDF menjadi file Word yang bisa diedit | Smallpdf |
| Membuat hasil pindaian bisa dicari | Smallpdf (OCR) |
| Mengecilkan PDF berbasis teks dan tetap bisa dicari | Bukan cutbg. Ekspor ulang dari aplikasi sumbernya, atau pakai kompresor berbasis server |
| Mengumpulkan tanda tangan dari tiga orang | Sign.com lewat Smallpdf |

### Pindah dari Smallpdf

- **Tetap pakai Smallpdf untuk konversi** dan pakai cutbg untuk mengatur halaman dan hasil pindaian. Jatah unduhan harian gratismu jadi bisa dipakai untuk pekerjaan yang hanya bisa dilakukan Smallpdf.
- **Simpan file yang tersimpan di sana.** File di penyimpanan cloud Smallpdf tetap ada sampai kamu menghapusnya, jadi unduh semua yang ingin kamu simpan secara lokal sebelum membatalkan paket.
- **PDF yang dilindungi kata sandi** tidak bisa dibuka di alat cutbg. Buka file dengan kata sandinya, cetak ke PDF baru, lalu pakai salinan itu.
- **Pemakaian di ponsel.** Alat-alatnya berfungsi di browser ponsel. Hasil pindaian yang sangat besar bisa mentok di batas memori ponsel, jadi pindah ke komputer untuk file besar.

### Perbedaan privasinya, secara konkret

Halaman "Is Smallpdf safe?" milik Smallpdf (diperbarui 14 Juli 2026) menyebutkan bahwa file dari alat gratis "deleted after 1 hour" (dihapus setelah 1 jam). File yang disimpan di penyimpanan akun "kept as long as you want" (disimpan selama yang kamu mau) dan dihapus dalam satu jam setelah kamu menghapusnya. Pemrosesan dilakukan di server Uni Eropa lewat TLS, dan perusahaannya bersertifikat ISO/IEC 27001. Pengaturannya solid. Tapi tetap saja itu unggahan: setidaknya selama satu jam, salinan dokumenmu ada di komputer orang lain.

Alat cutbg membaca PDF di browser-mu dan membuat file barunya di sana. Tidak ada yang dikirim ke server, jadi tidak ada jadwal penghapusan yang perlu kamu percayai. Kamu bisa mengeceknya sendiri: buka salah satu alat, nyalakan mode pesawat, lalu jalankan.
