---
title: PDF nasıl imzalanır ve çizilmiş imza aslında nedir
updated: 2026-11-13
---

### Burada imzalama nasıl çalışır

1. **PDF'i bırak.** Araç sayfaları sayar ve imza satırlarının genelde bulunduğu **son sayfayı** önceden seçer.
2. **İmzanı çiz**: beyaz kutuya fare, dokunmatik yüzey, parmak ya da kalemle. **Temizle** silip yeniden denemeni sağlar.
3. **Sayfayı seç**, sonra **nereye geleceğini**: sağ alt (varsayılan), sol alt, sağ üst ya da sol üst.
4. **Boyutu ayarla**: kaydırıcıyla.
5. **İmzayı yerleştir** düğmesine tıkla ve `signed.pdf` dosyasını indir.

İmza **şeffaf bir arka plan** üzerine koyu mürekkeple çizilir; böylece çizgilerin, kaşelerin ya da basılı bir adın üstünde, etrafında beyaz bir kutu olmadan durur.

### Kesin rakamlarla yerleşim

- **Yalnızca köşeler**, kenarlardan 24 punto (yaklaşık 8,5 mm ya da ⅓ inç) boşlukla. İmzayı belirli bir satıra sürükleyemezsin. İmza satırı sayfanın ortasındaysa bu araç oraya denk gelmez.
- **Boyut**, sayfa genişliğinin %12'si ile %50'si arasında değişir, varsayılan %28. US Letter bir sayfada %28 yaklaşık 2,4 inç genişlik, A4'te ise yaklaşık 5,9 cm eder.
- **Yükseklik genişliğin üçte biridir**, çünkü boş alan dahil tüm çizim kutusu yerleştirilir. Kutunun bir köşesine küçük imza atarsan imza küçük ve ortalanmamış çıkar. Kutuyu doldur.
- **Döndürülmüş ve kırpılmış sayfalar sorun değil.** Yerleşim, sayfanın bir okuyucuda göründüğü hali izler; bu yüzden yatay ya da döndürülmüş bir taramada da imza seçtiğin köşeye dik olarak gelir.

### Birkaç sayfa ya da birkaç kişi imzalayacaksa

Her çalıştırma bir sayfaya bir imza koyar. Her sayfaya paraf atmak ya da ikinci bir imzacı eklemek için bir kez imzala, `signed.pdf` dosyasını yeniden yükle ve tekrarla. Her geçiş, öncekilerin üstüne bir imza ekler.

Yazılı imza, tarih alanı ya da metin kutusu yok. Adının yanına tarih gerekiyorsa dürüst çözüm, onu imzanla birlikte çizim kutusuna yazmak.

### Çizilmiş bir imza hukuken nedir, ne değildir

Bu sade bir açıklamadır, hukuki tavsiye değildir.

**Nedir: gündelik hukuki anlamda bir elektronik imza.** ABD'de ESIGN Yasası, eyaletler arası ya da uluslararası ticaretteki işlemler için bir imzanın ya da sözleşmenin "yalnızca elektronik biçimde olduğu için hukuki etkisinin reddedilemeyeceğini" söyler. Elektronik imzayı geniş tanımlar: bir kayda eklenmiş ve "bir kişi tarafından imzalama niyetiyle oluşturulmuş ya da benimsenmiş" bir ses, sembol ya da süreç. PDF'e yerleştirilmiş, imzanın çizilmiş bir görseli bu tanıma uyar. AB'de eIDAS (Madde 25), bir elektronik imzanın yalnızca elektronik olduğu ya da en üst "nitelikli" seviyede olmadığı gerekçesiyle delil olarak reddedilemeyeceğini söyler.

**Ne değildir:**

- **Dijital imza değildir.** Sertifika yok, kurcalamaya karşı mühür yok, kimin ne zaman imzaladığını kaydeden bir denetim izi yok. PDF düzenleyicisi olan herkes belgeyi sonradan değiştirebilir ya da imza görselini kopyalayabilir ve dosyadaki hiçbir şey bunu göstermez.
- **AB'de otomatik olarak kâğıt üzerindeki ıslak imzaya eşit değildir.** Bu statüyü kanunen yalnızca sertifikalı bir cihaz ya da sağlayıcıyla oluşturulan *nitelikli* elektronik imza alır. Bunun gibi basit bir imza delil olarak kabul edilebilir, ama ne kadar ağırlık taşıyacağına mahkeme karar verir.
- **Her şey için kabul edilmez.** ESIGN'ın kendisi, diğerlerinin yanı sıra, vasiyetnameleri ve vasiyete dayalı tröstleri, evlat edinmeyi, boşanmayı ve diğer aile hukuku konularını, mahkeme belgelerini ve haciz, tahliye ya da elektrik-su kesintisi gibi bazı bildirimleri kapsam dışında tutar. Bankalar, devlet kurumları ve noterler de çoğu zaman kendi kurallarını koyar.

Pratikte çizilmiş bir imza, çoğu insanın imzaladığı şeyler için işe yarar: kira sözleşmeleri, gizlilik sözleşmeleri (NDA), serbest çalışma sözleşmeleri, okul ve İK formları, teslimat onayları. Karşı taraf "dijital imza", "nitelikli imza" ya da belirli bir platform üzerinden imzalama istediğinde, ne istiyorsa onu kullan.

### Zaten imzalanmış PDF'ler

Araç kaydederken dosyayı yeniden oluşturur. PDF'te zaten **sertifika tabanlı** bir imza varsa (Acrobat'ta "imzalandı ve tüm imzalar geçerli" çubuğunu gösteren türden), çizilmiş bir imza eklemek genelde o imzanın geçersiz ya da değiştirilmiş görünmesine yol açar. Karşı imzayı nasıl istediklerini gönderene sor. Parola korumalı PDF'ler, kilitsiz bir kopyanın nasıl yapılacağını anlatan bir notla hemen reddedilir.

### Bunun yerine gerçek ıslak imzanı kullanmak

Bazı insanlar fareyle çizilmiş bir imza yerine kâğıda attıkları imzayı kullanmayı tercih eder. Onun fotoğrafını temiz bir görsele çevirebilirsin:

1. Düz beyaz bir kâğıda koyu renkli bir kalemle imza at ve eşit ışıkta, yakından, telefonun gölgesi düşmeden fotoğrafını çek.
2. Fotoğrafı [Görsel Arka Planı Sil](/remove-background) ile geçir. Kâğıdın kaldırıldığı bir PNG elde edersin (`-nobg` ekiyle kaydedilir). Ona güvenmeden önce yakınlaştırıp ince çizgileri ve harflerin uçlarını kontrol et. Arka plan silme fotoğraflar için ayarlanmıştır ve ince kalem çizgileri en zor durumdur.
3. Kenarları [Görseli Kırp](/crop-image) ile toparla.

Buradaki PDF İmzala aracı **henüz yüklenmiş bir imza görselini kabul etmiyor**, yalnızca çizilmiş olanı. Şeffaf PNG yine de görsel ekleyebildiğin her yerde işe yarar: Word, Google Dokümanlar, e-posta imzaları ya da imza resmi alan PDF uygulamaları. Mac'te Önizleme de ıslak imzayı doğrudan yakalayabilir: işaretleme araç çubuğunu aç, **İmzala**'ya tıkla, **Kamera**'yı seç ve imzalı kâğıdı kameraya tut.

### İlgili araçlar

- İmzalamadan önce bir sözleşmenin sayfalarını numarala: [PDF'e Sayfa Numarası Ekle](/add-page-numbers)
- Belgeyle birlikte gitmemesi gereken sayfaları çıkar: [PDF Sayfalarını Sil](/delete-pdf-pages)
- İmzalı sayfaları eklerle birleştir: [PDF Birleştir](/merge-pdf)
