---
title: remove.bg vs cutbg, dan apa yang berubah pada 1 Desember 2026
updated: 2026-11-25
---

### <span class="rbg-open">remove.bg akan tutup sebagai situs mandiri</span><span class="rbg-closed">remove.bg sudah tutup sebagai situs mandiri sejak 1 Desember 2026</span>

Ini lebih penting daripada perbandingan fitur apa pun. FAQ resmi remove.bg menyebutkan bahwa mulai **1 Desember 2026, pukul 09.00 CET**, situs mandirinya "will no longer be available" (tidak akan tersedia lagi). Berikut yang terjadi pada setiap bagiannya menurut FAQ tersebut:

| Yang kamu pakai | Apa yang terjadi |
|---|---|
| Situs web dan akunmu | Hilang setelah batas waktu. Ekspor invoice dan laporan pemakaian kreditmu sebelum itu |
| Kredit pay-as-you-go | Kredit yang belum terpakai hangus pada 1 Desember |
| Langganan bulanan atau tahunan | Tetap berjalan sampai batas waktu, lalu berakhir. Paket tahunan mendapat refund pro-rata |
| API self-service | Berhenti menerima request. API pindah ke Leonardo.Ai, yang juga dimiliki Canva |
| Plugin Photoshop, aplikasi desktop, integrasi lain | Dihentikan |
| Kontrak API Enterprise | Tidak terpengaruh |

remove.bg mengarahkan pengguna situsnya ke Background Remover milik Canva. Sebelum pindah, perlu kamu tahu bahwa pusat bantuan Canva mencantumkan Background Remover sebagai fitur paket berbayar, bukan bagian dari Canva Free, dan menyebutkan batas 9 MB per foto, dengan hasil di atas 10 megapiksel diperkecil ke 10 MP. Jadi "pakai Canva saja" biasanya berarti "bayar Canva Pro".

(Fakta dicek di remove.bg/faq dan pusat bantuan remove.bg pada 13 November 2026.)

### Kapan remove.bg (atau penggantinya) jadi pilihan yang lebih baik

Jujurlah soal kebutuhanmu:

- **Kamu butuh lebih dari 16 megapiksel.** Hasil remove.bg berbayar bisa sampai 50 MP (sekitar 5774 × 8660). cutbg memperkecil apa pun yang lebih dari 4096 px di sisi panjang atau 16 MP sebelum memotongnya. Untuk baliho atau cetakan besar, itu batasan yang nyata.
- **Kamu memproses ratusan gambar secara otomatis.** API server di dalam skrip atau backend toko adalah alat yang tepat. cutbg mengerjakan satu gambar dalam satu waktu, secara manual, di tab browser. Setelah 1 Desember, API itu ada di Leonardo.Ai.
- **Kamu ingin hasil potongannya langsung masuk ke desain.** Kalau langkah berikutnya memang poster atau postingan media sosial di Canva, menghapus latar di sana menghemat satu kali unduh dan satu kali unggah.

### Resolusi, dalam angka sebenarnya

| | Gratis | Berbayar |
|---|---|---|
| Situs remove.bg | 0,25 MP (sekitar 625 × 400) | Sampai 50 MP, input 22 MB |
| cutbg | Sampai 16 MP dan 4096 px di sisi panjang | Tidak ada paket berbayar |

Foto ponsel 12 MP yang umum (4032 × 3024) berada di bawah kedua batas itu, jadi foto itu kembali dari cutbg dalam ukuran penuh. Foto 48 MP kembali dalam ukuran sekitar 4096 × 3072. Di paket gratis remove.bg, foto yang sama kembali dalam ukuran sekitar 577 × 433 piksel, cukup untuk thumbnail dan tidak lebih dari itu.

### Perbedaan cara memotongnya

- **Tempat prosesnya berjalan.** remove.bg mengunggah foto lalu mengirim balik hasilnya. cutbg menjalankan model segmentasi IS-Net di browser-mu. Saat pertama kali, browser mengunduh sekitar 56 MB file model. Setelah itu browser menyimpannya di cache, jadi proses berikutnya dimulai lebih cepat.
- **Kecepatan.** Server remove.bg cepat dan tidak peduli seberapa tua ponselmu. cutbg butuh beberapa detik di laptop dan lebih lama di ponsel lama, dan foto yang sangat besar bisa kehabisan memori di browser ponsel.
- **Hasil.** cutbg selalu memberimu PNG bernama `yourphoto-nobg.png`, dengan latar transparan, putih, hitam, atau warna pilihanmu. Tidak ada opsi untuk menaruh foto di belakang objek atau menambahkan bayangan.
- **Objek yang sulit.** Kaca, asap, bulu halus dengan latar ramai, dan foto rombongan sulit untuk model otomatis mana pun. Kalau hasilnya mengecewakan, coba potong dulu lebih rapat di sekitar objek dengan [Crop Foto](/crop-image), lalu jalankan lagi.

### Mana yang cocok untuk tugas apa

| Tugas | Pilihan yang lebih baik |
|---|---|
| Satu foto produk untuk listing marketplace | cutbg, latar putih |
| Foto profil atau avatar | cutbg, lalu [Potong Lingkaran](/circle-crop) |
| Foto kartu identitas, anak, atau ruang pribadi | cutbg, karena tidak ada yang diunggah |
| Foto studio 50 MP untuk cetak besar | remove.bg berbayar sampai 1 Desember, lalu Canva Pro atau editor desktop |
| 500 gambar katalog setiap minggu | API (Leonardo.Ai setelah peralihan) |
| Hapus latar sebagai satu langkah dalam desain Canva | Canva |

### Pindah dari remove.bg

- **Habiskan dulu kreditmu.** Kredit pay-as-you-go hangus pada 1 Desember dan tidak di-refund. Pakai untuk pekerjaan besar atau bervolume tinggi yang tidak bisa dikerjakan cutbg.
- **Unduh riwayatmu.** Invoice dan laporan pemakaian kredit tidak bisa diunduh setelah batas waktu.
- **Kebiasaan batch.** cutbg sengaja menangani satu gambar dalam satu waktu, karena modelnya berat dan ponsel bisa kehabisan memori. Untuk beberapa lusin foto, itu tidak masalah. Untuk lebih banyak lagi, jawaban jujurnya adalah API.
- **Ukuran file setelah dipotong.** PNG transparan itu besar. Kalau kamu memilih latar polos, ubah dengan [PNG ke JPG](/convert-image) dan perkecil dengan [Kompres Gambar](/compress-image) untuk formulir unggah.

### Perbedaan privasinya, secara konkret

Kebijakan privasi remove.bg menyebutkan bahwa gambar yang diunggah diproses dan dikembalikan, dan perusahaan akan "delete them shortly after" (menghapusnya tidak lama setelahnya). Tidak ada waktu pastinya. Kebijakan yang sama mengizinkan mereka menganalisis aktivitas akun dan unggahan untuk melatih model mereka. Dialog masukannya juga menanyakan apakah kamu mau menyumbangkan gambar untuk meningkatkan AI-nya. Sifatnya opt-in, tapi artinya gambar memang disimpan kalau penggunanya setuju.

Di cutbg tidak ada tahap unggah yang perlu diatur kebijakannya. Foto didekode dan dipotong di tab browser, dan hasilnya dibuat di perangkatmu. Kamu bisa mengeceknya sendiri: setelah model selesai dimuat, nyalakan mode pesawat lalu proses gambar lain.
