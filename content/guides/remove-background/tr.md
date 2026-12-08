---
title: Fotoğraftan arka plan kaldırma — pratik rehber
updated: 2026-11-25
---

### Araç aslında ne yapıyor?

Arka plan kaldırıcı, tarayıcınızın içinde bir segmentasyon modeli (IS-Net) çalıştırır. Her pikseli inceler, ana konuya — bir kişi, bir ürün, bir evcil hayvan, bir logo — ait olma ihtimalini hesaplar ve geri kalan her şeyi şeffaf yapar. Kenardaki pikseller yarı şeffaf kalır; saçların ve yumuşak kenarların makasla kesilmiş gibi görünmemesi bu yüzdendir.

Hiçbir şey sunucuya gönderilmez. İndirilen tek şey motorun kendisidir: yaklaşık 56 MB (model ve çalışma ortamı), yalnızca bir kez indirilir. Telefonda bu, yükleme kutusuna dokunduğunuzda, üzerine dosya sürüklediğinizde ya da bir örneği denediğinizde olur. Bilgisayarda ilk sonucun daha hızlı gelmesi için imleci yükleme kutusunun üzerine getirdiğinizde ya da sayfada birkaç saniye geçirdiğinizde de başlayabilir; tarayıcınız veri tasarrufu modundaysa ya da bağlantı yavaşsa bu yapılmaz. Aynı tarayıcıda sonraki kullanımlarda genellikle çok daha hızlı başlar.

### Adım adım

1. **Bir görsel seç** düğmesine dokunun veya bir dosya bırakın. JPG, PNG ve WebP doğrudan modele gider; iPhone'dan gelen HEIC, AVIF ve tarayıcınızın okuyabildiği diğer formatlar önce otomatik olarak PNG'ye çevrilir.
2. Kesme işlemini bekleyin. Dizüstü bilgisayarda birkaç saniye sürer, eski bir telefonda belirgin şekilde daha uzun. Model çalıştığı sürece çubuk hareket etmeye devam eder.
3. Arka planı seçin: **şeffaf**, **beyaz**, **siyah** veya renk seçiciden herhangi bir renk.
4. İndirin. Dosya her zaman `fotografiniz-nobg.png` adında bir PNG'dir.

Her seferinde tek görsel işlenir: model ağırdır, dosyaları tek tek işlemek telefonda sekmenin belleğinin dolmasını önler.

### En temiz sonucu hangi fotoğraflar verir?

Model, çevresinden net biçimde ayrılan tek bir konuda en iyi sonucu verir. Kenarlar en temiz şu durumlarda çıkar:

- konu netse ve arka plan daha yumuşak ya da sadeyse;
- konu ile arka plan arasında renk veya parlaklık farkı varsa (koyu duvar önünde koyu mont zordur);
- konu kadrajın kenarında garip biçimde kesilmemişse.

Cam, duman, kalabalık arka plan önündeki ince tüyler, bisiklet jantı telleri gibi çok ince nesneler ve "konunun" kim olduğu belli olmayan grup fotoğraflarında sonuç daha zayıf olur. Zemindeki gölgeler genelde silinir; ürün fotoğrafı havada süzülüyormuş gibi görünebilir. Gerekirse sonradan yumuşak bir gölge ekleyin.

### Şeffaf, beyaz ya da renkli?

| Kullanım | Seçim | Neden |
|---|---|---|
| Logo, çıkartma, tasarım | Şeffaf | Her arka plana oturur |
| Pazaryeri ilanları, vesikalık tarzı fotoğraflar | Beyaz | Birçok mağaza ve form düz, açık renk arka plan ister |
| Marka rengi, profil kapağı | Özel renk | Tasarımla birebir uyar |

Bir uygulama şeffaf PNG'nizi **siyah** arka planla gösteriyorsa dosyada sorun yoktur: bazı mesajlaşma uygulamaları ve telefon galerileri şeffaflığı siyah gösterir. Görsel bu tür uygulamalarda görüntülenecekse Beyaz'ı seçin.

### Büyük görseller ve dosya boyutu

Çok büyük fotoğraflar işlenmeden önce küçültülür: uzun kenarı 4096 px'i veya yaklaşık 16 megapikseli aşan her şey. Yani 48 MP'lik bir telefon fotoğrafı orijinalinden küçük döner; bu yine de web, sosyal medya ve normal boyutlarda baskı için fazlasıyla yeterlidir.

Şeffaf PNG, JPG'den büyüktür. Düz bir arka plan seçtiyseniz ve bir form için hafif dosya gerekiyorsa [PNG'den JPG'ye](/convert-image) dönüştürün, ardından [200 KB](/compress-image) gibi bir hedefe küçültün. Şeffaf logoları PNG olarak bırakın: JPG şeffaflığı saklayamaz ve doldurur.

### Kesilen görselle sonra ne yapılır?

- Konunun etrafındaki boşluğu [Görseli Kırp](/crop-image) ile temizleyin.
- Yuvarlak profil fotoğrafı için sonucu [Daire Kırpma](/circle-crop) aracından geçirin.
- Tam ölçü için [Görseli Boyutlandır](/resize-image) veya [Profil fotoğrafı](/resize-image) gibi bir hazır ayar kullanın.
- Kendinizin ya da evinizin fotoğrafını paylaşmadan önce orijinal dosyada ne saklı olduğuna [EXIF Görüntüleyici](/exif-viewer) ile bakın. Buradan indirdiğiniz PNG baştan kodlanmış bir görseldir; orijinaldeki kamera bilgileri ve GPS aktarılmaz.

### Sorun çıkarsa

- **"Motor yüklenemedi."** 56 MB'lık indirme yarıda kesildi — genellikle zayıf mobil bağlantı ya da içerik engelleyici yüzünden. Sabit bir bağlantıda *Tekrar dene*'ye dokunun.
- **Telefonda sekme yenileniyor veya çöküyor.** Diğer sekmeleri kapatın ya da fotoğrafı önce [Görseli Boyutlandır](/resize-image) ile küçültün; model çok bellek kullanır.
- **Konunun bir kısmı kayboldu.** Model neyin kalacağını yanlış tahmin etti. Fotoğrafı korumak istediğiniz şeyin etrafından daha dar kırpın ve tekrar deneyin.
