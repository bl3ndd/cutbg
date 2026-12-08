---
title: Karışık formatlar ve iPhone fotoğrafları tek bir PDF'te
updated: 2026-11-13
---

### Tarayıcının açabildiği her görsel

Bu sayfa, [JPG'den PDF'e](/jpg-to-pdf) gibi, her sayfada bir görsel olan tek bir PDF oluşturur. Farkı, kabul ettiği dosyalarda. Aynı seferde **HEIC, WebP, GIF, BMP, AVIF, PNG ve JPG'yi birlikte** bırakabilirsin; senin önceden bir şey dönüştürmene gerek kalmadan her dosya PDF'in taşıyabileceği bir biçime çevrilir.

Her format şöyle işlenir:

| Eklediğin | PDF'e giren | Kalite |
|---|---|---|
| JPG | Orijinal dosya, değiştirilmeden | Kaynakla birebir aynı |
| PNG | Aynı pikseller, kayıpsız olarak yeniden paketlenmiş | Birebir aynı, şeffaflık korunur |
| HEIC / HEIF (iPhone) | Cihazında çözülür, sonra JPG ya da PNG olur (aşağıya bak) | Görsel olarak aynı |
| WebP, GIF, BMP, AVIF ve diğerleri | Önce PNG'ye dönüştürülür | Tarayıcının çözdüğü haliyle kayıpsız |

Dönüştürmenin birkaç sınırı var: **GIF'lerden** yalnızca ilk kare alınır. **Animasyonlu WebP** de aynı şekilde davranır. Tarayıcının hiç çözemediği bir dosya (RAW kamera dosyası, PSD, çoğu tarayıcıda TIFF) boş sayfa bırakmak yerine oluşturmayı bir hatayla durdurur. O dosyayı çıkar ya da önce [Görsel Dönüştürücü](/convert-image) ile dönüştür.

### iPhone fotoğrafları (HEIC) doğrudan PDF'e

iPhone'lar fotoğrafları varsayılan olarak HEIC biçiminde kaydeder ve çoğu PDF aracı bunları reddeder ya da önce JPG'ye çevirmeni ister. Burada olduğu gibi bırakabilirsin:

- **HEIC okuyamayan Chrome, Edge ve Firefox'ta** sayfa her fotoğrafı yerleşik bir çözücüyle açar ve PDF'i oluşturmadan önce yüksek kaliteli bir JPG'ye (kalite 92) çevirir. iOS 18 ve sonrasının ürettiği yeni HDR tarzı HEIC dosyalarını da okur.
- **HEIC'i yerel olarak okuyan Safari'de** fotoğraf bunun yerine kayıpsız bir PNG'ye çevrilir. Sayfalar aynı görünür, ama PDF Chrome'dakinden belirgin şekilde büyük çıkabilir.
- **Çok büyük kareler küçültülür.** Tarayıcılar canvas boyutunu sınırlar; iPhone'da sınır yaklaşık 16,7 megapikseldir. Yeni bir iPhone'dan çıkan 48 MP'lik bir fotoğraf kabaca 16,7 MP'ye (yaklaşık 4.700 × 3.500 px) düşürülür. Bu yine de bir A4 sayfasının ihtiyacından çok daha fazla ayrıntı demek.

Her iki durumda da PDF'in başladığın HEIC dosyalarından büyük olmasını bekle. HEIC çok verimli bir formattır ve PDF onu doğrudan saklayamaz. Boyut önemliyse son bölüme bak.

Onlarca HEIC dosyasını dönüştürmek biraz zaman alır, çünkü telefonun belleği tükenmesin diye her biri sırayla çözülür. Büyük gruplar sorunsuz işlenir; sadece anında olmaz.

### Sayfa boyutunu seçmek

| Ayar | Sonuç |
|---|---|
| **A4** (varsayılan) | Her sayfa A4'tür. Görsel 0,5″ kenar boşluklarının içine sığdırılır ve ortalanır |
| **US Letter** | Aynısı, 8,5 × 11 inç sayfalarda |
| **Görselle aynı** | Her sayfa kendi görselinin şeklini alır, kenar boşluğu olmadan |

Kaynakları karıştırdığında bu seçim her zamankinden daha önemli. Uzun telefon fotoğrafları, geniş ekran görüntüleri ve kare PNG'lerden oluşan bir grup, **A4 veya Letter** ile her sayfanın aynı boyutta olduğu derli toplu bir belge verir. Geniş görseller otomatik olarak yatay sayfa alır, böylece küçülmezler.

**Görselle aynı** seçeneğinde her sayfa kendi görselinin oranlarını korur; PDF bir fotoğraf albümü gibi okunur ve görsellerin farklıysa sayfa boyutları da farklı olur. Sayfa, görsel 96 DPI'da gösteriliyormuş gibi boyutlandırılır. 4032 × 3024'lük bir iPhone fotoğrafı 42 × 31,5 inçlik bir sayfa oluşturur. Ekranda sorun değil, ama biri yazdıracaksa A4 veya Letter kullan.

Şeffaf PNG'ler ve logolar şeffaflıklarını korur; bu yüzden her görüntüleyicide arkalarında sayfanın beyazı görünür.

### Sıra ve döndürme

Sayfalar seçim sıranı izler ve yeni bir seçim öncekine eklenmez, onun yerini alır. Yeniden sıralama ekranı yok; dosyaları `01`, `02`, `03`… diye adlandır ve ada göre sıralanmış halde seç.

Yan çekilmiş telefon fotoğrafları, yön bilgilerine göre dik çevrilir. Bir sayfa yine de yan çıkarsa, bitmiş dosyada [PDF Döndür](/rotate-pdf) ile düzelt.

### Telefonda

Sayfa iOS Safari'de ve Android Chrome'da aynı şekilde çalışır. Fotoğrafları doğrudan Fotoğraflar'dan ya da Dosyalar'dan seç; bitmiş PDF İndirilenler'e gider. Çok büyük bir grup telefonda başarısız olursa, iki üç parça halinde oluştur ve [PDF Birleştir](/merge-pdf) ile birleştir.

### PDF'i küçük tutmak

PDF, dönüştürmeden sonraki haliyle içindeki görseller kadar yer kaplar. E-postaya uygun kalması için:

1. **Önce fotoğrafları küçült**: [Görsel Sıkıştır](/compress-image) ile, örneğin uzun kenarı 2000 px olacak şekilde. Bir sayfa için fazlasıyla yeterli.
2. **Ya da bitmiş PDF'i sıkıştır**: [PDF Sıkıştır](/compress-pdf) ile. Her sayfayı JPEG olarak yeniden render eder; bunun gibi yalnızca fotoğraftan oluşan PDF'lerde iyi çalışır.

Fotoğraflara PDF olarak değil de sadece JPG dosyası olarak ihtiyacın varsa, [HEIC'ten JPG'ye](/heic-to-jpg) daha hızlı yol.
