---
title: Membuat foto di bawah 100 KB tanpa merusaknya
updated: 2026-11-23
---

### Berapa piksel yang muat dalam 100 KB: hasil pengukuran

Kami mengambil dua foto asli 12 megapiksel dari iPhone 13 Pro (4032 × 3024). Satu berisi suasana jalan yang ramai, satu lagi papan tulisan di dinding polos. Masing-masing kami perkecil lalu simpan sebagai JPG dengan encoder canvas Chromium, encoder yang sama yang dipakai halaman ini di Chrome dan Edge. Ukuran dalam KB yang setara 1.000 byte. **Tebal** artinya muat di bawah 100 KB.

**Suasana jalan yang ramai**

| Sisi terpanjang | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (asli) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Papan tulisan di dinding polos**

| Sisi terpanjang | Kualitas 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (asli) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Jadi jawaban untuk "100 KB itu berapa piksel" kira-kira **800–1.000 px di sisi terpanjang dengan kualitas yang bagus** untuk foto biasa. Detail yang ramai seperti dedaunan, kerikil, kerumunan, atau air mendorongmu ke batas bawah. Area datar seperti dinding, langit, atau latar polos memungkinkan ukuran yang lebih besar. Safari dan Firefox memakai encoder JPEG yang berbeda, jadi ukurannya akan sedikit lain.

### Apa yang dilakukan halaman ini pada foto 12 MP

Targetnya **100.000 byte**. Alat ini mencoba kualitas 92% dulu. Kalau terlalu besar, alat ini mencari kualitas tertinggi antara 92% dan 40% yang muat. Kalau 40% pun tidak muat, lebar dan tingginya dikecilkan lalu pencarian diulang. Kualitas tidak pernah diturunkan di bawah 40%, karena di titik itu JPEG mulai pecah menjadi kotak-kotak.

Pada dua foto di atas, pengaturan bawaan menghasilkan:

| Foto | Hasil | Ukuran |
|---|---|---|
| Suasana jalan | 1111 × 833 px dengan kualitas sekitar 48% | 99,3 KB |
| Papan di dinding | 1416 × 1062 px dengan kualitas sekitar 48% | 99,9 KB |

Itu jumlah piksel sebanyak mungkin dengan kualitas yang cukup rendah. Kalau formulirnya toh menampilkan fotomu dalam ukuran kecil, batasi ukurannya sendiri dan kualitasnya akan naik. Dengan *Sisi maks. (px)* diatur ke 1.000 px di [Kompres Gambar](/compress-image) (target 100 KB), foto yang sama keluar dengan kualitas **61%** dan **80%**.

### Dapatkan file 100 KB yang lebih bersih

1. **Pangkas** ke bagian yang penting, misalnya wajahnya saja atau dokumennya saja. Pakai [Crop Foto](/crop-image).
2. **Ubah ukuran** ke sekitar 1.000 px di sisi terpanjang dengan [Ubah Ukuran Gambar](/resize-image), atau atur *Sisi maks. (px)* di [Kompres Gambar](/compress-image).
3. **Baru kompres** di sini.

Tetap pakai JPG untuk foto. PNG bersifat lossless dan jarang bisa membuat foto di bawah 100 KB dengan ukuran yang masih layak.

### 100 KB atau 100 KiB?

Satu kilobyte bisa berarti 1.000 byte atau 1.024 byte, dan formulir unggah hampir tidak pernah menyebutkan yang mana. Halaman ini menargetkan 100.000 byte, yang lebih kecil dari keduanya, jadi file-nya lolos dengan definisi mana pun.

Itu juga sebabnya hasilnya tertulis **98 KB**. Alat ini menampilkan ukuran dalam satuan 1.024 byte, dan 100.000 byte ÷ 1.024 = 97,7. Windows File Explorer menghitung dengan cara yang sama dan juga menampilkan 98 KB. Finder di macOS memakai satuan 1.000 byte, jadi file yang sama tampil sebagai 100 KB. Tidak ada yang salah dengan file-nya.

### Di mana batas 100 KB muncul

Satu contoh yang kami cek: pengumuman ujian bank IBPS terbaru di India (2025–26) meminta **pernyataan tulisan tangan** sebagai JPG 50–100 KB, sekitar 800 × 400 px pada 200 DPI. Pengumuman yang sama meminta foto 20–50 KB dan tanda tangan 10–20 KB. Untuk itu, pakai [50 KB](/compress-image) dan [20 KB](/compress-image-to-20kb).

Batasnya bisa berubah dari satu pengumuman ke pengumuman lain, jadi selalu ikuti ketentuan untuk ujian atau portal kamu.

### Portal di Indonesia: batasnya sering 200 KB

Yang kami cek pada November 2026:

| Portal | Ketentuan resmi | Halaman 100 KB? |
|---|---|---|
| SSCASN (CPNS/PPPK), pendaftaran akun | Scan KTP JPG/JPEG **maks. 200 KB** (halaman pendaftaran akun daftar-sscasn.bkn.go.id). Swafoto diambil langsung lewat kamera, tidak diunggah | **Ya**: 100 KB jauh di bawah batas. Foto 12 MP kami keluar 1111–1416 px di sisi terpanjang (lihat di atas) |
| Sekolah Kedinasan 2024, akun SSCASN | Pas foto latar merah, JPG **minimal 120 KB, maksimal 200 KB** (infografis indonesiabaik.id "Cara Daftar Sekolah Kedinasan 2024") | **Tidak**: hasil 100 KB gagal batas minimal. Ketik target 180 KB di [Kompres Gambar](/compress-image) |

Untuk pas foto, ukuran file jarang jadi masalah. Pas foto [3×4 cm](/resize-image-3x4-cm) berukuran 354 × 472 px, dan potret uji kami pada 400 × 500 px hanya 37,9 KB pada kualitas 92%. Kalau formulir meminta minimal 120 KB, file sekecil itu justru perlu piksel tambahan, bukan kompresi. Aturan tiap seleksi bisa berubah, jadi cek pengumuman untuk seleksimu.

### "Antara 50 KB dan 100 KB"

Rentang seperti ini sering ditemui. Halaman ini menargetkan sedikit di bawah nilai atas, jadi foto besar biasanya berakhir sedikit di bawah 100 KB, masih di dalam rentang. Perhatikan kasus-kasus berikut:

- **File-mu sudah di bawah batas.** Kalau tidak ada EXIF, GPS, atau XMP, file dikembalikan apa adanya. Kalau ada, file disimpan ulang tanpa metadata, dengan ukuran tidak lebih dari aslinya. Bagaimanapun, file 30 KB tetap sekitar 30 KB. Kalau itu di bawah batas minimal, tambahkan piksel dengan [Ubah Ukuran Gambar](/resize-image) (lebih banyak piksel berarti lebih banyak byte) lalu cek lagi.
- **Formulirnya juga meminta dimensi pasti**, seperti 800 × 400 px. Ubah ukuran ke dimensi itu dulu. Dalam ukuran kecil, foto sering kali sudah muat di bawah 100 KB dengan kualitas penuh.

### Kalau masih belum berhasil

- **Hasilnya tetap PNG.** Gambarmu punya piksel transparan (umum pada tanda tangan dan logo), jadi tetap disimpan sebagai PNG dan hanya diperkecil ukuran pikselnya. Kalau formulirnya tidak butuh transparansi, ubah dulu dengan [PNG ke JPG](/convert-image).
- **Formulirnya menolak WebP.** WebP tetap WebP di sini. Ubah dengan [WebP ke JPG](/convert-image).
- **Foto HEIC dari iPhone** bisa langsung dimasukkan. Foto didekode di perangkatmu dan keluar sebagai JPG.
- **Kamu butuh batas lain.** Coba [50 KB](/compress-image) atau [20 KB](/compress-image-to-20kb) untuk batas yang lebih ketat. [150 KB](/compress-image) atau [200 KB](/compress-image) mempertahankan detail yang jauh lebih banyak.

Kamu bisa melepas beberapa file sekaligus. Masing-masing diproses terpisah dan kamu mendapat file ZIP. Data GPS dan kamera dihapus dari setiap file hasil.
