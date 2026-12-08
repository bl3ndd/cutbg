---
title: PDF'ten JPG'ye ve her kalite ayarının arkasındaki çözünürlük
updated: 2026-11-13
---

### Ne elde edersin

PDF'in her sayfası JPG ya da PNG olarak bir görsele dönüştürülür. Tek sayfa, tek bir görsel olarak iner. İki ya da daha fazla sayfa, adları PDF'inden gelen dosyalarla `pages.zip` olarak gelir: `report-page-1.jpg`, `report-page-2.jpg` ve böyle devam eder. Sonuç paneli ilk altı sayfanın önizlemesini gösterir, böylece indirmeden önce kontrol edebilirsin.

Bu araç **sayfaların tamamını** metniyle, görselleriyle resme çevirir. PDF'in içine gömülü fotoğrafları orijinal çözünürlükleriyle dışarı çıkarmaz.

### "Standart", "Yüksek" ve "En yüksek" ne demek

PDF sayfaları punto ile ölçülür, inç başına 72. Kalite ayarı bunu çarpar, yani her seviye sabit bir DPI'dır:

| Ayar | DPI | US Letter sayfa | A4 sayfa |
|---|---|---|---|
| Standart | 72 | 612 × 792 px | 595 × 841 px |
| **Yüksek** (varsayılan) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| En yüksek | 216 | 1836 × 2376 px | 1785 × 2525 px |

Hangisini seçmeli:

- **Standart (72 DPI):** küçük resimler, bir sohbette ya da slaytta önizleme veya telefonda bir sayfaya hızlı bakış. Küçük metin bulanıklaşır.
- **Yüksek (144 DPI):** günlük seçim. Gövde metni tam ekranda temiz okunur; "belgenin fotoğrafını" isteyen yükleme formları ve bir sayfayı sunuma yapıştırmak için de iyidir.
- **En yüksek (216 DPI):** küçük yazılara, tablolara ve çizimlere yakınlaşmak, sayfanın yalnızca bir kısmını kırpmak ya da evde makul bir boyutta yazdırmak için.

300 DPI seçeneği yok. Profesyonel baskı için PDF'in kendisini gönder. Ondan yapılmış her görselden daha net basılır.

Formatı ya da kaliteyi değiştirmek tüm belgeyi hemen yeniden render eder.

### JPG mi PNG mi?

JPG'ler 92 kalitesinde kaydedilir; bu, sıkıştırma bozulmalarının zor fark edildiği yüksek bir ayar. PNG kayıpsızdır. İkisi de şeffaflık tutmaz: ikisi de PDF okuyucunun gösterdiği beyaz sayfa arka planını alır.

İki formatı iki tür sayfada, Chromium'da bu sayfanın kullandığı aynı render koduyla ölçtük. Biri yoğun yazılmış bir metin sayfası, diğeri 300 DPI'lık ofis tarzı bir taramaydı; ikisi de US Letter:

| Ayar | Metin sayfası: JPG | Metin sayfası: PNG | Taranmış sayfa: JPG | Taranmış sayfa: PNG |
|---|---|---|---|---|
| Standart | 196 KB | 209 KB | 163 KB | 835 KB |
| Yüksek | 532 KB | 537 KB | 561 KB | 3,1 MB |
| En yüksek | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

Özetle:

- **Taramalar ve fotoğraflı sayfalar** için JPG, görünür bir kayıp olmadan 4 ila 6 kat daha küçük. JPG kullan.
- **Metin, grafikler ve slayt ekran görüntüleri** için boyutlar birbirine yakın ve PNG harf kenarlarını kusursuz keskin tutar. Görseli düzenleyecek ya da yakınlaştıracaksan PNG seç. [PDF'ten PNG'ye](/pdf-to-png) aynı dönüştürücünün PNG çıktılı hali.
- "Yalnızca JPG" isteyen çoğu yükleme formu Yüksek bir JPG'yi kabul eder. Seninki dosya boyutunu sınırlıyorsa yukarıdaki tabloyla karşılaştır. Normal bir belgenin tek sayfalık Yüksek JPG'si genelde 1 MB'ın epey altındadır.

### Yalnızca bazı sayfaları dönüştürmek

Araç her zaman tüm sayfaları dönüştürür. Uzun bir belgeden tek bir sayfa için önce onu [PDF Böl](/split-pdf) ile kes (*Sayfaları çıkar*'ı kullan, sayfa numarasını yaz), sonra o küçük dosyayı dönüştür. Bu daha da hızlıdır, çünkü 200 sayfalık bir belge En yüksek ayarda, özellikle telefonda, tarayıcıda epey sürebilir.

### Temiz bir sonuç almak

- **Görselde metin bulanık mı?** En yüksek'e geç ya da PDF'in baştan düşük çözünürlüklü bir tarama olup olmadığına bak. Render etmek, orada olmayan ayrıntıyı ekleyemez.
- **Görsel yan mı?** Sayfa, PDF okuyucunda gösterdiği döndürmeyle gelir. Önce PDF'i [PDF Döndür](/rotate-pdf) ile düzelt ya da görseli sonradan [Görseli Döndür ve Çevir](/rotate-image) ile döndür.
- **"Sayfa N render edilemedi."** Tarayıcılar görsel boyutunu sınırlar (iPhone'da yaklaşık 16,7 megapiksel). Posterler, haritalar ve CAD çizimleri gibi aşırı büyük sayfalar sığması için otomatik olarak küçültülür. Yine de biri başarısız olursa cihazın belleği tükenmiştir. Daha düşük bir ayar ya da bir bilgisayar dene.
- **Parola korumalı PDF mi?** Burada açılamaz. Okuyucunda parolasıyla aç, Yazdır → PDF olarak kaydet ile kilitsiz bir kopya kaydet ve onu dönüştür.
- **Eksik yazı tipleri ya da tuhaf karakterler mi?** Render motoru standart yazı tipleri ve Asya karakter eşlemleriyle gelir; bu yüzden Çince, Japonca veya Korece belgeler, yazı tipleri gömülü olmasa bile düzgün render edilir.

### Telefonda

iPhone'da indirilenler Dosyalar → İndirilenler'e düşer. Oradaki bir ZIP'e dokunarak aç, sonra görselleri arşivinde istiyorsan Fotoğraflar'a paylaş. Android'de her şey İndirilenler'e gider.

### Ters yönde

Görselleri değiştirdin ve yine PDF mi lazım? [JPG'den PDF'e](/jpg-to-pdf) onları her sayfada bir görsel olacak şekilde geri birleştirir. Tarama ağırlıklı bir PDF'i dönüştürmeden küçültmek için [PDF Sıkıştır](/compress-pdf) kullan.
