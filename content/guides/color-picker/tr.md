---
title: "Görselden renk seçmek: HEX, RGB ve değerler neden farklı çıkar"
updated: 2026-11-13
---

### Renk seçici tam olarak ne yapar

Bir fotoğraf, ekran görüntüsü ya da logo bırak ve üzerine tıkla. Araç **tek bir pikseli** (tıkladığın yerin altındakini) okur ve onu HEX (`#1e88e5`) ve RGB (`rgb(30, 136, 229)`) olarak gösterir. **Kopyala**, HEX kodunu panona koyar. Görsel yüklenir yüklenmez ortadaki piksel seçilir, böylece hemen bir değer görürsün.

Her yeni renk, en fazla sekiz son renk örneğinden oluşan bir sıraya eklenir. Bir örneğe tıklamak onun HEX ve RGB değerlerini geri getirir; böylece bir düğmeden, onun kenarlığından ve sayfa arka planından örnek alıp hangisine ihtiyacın varsa ona dönebilirsin.

Boşuna aramaman için, yapmadıkları:

- **Ortalama yok.** Her zaman tek bir pikseldir, 3×3 ya da 5×5'lik bir ortalama değil.
- **HSL, CMYK ya da Pantone çıktısı yok**, yalnızca HEX ve RGB.
- **Görselin dışından seçim yok.** Yalnızca bıraktığın dosyayı görür, ekranının geri kalanını değil.

Her biri için çözümler aşağıda. Bir ayrıntı daha: yaklaşık 16,7 megapikselden büyük görseller (örneğin 48 MP'lik bir telefon fotoğrafı) yüklenirken küçültülür ve bunu belirten bir not çıkar. Bunlarda tıkladığın her piksel zaten birkaç orijinal pikselin karışımıdır.

### Tek piksel mi, ortalama bir örnek mi

Tek bir piksel, düz grafikler için tam olarak doğrudur: logolar, arayüz ekran görüntüleri, illüstrasyonlar. Fotoğraflarda ise yanıltabilir, çünkü komşu pikseller sensör gürültüsü, doku ve JPEG sıkıştırması yüzünden birbirinden farklıdır. Düz bir duvarda birkaç piksel arayla yapılan iki tıklama çoğu zaman her kanalda birkaç birim farklı HEX kodları verir.

Tek bir piksel yerine bir alanın tipik rengini istiyorsan:

1. Alanda üç dört noktaya tıkla ve örnekleri karşılaştır; aralığın ortasındakini seç.
2. Ya da önce görseli [Görseli Boyutlandır](/resize-image) ile küçült. Küçültmek komşu pikselleri birbirine karıştırır, yani küçük kopyanın her pikseli aslında orijinaldeki bir bloğun ortalamasıdır. Sonra rengi küçük kopyadan seç.

Kenarlardan kaçın. Metin ve şekiller kenar yumuşatmalıdır (anti-aliasing): bir kenar boyunca uzanan pikseller ön plan ile arka planın karışımıdır, bu yüzden bir harfin kenarına tıklamak tasarımda hiçbir yerde olmayan ara bir ton verir.

### HEX, RGB ve HSL

Üçü de aynı sRGB rengini tarif eder; sadece farklı yazılırlar.

| Format | Örnek | Nerede kullanılır |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, marka kılavuzları, tema ayarları |
| RGB | `rgb(30, 136, 229)` | CSS, Office renk pencereleri, tasarım aracı kaydırıcıları |
| HSL | `hsl(208, 79%, 51%)` | CSS; açık/koyu varyantlar üretmek için kullanışlı |

Renk seçici HEX ve RGB verir. HSL almak için HEX'i Figma'nın, Photoshop'un ya da tarayıcının DevTools'unun renk alanına yapıştır ve formatı orada değiştir. Bir marka renginin tonlarına ihtiyacın olduğunda HSL bu ek adıma değer: tonu ve doygunluğu koru, yalnızca açıklığı değiştir.

### Seçilen renk neden gördüğünden farklı olabilir

**Renk profilleri.** Görsel, tarayıcının varsayılanı ve CSS HEX kodlarının ait olduğu sRGB renk uzayında bir canvas'a çizilir. Dosya farklı bir profil taşıyorsa tarayıcı, araç okumadan önce her pikseli sRGB'ye çevirir. iPhone fotoğrafları **Display P3** olarak etiketlenir; Mac ekran görüntüleri ise çekildikleri ekranın profilini taşır (yeni MacBook'larda Display P3 ya da harici monitörünün kendi profili).

Bunu Chrome'da kontrol ettik: `200, 60, 60` değeriyle doldurulmuş ve Display P3 olarak etiketlenmiş bir PNG, `#c83c3c` olarak değil `#d92a34` (`217, 42, 52`) olarak okunuyor. Aynı değerler etiketsiz bir dosyada `#c83c3c` olarak okunuyor. Bu doğru: `#d92a34`, o P3 renginin gerçekte nasıl göründüğünün sRGB kodu. Ama bu, HEX'in dosyanın içindeki ham sayılarla ya da P3'te çalışan Photoshop gibi P3'ü tanıyan bir uygulamanın gösterdiğiyle eşleşmeyeceği anlamına gelir.

**sRGB dışındaki renkler kırpılır.** Display P3, sRGB'nin tarif edebileceğinden daha doygun kırmızılar ve yeşiller içerir. Aynı testte saf P3 kırmızısı ve saf sRGB kırmızısı, P3 olanı P3 ekranda gözle görülür şekilde daha yoğun görünse de, ikisi de `#ff0000` çıktı. Bir fotoğraftaki canlı bir renk örneğinden daha güçlü görünüyorsa nedeni bu; hiçbir sRGB HEX kodu onu yeniden üretemez.

**Şeffaf pikseller.** Tamamen şeffaf bir piksel `#000000` olarak okunur. Yarı şeffaf bir piksel, üzerinde duracağı arka plan olmadan kendi rengini verir: %50 şeffaf bir mavi, beyaz bir sayfada gördüğün daha açık karışım olarak değil, o mavi olarak okunur. Bir logonun görünen, dolu kısmından seç.

### Bir web sitesinden, uygulamadan ya da oyundan renk kopyalamak

Bir ekran görüntüsü al (Windows: **Win + Shift + S**; Mac: **Cmd + Shift + 4**; iPhone: yan düğme + sesi açma; çoğu Android telefon: güç + sesi kısma) ve buraya bırak.

- Night Shift, Gece Işığı ve True Tone *gördüğün* şeyi renklendirir; bu yüzden bir örnek ekrandaki orijinalin yanında farklı görünebilir. Renkleri bunlar kapalıyken karşılaştır.
- Bir sitenin karanlık modu tamamen farklı bir renk setidir; gerçekten istediğin temanın ekran görüntüsünü al.
- Oyunlarda 3D sahneden değil, düz bir arayüz öğesinden (can barı, menü paneli) seç: ışıklandırma, sis ve son işleme rengi kareden kareye değiştirir.
- Bir web sitesinde gerçek değer CSS'tedir. Öğeye sağ tıkla → **İncele** ve oradaki `color` ya da `background-color` değerini oku; o kesindir, ekran görüntüsü ise onun bir render'ıdır.

### Görselin dışından renk seçmek

Masaüstünde Chrome ve Edge (sürüm 95+), bir web sayfasının ekrandaki herhangi bir pikseli seçmesine izin veren **EyeDropper API**'yi destekler. Firefox, Safari ve mobil tarayıcılar desteklemez ve bu araç onu kullanmaz. Bunun yerine şunları kullanabilirsin:

- **Chrome/Edge DevTools:** Styles panelinde herhangi bir renk örneğini aç ve damlalık simgesini kullan.
- **Windows:** PowerToys **Color Picker**, varsayılan kısayol **Win + Shift + C**. Varsayılan olarak HEX kopyalar ve 20 renklik bir geçmiş tutar.
- **Mac:** **Dijital Renk Ölçer** (Uygulamalar → İzlenceler). Değerlerin CSS ile eşleşmesi için açılır menüyü sRGB'ye ayarla ve **Shift + Cmd + C** ile kopyala.

### Erişilebilirlik için kontrastı kontrol etmek

Bir metin rengi ve arka planını seçiyorsan, kullanmadan önce çifti WCAG'ye göre kontrol et:

| Seviye | Normal metin | Büyük metin (18 pt+ ya da 14 pt+ kalın) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Simgeler, giriş alanı kenarlıkları ve diğer arayüz parçaları yanlarındakine karşı 3:1 ister. Eşikler yuvarlanmaz, yani 4,49:1 AA'dan kalır. İki rengi de burada seç, iki HEX kodunu bir kontrast denetleyicisine yapıştır ve oran yetmiyorsa HSL açıklığını birkaç puan düşürerek metni koyulaştır. Metin renklerini harf çizgisinin kenarından değil ortasından seç; yoksa kenar yumuşatma kontrastı olduğundan düşük gösterir.

### İlgili araçlar

- Konuyu kesip çıkar, sonra arka plan olmadan örnek al: [Görsel Arka Planı Sil](/remove-background).
- Küçük bir ayrıntıyı tıklaması kolay olsun diye ayır: [Görseli Kırp](/crop-image).
- Seçtiğin bir rengi [Favicon Oluşturucu](/favicon-generator) içinde Apple touch icon arka planı olarak kullan.
