---
title: Bir fotoğrafı mahvetmeden 100 KB'ın altına indirmek
updated: 2026-11-13
---

### 100 KB'a kaç piksel sığar: ölçtük

12 megapiksellik iki gerçek iPhone 13 Pro fotoğrafı aldık (4032 × 3024). Biri kalabalık bir sokak sahnesi, diğeri düz bir duvardaki bir tabela. Her birini küçültüp Chromium'un canvas kodlayıcısıyla JPG olarak kaydettik; bu sayfanın Chrome ve Edge'de kullandığı kodlayıcının aynısı. Boyutlar 1.000 baytlık KB cinsinden. **Kalın** olanlar 100 KB'ın altına sığıyor.

**Kalabalık sokak sahnesi**

| Uzun kenar | Kalite %92 | %80 | %60 | %40 |
|---|---|---|---|---|
| 4032 px (orijinal) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Düz duvardaki tabela**

| Uzun kenar | Kalite %92 | %80 | %60 | %40 |
|---|---|---|---|---|
| 4032 px (orijinal) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Yani "100 KB kaç piksel eder" sorusunun cevabı, normal bir fotoğraf için kabaca **iyi kalitede uzun kenarda 800–1.000 px**. Yapraklar, çakıl, kalabalık ya da su gibi yoğun ayrıntılar seni alt uca iter. Duvar, gökyüzü ya da düz bir arka plan gibi düz alanlar daha büyük gitmene izin verir. Safari ve Firefox farklı JPEG kodlayıcıları kullanır, bu yüzden onlardaki boyutlar biraz farklı olur.

### Bu sayfa 12 MP'lik bir fotoğrafla ne yapar

Hedef **100.000 bayt**. Araç önce %92 kaliteyi dener. Bu çok büyükse %92 ile %40 arasında sığan en yüksek kaliteyi arar. %40 bile sığmazsa genişliği ve yüksekliği küçültüp yeniden arar. Asla %40'ın altına inmez, çünkü JPEG orada bloklara dağılır.

Yukarıdaki iki fotoğrafta varsayılanlar şunu verdi:

| Fotoğraf | Sonuç | Boyut |
|---|---|---|
| Sokak sahnesi | 1111 × 833 px, yaklaşık %48 kalite | 99,3 KB |
| Duvardaki tabela | 1416 × 1062 px, yaklaşık %48 kalite | 99,9 KB |

Bu, oldukça düşük bir kalitede mümkün olan en fazla piksel demek. Form fotoğrafını zaten küçük gösteriyorsa boyutu kendin sınırla, kalite yükselir. [Görsel Sıkıştır](/compress-image) aracında *En uzun kenar (px)* 1.000 px'e ayarlandığında (100 KB hedefiyle) aynı fotoğraflar **%61** ve **%80** kalitede çıktı.

### Daha temiz bir 100 KB dosya al

1. **Kırp**: yalnızca önemli olana, örneğin sadece yüze ya da sadece belgeye. [Görseli Kırp](/crop-image) kullan.
2. **Boyutlandır**: [Görseli Boyutlandır](/resize-image) ile uzun kenarı yaklaşık 1.000 px'e getir ya da [Görsel Sıkıştır](/compress-image) aracında *En uzun kenar (px)* değerini ayarla.
3. **Sonra burada sıkıştır.**

Fotoğraflar için JPG'de kal. PNG kayıpsızdır ve bir fotoğrafı kullanılabilir bir boyutta 100 KB'ın altına nadiren indirir.

### 100 KB mı, 100 KiB mi?

Bir kilobayt 1.000 bayt da olabilir, 1.024 bayt da; yükleme formları da neredeyse hiçbir zaman hangisini kastettiklerini söylemez. Bu sayfa ikisinin küçüğü olan 100.000 bayta nişan alır, böylece dosya her iki durumda da geçer.

Sonucun **98 KB** göstermesinin nedeni de bu. Araç boyutları 1.024 baytlık birimlerle gösterir ve 100.000 bayt ÷ 1.024 = 97,7. Windows Dosya Gezgini de aynı şekilde sayar ve 98 KB gösterir. macOS Finder 1.000 baytlık birimler kullanır, bu yüzden aynı dosyayı 100 KB gösterir. Dosyada bir sorun yok.

### 100 KB sınırları nerelerde çıkar

Kontrol ettiğimiz bir örnek: Hindistan'daki son IBPS banka sınavı duyuruları (2025–26), **el yazısı bir beyanı** 50–100 KB'lık bir JPG olarak, yaklaşık 800 × 400 px ve 200 DPI'da istiyor. Aynı duyurular fotoğrafı 20–50 KB, imzayı da 10–20 KB istiyor. Bunlar için [50 KB](/compress-image) ve [20 KB](/compress-image-to-20kb) kullan.

Sınırlar duyurudan duyuruya değişir; her zaman kendi sınavının ya da portalının duyurusuna göre hareket et.

### "50 KB ile 100 KB arası"

Bunun gibi aralıklar yaygın. Bu sayfa üst değerin hemen altına nişan alır, bu yüzden büyük bir fotoğraf genelde 100 KB'ın biraz altına, aralığın içine düşer. Şu durumlara dikkat et:

- **Dosyan zaten sınırın altında.** EXIF, GPS ya da XMP yoksa olduğu gibi geri alırsın. Varsa meta veri olmadan, orijinal boyutunu aşmayacak şekilde yeniden kaydedilir. Her iki durumda da 30 KB'lık bir dosya 30 KB civarında kalır. Bu minimumun altındaysa [Görseli Boyutlandır](/resize-image) ile piksel ekle (daha fazla piksel, daha fazla bayt demek) ve yeniden kontrol et.
- **Form ayrıca tam ölçüler istiyor**, örneğin 800 × 400 px. Önce tam olarak o ölçüye boyutlandır. Küçük boyutlarda fotoğraf çoğu zaman tam kalitede 100 KB'ın altına sığar.

### Hâlâ olmuyorsa

- **Sonuç PNG kalıyor.** Görselinde şeffaf pikseller var (imzalarda ve logolarda yaygın), bu yüzden PNG olarak tutulur ve yalnızca piksel boyutu küçültülür. Formun şeffaflığa ihtiyacı yoksa önce [PNG'den JPG'ye](/convert-image) ile dönüştür.
- **Form WebP'yi reddediyor.** Bir WebP burada WebP kalır. [WebP'den JPG'ye](/convert-image) ile dönüştür.
- **iPhone HEIC fotoğrafları** doğrudan girebilir. Cihazında çözülür ve JPG olarak çıkar.
- **Farklı bir sınır lazım.** Daha sıkı sınırlar için [50 KB](/compress-image) ya da [20 KB](/compress-image-to-20kb) dene. [150 KB](/compress-image) ya da [200 KB](/compress-image) belirgin şekilde daha fazla ayrıntı korur.

Aynı anda birkaç dosya bırakabilirsin. Her biri ayrı ayrı işlenir ve bir ZIP alırsın. GPS ve kamera verileri her çıktı dosyasından silinir.
