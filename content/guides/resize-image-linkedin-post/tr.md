---
title: "LinkedIn gönderi görseli 1200×627: bağlantı önizlemeleri, fotoğraf gönderileri ve bulanıklık"
updated: 2026-11-13
---

### Bu hazır ayar ne üretir

Tam olarak **1200 × 627 piksel** bir görsel: LinkedIn'in bağlantı önizlemeleri ve bağlantılı gönderiler için kullandığı 1,91:1 yatay şekil.

- **Doldur (kırp)**: varsayılan. Görselin tüm çerçeveyi kaplayacak şekilde ölçeklenir ve taşan kısım iki taraftan eşit olarak kırpılır (çoğu fotoğrafta üstten ve alttan).
- **Sığdır (kırpma yok)**: görselin tamamı çerçevenin içine sığacak şekilde ölçeklenir ve kalan alan doldurulur: JPG sonuçlarda **beyaz**, PNG ve WebP'de **şeffaf**.
- **Format dosyanı izler:** JPG %92 kalitede JPG kalır, PNG PNG kalır, iPhone HEIC JPG olur. Safari'de WebP, JPG olarak çıkar (şeffaflık varsa PNG), çünkü Safari WebP kaydedemez.
- **Meta veriler silinir** (EXIF, GPS) ve dosya `slide-linkedin-post.jpg` gibi adlandırılır.

### Gerçekte hangi LinkedIn boyutuna ihtiyacın var?

LinkedIn'in farklı görsel türleri için farklı kuralları var. Yardım sayfalarının söyledikleri şunlar (Kasım 2026'da kontrol edildi):

| Kullanım | LinkedIn'in özelliği | Dosya sınırı |
|---|---|---|
| Bağlantı önizlemesi (web sitendeki `og:image`) | en az 1200 × 627, önerilen oran 1,91:1 | 5 MB |
| URL içeren bir Şirket Sayfası gönderisindeki görsel | 1,91:1 (1200 × 627), 200 px'ten geniş | 3 MB, PNG veya JPEG |
| Kişisel gönderiye yüklenen fotoğraf | en az 552 × 276; önerilen genişlik 1080 px; oran 3:1 ile 4:5 arası | 5 MB |
| Sponsorlu tek görselli reklam | 1200 × 628 yatay, 1200 × 1200 kare, 720 × 900 dikey (4:5) | 5 MB, JPG/PNG/GIF |

Pratikte bunun anlamı:

- **Bir bağlantı mı paylaşıyorsun ya da kendi siten veya blogun için önizleme görselini mi ayarlıyorsun?** 1200 × 627 doğru boyut; LinkedIn'in `og:image` için belirttiği minimum bu. Bu hazır ayar tam bunun için yapıldı.
- **Bir gönderiye doğrudan fotoğraf mı yüklüyorsun?** 1200 × 627'ye izin var (1,91:1, 3:1–4:5 aralığının içinde), ama akıştaki en basık şekil bu. Kare ve dikey görseller, özellikle telefonlarda, ekranda daha fazla yükseklik kaplar. 1080 px genişliğinde kare ya da 4:5 dikey görseller için [1080 × 1080](/resize-image-instagram-post) ve [1080 × 1350](/resize-image) hazır ayarları tam o boyutları üretir; adlarında Instagram yazıyor, ama önemli olan pikseller.
- **Profil kapağı mı?** O farklı bir şekil: [LinkedIn Kapak Görseli, 1584 × 396](/resize-image).

3:1–4:5 aralığının dışındaki görseller, sığması için LinkedIn tarafından ortalanır ve kırpılır. Ayrıca, paylaşıldıktan sonra fotoğraflar düzenlenemez ya da yeniden boyutlandırılamaz; görseli yayınlamadan önce düzelt.

### Bağlantı önizlemeleri ve yüklenen görseller

Bunlar farklı davranır ve "yanlış görsel" şikâyetlerinin çoğu ikisini karıştırmaktan çıkar.

**Bağlantı önizlemesi.** Bir URL yapıştırdığında LinkedIn sayfayı çeker ve Open Graph etiketlerini okur. Görsel senin bilgisayarından değil, web sitesinin `og:image` etiketinden gelir. Değiştirmek için site sahibi o görseli değiştirir (ideal olarak 1200 × 627, 5 MB'ın altında); ardından LinkedIn'in kopyasını **Post Inspector** ile yenilersin: URL'yi gir ve önizlemeyi kontrol et. Yenileme yalnızca yeni gönderileri etkiler; mevcut gönderiler eski önizlemelerini korur. Doğru bir görsel hâlâ görünmüyorsa LinkedIn'e göre site, görselin çekilmesini engelliyor olabilir ya da görsel korumalı bir dizinde duruyor olabilir.

**Yüklenen görsel.** Bir resim eklediğinde görünen o dosyadır; yüklediğin boyut ve şekilde (LinkedIn'in oran sınırları içinde). Bu hazır ayar iki durumda da işe yarar, ama doğrudan senin kontrolünde olan yalnızca yüklenen görsel.

### Doldur görselinden neyi keser

1,91:1 geniş bir oran, bu yüzden çoğu görsel bir şey kaybeder:

| Orijinal | Doldur (kırp) | Sığdır (kırpma yok) |
|---|---|---|
| 1920 × 1080 slayt veya ekran görüntüsü (16:9) | yüksekliğin yaklaşık %7'si kırpılır | 1115 × 627, her iki yanda yaklaşık 43 px şerit |
| 4032 × 3024 telefon fotoğrafı (4:3) | yüksekliğin %30'u kırpılır | 836 × 627, her iki yanda 182 px şerit |
| 3024 × 4032 dikey fotoğraf | yüksekliğin %61'i kırpılır | 470 × 627, her iki yanda 365 px şerit |
| 1080 × 1080 kare | yüksekliğin %48'i kırpılır | 627 × 627, her iki yanda 287 px şerit |

16:9 slaytlar ve ekran görüntüleri için Doldur neredeyse kayıpsız. Dikey fotoğraflarda Doldur yalnızca ortadan bir şerit bırakır, Sığdır ise büyük şeritler ekler. Daha iyisi: önce istediğin kısmı [Görseli Kırp](/crop-image) ile kırp (oradaki en yakın hazır oran 16:9; kalan küçük farkı Doldur kırpar) ya da fotoğrafı dikey olarak paylaş.

Sığdır'ın şeritleri JPG'de beyazdır. Beyaz bir akış kartında bu bilinçli görünür; karanlık modda görünmez. Bu seni rahatsız ediyorsa bir PNG'den başla (şeritler şeffaf kalır) ya da kırpmayı seç.

### LinkedIn görselleri neden bulanık görünür

- **Kaynak çok küçüktü.** LinkedIn'in kendi yardım sayfası, küçük ve düşük çözünürlüklü fotoğrafların düşük kalitede görünebileceğini belirtiyor. Bu hazır ayar küçük bir görseli 1200 × 627'ye büyütür, ama büyütmek yalnızca pikselleri gerer; ayrıntı ekleyemez. En az 1200 px genişlikten başla.
- **Küçük metin.** Minik yazılı slaytlar ve infografikler, görselin 1200 px'in küçük bir kısmı kadar gösterildiği telefonda okunamaz hale gelir. Daha az kelime, daha büyük yazı.
- **Tekrar tekrar kaydetmek.** Ekran görüntüsünün ekran görüntüsü ya da birkaç uygulama tarafından yeniden kaydedilmiş bir JPG, sıkıştırma bozulmaları biriktirir. Orijinal slaytı ya da tasarımı doğrudan PNG veya JPG olarak dışa aktar, sonra bir kez boyutlandır.
- **Yanlış şekil.** Görsel, gösterildiği şekle uymuyorsa LinkedIn onu yeniden kırpar ya da ölçekler. Tam boyutu yüklemek ikinci bir yeniden boyutlandırmayı önler.

%92 kalitede 1200 × 627'lik bir JPG, yukarıdaki tablodaki her sınırın epey altında kalır. O boyutta bir PNG de 5 MB'ı aşamaz (sıkıştırılmamış 1200 × 627 RGBA yaklaşık 3 MB eder); ama PNG olarak kaydedilmiş greli bir fotoğraf Sayfa sınırı olan 3 MB'a yaklaşabilir; fotoğraflar için JPG kullan. Daha da küçültmen gerekiyorsa [Görsel Sıkıştır](/compress-image) boyutları değiştirmeden dosya boyutunu küçültür.

Görsel tarayıcında işlenir ve hiçbir zaman yüklenmez.
