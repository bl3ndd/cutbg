---
title: Cara menandatangani PDF, dan apa sebenarnya tanda tangan yang digambar
updated: 2026-11-13
---

### Cara menandatangani di sini

1. **Lepas PDF-nya.** Alat ini menghitung jumlah halaman dan otomatis memilih **halaman terakhir**, tempat baris tanda tangan biasanya berada.
2. **Gambar tanda tanganmu** di kotak putih dengan mouse, trackpad, jari, atau stylus. **Hapus** membersihkannya supaya kamu bisa mencoba lagi.
3. **Pilih halamannya**, lalu **posisinya**: kanan bawah (bawaan), kiri bawah, kanan atas, atau kiri atas.
4. **Atur ukurannya** dengan slider.
5. Klik **Tempatkan tanda tangan** lalu unduh `signed.pdf`.

Tanda tangan digambar dengan tinta gelap di atas **latar transparan**, jadi bisa menimpa garis, stempel, atau nama tercetak tanpa kotak putih di sekelilingnya.

### Penempatan dalam angka pasti

- **Hanya di sudut**, dengan jarak 24 poin (sekitar 8,5 mm atau ⅓ inci) dari tepi. Kamu tidak bisa menyeret tanda tangan ke baris tertentu. Kalau baris tanda tangannya ada di tengah halaman, alat ini tidak akan menaruhnya tepat di situ.
- **Ukuran** berkisar dari 12% sampai 50% lebar halaman, bawaannya 28%. Di halaman US Letter, 28% kira-kira selebar 2,4 inci, dan di A4 sekitar 5,9 cm.
- **Tingginya sepertiga dari lebar**, karena yang ditempatkan adalah seluruh kotak gambar, termasuk ruang kosongnya. Kalau kamu menandatangani kecil di satu sudut kotak, tanda tangannya akan tampil kecil dan tidak di tengah. Penuhi kotaknya.
- **Halaman yang diputar dan dipangkas tetap tertangani.** Penempatan mengikuti halaman seperti yang kamu lihat di aplikasi pembaca, jadi di hasil pindaian landscape atau yang diputar, tanda tangan tetap tegak di sudut yang kamu pilih.

### Menandatangani beberapa halaman atau oleh beberapa orang

Setiap proses menempatkan satu tanda tangan di satu halaman. Untuk memaraf setiap halaman atau menambahkan penanda tangan kedua, tanda tangani sekali, muat lagi `signed.pdf`, lalu ulangi. Setiap proses menambahkan tanda tangan di atas yang sebelumnya.

Tidak ada tanda tangan ketik, kolom tanggal, atau kotak teks. Kalau kamu perlu tanggal di samping namamu, solusi yang jujur adalah menuliskannya di kotak gambar bersama tanda tanganmu.

### Apa arti hukum tanda tangan yang digambar, dan apa yang bukan

Ini penjelasan sederhana, bukan nasihat hukum.

**Apa itu: tanda tangan elektronik dalam pengertian hukum sehari-hari.** Di AS, ESIGN Act menyatakan bahwa tanda tangan atau kontrak "tidak boleh ditolak keberlakuan hukumnya … semata-mata karena berbentuk elektronik" untuk transaksi dalam perdagangan antarnegara bagian atau luar negeri. Undang-undang itu mendefinisikan tanda tangan elektronik secara luas: suara, simbol, atau proses yang dilekatkan pada sebuah catatan dan "dibuat atau diadopsi oleh seseorang dengan maksud untuk menandatangani." Gambar tanda tanganmu yang ditempatkan di PDF memenuhi definisi itu. Di Uni Eropa, eIDAS (Pasal 25) menyatakan tanda tangan elektronik tidak boleh ditolak sebagai alat bukti hanya karena berbentuk elektronik, atau karena tidak berada di tingkat tertinggi, yaitu "qualified".

**Apa yang bukan:**

- **Ini bukan tanda tangan digital.** Tidak ada sertifikat, tidak ada segel anti-rusak, tidak ada jejak audit yang mencatat siapa yang menandatangani dan kapan. Siapa pun yang punya editor PDF bisa mengubah dokumennya nanti, atau menyalin gambar tanda tangannya, dan tidak ada apa pun di file yang menunjukkan hal itu.
- **Di Uni Eropa, ini tidak otomatis setara dengan tinta di atas kertas.** Hanya tanda tangan elektronik *qualified*, yang dibuat dengan perangkat atau penyedia bersertifikat, yang mendapat status itu menurut hukum. Tanda tangan sederhana seperti ini bisa diterima sebagai bukti, tapi pengadilan yang memutuskan seberapa besar bobotnya.
- **Ini tidak diterima untuk semua hal.** ESIGN sendiri mengecualikan, antara lain, surat wasiat dan wasiat dalam bentuk trust, adopsi, perceraian, dan urusan hukum keluarga lainnya, dokumen pengadilan, serta pemberitahuan tertentu seperti penyitaan rumah, pengusiran, atau pemutusan layanan utilitas. Bank, instansi pemerintah, dan notaris juga sering punya aturan sendiri.

Dalam praktiknya, tanda tangan yang digambar cukup untuk hal-hal yang biasa ditandatangani kebanyakan orang: perjanjian sewa, NDA, kontrak freelance, formulir sekolah dan HR, konfirmasi pengiriman. Kalau pihak lain meminta "tanda tangan digital", "tanda tangan qualified", atau menandatangani lewat platform tertentu, pakai yang mereka minta.

### PDF yang sudah ditandatangani

Alat ini membangun ulang file saat menyimpan. Kalau PDF-nya sudah punya tanda tangan **berbasis sertifikat** (yang di Acrobat memunculkan bilah "signed and all signatures are valid"), menambahkan tanda tangan yang digambar biasanya akan membuat tanda tangan itu tampil tidak valid atau berubah. Tanyakan ke pengirimnya bagaimana mereka ingin kamu ikut menandatangani. PDF yang dilindungi kata sandi langsung ditolak, dengan catatan cara membuat salinan yang tidak terkunci.

### Memakai tanda tangan tinta aslimu

Sebagian orang lebih suka memakai tanda tangan yang mereka tulis di kertas daripada yang digambar dengan mouse. Kamu bisa mengubah foto tanda tangan itu menjadi gambar yang bersih:

1. Tanda tangani kertas putih polos dengan pulpen gelap, lalu foto dari dekat dengan cahaya merata, tanpa bayangan dari HP.
2. Proses fotonya dengan [Hapus Latar Belakang Gambar](/remove-background). Kamu akan mendapat PNG tanpa kertasnya (disimpan dengan akhiran `-nobg`). Perbesar dan cek goresan tipis serta ujung-ujung huruf sebelum mengandalkannya. Penghapus latar dioptimalkan untuk foto, dan garis pulpen yang halus adalah kasus paling sulit.
3. Rapikan tepinya dengan [Crop Foto](/crop-image).

Alat Tanda Tangani PDF di sini **belum menerima gambar tanda tangan yang diunggah**, hanya yang digambar. PNG transparan itu tetap bisa dipakai di mana pun kamu bisa menyisipkan gambar: Word, Google Docs, tanda tangan email, atau aplikasi PDF yang menerima gambar tanda tangan. Di Mac, Preview juga bisa menangkap tanda tangan tinta secara langsung: buka toolbar markup, klik **Sign**, pilih **Camera**, lalu tunjukkan kertas yang sudah ditandatangani ke kamera.

### Alat terkait

- Beri nomor halaman kontrak sebelum ditandatangani: [Tambahkan Nomor Halaman ke PDF](/add-page-numbers)
- Buang halaman yang tidak perlu ikut dikirim: [Hapus Halaman PDF](/delete-pdf-pages)
- Satukan halaman bertanda tangan dengan lampiran: [Gabungkan PDF](/merge-pdf)
