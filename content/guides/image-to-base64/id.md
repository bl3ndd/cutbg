---
title: Gambar ke data URI Base64, lengkap dengan biaya ukuran sebenarnya dan cuplikan siap tempel
updated: 2026-11-13
---

### Apa yang kamu dapatkan

Lepas sebuah gambar dan kotaknya akan terisi **data URI** yang lengkap, siap ditempel:

```
data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...
```

Isinya terdiri dari tiga bagian:

- `data:` memberi tahu browser bahwa gambarnya disematkan langsung, bukan dari sebuah URL.
- `image/png` adalah tipe MIME file, diambil dari file itu sendiri: `image/jpeg`, `image/webp`, `image/svg+xml`, `image/gif`, dan seterusnya.
- `;base64,` diikuti byte file yang dienkode sebagai teks.

File tidak dikompres ulang, tidak diubah ukurannya, dan tidak dibersihkan. Base64-nya adalah salinan persis dari byte yang kamu lepas, jadi metadata apa pun di dalamnya, termasuk GPS, tetap ada di dalam string. Kalau itu penting, proses dulu gambarnya lewat [Hapus Metadata Foto](/remove-metadata).

Ada satu pengecualian. Foto **HEIC** dari iPhone diubah dulu ke JPG di Chrome, Firefox, dan Edge, jadi kamu mendapat `data:image/jpeg`. Safari membaca HEIC secara native dan mengenkodenya apa adanya, menghasilkan `data:image/heic`, yang hanya bisa ditampilkan Safari. Ubah dulu dengan [Konverter HEIC ke JPG](/heic-to-jpg) kalau string-nya akan dipakai di tempat lain.

Ukuran yang tampil di atas kotak (`Base64 · 12.4 KB`) adalah panjang seluruh string, termasuk prefiksnya, dalam kilobyte teks.

### Butuh Base64 mentahnya saja?

Banyak API dan field JSON hanya meminta bagian yang dienkode, tanpa prefiks `data:...;base64,`. Hapus semuanya sampai dan termasuk koma pertama. Di JavaScript: `uri.split(',')[1]`.

### Seberapa besar bertambahnya

Base64 mengubah setiap 3 byte menjadi 4 karakter, jadi teksnya **33% lebih besar** dari file, ditambah beberapa lusin karakter prefiks. Kami mengeceknya dengan file sungguhan:

| File | Asli | Teks Base64 | Base64 setelah gzip |
|---|---|---|---|
| Foto, JPG | 49,0 KB | 65,4 KB (+33%) | 48,4 KB |
| Foto yang sama, PNG | 190,8 KB | 254,3 KB (+33%) | 191,4 KB |
| Logo, SVG | 403 byte | 540 byte (+34%) | 333 byte |

Kolom terakhir yang mengejutkan. Kalau server-mu mengompres HTML dan CSS dengan gzip atau Brotli, seperti kebanyakan server, tambahan 33% itu sebagian besar hilang saat dikirim untuk JPG dan PNG. Base64 hanya punya 64 simbol, dan kompresor memeras kembali pemborosan itu.

Jadi ukuran transfer bukan biaya utamanya. Biaya utamanya adalah ini:

- **Tidak ada cache terpisah.** File gambar diunduh sekali lalu disimpan di cache. Gambar inline diunduh lagi bersama setiap salinan HTML atau CSS yang memuatnya, dan kalau ikon yang sama muncul di 50 halaman, ikon itu ada di semua 50 halaman.
- **Menghambat halaman.** Stylesheet harus selesai diunduh sebelum halaman dirender, jadi latar belakang 200 KB yang disematkan di CSS menunda semuanya, bukan hanya gambarnya.
- **Lebih sulit dirawat.** Kamu tidak bisa mengganti gambar tanpa mengedit kode, dan diff jadi penuh teks yang tidak bisa dibaca.

### Kapan menyematkan gambar masuk akal

- **Ikon kecil dan sprite UI** di bawah beberapa KB, dipakai di satu halaman atau satu komponen. Menghemat satu request lebih berharga daripada byte-nya.
- **Satu file HTML mandiri** yang harus bisa berjalan offline atau dikirim sebagai satu lampiran: laporan, demo, mockup.
- **Placeholder.** Pratinjau buram mungil yang tampil selama gambar aslinya dimuat.
- **Fixture tes dan contoh kode**, saat file eksternal malah merepotkan.
- **Payload JSON atau API** yang hanya menerima gambar sebagai teks.

### Kapan sebaiknya tidak

- **Foto dan apa pun yang lebih dari kira-kira 10 sampai 20 KB.** Sajikan sebagai file, dengan `loading="lazy"` dan cache yang benar.
- **Gambar yang dipakai di banyak halaman.** Cache lebih unggul.
- **Newsletter email, tanpa dites dulu.** Dukungan gambar data URI di aplikasi email sangat beragam, dan tes kompatibilitas yang paling sering dikutip (caniemail.com) berasal dari tahun 2020. Gambar yang di-hosting atau lampiran CID adalah pilihan yang lazim. Kalau kamu tetap menyematkannya, cek hasilnya di Gmail, Outlook, dan Apple Mail sebelum mengirim.
- **Gambar untuk dibagikan di media sosial** (`og:image`). Media sosial butuh URL sungguhan untuk mengambilnya.

### Cuplikan siap tempel

**HTML:**

```html
<img src="data:image/png;base64,iVBORw0KGgo..." width="24" height="24" alt="Settings">
```

Selalu atur `width` dan `height`. Browser tidak bisa tahu ukurannya sebelum mendekode, dan halaman akan melompat saat ukurannya diketahui.

**Latar belakang CSS:**

```css
.icon-search {
  background: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0i...") no-repeat center / 16px 16px;
}
```

**Favicon tanpa file:**

```html
<link rel="icon" href="data:image/png;base64,iVBORw0KGgo...">
```

Untuk situs sungguhan, satu set file ikon yang lengkap lebih baik. [Pembuat Favicon](/favicon-generator) bisa membuatkannya.

**Markdown:** `![logo](data:image/png;base64,...)`. Sebagian renderer menampilkannya dan sebagian lain membuangnya demi keamanan, jadi cek pratinjaunya di tempat yang benar-benar akan dibaca.

### SVG: lewati Base64 kalau bisa

SVG sudah berupa teks, jadi mengenkodenya ke Base64 hanya membuatnya lebih besar. Sebagai gantinya, lakukan percent-encode pada beberapa karakter yang merusak URL:

```css
background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E...%3C/svg%3E");
```

Ganti tanda kutip ganda di dalam SVG dengan kutip tunggal, lalu enkode `<`, `>`, `#`, dan `%`. Dengan cara ini, logo 403 byte kami jadi 465 karakter, dibanding 540 sebagai Base64. Setelah gzip ukurannya 238 byte, dibanding 333. Alat ini hanya menghasilkan Base64, jadi lakukan langkah itu secara manual atau dengan build tool.

### Kecilkan gambarnya dulu

Karena string-nya ikut membesar bersama file, kecilkan gambar sebelum dienkode. Ubah ukurannya ke ukuran tampil yang pas dengan [Ubah Ukuran Gambar](/resize-image), lalu proses lewat [Kompres Gambar](/compress-image). Ikon 512 px yang ditampilkan di 24 px membawa sekitar 450 kali lebih banyak piksel daripada yang akan dilihat siapa pun.
