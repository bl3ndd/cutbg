---
title: Taramaları, fişleri ve belge fotoğraflarını tek PDF yap
updated: 2026-11-13
---

### Bu araç ne için

Klasik iş şu: birkaç sayfanın fotoğrafını çektin ya da taradın (imzalı bir form, masraf raporu için fişler, bir kimliğin veya sertifikanın sayfaları) ve birisi **tek bir PDF** istiyor. JPG veya PNG dosyalarını seç; her biri, `images.pdf` olarak inen tek bir PDF'te bir sayfa olur.

### Adımlar

1. **Görselleri seç** düğmesine tıkla ve tüm sayfaları tek seferde seç (Ctrl/Cmd-tıklama veya Shift-tıklama) ya da kutuya sürükle.
2. Düğmenin altındaki satıra bak: kaç görsel seçildiğini, her birinin bir sayfa olacağını söyler.
3. Bir sayfa boyutu seç (aşağıya bak). Her değiştirdiğinde PDF yeniden oluşturulur.
4. İndir, sonra göndermeden önce PDF'i açıp sayfalara bir göz at.

### Sayfa sırasını doğru ayarlamak

Sayfalar **tarayıcının dosyaları teslim ettiği sırayla** gelir. Sürükleyerek yeniden sıralama ekranı yok, bu yüzden sırayı dosyaları seçmeden önce ayarla:

- **Dosyaları başında sıfır olacak şekilde adlandır**, örneğin `01.jpg`, `02.jpg` … `10.jpg`. Sıfırlar olmadan `10.jpg`, `2.jpg`'den önce sıralanabilir.
- **Ada göre sıralanmış bir klasörde seç**, sonra hepsini tek seferde seç.
- **Sonucu kontrol et.** Bir sayfa yanlış yerdeyse, PDF'i sonradan düzenlemektense adı düzeltip dosyaları yeniden seçmek genelde daha hızlıdır.
- **Bir sayfayı mı unuttun?** Tüm seti yeniden seç. Yeni seçim eskisine eklenmez, onun yerini alır.

Bu PDF'i başka bir PDF ile birleştirmek için (örneğin bir ön yazı ve taranmış ekler), önce bunu oluştur, sonra ikisini [PDF Birleştir](/merge-pdf) ile birleştir.

### Sayfa boyutu: A4, Letter ya da "Görselle aynı"

| Seçenek | Sayfa | Görsel nereye gelir |
|---|---|---|
| **A4** (varsayılan) | 210 × 297 mm | 0,5″ (12,7 mm) kenar boşluklarının içine sığdırılır, ortalanır, en-boy oranı korunur |
| **US Letter** | 8,5 × 11 inç | Aynısı, Letter kâğıdında |
| **Görselle aynı** | Tam olarak görselin şekli | Sayfayı kenardan kenara doldurur, kenar boşluğu yok |

A4 ve Letter'da, görsel yüksekliğinden genişse sayfa **kendiliğinden yataya döner**; böylece yan duran bir fiş ya da geniş bir tablo fotoğrafı uzun bir sayfaya sıkıştırılıp küçülmez.

PDF yazdırılabilecekse ya da alıcı normal sayfalar bekliyorsa **A4/Letter** kullan. Fotoğraflar nasıl olursa olsun her sayfa aynı boyutta çıkar. Beyaz kenarlık istemediğin, düzgün kırpılmış taramalar için **Görselle aynı** seçeneğini kullan. Sayfa, görsel 96 DPI'da gösteriliyormuş gibi boyutlandırılır; yani 1240 × 1754 px'lik bir tarama 12,9 × 18,3 inçlik bir sayfa olur. Ekranda sorun değil, yazdırırken de "sayfaya sığdır" bunu halleder.

### Kalite ve dosya boyutu

JPG'ler **PDF'e olduğu gibi**, bayt bayt, yeniden sıkıştırılmadan konur. Bundan iki şey çıkar:

- **Sayfalar tam olarak fotoğrafların kadar nettir.** Ek bulanıklık ya da JPEG bozulması olmaz.
- **PDF, tüm görsellerinin toplamı kadar yer kaplar.** 3 MB'lık on telefon fotoğrafı kabaca 30 MB'lık bir PDF eder. Bu birçok yükleme formu için fazla büyük ve kişisel Gmail'in 25 MB'lık ek sınırının üstünde.

Daha küçük bir PDF için ya önce fotoğrafları [Görsel Sıkıştır](/compress-image) ile küçült (uzun kenarı 1600 px olan bir belge fotoğrafı genelde hâlâ okunur), ya da PDF'i oluşturup ardından her sayfayı daha düşük çözünürlükte yeniden render eden [PDF Sıkıştır](/compress-pdf) ile geçir.

PNG dosyaları kayıpsız olarak yeniden paketlenir; bu yüzden orijinal PNG'den büyük ya da küçük çıkabilirler ama asla kalite kaybetmezler.

### Yan çekilmiş fotoğraflar

Telefonlar bir fotoğrafı çoğu zaman dosyada yan kaydeder ve görüntüleyicilere onu döndürmelerini söyleyen bir işaret ekler. Araç JPG'lerde bu işareti (EXIF yönü) okur ve sayfayı ona göre çevirir; yine yeniden kodlama yapmadan. Bir sayfa yine de yan çıkarsa, fotoğrafın kendisi yan çekilmiştir. Görseli [Görseli Döndür ve Çevir](/rotate-image) ile döndürüp PDF'i yeniden oluştur ya da bitmiş dosyayı [PDF Döndür](/rotate-pdf) ile döndür.

### Fotoğrafı çekilmiş belgeler için ipuçları

- **Kâğıda göre kırp.** Sayfanın etrafındaki masa, el ya da gölge yer kaplar ve yazdırınca özensiz görünür. [Görseli Kırp](/crop-image) sayfa başına birkaç saniye sürer.
- **Eşit ışıkta tam yukarıdan çek.** Araç sayfaları düzeltmez ve perspektifi onarmaz.
- **Metin aranabilir olmaz.** Bu araç OCR olmadan, yalnızca görselden oluşan bir PDF üretir. Alıcının içinden metin kopyalaması gerekiyorsa, bu ayrı bir aracın işi.

### Sadece JPG değil mi?

Dosya seçici JPG ve PNG gösterir. WebP, GIF, iPhone HEIC fotoğrafları ya da tek PDF'te karışık formatlar için [Görselden PDF'e](/image-to-pdf) kullan. Aynı motorla çalışır ama tarayıcının açabildiği her görseli kabul eder.
