---
title: Cara memisahkan PDF per halaman atau rentang
updated: 2026-10-07
---

### Dua cara memisahkan PDF

Setelah Anda menaruh PDF di kotak atas, alat ini menampilkan jumlah halamannya dan menawarkan dua mode:

- **Setiap halaman terpisah** — setiap halaman menjadi PDF satu halaman. Semuanya Anda terima dalam satu ZIP, dengan nama sesuai file asli: `laporan-page-1.pdf`, `laporan-page-2.pdf`, dan seterusnya.
- **Ambil halaman** — Anda mengetik halaman yang diinginkan, lalu halaman itu disalin ke **satu PDF baru**.

Semuanya berjalan di browser. File dibaca di perangkat Anda dan tidak pernah diunggah — penting kalau PDF-nya berupa kontrak, rekening koran, atau hasil lab.

### Menulis rentang halaman

Kolom ini menerima nomor halaman dan rentang yang dipisah koma. Spasi tidak berpengaruh.

| Anda ketik | Hasilnya |
|---|---|
| `3` | Hanya halaman 3 |
| `1-5` | Halaman 1 sampai 5 |
| `1-3,7` | Halaman 1, 2, 3, dan 7 |
| `2,4,6,8` | Hanya empat halaman itu |
| `10-12, 15-20` | Dua blok dalam satu file |

Beberapa aturan agar tidak perlu mengulang:

- Halaman dihitung mulai **1**, seperti di kotak halaman pembaca PDF Anda — bukan nomor yang tercetak di bagian bawah dokumen, yang bisa mulai lebih belakang (sampul, daftar isi).
- Halaman selalu keluar **sesuai urutan aslinya**. Mengetik `5,1` menghasilkan halaman 1 lalu 5. Menulis halaman yang sama dua kali tidak membuatnya ganda.
- Nomor yang melebihi halaman terakhir memunculkan pesan galat yang jelas beserta rentang yang valid, bukan file rusak.

### Mode mana untuk keperluan apa

- **Mengirim bagian yang diperlukan saja.** Ambil `4-6` dari kontrak 40 halaman dan lampirkan file kecil, bukan seluruh dokumen.
- **Formulir yang meminta satu dokumen per file.** Pendaftaran CPNS, beasiswa, atau lamaran kerja sering meminta KTP, ijazah, dan transkrip diunggah terpisah. Jika semuanya dipindai jadi satu PDF, gunakan *Setiap halaman terpisah* lalu pilih file dari ZIP.
- **Mencetak sebagian dokumen.** Rentang yang diambil menjadi file yang bisa dikirim ke tempat fotokopi atau rekan kerja tanpa perlu menjelaskan "cetak halaman 12–18 saja".
- **Agar di bawah batas lampiran email.** Pisahkan menjadi dua rentang (`1-50` dan `51-100`) dan kirim terpisah. Jika halamannya hasil pindaian yang berat, [Kompres PDF](/compress-pdf) mungkin sudah cukup.

### Apa yang tetap ada di file hasil pemisahan

Halaman disalin apa adanya: teks tetap bisa diseleksi, gambar mempertahankan resolusinya, ukuran dan orientasi halaman tidak berubah. Tautan ke halaman lain, bookmark, dan kolom formulir yang bergantung pada sisa dokumen bisa hilang, karena halaman yang dituju sudah tidak ada di file itu.

### PDF yang dilindungi kata sandi

Jika PDF terenkripsi, alat ini langsung memberi tahu alih-alih menghasilkan halaman kosong. Buka file di pembaca PDF dengan kata sandinya, pilih **Cetak → Simpan sebagai PDF** (atau "Microsoft Print to PDF" di Windows) untuk membuat salinan tanpa proteksi, lalu pisahkan salinan itu.

### Di HP

Alat ini berjalan di browser HP. Di iPhone, ZIP berisi halaman-halaman masuk ke aplikasi File (Unduhan) — ketuk untuk mengekstraknya. Di Android masuk ke folder Download, dan kebanyakan pengelola file bisa langsung membuka ZIP. Untuk satu atau dua halaman, *Ambil halaman* lebih praktis di HP karena hasilnya satu PDF, bukan ZIP.

### Alat PDF lainnya

- Menyatukan kembali halaman atau menggabungkan beberapa file: [Gabung PDF](/merge-pdf).
- Membuang beberapa halaman dan menyimpan sisanya dalam satu file: [Hapus halaman PDF](/delete-pdf-pages).
- Meluruskan pindaian yang miring sebelum dipisah: [Putar PDF](/rotate-pdf).
- Butuh halaman sebagai gambar? [PDF ke JPG](/pdf-to-jpg).
