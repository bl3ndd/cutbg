---
title: Bu PDF sıkıştırıcı nasıl çalışır ve ne zaman işe yaramaz
updated: 2026-11-13
---

### Dosyana gerçekte ne oluyor

Çoğu PDF sıkıştırıcı, PDF'in içindeki görselleri küçültmeye çalışır ve gerisine dokunmaz. Bu araç farklı çalışır ve sonucu birine göndermeden önce bunu bilmekte fayda var:

1. Her sayfa, seçtiğin seviyeye göre belirlenen bir çözünürlükte resme dönüştürülür ("render edilir").
2. Bu resim JPEG olarak kaydedilir.
3. Orijinalin sayfa boyutlarıyla birebir aynı, her sayfada bir JPEG olan yeni bir PDF oluşturulur.

Yani çıktı, **sayfa görsellerinden** oluşan bir PDF'tir. Taranmış bir belgede bu hiç kayıp değildir, çünkü sayfalar zaten görseldi. Word'de yazılmış ya da Google Dokümanlar'dan dışa aktarılmış bir belgede ise dosyanın ne olduğunu değiştirir: metin piksele dönüşür.

### Rakamlarla dört seviye

PDF sayfaları punto ile ölçülür (inç başına 72), bu yüzden render ölçeği doğrudan DPI'ya karşılık gelir.

| Seviye | Render çözünürlüğü | JPEG kalitesi | Ne için uygun |
|---|---|---|---|
| Az (daha iyi kalite) | 144 DPI | 82 | Yeniden yazdırabileceğin taramalar, küçük yazılar, çizimler |
| **Önerilen** (varsayılan) | 108 DPI | 65 | Ekranda okuma, e-posta, yükleme portalları |
| Fazla | 86 DPI | 50 | Katı bir boyut sınırının altına inmek |
| Aşırı | 72 DPI | 40 | Son çare. Küçük metinler zor okunur |

Seviyeyi değiştirdiğinde dosya hemen yeniden sıkıştırılır; böylece hepsini deneyip hâlâ rahat okunan en küçüğünü tutabilirsin. %100 yakınlaştır ve sayfadaki en küçük metne bak: dipnotlar, kaşeler, tablodaki rakamlar. Düşük seviyelerde ilk bozulan yerler bunlardır.

### Hangi boyutları bekleyebilirsin

Tipik bir ofis taramasına benzeyecek şekilde hazırlanmış bir test dosyasında ölçtük: kirli beyaz kâğıda 300 DPI'da taranmış, JPEG olarak kaydedilmiş 5 US Letter sayfası, toplam **10,0 MB**. Bu sayfanın kullandığı aynı kodla, Chromium'da çalıştırdık:

| Seviye | Sonuç | Kazanç |
|---|---|---|
| Az | 1,81 MB | −%82 |
| Önerilen | 0,87 MB | −%91 |
| Fazla | 0,53 MB | −%95 |
| Aşırı | 0,29 MB | −%97 |

Yani seviyeye bağlı olarak sonuç sayfa başına kabaca 60 ile 380 KB arasında çıkıyor. Fotoğraflı ya da çok greli sayfalar her aralığın üst ucuna, temiz siyah-beyaz sayfalar alt ucuna düşer. Senin sonuçların farklı olacaktır ama taramalar genelde birkaç kat küçülür.

Aynı test 5 sayfalık **yalnızca metin** içeren bir PDF'te (6 KB) tam tersi sonucu verdi. Çıktı 0,46 ile 2,1 MB arasındaydı, yani yüz kat *daha büyük*; çünkü bir sayfanın resmi, onu tarif eden birkaç karakterden çok daha ağırdır.

### "Bu PDF zaten kompakt"

Sıkıştırılmış dosya orijinalle aynı boyutta ya da daha büyük çıkarsa, indirme yerine bu mesajı görürsün. Bu neredeyse her zaman PDF'in metin tabanlı olduğu ya da zaten iyi sıkıştırıldığı anlamına gelir. İşe yaramayacak şeyler:

- **Daha güçlü bir seviye.** Aşırı bile orijinali geçemediyse burada hiçbir şey geçemez.
- **İki kez çalıştırmak.** İkinci geçiş, bir resmin resmini yeniden render eder. Kalite kaybeder, çok az kazandırır.

Hâlâ çok büyük olan, metin ağırlıklı bir PDF için işe yarayanlar:

- **Onu oluşturan uygulamadan yeniden dışa aktar.** Word, Pages ve Google Dokümanlar PDF dışa aktarır. Büyük bir metin PDF'inde genelde devasa fotoğraflar gömülüdür; önce onları [Görsel Sıkıştır](/compress-image) ile küçült ve yeniden dışa aktar.
- **Mac'te Önizleme'nin kendi filtresi:** Dosya → Dışa Aktar → Quartz Filtresi → *Dosya Boyutunu Küçült*. Apple sonucun orijinalden düşük kalitede olabileceği konusunda uyarıyor, görselleri kontrol et.
- **Böl.** Sorun ek boyutu sınırıysa (kişisel Gmail 25 MB'a izin verir), [PDF Böl](/split-pdf) ile yapılmış iki yarıyı göndermek çoğu zaman daha kolaydır.

### Sıkıştırılmış dosyada neleri kaybedersin

İndirme ekranı bununla ilgili bir uyarı gösterir; tam liste şu:

- **Metin seçilemez, aranamaz, kopyalanamaz.** Ctrl+F hiçbir şey bulmaz, ekran okuyucuların okuyacak bir şeyi kalmaz.
- **Bağlantılar çalışmaz**; hem web bağlantıları hem de içindekiler tablosundaki "sayfaya git" bağlantıları.
- **Form alanları düzleştirilir.** İçlerine yazılanlar görünür kalır ama artık düzenleyemezsin.
- **Yer imleri, ekler ve belge bilgileri** (başlık, yazar) aktarılmaz, çünkü yeni dosya sıfırdan oluşturulur.
- **Dijital imzalar gider.** Sertifikalı bir imza, yeniden oluşturulmuş bir dosyada hayatta kalamaz; bu yüzden imzası geçerli kalması gereken bir PDF'i asla sıkıştırma.

Kalanlar: sayfaların sayısı ve sırası, her sayfanın boyutu ve yönü ve her şeyin nasıl *göründüğü*; sayfada görünen vurgular ve yorumlar dahil.

### Bu aracı ne zaman kullanmamalısın

- **Online iş başvuruları için özgeçmişler.** Aday takip sistemleri metin katmanını okur, rasterleştirilmiş bir özgeçmişte ise metin katmanı yoktur.
- **İnsanların içinde arama yapması gereken sözleşmeler ve kılavuzlar** ya da birinin hâlâ doldurması gereken formlar.
- **Profesyonel baskıya gidecek her şey.** 108 DPI ekranda iyidir, kâğıtta yumuşak kalır. Mecbursan *Az* (144 DPI) kullan.

Taramalar, telefon kamerasıyla çekilmiş belgeler, görsel ağırlıklı broşürler ve PDF'e çevrilmiş fotoğraf albümleri için ise tam da doğru araç.

### Karşılaşabileceğin hatalar

- **Parola korumalı PDF.** Araç şifreli dosyaları açamaz. Dosyayı PDF okuyucunda parolasıyla aç, Yazdır → PDF olarak kaydet ile kilitsiz bir kopya oluştur ve onu sıkıştır.
- **"Sayfa N render edilemedi."** Tarayıcılar bir canvas'ın ne kadar büyük olabileceğini sınırlar (iPhone'da yaklaşık 16,7 megapiksel). Posterler ve teknik çizimler gibi çok büyük sayfalar, sığması için daha düşük çözünürlükte render edilir; belleği az olan bir telefonda yine de bir sayfa başarısız olabilir. Bir bilgisayarda dene.

Dosya `compressed.pdf` olarak iner. Bütün iş tarayıcı sekmende yapılır, hiçbir şey yüklenmez.

### İlgili araçlar

- Fotoğrafları PDF'e koymadan *önce* küçült: [Görsel Sıkıştır](/compress-image)
- Fotoğraf ya da taramalardan PDF oluştur: [JPG'den PDF'e](/jpg-to-pdf)
- Önce ihtiyacın olmayan sayfaları çıkar: [PDF Sayfalarını Sil](/delete-pdf-pages)
