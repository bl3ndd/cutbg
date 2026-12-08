---
title: "Daire kırpma: yuvarlak PNG'ler, şeffaflık ve avatar boyutları"
updated: 2026-11-13
---

### Araç ne üretir

Bir görsel bırak, **köşeleri şeffaf, yuvarlak bir PNG** al. Ayar yok: araç görselin ortasından en büyük kareyi alır, içinden pürüzsüz (kenar yumuşatmalı) bir daire keser ve dairenin dışındaki her şeyi tamamen şeffaf yapar.

- **Boyut:** çap, görselinin kısa kenarına eşittir. 4032 × 3024'lük bir telefon fotoğrafı 3024 × 3024 olur; 1080 × 1920'lik bir ekran görüntüsü 1080 × 1080 olur. Hiçbir şey büyütülmez ya da küçültülmez.
- **Format:** ne yüklersen yükle (JPG, PNG, WebP, HEIC…) her zaman PNG, çünkü şeffaf köşeleri yalnızca PNG korur.
- **Ad:** orijinal ad artı `-circle`, örneğin `me-circle.png`.
- **Çok büyük görseller** (yaklaşık 16,7 megapikselin üzeri) önce küçültülür, çünkü tarayıcılar daha büyük canvas'lar çizemez. Bu olduğunda bir not seni bilgilendirir.

### Konu ortada değilse

Daire her zaman ortalıdır, bu yüzden bir grup fotoğrafında kenara yakın bir yüz kesilir. İki adımda düzelt:

1. Fotoğrafı [Görseli Kırp](/crop-image) ile aç, **1:1** seç ve kareyi, yüz etrafında boşlukla ortada duracak şekilde sürükle.
2. O kareyi buraya bırak. Zaten kare olduğu için daire seçiminin dört kenarına da değer; ne çerçevelediysen onu alırsın.

Karenin köşelerindeki her şey kaybolur. Baş ve omuz çekiminde saçın tepesini ve çeneyi çerçevenin epey içinde tut.

### Yuvarlak bir dosyaya gerçekten ihtiyacın var mı?

Sosyal profiller için genelde hayır. Çoğu platform **kare** bir yükleme alır ve gösterirken kendi maskesini uygular (bir daire ya da bazı uygulamalarda köşeleri yuvarlatılmış kare). Oraya şeffaf, yuvarlak bir PNG yüklemek bir şey kazandırmaz ve aşağıda anlatılan arka plan sorununa yol açabilir.

Yuvarlak PNG, düzeni *senin* kontrol ettiğin ve hiçbir şeyin onu senin yerine maskelemeyeceği durumlarda doğru seçimdir: e-posta imzaları, slaytlar, belgeler, "ekibimiz" sayfaları, çıkartmalar ve rozetler.

### Resmi avatar gereksinimleri (Kasım 2026'da kontrol edildi)

Her platformun kendi yardım sayfalarından. Bir platform piksel boyutu yayımlamıyorsa biz de tahmin etmiyoruz.

| Platform | Boyut gereksinimi | Dosya sınırı | Formatlar |
|---|---|---|---|
| LinkedIn (profil fotoğrafı) | 400 × 400 ile 7680 × 4320 px arası | 8 MB | PNG, JPG (GIF yok) |
| LinkedIn (şirket Sayfası logosu) | önerilen 400 × 400, en az 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | önerilen 400 × 400 | 2 MB | JPEG, GIF, PNG |
| YouTube | 98 × 98 px'te gösterilir | 15 MB | JPG, GIF, BMP, PNG (animasyonlu GIF yok) |
| Facebook Sayfası | 320 × 320 yükle; 176 × 176 (masaüstü), 196 × 196 (telefon) gösterilir | — | — |
| Slack | en az 512 × 512, en fazla 1024 × 1024 | — | — |
| GitHub | önerilen yaklaşık 500 × 500, 3000 × 3000'in altında | 1 MB | PNG, JPG, GIF |

Bu tablodan iki pratik sonuç. Slack en az 512 × 512 istiyor, yani 400 px'lik bir görselden kesilmiş yuvarlak bir avatar orada fazla küçük kalır. GitHub'ın 1 MB sınırı ise tam boyutlu yuvarlak bir PNG ile kolayca aşılır: bir telefon fotoğrafından tam çözünürlükte kesilip PNG olarak kaydedilmiş bir daire neredeyse kesinlikle 1 MB'ın üstünde olur; bu yüzden önce onu [Görseli Boyutlandır](/resize-image) ile küçült.

### Şeffaf bir avatar neden beyaz ya da siyah arka planla görünür

Kusursuz yuvarlak bir PNG yaptın, yükledin ve şimdi dairenin arkasında beyaz ya da siyah bir kare var. Olağan nedenler:

- **Platform onu JPEG'e çevirdi.** Servisler yer kazanmak için yüklenen avatarları çoğu zaman yeniden kaydeder ve JPEG şeffaflık saklayamaz. Şeffaf köşelerin *bir şeyle* doldurulması gerekir ve sonuç yazılıma bağlıdır: kimi beyazla, kimi siyahla doldurur. Bir tarayıcının kendi JPEG kodlayıcısını test ettik: şeffaf köşeler siyah çıktı (`#040000`).
- **Platform kendi arka planını gösteriyor.** Avatar çerçevesi köşeleri yuvarlatılmış bir kareyse ya da uygulama resmini renkli bir kutucuğun üstüne çiziyorsa, şeffaf köşelerden o renk görünür.
- **Sorun dosyada değil, görüntüleyicide.** Bazı galeriler, sohbet önizlemeleri ve dosya yöneticileri şeffaf alanları siyah, gri ya da beyaz üzerine çizer. Dosya hâlâ şeffaftır; kontrol etmek için bir sayfaya yerleştir ya da tarayıcıda aç.

Çözüm her durumda aynı: köşelere gerçek bir renk ver. Fotoğrafı [Görsel Arka Planı Sil](/remove-background) ile geçir, orada düz bir arka plan rengi seç ve o kareyi ya doğrudan yükle ya da ardından daire olarak kırp. Böylece bir platformun dolduracağı bir şey kalmaz.

### Yuvarlak avatar için PNG mi JPG mi?

| | PNG (bu aracın çıktısı) | JPG |
|---|---|---|
| Şeffaf köşeler | Korunur | İmkânsız; köşeler düz bir renkle dolar |
| Fotoğraf için dosya boyutu | Büyük | Birkaç kat daha küçük |
| En uygun olduğu yer | İmzalar, slaytlar, renkli arka planlı web sayfaları | Zaten daireye maskeleyen platformlar |

JPG gerekiyorsa (örneğin katı bir yükleme sınırı yüzünden) [PNG'den JPG'ye](/convert-image) ile dönüştür: köşeler beyaz olur; bu beyaz sayfalarda görünmez ama koyu ya da renkli arka planlarda beyaz bir kare olarak görünür. Koyu bir sitede PNG'yi tercih et.

### Net bir sonuç almak

Avatarlar küçük görünür, ama yüksek yoğunluklu ekranlar onları nominal piksel boyutlarının iki üç katında gösterir. Yüzün etrafında en az 400–500 px gerçek ayrıntıyla başla. Bu araç asla büyütmediği için bulanık, minik bir kaynak minik kalır; çıktı, orijinalinin ortasından daha net olamaz.

Sosyal platformlar için boyutlandırılmış kare profil fotoğrafları için daire yerine [profil fotoğrafı hazır ayarını](/resize-image) (400 × 400) kullan; küçük, yuvarlağımsı simgeler için [Discord emojisi](/resize-image) (128 × 128) ya da [Favicon Oluşturucu](/favicon-generator) aracına bak.
