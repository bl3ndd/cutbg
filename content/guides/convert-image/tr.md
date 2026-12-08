---
title: "JPG, PNG, WebP veya AVIF: hangi resim formatı seçilmeli"
updated: 2026-10-07
---

### Hangi format ne için

- **JPG** — her yerde paylaşılacak, basılacak veya yüklenecek fotoğraflar. Küçük dosyalar, her yerde açılır, şeffaflık yok.
- **PNG** — ekran görüntüleri, logolar, yazı içeren grafikler, şeffaf arka planlı her şey. Kayıpsızdır, bu yüzden fotoğraflarda büyük olur.
- **WebP** — web siteleri için görseller. Benzer kalitede JPG'den belirgin biçimde küçüktür ve şeffaflığı destekler. Tüm güncel tarayıcılar gösterir, ancak bazı eski programlar ve yükleme formları hâlâ kabul etmez.
- **AVIF** — daha da küçüktür, ama kodlama desteği sınırlıdır ve birçok uygulama henüz açamaz.
- **GIF** — basit animasyonlar için eski format, 256 renkle sınırlı.

| Format | Şeffaflık | Fotoğrafta boyut | Açıldığı yer | Uygun olduğu iş |
|---|---|---|---|---|
| JPG | Yok | Küçük | Her yer | Fotoğraflar |
| PNG | Var | Büyük (kayıpsız) | Her yer | Grafik, ekran görüntüsü, logo |
| WebP | Var | JPG'den küçük | Modern tarayıcılar, çoğu uygulama | Web siteleri |
| AVIF | Var | En küçük | Modern tarayıcılar, daha az uygulama | Destekleyen web siteleri |
| GIF | Sadece açık/kapalı | Büyük, 256 renk | Her yer | Basit animasyon |

### Bu dönüştürücü neler üretebilir

JPG, PNG, WebP ve AVIF'e dönüştürebilirsiniz. Kodlamayı tarayıcınız yapar, bu yüzden seçenekler ona bağlıdır:

- **JPG ve PNG** her tarayıcıda çalışır.
- **WebP** Chrome, Edge ve Firefox'ta çalışır. Bazı tarayıcılarda, özellikle Safari'de, tarayıcı WebP yazamadığı için seçenek gri görünür.
- **AVIF**'i çoğu tarayıcı gösterebilir ama oluşturamaz; bu yüzden seçenek genelde devre dışıdır ve desteklenmiyor olarak işaretlidir. Dönüştürücü size asla `.avif` olarak yeniden adlandırılmış bir PNG vermez; tarayıcı gerçek formatı üretemiyorsa bunu söyler.

Girdi olarak tarayıcınızın açabildiği her şey olur: JPG, PNG, WebP, GIF, BMP, SVG, ICO ve AVIF. Hareketli GIF ilk karesiyle dönüştürülür. SVG, uzun kenarı 2048 px olacak şekilde işlenir. iPhone'un HEIC fotoğrafları için özel [HEIC'ten JPG'ye](/heic-to-jpg) dönüştürücüyü kullanın.

### Şeffaflık

JPG şeffaflık taşımaz. PNG bir logoyu veya dekupe edilmiş bir görseli JPG'ye çevirdiğinizde şeffaf alanlar **beyaz** olur (bazı dönüştürücülerdeki gibi siyah değil). PNG, WebP ve AVIF şeffaflığı olduğu gibi korur.

Önce şeffaf bir arka plana ihtiyacınız varsa, [Arka plan kaldırma](/remove-background) ile oluşturup PNG veya WebP olarak kaydedin.

### Kalite ve tekrarlanan dönüştürmeler

JPG, WebP ve AVIF kayıplı formatlardır; dönüştürücü bunları %92 kaliteyle kaydeder, böylece fotoğraflar göze temiz görünür. Her kayıplı kayıt biraz daha bilgi atar; bu yüzden kopyanın kopyasından değil, elinizdeki en iyi orijinalden dönüştürün.

JPG'yi PNG'ye çevirmek kaybolan kaliteyi geri getirmez, yalnızca dosyayı birkaç kat büyütür. Bunu sadece bir program veya form özellikle PNG istediğinde yapın. Tersi yönde, PNG olarak kaydedilmiş bir fotoğraf JPG veya WebP'de genellikle çok küçülür.

Burada kalite kaydırıcısı yok. Dosyanın bir sınıra sığması gerekiyorsa önce dönüştürün, sonra [Resim sıkıştırma](/compress-image) aracını kullanın.

### Toplu dönüştürme

Birden çok dosyayı aynı anda seçin: hepsi aynı formata dönüştürülür ve tek bir ZIP olarak indirilir. Aynı adlı dosyalar birbirinin üzerine yazılmaz, adlarına numara eklenir. Hedef formatı değiştirmek tüm grubu yeniden işler.

### Bilinmesi gereken sınırlar

- Yaklaşık 16,7 megapikselden büyük görseller bu boyuta küçültülür (iPhone'daki Safari'nin canvas sınırı, her cihazda uygulanır); bu olduğunda bir not gösterilir.
- Kamera, tarih, GPS gibi EXIF meta verileri aktarılmaz. Dönüştürmeden bilerek silmek için [Meta verileri kaldır](/remove-metadata) aracını kullanın.
- Her şey tarayıcınızda olur; dosyalar asla yüklenmez.

Belirli bir çift için doğrudan sayfalar daha hızlıdır: [PNG'den JPG'ye](/convert-image), [JPG'den PNG'ye](/convert-image), [WebP'den JPG'ye](/convert-image), [JPG'den WebP'ye](/convert-image), [AVIF'ten JPG'ye](/convert-image).
