---
title: "Ambil warna dari gambar: HEX, RGB, dan kenapa nilainya bisa beda"
updated: 2026-11-13
---

### Apa persisnya yang dilakukan pemilih warna ini

Lepas foto, screenshot, atau logo lalu klik di atasnya. Alat ini membaca **satu piksel** — piksel di bawah klikmu — dan menampilkannya sebagai HEX (`#1e88e5`) dan RGB (`rgb(30, 136, 229)`). **Salin** menaruh kode HEX ke clipboard. Begitu gambar dimuat, piksel di tengah langsung diambil supaya kamu segera melihat nilainya.

Setiap warna baru masuk ke deretan swatch **Terbaru**, maksimal delapan. Mengklik sebuah swatch memunculkan lagi HEX dan RGB-nya, jadi kamu bisa mengambil warna tombol, garis tepinya, dan latar halaman, lalu kembali ke mana pun yang kamu butuhkan.

Yang tidak dilakukannya, supaya kamu tidak repot mencarinya:

- **Tidak ada perataan.** Selalu satu piksel, bukan rata-rata 3×3 atau 5×5.
- **Tidak ada keluaran HSL, CMYK, atau Pantone** — hanya HEX dan RGB.
- **Tidak bisa mengambil warna di luar gambar.** Alat ini hanya melihat file yang kamu lepas, bukan bagian lain dari layarmu.

Solusi untuk masing-masing ada di bawah. Satu detail lagi: gambar di atas sekitar 16,7 megapiksel (misalnya foto HP 48 MP) diperkecil saat dimuat, dan ada catatan yang memberitahukannya. Pada gambar seperti itu, setiap piksel yang kamu klik sudah merupakan campuran dari beberapa piksel asli.

### Satu piksel vs sampel rata-rata

Satu piksel sangat tepat untuk grafis datar: logo, screenshot UI, ilustrasi. Di foto, hasilnya bisa menyesatkan, karena piksel yang bersebelahan bisa berbeda akibat noise sensor, tekstur, dan kompresi JPEG. Dua klik yang berjarak beberapa piksel di dinding polos sering menghasilkan kode HEX yang berbeda beberapa angka di setiap kanal.

Kalau kamu ingin warna khas suatu area, bukan satu piksel:

1. Klik tiga atau empat titik di area itu dan bandingkan swatch-nya; pilih yang berada di tengah rentang.
2. Atau kecilkan gambarnya dulu dengan [Ubah Ukuran Gambar](/resize-image) — memperkecil gambar mencampur piksel yang bersebelahan, jadi setiap piksel di salinan kecil pada dasarnya adalah rata-rata dari satu blok di gambar asli. Lalu ambil warna dari salinan kecil itu.

Hindari tepi. Teks dan bentuk memakai antialiasing: piksel di sepanjang tepi adalah campuran warna depan dan latar, jadi mengklik pinggiran huruf menghasilkan warna peralihan yang tidak ada di mana pun dalam desainnya.

### HEX, RGB, dan HSL

Ketiganya mendeskripsikan warna sRGB yang sama; hanya cara penulisannya yang berbeda.

| Format | Contoh | Dipakai di |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, panduan brand, pengaturan tema |
| RGB | `rgb(30, 136, 229)` | CSS, dialog warna Office, slider di alat desain |
| HSL | `hsl(208, 79%, 51%)` | CSS; praktis untuk membuat varian yang lebih terang/gelap |

Pemilih ini memberikan HEX dan RGB. Untuk mendapatkan HSL, tempel HEX-nya ke kolom warna di Figma, Photoshop, atau DevTools browser, lalu ganti formatnya di sana. HSL layak dipakai kalau kamu butuh gradasi warna brand: pertahankan hue dan saturasinya, ubah lightness-nya saja.

### Kenapa warna yang diambil bisa berbeda dari yang kamu lihat

**Profil warna.** Gambar digambar ke canvas dalam ruang warna sRGB, bawaan browser sekaligus ruang warna tempat kode HEX CSS berada. Kalau file membawa profil lain, browser mengonversi setiap piksel ke sRGB sebelum alat ini membacanya. Foto iPhone ditandai **Display P3**, dan screenshot Mac membawa profil layar tempat screenshot itu diambil (Display P3 di MacBook terbaru, atau profil monitor eksternalmu sendiri).

Kami mengeceknya di Chrome: PNG yang diisi nilai `200, 60, 60` dan ditandai Display P3 terbaca sebagai `#d92a34` (`217, 42, 52`), bukan `#c83c3c`. Nilai yang sama di file tanpa tanda profil terbaca sebagai `#c83c3c`. Itu benar: `#d92a34` adalah kode sRGB untuk tampilan sebenarnya dari warna P3 tersebut. Tapi artinya HEX-nya tidak akan cocok dengan angka mentah di dalam file, atau dengan yang ditampilkan aplikasi yang paham P3 seperti Photoshop saat bekerja dalam P3.

**Warna di luar sRGB terpotong.** Display P3 memuat merah dan hijau yang lebih pekat daripada yang bisa dideskripsikan sRGB. Di uji yang sama, merah P3 murni dan merah sRGB murni sama-sama keluar sebagai `#ff0000`, meskipun yang P3 jelas terlihat lebih intens di layar P3. Kalau warna cerah di foto terlihat lebih kuat daripada swatch-nya, itulah sebabnya — tidak ada kode HEX sRGB yang bisa menirunya.

**Piksel transparan.** Piksel yang sepenuhnya transparan terbaca sebagai `#000000`. Piksel semi-transparan memberikan warnanya sendiri tanpa latar yang akan ada di belakangnya — biru yang 50% transparan terbaca sebagai biru itu, bukan campuran yang lebih terang yang kamu lihat di halaman putih. Ambil warna dari bagian logo yang terlihat dan solid.

### Menyalin warna dari situs web, aplikasi, atau game

Ambil screenshot (Windows: **Win + Shift + S**; Mac: **Cmd + Shift + 4**; iPhone: tombol samping + volume atas; kebanyakan HP Android: power + volume bawah) lalu lepas di sini.

- Night Shift, Night Light, dan True Tone mewarnai apa yang kamu *lihat*, jadi swatch bisa terlihat aneh di samping aslinya di layar. Bandingkan warna dengan fitur-fitur itu dimatikan.
- Mode gelap sebuah situs adalah set warna yang sama sekali berbeda — ambil screenshot tema yang benar-benar kamu inginkan.
- Di game, ambil warna dari elemen UI yang datar (bar nyawa, panel menu), bukan dari adegan 3D: pencahayaan, kabut, dan post-processing mengubah warna dari frame ke frame.
- Untuk situs web, nilai sebenarnya ada di CSS. Klik kanan elemennya → **Inspect** dan baca `color` atau `background-color` di sana — nilainya persis, sedangkan screenshot hanyalah hasil render-nya.

### Mengambil warna di luar gambar

Chrome dan Edge di desktop (versi 95+) mendukung **EyeDropper API**, yang memungkinkan halaman web mengambil piksel mana pun di layarmu. Firefox, Safari, dan browser di HP tidak mendukungnya, dan alat ini tidak memakainya. Sebagai gantinya kamu bisa memakai:

- **DevTools Chrome/Edge:** buka swatch warna mana pun di panel Styles dan pakai ikon eyedropper.
- **Windows:** PowerToys **Color Picker**, pintasan bawaan **Win + Shift + C**. Secara bawaan menyalin HEX dan menyimpan riwayat 20 warna.
- **Mac:** **Digital Color Meter** (Applications → Utilities). Atur menu pop-up ke sRGB supaya nilainya cocok dengan CSS, lalu salin dengan **Shift + Cmd + C**.

### Mengecek kontras untuk aksesibilitas

Kalau kamu memilih warna teks dan latarnya, cek pasangan itu terhadap WCAG sebelum dipakai:

| Level | Teks normal | Teks besar (18 pt+, atau 14 pt+ tebal) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Ikon, garis tepi kolom input, dan bagian UI lainnya butuh 3:1 terhadap apa yang ada di sebelahnya. Ambang batasnya tidak dibulatkan, jadi 4,49:1 gagal AA. Ambil kedua warnanya di sini, tempel dua kode HEX itu ke pengecek kontras, dan kalau rasionya kurang, gelapkan teks dengan menurunkan lightness HSL beberapa poin. Ambil warna teks dari tengah goresan huruf, bukan tepinya, atau antialiasing akan membuat kontrasnya terlihat lebih rendah dari sebenarnya.

### Alat terkait

- Potong objeknya, lalu ambil warnanya tanpa latar: [Hapus Latar Belakang Gambar](/remove-background).
- Pisahkan detail kecil supaya lebih mudah diklik: [Crop Foto](/crop-image).
- Pakai warna yang diambil sebagai latar ikon Apple touch di [Pembuat Favicon](/favicon-generator).
