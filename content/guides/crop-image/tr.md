---
title: Görsel kırpma — oranlar, boyutlar ve püf noktaları
updated: 2026-10-07
---

### Kırpmak ile boyutlandırmak aynı şey değil

İkisi sürekli karıştırılır. **Kırpmak** görüntünün bir kısmını atar: orijinal piksellerden bir dikdörtgen tutar, gerisini silersiniz. **Boyutlandırmak** görüntünün tamamını korur ama piksel sayısını değiştirir. Bir form "1080 × 1080" istiyorsa genelde ikisi de gerekir: önce doğru şekle (1:1) kırpın, sonra tam piksel sayısına boyutlandırın.

Bu araç ilk adımı yeniden örnekleme yapmadan halleder: Kutunun içindeki pikseller birebir kopyalanır, yani kırpılan alan orijinaldeki kadar net kalır.

### Burada nasıl kırpılır?

1. JPG, PNG, WebP veya iPhone HEIC fotoğrafı bırakın.
2. Bir oran seçin: **Serbest**, **1:1**, **4:3**, **3:2** veya **16:9**.
3. Kutuyu taşımak için içinden sürükleyin; büyütmek ya da küçültmek için sağ alt köşedeki yuvarlak tutamacı sürükleyin. Oran seçiliyken kutu şeklini korur.
4. Görüntünün altındaki göstergeye bakın: Seçimi orijinalin gerçek pikselleriyle gösterir, örneğin `2400×1800 px`.
5. **Kırp**'a basın, önizlemeye bakın ve indirin. Dosya adına `-cropped` eklenir.

Kutu, görüntü genişliğinin %5'inden küçük olamaz — dev bir fotoğraftan minicik bir parça normal boyutta zaten bulanık görünürdü.

### Hangi oran ne için?

| Oran | Tipik kullanım |
|---|---|
| 1:1 | Avatarlar, profil fotoğrafları, kare gönderiler, ürün küçük resimleri |
| 4:3 | Çoğu telefon fotoğrafı zaten 4:3; eski projektörler |
| 3:2 | 10×15 cm baskılar, DSLR fotoğrafları |
| 16:9 | Video küçük resimleri, geniş ekran slaytlar, duvar kâğıtları, site bannerları |
| Serbest | Kenarlık silmek, ekran görüntüsünü tek pencereye indirmek, belgeler |

Hazır oranlar yataydır (genişlik yükseklikten fazla). 4:5 veya 9:16 gibi dikey formatlar için **Serbest**'i seçin ve kutuyu piksel göstergesine göre ayarlayın — 4:5 için yükseklik, genişliğin 1,25 katı olmalı. Tam piksel boyutu önemliyse boyutlandırma ön ayarları kırpmayı sizin yerinize yapar: [Instagram dikey](/resize-image) (1080 × 1350) ve [Instagram hikâye](/resize-image-instagram-story) (1080 × 1920) çerçeveyi ortadan doldurur.

### Format ve kaliteye ne olur?

- **JPG, JPG olarak kalır**, %92 kaliteyle yeniden kaydedilir. Bu seviyede tek bir kayıt fark edilmez; yine de aynı JPG'yi art arda on kez kırpmaktan kaçının.
- **PNG, PNG olarak kalır**, kayıpsızdır; şeffaf alanlar şeffaf kalır.
- **WebP, WebP olarak kalır** (yazabilen tarayıcılarda); Safari PNG (şeffaflık varsa) ya da JPG kaydeder.
- **HEIC** tarayıcıda çözülür ve JPG olarak kaydedilir.

Görüntü bir tuvale yeniden çizildiği için kırpılmış dosyada artık EXIF verisi ve GPS konumu bulunmaz. Çok büyük görüntüler (yaklaşık 16,7 megapikselin üzeri) açılırken küçültülür, çünkü tarayıcılar daha büyük tuval çizemez; bu olursa bir uyarı görünür.

### Daha iyi kırpma için ipuçları

- **Üçler kuralı.** Gözleri, ufku veya ana nesneyi tam ortaya değil, kenardan üçte bir içeriye yerleştirin — genelde daha doğal durur.
- **Avatarlarda pay bırakın.** Birçok site profil fotoğrafını daire içinde gösterir ve köşeleri keser. Yüzü ortada, etrafında boşlukla tutun.
- **Sıkıştırmadan önce kırpın.** Daha az piksel daha küçük dosya demektir; önce kırpmak, [50 KB](/compress-image) gibi hedeflere gözle görülür bozulma olmadan ulaşmayı kolaylaştırır.
- **Önce düzeltin.** Fotoğraf yan duruyorsa kırpmadan önce [Görseli Döndür](/rotate-image) ile düzeltin.

### İlgili araçlar

- [Görseli Boyutlandır](/resize-image) — kırptıktan sonra tam genişlik ve yükseklik verin.
- [Daire Kırpma](/circle-crop) — şeffaf köşeli yuvarlak avatar; dairenin içine neyin gireceğini seçmek için önce burada 1:1 kırpın.
- [Arka Planı Kaldır](/remove-background) — etrafını kırpmak yerine konuyu kesip çıkarın.
- [Görseli Bulanıklaştır ve Pikselleştir](/pixelate-image) — kadrajdan çıkaramadığınız bir ayrıntıyı gizleyin.
- [Instagram Izgarası](/instagram-grid) — geniş bir fotoğrafı profiliniz için parçalara bölün.
