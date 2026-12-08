---
title: Acrobat olmadan PDF'ten sayfa nasıl silinir
updated: 2026-11-13
---

### Nasıl çalışır

1. Yukarıdaki kutuya bir PDF bırak. Kaç sayfası olduğunu görürsün.
2. **Silinecek sayfalar** alanına kaldırmak istediğin sayfaları yaz, örneğin `2,5-7`.
3. **Sayfaları sil** düğmesine tıkla. Araç, listelemediğin tüm sayfalardan yeni bir PDF oluşturur ve kaç sayfa kaldığını söyler.
4. `edited.pdf` dosyasını indir. Orijinalin olduğu gibi kalır.

Sayfa numaraları 1'den başlar, PDF okuyucunun sayfa kutusunun saydığı gibi. Bu her zaman altbilgide basılı olan numarayla aynı değildir.

### Silinecek sayfaları yazmak

| Amaç | Yazılacak (20 sayfalık bir dosyada) |
|---|---|
| Kapağı çıkar | `1` |
| Son sayfayı çıkar | `20` |
| İlk üçünü ve sonuncuyu çıkar | `1-3,20` |
| Her bölümden sonraki boş sayfayı çıkar | `6,11,17` |
| Ortadaki bir bloğu çıkar | `8-12` |

Kutu yazdıklarını nasıl okur:

- Boşlukların önemi yok, sıranın da (`7,2`, `2,7` ile aynı işi görür). `7-5` gibi ters yazılmış bir aralık da yine 5'ten 7'ye kadar olan sayfalar demektir.
- Bir sayfayı iki kez yazmak sorun değil. Yalnızca bir kez silinir.
- Son sayfadan büyük bir numara, geçerli aralığı gösteren bir hata verir; böylece yarım düzenlenmiş bir dosyayla kalmazsın.
- Tüm sayfaları silemezsin. En az bir tanesini bırak.

### Boş sayfaları kaldırmak

Araç boş sayfaları kendiliğinden algılamaz. Hangilerini çıkaracağını sen söylersin. Onları bulmanın hızlı yolu okuyucunun küçük resim şeridi: Önizleme'de Görüntü → Küçük Resimler'i seç. Acrobat Reader'da ya da tarayıcı görüntüleyicisinde kenar çubuğunu aç. Boş sayfaların numaralarını not al, sonra liste halinde yaz.

Çift taraflı tarayan tarayıcılar çoğu zaman her yaprağın arkasına boş bir sayfa ekler. 10 yapraklık bir taramada bunlar çift sayfalara düşer, yani liste `2,4,6,8,10,12,14,16,18,20` olur. Yine de önce küçük resimlere bak. Üzerinde tek satır yazı olan bir arka sayfa, küçük resim boyutunda boş görünmeyebilir.

### Yer imleri, bağlantılar ve formlara ne olur

Yeni dosya, eski dosyadan sayfa kesilerek değil, yalnızca tuttuğun sayfalardan oluşturulur. Bu temiz bir sonuç verir, ama belgenin bütününe ait olan şeyler aktarılmaz:

| PDF'in bölümü | `edited.pdf` içinde |
|---|---|
| Sayfa içeriği: metin, görseller, taramalar | Değişmez, metin seçilebilir kalır |
| Sayfa boyutları ve yönü | Değişmez, sayfa sayfa |
| Yer imleri (anahat) | Kaldırılır, tuttuğun sayfaları gösterenler dahil |
| Diğer sayfalara giden tıklanabilir bağlantılar | Hedef sayfa hâlâ dursa bile çalışmaz |
| Web sitelerine giden bağlantılar | Çalışmaya devam eder |
| Doldurulabilir form alanları | Artık çalışan bir form değildir. Kutularda yazılanlar görünmeye devam edebilir |
| Sayfa etiketleri (i, ii, iii…) | Kaldırılır. Görüntüleyici düz 1, 2, 3 diye sayar |
| Başlık ve yazar | Kaldırılır |
| Dijital imzalar | Gider. Gerekirse kısaltılmış belgeyi yeniden imzala |

Çalışan bir formu ya da yer imlerini korumak zorundaysan sayfaları Önizleme'de veya Acrobat'ta sil. Bu uygulamalar mevcut belgeyi düzenler.

### Silmek karartmak değildir

Sildiğin sayfalar sonuçta görünmez. Ama araç, tuttuğun sayfaların başvurduğu her şeyi kopyalar ve burada bir incelik var. Tuttuğun bir sayfada **sildiğin bir sayfaya giden tıklanabilir bir bağlantı** varsa (örneğin içindekiler tablosundaki bir satır), silinen sayfanın verisi dosyaya gizli bir artık olarak kopyalanabilir. Hiçbir okuyucuda görünmez, ama dosyanın ham içeriğini kurcalayan biri onu bulabilir.

Yani sayfaları gizli oldukları *için* kaldırıyorsan ve belgede iç bağlantılar varsa (içindekiler sayfaları, "bkz. sayfa 12" bağlantıları), onları burada öylece silme. Önce Yazdır → PDF olarak kaydet ile düz bir kopya oluştur, sonra sayfaları o kopyadan sil. Tuttuğun bir sayfanın *üzerindeki* gizli metin için sayfa silme değil, gerçek bir karartma (redaksiyon) gerekir.

### Cihazında zaten olanlarla yapmak

- **Mac (Önizleme):** Görüntü → Küçük Resimler, sayfaları seç (birden fazlası için Command-tıklama), Delete'e bas. Önizleme değişiklikleri otomatik kaydeder; orijinali korumak istiyorsan önce dosyayı çoğalt.
- **iPhone/iPad (Dosyalar):** PDF'i aç, küçük resimleri göstermek için sol kenardan içeri kaydır, bir sayfaya uzun bas ve Sil'e dokun.
- **Windows:** yerleşik bir sayfa düzenleyici yok. Yaygın numara, sayfa aralığına yalnızca istediğin sayfaları yazıp **Yazdır → Microsoft Print to PDF** kullanmaktır. Basit belgelerde işe yarar, ama yazdırılmış kopya bu araçta olduğu gibi bağlantıları, yer imlerini ve doldurulabilir alanları kaybeder.

### Silmek, bölmek ya da çıkarmak?

- Birkaç sayfayı kaldırıp tek dosya tutmak: bu araç.
- Çok sayfa arasından yalnızca birkaçını tutmak: atacağın her şeyi listelemektense [PDF Böl](/split-pdf) aracında (Sayfaları çıkar) *tutacaklarını* yazmak daha kolay.
- Bir dosyayı birkaç küçük dosyaya ayırmak: yine [PDF Böl](/split-pdf).
- Yan duran sayfaları silmek yerine düzeltmek: [PDF Döndür](/rotate-pdf).

### Kilitli dosyalar

PDF şifreliyse araç bunu, dosyayı seçtiğin anda, sen daha bir şey yazmadan söyler. Parola olmadan açılan ama düzenlemeyi engelleyen dosyalar da buna dahil. Dosyayı onu gösterebilen bir okuyucuda aç, yeni bir PDF'e yazdır ve sayfaları o kopyadan sil.

### Dosya küçülür mü?

Genellikle evet, çünkü yalnızca kalan sayfaların kullandığı yazı tipleri ve görseller kopyalanır. Yine de bu orijinalin nasıl oluşturulduğuna bağlı, o yüzden buna güvenmeden önce boyutu kontrol et. Dosya e-postayla göndermek için hâlâ çok büyükse, ardından [PDF Sıkıştır](/compress-pdf) ile geçir.
