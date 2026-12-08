---
title: HEIC'ten JPG'ye — bilmeniz gerekenler
updated: 2026-10-07
---

### HEIC nedir, fotoğraflarınız neden bu formatta?

iOS 11'den beri iPhone fotoğrafları varsayılan olarak **HEIC** (High Efficiency Image Container) formatında kaydeder. Aynı görüntüyü JPG'nin yaklaşık yarısı kadar yerde saklar ve JPG'nin tutamadığı verileri de içerebilir: 10 bit renk, Portre modunun derinlik haritası, Live Photo kareleri ve yeni iPhone'larda HDR bilgisi.

Sorun uyumluluk. Windows HEIC dosyalarını açmak için ek bir codec ister, birçok site ve yükleme formu bu formatı kabul etmez, eski Android telefonlar gösteremez; "200 KB altında fotoğraf" isteyen formların neredeyse hepsi JPG bekler. İşte o zaman dönüştürmeniz gerekir.

### Burada dönüştürme nasıl çalışır?

1. Bir veya birden fazla `.heic` ya da `.heif` dosyasını yukarıdaki kutuya bırakın — toplu dönüştürme sorun değil.
2. JPG (daha küçük, her yerde açılır) veya PNG (kayıpsız, daha büyük) seçin.
3. Dosyaları tek tek ya da hepsini tek bir ZIP olarak indirin.

Çözümleme **tarayıcınızda** yapılır: masaüstü uygulamalarının da kullandığı açık kaynak libheif çözücüsünün WebAssembly sürümüyle. Fotoğraflarınız hiçbir sunucuya yüklenmez. Bu HEIC için ayrıca önemlidir, çünkü iPhone fotoğrafları genellikle çekildikleri yerin GPS konumunu taşır.

### Hangi iPhone fotoğrafları dönüşür?

| Fotoğraf | Dönüşür mü? | Not |
|---|---|---|
| Normal iPhone fotoğrafı (iOS 11–17) | Evet | En yaygın durum |
| iOS 18 ve sonrası HDR fotoğraf | Evet | Standart aralıklı JPG'ye çevrilir |
| Portre modu | Evet | Derinlik haritası atılır, bulanıklık kalır |
| Live Photo | Evet | Durağan kareyi alırsınız; kısa video HEIC'in parçası değildir |
| Seri çekim | Evet | Her kare ayrı bir dosyadır |
| ProRAW (`.dng`) | Hayır | Bu HEIC değil, farklı bir format |

### JPG mi, PNG mi?

Neredeyse her şey için **JPG** seçin: paylaşmak, e-postayla göndermek, formlara yüklemek, baskı almak. 12 MP'lik bir iPhone fotoğrafı yüksek kaliteli JPG olarak genellikle 2–4 MB tutar. **PNG**'yi yalnızca görüntüyü düzenlemeye devam edecekseniz ve hiç sıkıştırma izi istemiyorsanız seçin; dosyalar üç ila beş kat büyük olur.

Sonuç bir form için hâlâ çok büyükse [Resim sıkıştırma](/compress-image) aracından geçirin ya da doğrudan [100 KB](/compress-image-to-100kb) gibi sabit bir boyuta indirin.

### Sık karşılaşılan sorunlar

- **"Dönüştürünce fotoğraf yan dönüyor."** HEIC yönlendirme bilgisini ayrı saklar; bu dönüştürücü onu uygular, yani JPG düz çıkar. Başka bir araç fotoğrafı yan gösterdiyse yönlendirme bilgisini yok saymıştır.
- **"Renkler biraz daha soluk."** iOS 18 ve sonrası HDR fotoğraflar JPG için standart aralığa indirilmek zorundadır. Bu beklenen bir durum; fotoğraf HDR olmayan ekranlarda nasıl görünüyorsa öyle görünür.
- **"Paylaşmadan önce konumu silmek istiyorum."** Dönüştürme zaten görüntüyü orijinal meta veriler olmadan yeniden kodlar. Geriye ne kaldığını görmek için [EXIF görüntüleyiciyi](/exif-viewer) kullanın veya herhangi bir fotoğraftan [meta verileri kaldırın](/remove-metadata).

### iPhone'un HEIC kaydetmesini baştan engelleyin

iPhone'da: **Ayarlar → Kamera → Formatlar → En Uyumlu**. Yeni fotoğraflar JPG olarak kaydedilir. Önceden çektikleriniz HEIC kalır — bu dönüştürücü onlar için. Alternatif olarak **Ayarlar → Fotoğraflar → Mac'e veya PC'ye Aktar → Otomatik** seçeneği, fotoğrafları kabloyla kopyalarken iPhone'un JPG'ye çevirmesini sağlar.
