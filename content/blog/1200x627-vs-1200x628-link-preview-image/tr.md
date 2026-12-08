---
title: '1200 x 628 vs 1200 x 627: Hangisi Doğru Boyut?'
description: >-
  Facebook 1200x630 diyor, LinkedIn 1200x627 diyor, diğer kılavuzlar 1200x628
  diyor. 1.91:1 oranının ne anlama geldiğini ve her yerde işe yarayan tek bir
  görüntü nasıl yapılacağını öğrenin.
date: '2026-10-05'
keyword: 1200 x 628
tool: resize-image
---

Hiç bir bağlantı önizleme görüntüsü yapmaya çalıştıysanız, muhtemelen bununla karşılaşmışsınızdır: bir kılavuz 1200 x 628 diyor, diğeri 1200 x 627 diyor, Facebook'un kendi belgeleri 1200 x 630 diyor ve tasarım şablonunuz tamamen başka bir şeye ayarlı. Dördü de aynı görünüyor. Peki hangisi aslında doğru?

Kısa cevap: hepsi iyi. Hepsi aynı en-boy oranının yaklaşımları ve aralarındaki fark 630 piksel yüksekliğindeki bir görüntüde üç piksel — kabaca yüzde beşin yarısı. Ancak sayıların nereden geldiğini anlamak değerli, çünkü bunu bilmek sizi aynı banner'ı beş kez yeniden dışa aktarmaktan kurtarır.

## Hepsi 1.91:1'i hedeflemeye çalışıyor

Open Graph protokolü — Facebook, LinkedIn, Slack, iMessage ve diğer birçok platformun bir bağlantı önizlemesi oluşturmak için okuduğu meta etiketlerin seti — **1.91:1** en-boy oranına sahip bir görüntü önerir. Hepsi bu. 1.91 zaten yuvarlak bir sayı olduğundan, farklı şirketler bunu çarptığında biraz farklı yerlere inerler:

- 1200 ÷ 1.91 = 628.27 → **1200 x 628**'e yuvarlanır
- 1200 x 630 = tam olarak 1.905:1 → Facebook'un belgelenen önerisi
- 1200 x 627 = 1.914:1 → LinkedIn'in uzun süredir yayınlanan boyutu
- 1200 x 625 = tam olarak 1.92:1 → eski şablonlarda görünür

Bunların hiçbiri "yanlış" değildir. Bunlar aynı spesifikasyonun yuvarlama yalnışlarıdır. Tarayıcılar bir görüntüyü üç piksel kapalı olduğu için reddetmezler; sadece dosyanın en az 200 x 200 olması ve yüksek yoğunluklu ekranlarda keskin şekilde işlenmesi için ideal olarak 1200px genişliğinde olması gerekir.

## 3 piksellik fark hiç önemli mi?

Uygulamada, sadece bir durumda: sıkı kırpılmış görüntülerde. Platformlar görüntünüzü yerel boyutunda görüntülemezler — o ayda kullandıkları her türlü kart düzenine sığdırırlar ve kenarlar kırpılır. Başlık metniniz çerçevenin en üstüne kadar uzanıyorsa, 1200 x 628 görüntü 1.78:1 karta kırpıldığında kesilebilir ve 1200 x 630 da öyle yapabilir.

Düzeltme, "doğru" piksel sayısını seçmek değildir. Bu güvenli bir kenar boşluğu bırakmaktır: logoları ve metni tuvalinin ortasındaki ~%90'ının içinde tutun ve herhangi bir kenardan 60px içinde önemli hiçbir şey olmadığından emin olun. Sonra üç boyuttan hangisini dışa aktardığınız gerçekten önemli değildir.

## Her yerde işe yarayan bir görüntü nasıl yapılır

Benim tavsiyem: **1200 x 630**'da yapın. Bu, Facebook'un belgelenen boyutu, 1.91:1'den saç payı kadar uzakta ve çift sayı, bu da bazı editörlerde tek piksel oluşturmayı önler. Sonra aynı dosyayı LinkedIn, Slack, Discord ve Open Graph etiketleri için yeniden kullanın.

Zaten yanlış boyutlarda bir görüntünüz varsa, herhangi bir şey yüklemeden bunu düzeltmenin hızlı yolu:

1. [kırpma aracını](/crop-image) açın ve kaynak fotoğrafınızı önce kabaca 1.91:1 şekline kırpın. Bu, insanların atladığı adımdır — yeniden boyutlandırmaya doğru atlatırsanız, 4:3 fotoğraf sıkıştırılır ve yüzler hafif görünür.
2. Kırpılmış dosyayı [yeniden boyutlandırma aracına](/resize-image) alın ve 1200 x 630'a (veya 628, veya 627 — birini seçin ve ilerleyin) ayarlayın.
3. Fotoğraflar için JPG olarak dışa aktarın, PNG yalnızca keskin metin veya logonn arkasında şeffaflığa ihtiyacınız varsa. [görüntü dönüştürücü](/convert-image) kaynağınız PNG, WebP veya HEIC ise bu geçişi işler.

Her şey cutbg içinde tarayıcıda gerçekleşir — dosya asla bilgisayarınızı terk etmez, yükleme kuyruğu yoktur ve hesap yoktur. Bu, piyasaya sürülmemiş ürün fotoğrafları veya henüz duyurmadığınız istemci işi için insanların anladığından daha önemlidir.

## Dosya boyutuna da dikkat edin

Platformların yükleme ve getirme limitleri vardır — Facebook Open Graph görüntülerini 8MB ile sınırlandırır ve bazı tarayıcılar indirmesi yavaş olan her şey için sessizce pes ederler. 1200 x 630 JPG rahatça 100KB ile 300KB arasında yer almalıdır. Dışa aktarımınız çok megabaytlık bir PNG ise, önce [sıkıştırıcıdan](/compress-image) geçirin. Daha küçük dosyalar ayrıca, tarayıcı zaman aşımına uğrarken önizlemenin boş kart göstermesi yerine gerçekten görünmesi anlamına gelir.

## Önizleme yine de eski görüntüyü gösteriyorsa

Bu neredeyse hiçbir zaman boyutlandırma sorunu değildir. Facebook, LinkedIn ve Twitter, kazınan önizlemeleri agresif bir şekilde önbelleğe alırlar. Dosyayı değiştirdikten sonra, URL'yi platformun kendi hata ayıklayıcısından geçirin (Facebook'un Paylaşım Hata Ayıklayıcısı, LinkedIn'in Post Inspector'u) bir yeniden kazıma işlemine zorlamak için. Görüntünüzü 1200 x 627'den 1200 x 628'e değiştirmek, önbelleğe alınmış bir önizlemeyi düzeltmeyecektir — yalnızca önbelleği temizlemek yapabilir.

Yani: son pikselden endişe duymayı bırakın. 1200 x 630'u seçin, metninizi kenarlardan uzak tutun, dosyayı birkaç yüz KB'ın altında tutun ve Open Graph etiketlerini okuyan her platformda kapsanmışsınız demektir.
