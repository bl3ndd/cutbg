---
title: "Süresi hiç dolmayan QR kodlar: türler, baskı boyutu ve içlerinde ne var"
updated: 2026-11-30
---

### Oluşturucu ne yapar

Bir tür seç, alanları doldur; sen yazdıkça önizleme yeniden çizilir. Altı tür var:

- **Bağlantı** — bir web adresi. `https://` olmadan `example.com` yazarsan senin için eklenir; aksi halde birçok telefon kamerası kodu açmayı önermek yerine düz metin olarak gösterir.
- **Metin** — geri kalan her şey, tam yazdığın gibi kodlanır: bir not, bir seri numarası, kısa bir mesaj.
- **Wi-Fi** — ağ adı, şifre ve güvenlik türü. Telefonlar kimsenin şifre yazmasına gerek kalmadan ağa bağlanmayı önerir.
- **Kişi** — bir kartvizit (vCard 3.0): ad, telefon, e-posta, şirket, unvan, web sitesi, adres. Telefonlar onu yeni kişi olarak kaydetmeyi önerir.
- **E-posta** — adresi ve istersen konuyu ve metni önceden doldurulmuş yeni bir e-posta açar.
- **SMS** — bir numaraya, istersen mesajı önceden yazılmış bir kısa mesaj açar.

Bir **PNG** (1024 × 1024 px) ya da her boyutta keskin kalan bir **SVG** indirebilirsin. Kodun ve arka planın rengini, kenar boşluğunu ve hata düzeltmeyi değiştirebilir, ortaya bir logo ekleyebilirsin.

Boşuna aramaman için, yapmadıkları:

- **Dinamik kod yok.** Bastıktan sonra kodun gittiği yeri değiştiremezsin (nedeni aşağıda).
- **Tarama istatistiği yok.** Taramaları kimse saymıyor — ne biz ne de bir takip bağlantısı.
- **Toplu oluşturma yok**, yani bir tablodan yüzlerce kod üretilmez. Her seferinde bir kod.

### Statik ve dinamik: bunların süresi neden hiç dolmaz

İki tür QR kod vardır. **Statik** kod içeriğin kendisini taşır: bağlantı, Wi-Fi şifresi ya da kartvizit siyah-beyaz desenin içine yazılır. **Dinamik** kod bir servise giden kısa bir bağlantı taşır ve servis seni asıl adresine yönlendirir. Hedefi sonradan düzenlemeyi ve taramaları saymayı mümkün kılan şey bu yönlendirmedir — ve servis kapanırsa ya da ücretsiz deneme biter de yönlendirme kapatılırsa kodun çalışmayı bırakmasının nedeni de budur.

Buradaki her kod statiktir. Kod ile içeriği arasında hiçbir şey yok, bu yüzden içerik çalıştığı sürece çalışır: bağlantı sayfa yayında olduğu sürece, Wi-Fi kodu sen şifreyi değiştirene kadar çalışır. İşin öbür yüzü, bir yazım hatasının kalıcı olmasıdır. Toplu baskıdan önce önizlemeyi telefonunla tara.

### Her türün içinde aslında ne var

Biçimler, telefon kameralarının anladığı standart biçimlerdir; yani bir kodun ne taşıdığını kontrol edebilirsin:

| Tür | Kodlanma biçimi |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Kişi | `BEGIN:VCARD` … `END:VCARD`, sürüm 3.0 |
| E-posta | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Kodların doğru okunmasını sağlayan birkaç ayrıntı:

- Wi-Fi kodlarında, ağ adı ya da şifre içindeki `\ ; , : "` karakterlerinin önüne ters eğik çizgi konur. Bu olmasa `cafe;2024` gibi bir şifre noktalı virgülde kesilir ve telefon yanlış şifreyi denerdi.
- **Gizli ağ**, `H:true` ekler; böylece telefonlar adını yayınlamayan bir ağı arar.
- Açık bir ağa (güvenlik "Yok") hiç şifre eklenmez.
- Boş kişi alanları atlanır, bu da kodu küçük tutar. Telefon numaralarındaki boşluklar, tireler ve parantezler kaldırılır.

### Kod ne kadar büyür

Ne kadar çok şey kodlarsan kodun o kadar çok kareye (modüle) ihtiyacı olur. Bu oluşturucuda ölçülen değerler:

| İçerik | Boyut | L | M | Q | H |
|---|---|---|---|---|---|
| Kısa bağlantı | 23 bayt | 25 | 25 | 29 | 29 |
| Sayfa bağlantısı | 39 bayt | 29 | 29 | 33 | 37 |
| Takip parametreli bağlantı | 108 bayt | 41 | 45 | 49 | 57 |
| Wi-Fi ağı | 44 bayt | 29 | 33 | 33 | 37 |
| Ad, şirket, telefon, e-posta, web sitesi içeren kişi | 157 bayt | 49 | 53 | 61 | 69 |

Sayılar, kenar boşluğu hariç bir kenardaki modül sayısıdır. Tek bir kodun alabileceği en fazla veri L seviyesinde 2.953 bayt, H seviyesinde 1.273 bayttır. Bunu aşarsan oluşturucu verinin çok uzun olduğunu söyler.

Latin alfabesi dışındaki harfler daha fazla yer kaplar: bir Tayca ya da Japonca karakter 3 bayttır, bu yüzden Tayca bir cümle aynı uzunluktaki İngilizce bir cümleden daha yoğun bir kod oluşturur.

### Baskı: boyut, kenar boşluğu, kontrast

**10:1 pratik kuralı.** Bir telefon kodu, genişliğinin yaklaşık on katı uzaklıktan okuyabilir. 30 cm'den okunan bir kod (kartvizit, menü) yaklaşık 3 cm; 1 m'den (poster) yaklaşık 10 cm; 3 m'den (vitrin) yaklaşık 30 cm olmalı. Bu en az değerdir. Loş ışıkta ya da eski telefonlar için daha büyük yap.

**Modül boyutu, kod boyutundan daha önemlidir.** 3 cm genişlikte, 29 modüllü bir bağlantı kodunun modülleri yaklaşık 1 mm olur; bu oldukça güvenlidir. H seviyesinde 69 modüllü bir kartvizitte modüller yaklaşık 0,43 mm olur; bu da ucuz yazıcılar için sınırdadır. Bir kişi kodu yoğun çıkarsa ihtiyacın olmayan alanları çıkar, hata düzeltmeyi düşür ya da daha büyük bas.

**PNG mi SVG mi.** PNG 1024 px genişliğindedir; ekranlar için ve 300 dpi'da yaklaşık 8,7 cm'ye kadar baskılar için yeterlidir. Daha büyük her şey için ya da matbaa vektörel dosya istediğinde SVG kullan.

**Kenar boşluğunu bırak.** Standart, kodun çevresinde dört modüllük boş bir kenar ister ve buradaki varsayılan da budur. Okuyucular kodun kenarlarını bulmak için onu kullanır. Bu boşluğu kırpmak ya da metni veya bir çerçeveyi koda yapıştırmak, basılı bir kodun okunmamasının yaygın bir nedenidir. Beyaz alanı tasarımında kendin ekleyeceksen ancak o zaman 0 yap.

**Açık üzerinde koyu.** Okuyucular tonu değil parlaklığı karşılaştırır. Kod arka plandan daha açıksa (birçok okuyucunun okuyamadığı ters bir kod) ya da kontrast 3:1'in altındaysa oluşturucu seni uyarır. Beyaz üzerinde lacivert bir kod sorunsuzdur. Orta gri üzerinde orta mavi bir kod ise sana okunaklı görünse bile sorunludur.

### Hata düzeltme ve logolar

Hata düzeltme, okuyucunun kodun hasar görmüş ya da kapanmış bir kısmını yeniden kurmasını sağlayan yedek veridir: yaklaşık **L'de %7, M'de %15, Q'da %25 ve H'de %30**. Daha fazla düzeltme daha yoğun bir kod demektir. Varsayılan M'dir, çünkü kodu kalabalıklaştırmadan normal yıpranmayı karşılar.

Logo eklediğinde, kod genişliğinin %20'sini kaplar ve arka plan renginde bir zeminin üzerinde durur. Hata düzeltme o zaman **H** olur ve logoyu kaldırana kadar öyle kalır. Logo ortadan kare olarak kırpılır. Kendi arka planı olan bir logo, önce [arka planını kaldırırsan](/remove-background) ya da [yuvarlak bir sürümünü](/circle-crop) yaparsan genelde daha iyi görünür.

Logo, hata düzeltme payının bir kısmını tüketir; geriye kir, kırışıklık ve parlama için daha az pay kalır. Sadece ekranı değil, her zaman basılı kodu da deneyerek tara.

### Gizlilik

Her şey tarayıcında olur. Wi-Fi şifreleri, telefon numaraları ve bağlantılar hiçbir yere gönderilmez: kodu üreten bir sunucu da, hesap da yok.

Birkaç kodu tek bir yazdırılabilir sayfaya koymak için onları PNG olarak indir ve [görselden PDF'e](/image-to-pdf) ile birleştir.
