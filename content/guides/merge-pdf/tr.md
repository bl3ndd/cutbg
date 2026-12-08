---
title: PDF dosyaları nasıl birleştirilir — sıra, sayfa boyutları ve kaybolanlar
updated: 2026-11-13
---

### Nasıl çalışır

1. Birleştirmek istediğin tüm PDF'leri **tek seferde** seç: dosya seçicide Shift- ya da Command/Ctrl-tıklama ile işaretle veya hepsini aynı anda kutuya sürükle.
2. Araç onları numaralı bir liste halinde gösterir (1., 2., 3.…) ve hemen o sırayla birleştirir.
3. İndirme düğmesinin altındaki satıra bak: kaç PDF girdiğini ve kaç sayfa çıktığını gösterir. `merged.pdf` dosyasını indir.

İnsanları şaşırtan iki şey:

- **Her yeni seçim eskisinin yerini alır.** Zaten seçtiğin üç dosyaya dördüncüsünü ekleyemezsin. Dördünü birlikte yeniden seç. Dosyaların farklı klasörlerdeyse önce hepsini tek bir klasöre kopyala.
- **PDF olmayan dosyalar sessizce atlanır.** Üç PDF ve bir JPG bırakırsan, birleştirilmiş üç PDF alırsın. Görselleri dahil etmek için önce onları [JPG'den PDF'e](/jpg-to-pdf) veya [Görselden PDF'e](/image-to-pdf) ile PDF'e çevir, sonra birleştir.

### Sırayı doğru ayarlamak

Numaralı liste, birleştirilmiş dosyanın sırasının *ta kendisidir*. Önce 1. dosyanın 1. sayfası gelir, sonra 1. dosyanın tamamı, sonra 2. dosya ve böyle devam eder. Sıra, dosya seçicinden ya da sürüklemeden gelir. Listede henüz sürükleyerek yeniden sıralama yok.

Liste yanlış sırada çıkarsa:

- Dosyaları istediğin gibi sıralanacak şekilde yeniden adlandır: `01 kapak.pdf`, `02 rapor.pdf`, `03 ek.pdf`. Baştaki sıfırlar `10`'un `2`'den önce sıralanmasını engeller.
- Ada göre sıralanmış bir klasörden yeniden seç ve listeyi kontrol et.
- Ya da aşamalı birleştir: ilk ikisini birleştir, sonra o sonucu bir sonraki dosyayla birlikte seç.

İndirmeden önce numaralı listeye mutlaka bir göz at. Sıranın göründüğü tek yer orası.

### Karışık sayfa boyutları

Araç hiçbir şeyi yeniden boyutlandırmaz. Her sayfa kendi boyutunu ve yönünü korur; yani bir A4 rapor, bir US Letter formu ve yatay bir tablo çıktısı tek dosyada orijinal boyutlarıyla yer alır. Okuyucular onları öyle gösterir. Yazdırırken, farklı boyuttaki sayfaların kâğıda sığması için yazdırma penceresindeki ölçekleme seçeneğine bak.

Genelde istediğin de budur, çünkü hiçbir şey ezilmez ya da kırpılmaz. Bir dosya tarayıcıdan yan çıktıysa, birleştirmeden önce [PDF Döndür](/rotate-pdf) ile düzelt. Döndürme bir dosyadaki tüm sayfaları çevirir, bu yüzden bunu yan sayfalar hâlâ kendi dosyalarındayken yap.

### PDF'ler birleştirilince neler kaybolur

Birleştirilmiş dosya, dosyalarının sayfalarından derlenmiş yeni bir PDF'tir. Sayfalar eksiksiz gelir, ama her belgenin bütününe ait olan şeyler geride kalır:

| PDF'in bölümü | `merged.pdf` içinde |
|---|---|
| Metin, görseller, taramalar | Değişmez. Metin seçilebilir kalır, hiçbir şey yeniden sıkıştırılmaz |
| Sayfa boyutu ve yönü | Sayfa başına korunur |
| Web sitelerine giden bağlantılar | Çalışmaya devam eder |
| Başka bir sayfaya atlayan bağlantılar | Çalışmaz |
| Yer imleri (anahat) | Dahil edilmez |
| Doldurulabilir form alanları | Artık doldurulamaz. Önceden yazılanlar sayfada görünmeye devam edebilir |
| Sayfa etiketleri (i, ii, iii…) | Dahil edilmez. Sayfalar 1'den N'ye sayılır |
| Başlık, yazar ve diğer özellikler | Dahil edilmez |
| Dijital imzalar | Dahil edilmez; imzalı bir dosya birleştirildiği anda "imzalı" olmaktan çıkar |

Bu yüzden **formları doldurmayı ve belgeleri imzalamayı en sona bırak**, son dosya derlendikten sonra. Birleştirme sırasında yer imlerini ya da çalışan bir formu korumak zorundaysan, Mac'te Önizleme'yi ya da anahatları ve form alanlarını birleştirebilen bir masaüstü PDF düzenleyiciyi kullan.

### Parola korumalı dosyalar

Birleştirmeden önce her dosya kontrol edilir. İçlerinden biri şifreliyse birleştirme durur ve hata o dosyanın adını verir. Böylece boş sayfalı birleştirilmiş bir dosya almak yerine hangisini düzelteceğini bilirsin. Parola olmadan açılan ama düzenlemeyi engelleyen dosyalar da şifreli sayılır.

Düzeltmek için kilitli dosyayı okuyucunda aç (isterse parolayla), yeni bir PDF'e yazdır (Mac'te **PDF olarak kaydet**, Windows'ta **Microsoft Print to PDF**) ve o kopyayı birleştir. Yazdırılmış kopya kendi bağlantılarını ve form alanlarını kaybeder, ama bir hesap özeti ya da taranmış bir mektup için bunun önemi yok.

### Sınırlar

Araç dosya ya da sayfa sayısını sınırlamaz. Her şey tarayıcının belleğinde çalışır, yani gerçek sınır cihazın. Çok büyük taramalarda bir telefonun belleği tükenebilir. Takılırsa daha küçük gruplar halinde birleştir ve sonra sonuçları birleştir, ya da önce en ağır dosyaları [PDF Sıkıştır](/compress-pdf) ile küçült.

Sayfalar yeniden sıkıştırılmadan, olduğu gibi kopyalanır; bu yüzden birleştirilmiş dosyanın orijinallerin toplamından küçük olmasını bekleme.

### Mac'te web sitesi olmadan birleştirmek

Önizleme'de PDF'leri aç, her birinde Görüntü → Küçük Resimler'i seç ve küçük resimleri bir kenar çubuğundan diğerine sürükle. Bütün bir dosyayı eklemek için simgesini Finder'dan kenar çubuğuna sürükle. Önizleme değişikliği üzerine bıraktığın dosyaya kaydeder; orijinali korumak istiyorsan önce onu çoğalt.

### Birleştirdikten sonra

- Birleştirilmiş dosya boyunca kesintisiz tek bir numara dizisi ekle: [PDF'e Sayfa Numarası Ekle](/add-page-numbers). Önce birleştir, sonra numarala.
- Birleştirilmiş dosyada ihtiyacın olmayan sayfaları çıkar: [PDF Sayfalarını Sil](/delete-pdf-pages).
- Yalnızca bir kısmını mı göndermen gerekiyor? [PDF Böl](/split-pdf).
