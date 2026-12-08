---
title: Cara menggabungkan file PDF — urutan, ukuran halaman, dan apa yang hilang
updated: 2026-11-13
---

### Cara kerjanya

1. Pilih semua PDF yang ingin digabung **sekaligus**: Shift- atau Command/Ctrl-klik di pemilih file, atau seret semuanya ke kotak bersamaan.
2. Alat ini menampilkan daftarnya dengan nomor (1., 2., 3.…) dan langsung menggabungkannya sesuai urutan itu.
3. Cek baris di bawah tombol unduh: di situ terlihat berapa PDF yang masuk dan berapa halaman yang dihasilkan. Unduh `merged.pdf`.

Dua hal yang sering bikin kaget:

- **Setiap pilihan baru menggantikan yang lama.** Kamu tidak bisa menambahkan file keempat ke tiga file yang sudah dipilih. Pilih ulang keempatnya bersama-sama. Kalau file-file kamu ada di folder yang berbeda, salin dulu ke satu folder.
- **File yang bukan PDF dilewati diam-diam.** Kalau kamu melepas tiga PDF dan satu JPG, yang digabung hanya tiga PDF itu. Untuk memasukkan gambar, ubah dulu menjadi PDF dengan [JPG ke PDF](/jpg-to-pdf) atau [Gambar ke PDF](/image-to-pdf), lalu gabungkan.

### Supaya urutannya benar

Daftar bernomor itu *adalah* urutan file gabungan. Halaman 1 dari file 1 muncul pertama, lalu seluruh file 1, kemudian file 2, dan seterusnya. Urutannya berasal dari pemilih file atau dari cara kamu menyeret. Belum ada fitur seret-untuk-mengurutkan di daftar.

Kalau urutan di daftar salah:

- Ganti nama file supaya terurut sesuai keinginanmu: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Nol di depan mencegah `10` terurut sebelum `2`.
- Pilih ulang dari folder yang diurutkan berdasarkan nama, lalu cek daftarnya.
- Atau gabungkan bertahap: gabungkan dua file pertama, lalu pilih hasilnya bersama file berikutnya.

Selalu lirik daftar bernomor sebelum mengunduh. Hanya di situ urutannya terlihat.

### Ukuran halaman campuran

Alat ini tidak mengubah ukuran apa pun. Setiap halaman mempertahankan ukuran dan orientasinya sendiri, jadi laporan A4, formulir US Letter, dan cetakan spreadsheet landscape berakhir dalam satu file dengan ukuran aslinya masing-masing. Aplikasi pembaca juga menampilkannya begitu. Saat mencetak, cek opsi skala di dialog cetak supaya halaman yang ukurannya beda tetap muat di kertas.

Biasanya memang itu yang kamu mau, karena tidak ada yang dipipihkan atau terpotong. Kalau ada file yang keluar dari scanner dalam posisi miring, betulkan dengan [Putar PDF](/rotate-pdf) sebelum menggabungkan. Putar PDF memutar semua halaman dalam satu file, jadi lakukan selagi halaman yang miring masih ada di file-nya sendiri.

### Apa yang hilang saat PDF digabungkan

File gabungan adalah PDF baru yang disusun dari halaman-halaman file kamu. Halamannya utuh, tapi hal-hal yang menjadi milik masing-masing dokumen secara keseluruhan tertinggal:

| Bagian PDF | Di `merged.pdf` |
|---|---|
| Teks, gambar, hasil pindaian | Tidak berubah. Teks tetap bisa dipilih, tidak ada yang dikompres ulang |
| Ukuran dan orientasi halaman | Dipertahankan per halaman |
| Tautan ke situs web | Tetap berfungsi |
| Tautan yang melompat ke halaman lain | Tidak berfungsi lagi |
| Bookmark (outline) | Tidak disertakan |
| Kolom formulir yang bisa diisi | Tidak bisa diisi lagi. Isian yang sudah diketik mungkin masih tampil di halaman |
| Label halaman (i, ii, iii…) | Tidak disertakan. Halaman dihitung 1 sampai N |
| Judul, penulis, dan properti lainnya | Tidak disertakan |
| Tanda tangan digital | Tidak disertakan, dan file bertanda tangan tidak lagi "ditandatangani" setelah digabung |

Jadi **isi formulir dan tanda tangani dokumen paling akhir**, setelah file final tersusun. Kalau kamu harus mempertahankan bookmark atau formulir yang berfungsi saat menggabungkan, pakai Preview di Mac atau editor PDF desktop yang bisa menggabungkan outline dan kolom formulir.

### File yang dilindungi kata sandi

Setiap file diperiksa sebelum digabung. Kalau salah satunya terenkripsi, penggabungan berhenti dan pesan error menyebutkan nama file tersebut. Dengan begitu kamu tahu file mana yang perlu dibetulkan, alih-alih mendapat file gabungan dengan halaman kosong. File yang bisa dibuka tanpa kata sandi tapi memblokir pengeditan juga dianggap terenkripsi.

Untuk membetulkannya, buka file yang terkunci di aplikasi pembaca (dengan kata sandi kalau diminta), cetak ke PDF baru (**Save as PDF** di Mac, **Microsoft Print to PDF** di Windows), lalu gabungkan salinan itu. Salinan cetak kehilangan tautan dan kolom formulirnya sendiri, tapi untuk rekening koran atau surat hasil pindaian itu tidak masalah.

### Batasan

Alat ini tidak membatasi jumlah file atau halaman. Semuanya berjalan di memori browser kamu, jadi batas sebenarnya adalah perangkatmu. HP bisa kehabisan memori untuk hasil pindaian yang sangat besar. Kalau macet, gabungkan dalam kelompok yang lebih kecil lalu gabungkan hasilnya, atau kecilkan dulu file yang paling berat dengan [Kompres PDF](/compress-pdf).

Halaman disalin apa adanya, tidak dikompres ulang, jadi jangan berharap file gabungan lebih kecil dari total ukuran file aslinya.

### Menggabungkan di Mac tanpa situs web

Di Preview, buka PDF-nya, pilih View → Thumbnails di masing-masing file, lalu seret thumbnail dari satu sidebar ke sidebar lainnya. Untuk menambahkan satu file utuh, seret ikonnya dari Finder ke sidebar. Preview menyimpan perubahan ke file yang menjadi tujuan seret, jadi duplikat dulu kalau kamu ingin menyimpan aslinya.

### Setelah menggabungkan

- Tambahkan satu urutan nomor yang bersambung di seluruh file gabungan: [Tambahkan Nomor Halaman ke PDF](/add-page-numbers). Gabungkan dulu, baru beri nomor.
- Buang halaman yang tidak diperlukan di file gabungan: [Hapus Halaman PDF](/delete-pdf-pages).
- Perlu mengirim sebagian saja? [Pisahkan PDF](/split-pdf).
