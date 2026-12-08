---
title: iLovePDF vs cutbg, tugas demi tugas
updated: 2026-11-13
---

### Dua jenis alat yang berbeda

iLovePDF adalah layanan PDF yang lengkap. File kamu dikirim ke server mereka, diproses di sana, lalu dikembalikan. Alat PDF cutbg berjalan di browser-mu dengan PDF.js dan pdf-lib, jenis mesin yang sama dengan yang dipakai penampil PDF. Kedua pendekatan sama-sama bisa dipakai. Yang penting adalah pekerjaan apa yang bisa dikerjakan masing-masing dengan baik, dan di mana kamu nyaman menaruh dokumenmu.

Patokan praktisnya: kalau pekerjaannya hanya **menyusun ulang, menambahkan, atau merender** halaman, cutbg bisa melakukannya tanpa unggah. Kalau pekerjaannya harus **memahami** isi dokumen (mengubahnya jadi Word yang bisa diedit, membaca teks dari hasil pindaian, menyensor berdasarkan isi), kamu butuh layanan berbasis server seperti iLovePDF.

### Batasan paket gratis, dicek 13 November 2026

Dari halaman harga iLovePDF:

| | iLovePDF Free | iLovePDF Premium | cutbg |
|---|---|---|---|
| Harga | $0 | $4/bulan ditagih tahunan ($48), atau $7 per bulan jika bulanan | Gratis |
| Gabungkan | 25 file, 100 MB per tugas | 500 file, 4 GB | Tanpa batas tetap. Batasnya memori perangkatmu |
| Gambar ke PDF | 20 file | 500 file | Tanpa batas tetap |
| Pisahkan | 1 file per tugas | 1 file per tugas | 1 file per proses |
| OCR, PDF ke Word/Excel/PowerPoint dengan OCR, PDF/A | Tidak termasuk | Termasuk | Tidak tersedia |
| Akun | Tidak wajib. Batasannya tergantung jenis akun | Wajib | Tidak ada akun sama sekali |

Ketentuan iLovePDF menjelaskan tiga jenis akun gratis dan berbayar, termasuk pemakaian gratis tanpa daftar, jadi kamu bisa mencobanya tanpa membuat akun.

### Kapan iLovePDF jadi pilihan yang lebih baik

- **PDF ke Word, Excel, atau PowerPoint.** cutbg sama sekali tidak punya konversi ke Office. Kalau kamu perlu mengedit teks PDF di Word, pakai iLovePDF atau aplikasi yang membuat file itu.
- **Dokumen hasil pindaian yang perlu bisa dicari.** OCR mengubah gambar teks menjadi teks sungguhan. cutbg tidak bisa melakukannya. Perlu dicatat, di iLovePDF, OCR adalah fitur Premium.
- **Mengompres PDF berbasis teks.** [Kompres PDF](/compress-pdf) di cutbg menggambar ulang setiap halaman sebagai JPEG. Itu bagus untuk hasil pindaian (pindaian lima halaman berukuran 10 MB jadi 0,87 MB dalam tes kami), tapi teks tidak bisa dipilih lagi dan tautan tidak berfungsi. Pada PDF yang diekspor dari Word, ukuran file malah bisa jadi lebih besar. Untuk file seperti itu, pakai kompresor lain atau ekspor ulang dengan gambar yang lebih kecil.
- **Redaksi, PDF/A untuk arsip, dan permintaan tanda tangan lewat iLoveSign.** iLovePDF punya alat khusus untuk semua ini. cutbg tidak.

### Kapan cutbg jadi pilihan yang lebih baik

- **Menggabungkan lebih dari 25 file** atau lebih dari 100 MB tanpa bayar.
- **Tanda tangan cepat di ponsel.** [Tanda Tangani PDF](/sign-pdf) membiarkanmu menggambar tanda tangan dengan jari lalu menempatkannya di sudut halaman yang kamu pilih. Ini tanda tangan elektronik dalam arti sehari-hari, bukan tanda tangan digital berbasis sertifikat.
- **Dokumen yang sebaiknya tidak diunggah**: SPT pajak, rekam medis, kontrak di bawah NDA, pindaian kartu identitas, apa pun yang menurut kebijakan kantormu tidak boleh masuk ke server pihak ketiga.
- **Koneksi lambat atau berkuota.** Pindaian 50 MB tidak perlu naik ke server lalu turun lagi.

### Perbandingan alatnya

| Pekerjaan | Alat cutbg | Yang perlu diketahui |
|---|---|---|
| Menggabungkan PDF | [Gabungkan PDF](/merge-pdf) | Pilih semua file sekaligus. Urutannya mengikuti pemilih file, dan belum ada fitur seret untuk mengurutkan ulang |
| Mengambil halaman | [Pisahkan PDF](/split-pdf) | Setiap halaman jadi PDF sendiri (ZIP), atau rentang seperti `1-3,7` jadi satu file |
| Menghapus halaman | [Hapus Halaman PDF](/delete-pdf-pages) | Ketik nomor halaman. Tidak ada deteksi halaman kosong |
| Membetulkan pindaian yang miring | [Putar PDF](/rotate-pdf) | Mengubah penanda rotasi halaman, jadi tidak ada yang dirender ulang |
| Memberi nomor halaman | [Tambahkan Nomor Halaman ke PDF](/add-page-numbers) | Helvetica 11 pt yang tetap. Menampilkan `X / Y`, bukan "Halaman X dari Y" |
| Halaman ke gambar | [PDF ke JPG](/pdf-to-jpg) | 72, 144, atau 216 DPI |
| Foto ke PDF | [JPG ke PDF](/jpg-to-pdf) | Satu gambar per halaman |

Setiap alat yang membuka PDF menolak file yang dilindungi kata sandi dan menjelaskan cara membuat salinan yang tidak terkunci.

### Pindah dari iLovePDF

- **Menggabungkan dengan urutan tertentu.** cutbg mengambil urutan dari pilihanmu, dan kamu tidak bisa mengurutkan ulang daftarnya setelah itu. Beri nama file `01 …`, `02 …` lalu pilih dari folder yang diurutkan berdasarkan nama.
- **Penggabungan besar.** Tidak ada batas 25 file, tapi browser ponsel menyimpan semuanya di memori. Untuk beberapa ratus halaman hasil pindaian, pakai komputer.
- **Kontrak yang ditandatangani.** Layanan tanda tangan iLovePDF menyimpan dokumen bertanda tangan sampai lima tahun karena alasan hukum. Di cutbg, `signed.pdf` hanya ada di tempat kamu menyimpannya, jadi simpan salinanmu sendiri.
- **Tetap simpan iLovePDF di bookmark** untuk konversi Office dan OCR. Memakai cutbg untuk pekerjaan lainnya sama sekali tidak menghalangimu melakukan itu.

### Perbedaan privasinya, secara konkret

Halaman keamanan iLovePDF menyebutkan bahwa file yang diproses di platform mereka "automatically and permanently deleted within two hours of being processed" (dihapus otomatis dan permanen dalam dua jam setelah diproses). Kamu juga bisa menghapusnya secara manual dari layar unduhan. Dokumen bertanda tangan adalah pengecualian dan disimpan sampai lima tahun. Memilih wilayah tempat file diproses adalah fitur Premium. Bagi kebanyakan orang, itu kebijakan yang wajar. Tapi tetap saja, artinya salinan dokumenmu ada di server sampai dua jam, dan aturan kantormu mungkin justru melarang hal itu.

Alat PDF cutbg tidak pernah mengirim file ke mana pun. PDF dibaca oleh browser-mu, file baru dibuat di memori, dan unduhannya langsung dari perangkatmu. Buka halamannya, nyalakan mode pesawat, lalu gabungkan dua file untuk membuktikannya sendiri.
