---
title: PDF nasıl döndürülür ve kalıcı olarak kaydedilir
updated: 2026-11-13
---

### Döndürdüğün sayfa neden hep eski haline dönüyor

Bir PDF uygulamasının "döndür" diyebileceği iki farklı şey var:

- **Görünümü döndürmek.** Uygulama sayfayı yalnızca ekranında çevirir. Dosyada hiçbir şey değişmez; bir dahaki açışında (ya da başkası açtığında) sayfa yine yandır.
- **Sayfayı döndürmek.** Bir PDF'teki her sayfanın bir `/Rotate` girdisi vardır; her zaman 90'ın katı olan bir sayı. Her okuyucuya sayfayı göstermeden önce nasıl çevireceğini söyler. Bu sayıyı değiştir, kaydet; yeni yön dosya nereye giderse oraya gider.

İnsanlar "döndürdüm ama kaydetmedi" dediğinde, uygulama neredeyse her zaman ilkini yapmıştır. Bu araç ikincisini yapar. Sayfalarda `/Rotate` değerini ayarlar ve yeni bir dosya yazar: `rotated.pdf`.

### Araç nasıl çalışır

1. Yukarıdaki kutuya bir PDF bırak. Sayfa sayısı görünür ve dosya varsayılan ayarla, **90° sağa**, hemen işlenir.
2. Gerekirse menüden başka bir yön seç: **90° sağa**, **180°** veya **90° sola**. Her seçim orijinal dosyandan baştan başlar; yani 90°'den 180°'ye geçmek toplamda 270° değil 180° verir.
3. `rotated.pdf` dosyasını indir.

Önemli birkaç ayrıntı:

- **Her sayfa aynı yöne döner.** Araç henüz tek tek sayfa seçemiyor (tek sayfa düzeltmeleri için aşağıya bak).
- **Dönüş mevcut olanın üstüne eklenir.** Bir sayfa zaten 90° olarak kayıtlıysa ve 90° sağa seçersen 180°'de biter. Bir görüntüleyici sayfayı yan gösteriyorsa istediğin de budur: sayfayı yanlış göründüğü yöne göre çevir.
- **Hiçbir şey yeniden render edilmez.** Yalnızca döndürme sayısı değişir. Metin seçilebilir kalır, taramalar çözünürlüklerini korur, sıfır kalite kaybedersin.

### Döndürülmüş dosyaya neler aktarılır

Araç PDF'ini yeniden oluşturmak yerine yerinde düzenler; bu yüzden çoğu PDF düzenlemesine göre daha fazlası korunur:

| PDF'in bölümü | Döndürmeden sonra |
|---|---|
| Metin, görseller, vektör grafikler | Değişmez |
| Yer imleri (anahat) | Korunur |
| Doldurulabilir form alanları | Korunur |
| Sayfa etiketleri (i, ii, iii…) | Korunur |
| Başlık ve yazar | Korunur |
| "Producer" alanı | Dosyayı kaydeden kütüphane olan pdf-lib olarak değişir |
| Dijital imzalar | **Artık geçerli değil.** Tüm dosya yeniden yazıldığı için imzalanan baytlar değişir |

Bir belgenin geçerli bir imzası olması gerekiyorsa önce döndür, sonra imzala. Çizilmiş bir imza yeterliyse sonradan [PDF İmzala](/sign-pdf) ile imzalayabilirsin.

Şifreli PDF'ler açık bir mesajla reddedilir. Parola olmadan açılan ama "düzenleme yok" kısıtlaması taşıyan dosyalar da buna dahil, çünkü onlar da şifrelidir. Önce dosyayı yeni bir PDF'e yazdır, ama dikkat: yazdırmak bağlantıları, yer imlerini ve form alanlarını düşürür.

### Diğer uygulamalar aslında ne yapıyor

| Uygulama | Döndür düğmesi ne yapar |
|---|---|
| **Adobe Acrobat Reader (ücretsiz)** | Yalnızca görünümü döndürür. Adobe'nin kendi forum yanıtlarına göre kalıcı döndürme için ücretli Acrobat (Sayfaları Düzenle) gerekiyor. |
| **Mac'te Önizleme** | Sayfaların kendisini döndürür. Döndür'e tıkla (sağa için Option-tıklama). Birkaç sayfa için önce Görüntü → Küçük Resimler'de onları seç. Önizleme değişiklikleri otomatik kaydeder. |
| **iPhone/iPad'de Dosyalar uygulaması** | PDF'i aç, küçük resimleri göstermek için sol kenardan içeri kaydır, bir sayfaya uzun bas ve Sola Döndür ya da Sağa Döndür'ü seç. O sayfaya uygulanır. |
| **Tarayıcı PDF görüntüleyicileri (Chrome, Edge, Firefox)** | Davranış tarayıcıya ve sürüme göre değişir. Aşağıdaki yeniden açma testi aksini kanıtlayana kadar yalnızca görünümü döndürdüğünü varsay. |

Mac'te ya da iPhone'da bu araca hiç ihtiyacın olmayabilir; üstelik o uygulamalar tek bir sayfayı döndürebilir, bu araç döndüremez.

### Döndürmenin gerçekten kalıcı olduğunu kontrol et

Döndürdükten hemen sonra ekrana güvenme. İndirilen dosyada şu üç kontrolü yap:

1. **Kapat ve yeniden aç**, aynı uygulamada. Yalnızca görünümü döndüren bir işlem bu noktada kaybolmuştur.
2. **Farklı bir uygulamada aç**; masaüstü okuyucu kullandıysan tarayıcında, ya da tersi. Her uygulama `/Rotate` değerini aynı şekilde okur.
3. **Kendine gönder** ve telefonunda aç. Orada dik duruyorsa, göndereceğin kişide de dik duracaktır.

Dosya üçünde de doğru görünüyorsa işin bitti.

### Yalnızca bazı sayfalar yan duruyor

Tarayıcılar çoğu zaman karıştırır: sayfaların çoğu dik, birkaç yatay tablo yan. Bu araç her şeyi döndürdüğü için çözüm şu:

1. [PDF Böl](/split-pdf) ile yan sayfaları ayrı bir dosyaya çıkar (geri kalanları da başka bir dosyaya ya da aralıklar halinde).
2. Burada yalnızca o dosyayı döndür.
3. Parçaları [PDF Birleştir](/merge-pdf) ile yeniden bir araya getir. İndirmeden önce listedeki dosya sırasını kontrol et.

Mac'te ya da iPhone'da o sayfaları yukarıda anlatıldığı gibi Önizleme'de veya Dosyalar'da düzeltmek daha hızlıdır.

### Sorun giderme

- **Baş aşağı çıktı.** `rotated.pdf` dosyasını 180° ile yeniden geçir ya da orijinalden ters yönle baştan başla.
- **Burada iyi görünüyor ama başka bir uygulamada yan.** Muhtemelen `rotated.pdf`'e değil, orijinale bakıyorsun. İndirilenler'deki dosya adını kontrol et.
- **Sayfa numaraları yana düştü.** Önce döndür, sonra [PDF'e Sayfa Numarası Ekle](/add-page-numbers) kullan. Numaraları sayfanın döndürmeden sonraki görünümüne göre yerleştirir, böylece gördüğün haliyle sayfanın altına gelirler.
