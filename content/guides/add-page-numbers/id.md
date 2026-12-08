---
title: Cara menambahkan nomor halaman ke PDF
updated: 2026-11-13
---

### Apa saja yang bisa kamu atur

Lepas PDF ke kotak di atas dan file langsung diberi nomor dengan pengaturan bawaan: bawah tengah, mulai dari 1. Setiap kali kamu mengubah opsi, alat ini mengulang penomoran dari file asli, jadi tidak akan ada dua nomor yang menumpuk di satu halaman. Hasilnya diunduh sebagai `numbered.pdf`.

| Opsi | Pilihan |
|---|---|
| **Posisi** | Bawah tengah, kanan bawah, kiri bawah, atas tengah, kanan atas, kiri atas |
| **Mulai dari** | Bilangan bulat apa pun mulai dari 0. Kalau dikosongkan, mulai dari 1 |
| **Tampilkan total (1 / N)** | Mati: `1`, `2`, `3`. Nyala: `1 / 12`, `2 / 12`, `3 / 12` |

Yang tidak bisa diubah: nomornya selalu Helvetica 11 pt warna abu-abu tua, sekitar 1 cm (28 pt) dari tepi halaman. Tidak ada awalan "Halaman", tidak ada format "Halaman X dari Y" (total ditampilkan sebagai `X / Y`), dan tidak ada pilihan font atau warna. Kalau klien bersikeras minta tulisan persis "Halaman 3 dari 12", alat ini tidak bisa membuatnya.

### Bagaimana nomor ditempatkan

- **Setiap halaman diberi nomor**, termasuk halaman pertama. Cara membiarkan sampul tanpa nomor ada di bawah.
- **Setiap halaman diukur sendiri-sendiri.** Di file yang mencampur halaman A4, Letter, dan landscape, "kanan bawah" ada di sudut kanan bawah masing-masing halaman, bukan di titik tetap yang diambil dari halaman pertama.
- **Halaman yang diputar dan dipangkas tetap tertangani.** Alat ini menghitung tampilan halaman yang sebenarnya di aplikasi pembaca (setelah rotasi dan crop yang tersimpan) lalu menaruh nomor dalam posisi tegak di tepi yang kamu pilih. Kalau hasil pindaian landscape tersimpan sebagai halaman portrait yang diputar, nomornya tetap muncul di bagian bawah sesuai arah baca.
- **Nomornya berupa teks asli** yang digambar di atas halaman. Bisa dicari dan dipilih, dan dicetak di atas apa pun yang sudah ada di sana. Tidak ada kotak putih di belakangnya.

Poin terakhir itu penting kalau halaman sudah punya footer. Pilih posisi yang kosong di sebagian besar halaman (sudut atas sering kali kosong), atau nomor baru akan menimpa teks footer lama. Di halaman gelap, seperti slide berlatar hitam, nomor abu-abu akan sulit dibaca.

### Mulai dari nomor lain

**Mulai dari** menentukan nomor di halaman pertama. Opsi ini tidak melewati halaman. Beberapa kasus umum:

- **File ini bagian 2 dari dokumen yang lebih panjang.** Bagian 1 berakhir di halaman 40, jadi mulai dari 41. Kalau *Tampilkan total* dinyalakan, angka kedua adalah nomor halaman terakhir, bukan jumlah halaman: file 20 halaman yang dimulai dari 41 menampilkan `41 / 60`, `42 / 60` … `60 / 60`.
- **Sampul ikut dihitung tapi tidak menampilkan nomor.** Alat ini tidak bisa melewati halaman, jadi pisahkan sampulnya, beri nomor sisanya mulai dari 2, lalu gabungkan kembali. Langkahnya ada di bawah.
- **Kamu ingin sampul jadi halaman 0.** Mulai dari 0. Sampul menampilkan `0` dan halaman berikutnya `1`. Ini satu-satunya cara agar "halaman isi pertama bernomor 1" tanpa memisahkan file, tapi sampulnya akan menampilkan angka 0.

### Membiarkan halaman pertama tanpa nomor

1. Buka [Pisahkan PDF](/split-pdf) dan pakai *Ambil halaman* dua kali: sekali untuk `1` (sampul), sekali untuk `2-N` (semua sisanya).
2. Beri nomor file kedua di sini. Mulai dari 1 kalau sampul tidak dihitung, atau 2 kalau dihitung.
3. Gabungkan sampul dan file bernomor di [Gabungkan PDF](/merge-pdf). Pastikan sampul ada di urutan pertama dalam daftar sebelum mengunduh.

Cara yang sama berlaku untuk melewati daftar isi atau lampiran: pisahkan bagian yang tidak perlu diberi nomor, beri nomor sisanya, lalu gabungkan kembali.

### Gabungkan dulu, baru beri nomor

Kalau kamu menyatukan beberapa file menjadi satu dokumen, gabungkan **sebelum** memberi nomor. Memberi nomor tiap file secara terpisah menghasilkan beberapa urutan yang masing-masing mulai dari 1. Memberi nomor file gabungan menghasilkan satu urutan yang bersambung. Kalau nanti kamu menambah atau menghapus halaman, nomor yang sudah tercetak tidak akan ikut berubah. Hapus halaman dengan [Hapus Halaman PDF](/delete-pdf-pages) di versi yang belum bernomor, lalu beri nomor lagi.

### Nomor tercetak vs label halaman

PDF juga bisa menyimpan **label halaman**: pengaturan tak terlihat yang memberi tahu aplikasi pembaca apa yang ditampilkan di kotak nomor halamannya, misalnya `i, ii, iii` untuk bagian awal dan `1, 2, 3` sesudahnya. Alat ini tidak menyentuhnya. Alat ini menggambar nomor yang terlihat di halaman dan membiarkan label yang sudah ada apa adanya. Jadi wajar kalau kotak halaman di aplikasi pembaca menunjukkan `iv` sementara halamannya sendiri menampilkan `4`. Salinan cetak dan orang yang membaca di kertas hanya melihat nomor yang tercetak.

### Bagaimana dengan penomoran Bates?

Penomoran Bates adalah versi penomoran halaman di dunia hukum. Setiap halaman dalam satu set dokumen (misalnya berkas yang diserahkan dalam proses discovery) mendapat ID unik, biasanya awalan kasus atau pihak ditambah angka berisi nol di depan seperti `SMITH000123`. Nomornya berlanjut di seluruh dokumen dalam set itu, bukan per file.

Alat ini tidak bisa menambahkan awalan atau nol di depan, jadi tidak menghasilkan nomor Bates yang sesungguhnya. Yang *bisa* dilakukan adalah menjaga urutan biasa tetap bersambung antar file: beri nomor file pertama mulai dari 1, catat nomor terakhirnya, lalu mulai file berikutnya satu angka lebih tinggi. Atau gabungkan semuanya dulu dan beri nomor sekali saja. Untuk penyerahan dokumen hukum yang sebenarnya, pakai alat yang punya fitur Bates yang layak, karena formatnya biasanya ditentukan oleh pengadilan atau pihak lawan.

### Sebelum kamu mengirimnya

- Gulir `numbered.pdf` sekali dari awal sampai akhir. Cari halaman yang nomornya jatuh di atas teks yang sudah ada.
- Kalau kamu juga perlu memutar halaman, putar dulu dengan [Putar PDF](/rotate-pdf), baru beri nomor. Nomor yang dicetak sebelum diputar akan ikut berputar bersama halaman dan berakhir di samping.
- Bookmark, kolom formulir, label halaman, dan judul tetap ada di file bernomor. Tanda tangan digital tidak: perubahan apa pun pada file bertanda tangan membuatnya tidak valid, jadi beri nomor sebelum menandatangani.
- PDF terenkripsi akan ditolak, termasuk yang bisa dibuka tanpa kata sandi tapi memblokir pengeditan. Cetak file tersebut ke PDF baru dan beri nomor salinan itu.
