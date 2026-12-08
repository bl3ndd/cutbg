---
title: Görsel sıkıştırma nasıl çalışır, ne kadar küçülür?
updated: 2026-10-07
---

### İki sıkıştırma yolu

Araçta iki mod var ve her biri farklı bir iş için:

- **Kalite**: Bir kalite seviyesi seçersiniz (varsayılan %70) ve her görsel bu ayarla yeniden kodlanır. Belirli bir sayıya ihtiyacınız yoksa, site, sohbet ya da arşiv için daha hafif dosya istiyorsanız idealdir.
- **Hedef boyut**: KB cinsinden bir sınır yazarsınız, araç bu sınırın altına sığan en yüksek kaliteyi bulur. Bir form, portal veya e-posta kesin bir üst sınır koyuyorsa bunu kullanın.

İki mod da toplu işlem kabul eder. Birden çok dosyada önce/sonra boyut listesini görür, hepsini tek bir ZIP olarak indirirsiniz.

### Her format ne olur?

| Yüklediğiniz | Kalite modu | Hedef boyut modu |
|---|---|---|
| JPG | JPG kalır | JPG kalır |
| WebP | WebP kalır (tarayıcınız kodlayabiliyorsa) | WebP kalır (aynı koşul) |
| Şeffaf PNG | PNG kalır | PNG kalır; yalnızca piksel boyutu küçülebilir |
| Şeffaflığı olmayan PNG | PNG kalır | JPG'ye dönüşür, fotoğraflarda çok daha küçüktür |
| Tarayıcının açabildiği diğer formatlar | JPG olur | JPG olur (şeffafsa PNG) |

PNG kayıpsızdır; kalite kaydırıcısı ona pek etki etmez. Bu yüzden kalite modunda neredeyse hiç küçülmeyen bir PNG, hedef boyut modunda çoğu zaman ciddi biçimde küçülür: şeffaf pikseli yoksa JPG olarak kaydedilir. Şeffaflığı korumak ama dosyayı küçültmek istiyorsanız [PNG'den WebP'ye](/convert-image) dönüştürmek genellikle daha iyi bir yoldur.

### Hedef boyuta nasıl ulaşılır?

Boyutlar ondalık kilobayt olarak sayılır: 200 KB hedef, 200.000 bayt demektir. Böylece site 1 KB'yi 1.000 bayt da saysa 1.024 bayt da saysa dosya sınırın altında kalır. (Sonuç paneli 1.024 baytlık birimler kullanır; sınırda duran bir dosya biraz daha küçük görünür: 200.000 bayt 195 KB olarak gösterilir.)

Arama iki adımda yapılır:

1. %92 ile %40 arasındaki kalite seviyeleri denenir ve sığan en yüksek seviye seçilir.
2. %40 bile sığmıyorsa, %40'ın altına inmek yerine genişlik ve yükseklik küçültülüp yeniden denenir. Çünkü o seviyenin altında JPG gözle görülür bloklara ayrılır.

Yani büyük bir fotoğrafa küçük bir hedef verdiğinizde bozulmuş değil, daha küçük bir görsel alırsınız. Bir dosya hedefe hiç ulaşamazsa (nadirdir, çoğunlukla şeffaf PNG'lerde çok düşük sınırlarda olur), sonucun yanında uyarı görürsünüz.

### Bir fotoğraf gerçekte ne kadar küçülebilir?

Makul kalitede sıradan bir telefon fotoğrafı için yaklaşık değerler; ayrıntılı sahneler (yapraklar, çakıl, kalabalık) daha çok bayt ister, düz arka planlar daha az.

- **50 KB**: uzun kenarda yaklaşık 700–900 px
- **100 KB**: yaklaşık 1.000–1.300 px
- **250 KB**: yaklaşık 1.600–2.000 px
- **1 MB**: 3.000 px ve üzeri
- **2 MB ve üzeri**: genellikle 12 megapiksellik orijinalin tamamı

En yaygın sınırlar için hazır sayfalar var: [50 KB](/compress-image), [100 KB](/compress-image-to-100kb), [200 KB](/compress-image), [500 KB](/compress-image), [1 MB](/compress-image-to-1mb) ve [2 MB](/compress-image-to-2mb).

### Önce boyutlandırın, sonuç daha temiz olsun

Dosya boyutu, kalite ayarından çok piksel sayısına bağlıdır. 4.000 × 3.000 bir fotoğrafta 1.200 × 900 olana göre on iki kat piksel vardır. Görsel yalnızca ekranda görülecekse, sıkıştırmadan önce **En uzun kenar** alanını doldurun (örneğin 1.600 veya 2.000 px). Tam boyutlu fotoğrafı sıkıştırmaya göre daha küçük ve daha kaliteli bir dosya elde edersiniz. Tam ölçüler için önce [Görseli Boyutlandır](/resize-image) aracını kullanın.

Kırpmak da işe yarar: [kırptığınız](/crop-image) her duvar ya da gökyüzü pikseli saklanması gerekmeyen bir pikseldir.

### Sık sorulanlar

- **"Dosya neredeyse hiç küçülmedi."** Muhtemelen zaten iyi sıkıştırılmıştı ya da şeffaf bir PNG. Kaliteyi düşürün, en uzun kenarı belirleyin veya hedef boyut moduna geçin.
- **"Görseli büyütebilir mi?"** Hayır, sıkıştırma yalnızca küçültür. Piksel boyutunu artırmak için [Görseli Boyutlandır](/resize-image) aracını kullanın.
- **"iPhone fotoğrafım açılmıyor."** Önce [HEIC'ten JPG'ye](/heic-to-jpg) dönüştürün, sonra sıkıştırın.
- **"Konum bilgisi kalıyor mu?"** Yeniden kodlama, orijinal EXIF bloğu olmadan yeni bir dosya yazar. Ayrıca kontrol etmek veya silmek için [EXIF görüntüleyici](/exif-viewer) ya da [Meta Verileri Kaldır](/remove-metadata) aracını kullanın.

Her şey tarayıcınızda çalışır: görseller hiçbir sunucuya yüklenmez, bu yüzden büyük bir toplu işlem bile yalnızca cihazınızın belleğiyle sınırlıdır.
