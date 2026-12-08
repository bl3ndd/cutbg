---
title: Fotoğraf meta verisi — neler gizli ve nasıl silinir
updated: 2026-11-13
---

### Gerçek bir telefon fotoğrafı neler taşır

İşte bir sokağın gerçek bir iPhone 13 Pro JPG'si, ExifTool ile okunmuş hali:

- **14 GPS etiketi**: enlem ve boylam, ayrıca rakım (27,8 m), kameranın baktığı pusula yönü ve telefonun kendi doğruluk tahmini (8,4 m). Binayı ve sokağın hangi tarafı olduğunu bulmaya yeter.
- **Kamera ve zaman**: model, lens ("back triple camera 5.7mm f/1.5"), iOS sürümü ve saat dilimi farkıyla birlikte çekim zamanı.
- **25 Apple maker-note etiketi**: yalnızca Apple'ın belgelediği özel alanlar.
- **160 × 120'lik bir küçük resim**: EXIF bloğunun içinde saklanan, resmin minik bir kopyası.
- **2016 × 1512'lik bir HDR kazanç haritası (gain map)**: iPhone'un HDR ekranlarda parlak alanları aydınlatmak için kullandığı ikinci bir görsel.
- **Bir Display P3 renk profili.**

Diğer dosyalar ayrıca **IPTC/XMP** (yazar, telif hakkı, açıklamalar, Lightroom ya da Photoshop'tan düzenleme geçmişi) ve **PNG metin parçaları** (yazılım adı, yorumlar, bazen yapay zekâ üreticisi istemleri) taşıyabilir.

### Küçük resim tuzağı

Gömülü küçük resim ayrı, küçük bir JPG'dir. Bazı düzenleyiciler ana resmi kırpar ya da bulanıklaştırır ama eski küçük resme dokunmaz. GIMP'in hata takip sisteminde ve XnView'in forumunda tam olarak bununla ilgili raporlar var; hatta bu ayrı bir güvenlik açığı sınıfı olarak listeleniyor: küçük resmi kesilip çıkarılan kısmı hâlâ gösteren, düzenlenmiş bir JPEG. Herkes onu tek bir komutla çıkarabilir:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Bu araç küçük resmi düzeltmeye ya da yeniden oluşturmaya çalışmaz. Diğer her şeyle birlikte onu da atar.

### Temizleyici nasıl çalışır

1. Bir fotoğraf bırak. Araç her meta veri bloğunu okur ve bulduklarını listeler: GPS koordinatları, kamera, lens, çekim tarihi, yazılım, pozlama, yön ve yazar/telif hakkı; her biri silindi olarak işaretlenir.
2. Pikselleri boş bir canvas'a yeniden çizer ve yeni bir dosya kaydeder. Canvas yalnızca piksel tutar; bu yüzden EXIF, GPS, maker note'lar, küçük resim, XMP ve IPTC aktarılamaz.
3. Yeni dosya yeniden ayrıştırılır. Hiçbir şey kalmadıysa yeşil bir satır, indirilecek dosyada okunabilir meta veri etiketi sayısının **0** olduğunu onaylar. Bu, gerçek çıktı üzerinde yapılan bir kontroldür.
4. Dosyayı indir. `-clean` ekiyle kaydedilir.

Temizleme cihazında gerçekleşir. Kontrol etmek için sayfayı yükle, uçak modunu aç ve bir fotoğraf bırak.

### Meta veri dışında neler değişir

| Yüklediğin | Aldığın | Not |
|---|---|---|
| JPG | JPG | %95 kalitede yeniden kaydedilir |
| PNG | PNG | Kayıpsız, şeffaflık korunur |
| WebP | WebP | WebP yazamayan tarayıcılarda (Safari) PNG veya JPG |
| HEIC (iPhone) | JPG | Etiketler önce orijinal HEIC'ten okunur, sonra görsel cihazında çözülür |
| GIF | PNG | Yalnızca ilk kare |

Bilmen gereken bazı yan etkiler:

- **Dosya boyutu artabilir.** O 3,76 MB'lık iPhone JPG'si 4,05 MB çıktı. iPhone'lar %95'ten daha düşük kalitede kaydeder ve yeniden kodlamak dosyayı eski boyutuna küçültmez. Daha küçük olması gerekiyorsa temiz kopyayı sonradan sıkıştır.
- **HDR gider.** Kazanç haritası atılır; bu yüzden fotoğraf HDR ekranlarda standart (SDR) bir resim gibi görünür.
- **Renkler sRGB'ye dönüştürülür.** Chrome'daki çıktı Display P3 değil, genel bir sRGB profili taşır. Çoğu fotoğraf aynı görünür. Çok doygun kırmızılar ve yeşiller biraz daha mat görünebilir.
- **Yön resme işlenir.** Resim gösterildiği şekilde kaydedilir, bu yüzden yön etiketine ihtiyaç duymaz.
- **Büyük görseller küçültülür.** Yaklaşık 16,7 megapikselin üzerindeki her şey önce küçültülür, çünkü tarayıcılar (özellikle iPhone'daki Safari) daha büyük canvas'lar çizemez. Bu olduğunda araç sana söyler.

### Yalnızca GPS'i silebilir miyim?

Burada hayır. Ya hep ya hiç: telif hakkı ve kamera ayrıntıları dahil her etiket gider. Geri kalanını korumak istiyorsan:

- **iPhone, paylaşırken**: Fotoğraflar'da fotoğrafları seç, Paylaş'a dokun, sonra **Seçenekler**'e gir ve **Konum**'u kapat. Seçenekler düğmesinin üstünde "Konum Dahil Değil" görünür. Apple, tarih ve cihaz gibi diğer meta verilerin yine de gidebileceğini belirtiyor.
- **iPhone, kalıcı olarak**: fotoğrafı aç, **(i)** düğmesine dokun, sonra **Bilgileri Düzenle → Konumu Düzenle → Konum Yok**.
- **Mac Fotoğraflar**: fotoğrafları seç, sonra **Görüntü → Konum → Konumu Gizle**.
- **Mac Önizleme**: **Araçlar → Denetçiyi Göster**, sonra **(i)** sekmesi, sonra **GPS**, sonra **Konum Bilgisini Sil** ve kaydet. Bu yalnızca GPS'i temizler. EXIF sekmesi olduğu gibi kalır.
- **Windows**: dosyaya sağ tıkla, **Özellikler → Ayrıntılar → Özellikleri ve Kişisel Bilgileri Kaldır**'ı seç. Tek tek alanları işaretleyebilir ya da "tüm olası özellikler kaldırılmış" bir kopya oluşturabilirsin. JPG'de çalışır ama her format bunu desteklemez; sonucu kontrol et.
- **ExifTool** (her işletim sistemi): `exiftool -gps:all= photo.jpg` yalnızca GPS bloğunu siler.

GPS'in gerçekten gittiğini doğrulamak için sonucu [EXIF Görüntüleyici](/exif-viewer) ile kontrol et.

### Uygulamalar senin yerine siliyor mu?

Yalnızca kısmen. Kasım 2026'da, tarihi belli kaynaklarla kontrol edildi:

| Kanal | Karşı tarafa ulaşan | Kaynak |
|---|---|---|
| iPhone paylaşım sayfası (Mesajlar, Mail, AirDrop) | Seçenekler'den kapatmadıkça konum dahil edilir | Apple Kişisel Güvenlik kılavuzu, Eylül 2026 |
| WhatsApp, normal fotoğraf gönderimi | EXIF bloğu silinir. Görsel yeniden sıkıştırılır | Colorado Denver Üniversitesi adli bilişim tezi, 2020 |
| WhatsApp "Belge" | Seçtiğin dosya, yeniden sıkıştırılmadan dosya olarak gönderilir. Tüm meta verinin onunla gittiğini varsay | — |
| Facebook yüklemesi | EXIF'in çoğu ve XMP'nin tamamı silinir. Birkaç hak alanı (oluşturan, telif hakkı) korunur | IPTC testi, 2019 baharı |
| E-posta eki, bulut sürücü bağlantısı | Dosya tam olarak eklediğin haliyle | — |

Telegram ("dosya olarak gönder" ile fotoğraf karşılaştırması), Discord ve Instagram için tarihli, tekrarlanabilir bir test bulamadık; bu yüzden tahmin yürütmüyoruz. Uygulamalar sürümden sürüme davranış değiştirir ve *dosya* ya da *belge* olarak gönderilen her şey orijinal haliyle gider. Fotoğrafı önce temizlersen bunu bilmen gerekmez.

### Meta veri silmenin yapamadıkları

Resimde **görünen** şeyleri değiştirmez. Bir sokak tabelası, bir kapı numarası, bir plaka, bir yansıma ya da masadaki bir mektup, GPS kadar çok şey ele verebilir. Paylaşmadan önce o alanları [Görseli Bulanıklaştır ve Pikselleştir](/pixelate-image) ile kapat.

Ayrıca hiçbir şeyi geri alamaz. Orijinal, meta veriyi tutan bir yerde zaten yayımlandıysa tek çözüm onu orada silmek.

### Meta veriyi silen diğer araçlar

[Görseli Boyutlandır](/resize-image), [Görseli Kırp](/crop-image) ve [HEIC'ten JPG'ye](/heic-to-jpg) de meta verisiz dosyalar üretir, çünkü görseli aynı şekilde yeniden çizerler. [100 KB'a Sıkıştır](/compress-image-to-100kb) da, fotoğraf zaten sınırın altında olsa bile, siler.

Yeni fotoğrafların etiketlenmesini durdurmak için: iPhone'da **Ayarlar → Gizlilik ve Güvenlik → Konum Servisleri → Kamera → Hiçbir Zaman**'a git. Android'de Kamera uygulamasının ayarlarından konum etiketini kapat (adı üreticiye göre değişir).
