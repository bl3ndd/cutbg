---
title: "Gambar postingan LinkedIn 1200×627: pratinjau tautan, postingan foto, dan gambar buram"
updated: 2026-11-13
---

### Apa yang dihasilkan preset ini

Gambar berukuran tepat **1200 × 627 piksel** — bentuk landscape 1,91:1 yang dipakai LinkedIn untuk pratinjau tautan dan postingan tautan.

- **Isi (potong)** — bawaan. Gambarmu diskalakan untuk menutupi seluruh bingkai, dan kelebihannya dipangkas sama rata dari kedua sisi (atas dan bawah untuk kebanyakan foto).
- **Muat (tanpa potong)** — seluruh gambar diskalakan agar muat di dalam bingkai dan sisanya diberi padding: **putih** untuk hasil JPG, **transparan** untuk PNG dan WebP.
- **Format mengikuti file-mu:** JPG tetap JPG dengan kualitas 92%, PNG tetap PNG, HEIC dari iPhone menjadi JPG. Di Safari, WebP keluar sebagai JPG (atau PNG kalau ada transparansinya), karena Safari tidak bisa menyimpan WebP.
- **Metadata dihapus** (EXIF, GPS) dan nama file-nya seperti `slide-linkedin-post.jpg`.

### Ukuran LinkedIn mana yang sebenarnya kamu butuhkan?

LinkedIn punya aturan yang berbeda untuk jenis gambar yang berbeda. Berikut yang tertulis di halaman bantuannya (dicek November 2026):

| Penggunaan | Spesifikasi LinkedIn | Batas file |
|---|---|---|
| Pratinjau tautan (`og:image` di situs web kamu) | minimal 1200 × 627, rasio yang disarankan 1,91:1 | 5 MB |
| Gambar di postingan Company Page yang berisi URL | 1,91:1 (1200 × 627), lebar lebih dari 200 px | 3 MB, PNG atau JPEG |
| Foto yang diunggah ke postingan pribadi | minimal 552 × 276; lebar 1080 px disarankan; rasio dari 3:1 sampai 4:5 | 5 MB |
| Iklan bersponsor satu gambar | 1200 × 628 landscape, 1200 × 1200 persegi, 720 × 900 vertikal (4:5) | 5 MB, JPG/PNG/GIF |

Artinya dalam praktik:

- **Membagikan tautan, atau mengatur gambar pratinjau untuk situs atau blogmu sendiri?** 1200 × 627 adalah ukuran yang tepat — itu batas minimal `og:image` yang disebutkan LinkedIn. Preset ini dibuat untuk itu.
- **Mengunggah foto langsung ke postingan?** 1200 × 627 diperbolehkan (1,91:1 ada di dalam rentang 3:1–4:5), tapi itu bentuk paling pendek di feed. Gambar persegi dan portrait memakan tinggi layar lebih banyak, terutama di HP. Untuk gambar persegi atau portrait 4:5 selebar 1080 px, preset [1080 × 1080](/resize-image-instagram-post) dan [1080 × 1350](/resize-image) menghasilkan ukuran persis itu — namanya memang Instagram, tapi yang penting jumlah pikselnya.
- **Banner profil?** Itu bentuk yang berbeda: [Banner LinkedIn, 1584 × 396](/resize-image).

Gambar di luar rentang 3:1–4:5 akan diletakkan di tengah dan dipangkas oleh LinkedIn agar pas. Perlu dicatat juga, setelah diposting, foto tidak bisa diedit atau diubah ukurannya — betulkan gambarnya sebelum kamu memublikasikan.

### Pratinjau tautan vs gambar yang diunggah

Keduanya berperilaku berbeda, dan mencampuradukkannya adalah penyebab sebagian besar keluhan "gambarnya salah".

**Pratinjau tautan.** Saat kamu menempelkan URL, LinkedIn mengambil halamannya dan membaca tag Open Graph-nya. Gambarnya berasal dari `og:image` situs web tersebut, bukan dari komputermu. Untuk menggantinya, pemilik situs mengganti gambar itu (idealnya 1200 × 627, di bawah 5 MB) — lalu kamu memperbarui salinan milik LinkedIn dengan **Post Inspector**: masukkan URL-nya dan cek pratinjaunya. Pembaruan hanya berlaku untuk postingan baru; postingan yang sudah ada tetap memakai pratinjau lama. Kalau gambar yang benar tetap tidak muncul, menurut LinkedIn kemungkinan situs tersebut memblokir LinkedIn mengambil gambarnya, atau gambarnya ada di direktori yang dilindungi.

**Gambar yang diunggah.** Saat kamu melampirkan gambar, file itulah yang tampil, dengan ukuran dan bentuk seperti yang kamu unggah (dalam batas rasio LinkedIn). Preset ini bisa dipakai untuk kedua kasus, tapi hanya gambar yang diunggah yang sepenuhnya ada di kendalimu.

### Apa yang dipotong Isi dari gambarmu

1,91:1 itu lebar, jadi kebanyakan gambar kehilangan sebagian:

| Asli | Isi (potong) | Muat (tanpa potong) |
|---|---|---|
| Slide atau screenshot 1920 × 1080 (16:9) | sekitar 7% tinggi dipangkas | 1115 × 627, bilah sekitar 43 px di tiap sisi |
| Foto HP 4032 × 3024 (4:3) | 30% tinggi dipangkas | 836 × 627, bilah 182 px di tiap sisi |
| Foto portrait 3024 × 4032 | 61% tinggi dipangkas | 470 × 627, bilah 365 px di tiap sisi |
| Persegi 1080 × 1080 | 48% tinggi dipangkas | 627 × 627, bilah 287 px di tiap sisi |

Untuk slide dan screenshot 16:9, Isi hampir tidak memotong apa-apa. Untuk foto portrait, Isi hanya menyisakan satu pita dari bagian tengah, dan Muat meninggalkan bilah yang lebar. Lebih baik: pangkas dulu bagian yang kamu mau di [Crop Foto](/crop-image) (16:9 adalah rasio preset terdekat di sana; Isi akan memangkas sisa kecilnya), atau posting fotonya sebagai portrait saja.

Bilah dari Muat berwarna putih di JPG. Di kartu feed yang putih, itu terlihat disengaja; di mode gelap tidak. Kalau itu mengganggumu, mulai dari PNG — bilahnya tetap transparan — atau pangkas saja.

### Kenapa gambar di LinkedIn terlihat buram

- **Sumbernya terlalu kecil.** Halaman bantuan LinkedIn sendiri menyebutkan foto kecil beresolusi rendah bisa tampil dengan kualitas rendah. Preset ini akan memperbesar gambar kecil ke 1200 × 627, tapi memperbesar hanya meregangkan piksel — tidak bisa menambah detail. Mulailah dari gambar dengan lebar minimal 1200 px.
- **Teks kecil.** Slide dan infografis dengan teks mungil jadi tidak terbaca di HP, tempat gambar ditampilkan jauh lebih kecil dari 1200 px. Kurangi kata, perbesar huruf.
- **Disimpan berulang kali.** Screenshot dari screenshot, atau JPG yang disimpan ulang oleh beberapa aplikasi, menumpuk artefak kompresi. Ekspor slide atau desain aslinya langsung ke PNG atau JPG, lalu ubah ukurannya sekali saja.
- **Bentuknya salah.** Kalau gambar tidak cocok dengan bentuk tempatnya ditampilkan, LinkedIn akan memangkas atau menskalakannya lagi. Mengunggah dengan ukuran yang persis menghindari pengubahan ukuran kedua kalinya.

JPG 1200 × 627 dengan kualitas 92% jauh di bawah semua batas di tabel atas. PNG dengan ukuran itu juga tidak mungkin melebihi 5 MB (tanpa kompresi, 1200 × 627 RGBA sekitar 3 MB), meski foto yang penuh noise dan disimpan sebagai PNG bisa mendekati batas 3 MB untuk Page — pakai JPG untuk foto. Kalau perlu lebih kecil lagi, [Kompres Gambar](/compress-image) mengurangi ukuran file tanpa mengubah dimensinya.

Gambar diproses di browser kamu dan tidak pernah diunggah.
