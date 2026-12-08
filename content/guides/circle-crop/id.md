---
title: "Potong lingkaran: PNG bulat, transparansi, dan ukuran avatar"
updated: 2026-11-13
---

### Apa yang dihasilkan alat ini

Lepas sebuah gambar dan kamu mendapat **PNG bulat dengan sudut transparan**. Tidak ada pengaturan: alat ini mengambil persegi terbesar dari tengah gambar, memotong lingkaran darinya dengan tepi halus (antialiasing), lalu membuat semua bagian di luar lingkaran benar-benar transparan.

- **Ukuran:** diameternya sama dengan sisi terpendek gambarmu. Foto HP 4032 × 3024 menjadi 3024 × 3024; screenshot 1080 × 1920 menjadi 1080 × 1080. Tidak ada yang diperbesar atau diperkecil.
- **Format:** selalu PNG, apa pun yang kamu unggah (JPG, PNG, WebP, HEIC…), karena hanya PNG yang bisa mempertahankan sudut transparan.
- **Nama:** nama asli ditambah `-circle`, misalnya `me-circle.png`.
- **Gambar yang sangat besar** (di atas sekitar 16,7 megapiksel) diperkecil dulu, karena browser tidak bisa menggambar canvas yang lebih besar. Ada catatan yang memberi tahu kalau hal itu terjadi.

### Kalau objeknya tidak di tengah

Lingkarannya selalu di tengah, jadi wajah di pinggir foto rame-rame akan terpotong. Betulkan dalam dua langkah:

1. Buka foto di [Crop Foto](/crop-image), pilih **1:1**, lalu geser perseginya supaya wajah ada di tengah dengan ruang di sekelilingnya.
2. Lepas persegi itu di sini. Karena sudah persegi, lingkarannya menyentuh keempat sisi seleksimu — apa yang kamu bingkai itulah yang kamu dapat.

Apa pun yang ada di sudut persegi akan hilang. Untuk foto kepala dan bahu, jaga puncak rambut dan dagu tetap jauh di dalam bingkai.

### Apakah kamu benar-benar butuh file bulat?

Untuk profil media sosial, biasanya tidak. Kebanyakan platform menerima unggahan **persegi** lalu memasang masker sendiri (lingkaran, atau persegi bersudut bulat di beberapa aplikasi) saat menampilkannya. Mengunggah PNG bulat transparan ke sana tidak ada untungnya dan bisa menimbulkan masalah latar yang dijelaskan di bawah.

PNG bulat adalah pilihan yang tepat kalau *kamu* yang mengatur tata letaknya dan tidak ada yang akan memasang masker untukmu: tanda tangan email, slide, dokumen, halaman "tim kami", stiker, dan lencana.

### Persyaratan avatar resmi (dicek November 2026)

Diambil dari halaman bantuan masing-masing platform. Kalau sebuah platform tidak mencantumkan ukuran piksel, kami tidak menebak-nebak.

| Platform | Persyaratan ukuran | Batas file | Format |
|---|---|---|---|
| LinkedIn (foto profil) | 400 × 400 sampai 7680 × 4320 px | 8 MB | PNG, JPG (tanpa GIF) |
| LinkedIn (logo Company Page) | 400 × 400 disarankan, minimal 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 disarankan | 2 MB | JPEG, GIF, PNG |
| YouTube | ditampilkan 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (tanpa GIF animasi) |
| Facebook Page | unggah 320 × 320; ditampilkan 176 × 176 (desktop), 196 × 196 (HP) | — | — |
| Slack | minimal 512 × 512, maksimal 1024 × 1024 | — | — |
| GitHub | sekitar 500 × 500 disarankan, di bawah 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Ada dua hal praktis dari tabel ini. Slack meminta minimal 512 × 512, jadi avatar bulat yang dipotong dari gambar 400 px terlalu kecil di sana. Dan batas 1 MB milik GitHub mudah terlampaui oleh PNG bulat berukuran penuh: lingkaran beresolusi penuh dari foto HP, disimpan sebagai PNG, hampir pasti lebih dari 1 MB, jadi kecilkan dulu dengan [Ubah Ukuran Gambar](/resize-image).

### Kenapa avatar transparan menampilkan latar putih atau hitam

Kamu sudah membuat PNG bulat yang sempurna, mengunggahnya, dan sekarang ada kotak putih atau hitam di belakang lingkarannya. Penyebab yang biasa:

- **Platform mengubahnya ke JPEG.** Layanan sering menyimpan ulang avatar yang diunggah untuk menghemat ruang, dan JPEG tidak bisa menyimpan transparansi. Sudut transparan harus diisi dengan *sesuatu*, dan hasilnya tergantung perangkat lunaknya: ada yang mengisi putih, ada yang mengisi hitam. Kami menguji encoder JPEG bawaan browser: sudut transparan keluar hitam (`#040000`).
- **Platform menampilkan latarnya sendiri.** Kalau bingkai avatarnya berupa persegi bersudut bulat atau aplikasinya menggambar fotomu di atas ubin berwarna, sudut transparan akan memperlihatkan warna itu.
- **Penampilnya, bukan file-nya.** Beberapa galeri, pratinjau chat, dan pengelola file menggambar area transparan di atas hitam, abu-abu, atau putih. File-nya tetap transparan; taruh di sebuah halaman atau buka di browser untuk mengeceknya.

Solusinya sama untuk semua kasus: beri sudutnya warna yang nyata. Proses foto dengan [Hapus Latar Belakang Gambar](/remove-background), pilih warna latar polos di sana, lalu unggah persegi itu langsung atau potong jadi lingkaran setelahnya. Dengan begitu tidak ada lagi yang perlu diisi oleh platform.

### PNG atau JPG untuk avatar bulat?

| | PNG (hasil alat ini) | JPG |
|---|---|---|
| Sudut transparan | Dipertahankan | Tidak mungkin — sudut diisi warna polos |
| Ukuran file untuk foto | Besar | Beberapa kali lebih kecil |
| Paling cocok untuk | Tanda tangan, slide, halaman web dengan latar berwarna | Platform yang toh memasang masker lingkaran |

Kalau kamu butuh JPG — misalnya karena batas unggah yang ketat — ubah dengan [PNG ke JPG](/convert-image): sudutnya jadi putih, yang tidak terlihat di halaman putih tapi tampil sebagai kotak putih di latar gelap atau berwarna. Di situs yang gelap, lebih baik pakai PNG.

### Supaya hasilnya tajam

Avatar tampil kecil, tapi layar berkerapatan tinggi menampilkannya dua sampai tiga kali ukuran piksel nominalnya. Mulailah dari gambar dengan setidaknya 400–500 px detail asli di sekitar wajah. Karena alat ini tidak pernah memperbesar, sumber mungil yang buram akan tetap mungil — hasilnya tidak bisa lebih tajam daripada bagian tengah gambar aslimu.

Untuk foto profil persegi yang ukurannya disesuaikan untuk media sosial, pakai [preset Foto Profil](/resize-image) (400 × 400) alih-alih lingkaran; untuk ikon kecil yang agak bulat, lihat [Emoji Discord](/resize-image) (128 × 128) atau [Pembuat Favicon](/favicon-generator).
