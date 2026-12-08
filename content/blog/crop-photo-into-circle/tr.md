---
title: 'Fotoğrafı Daire Şekline Kırpma (Ücretsiz, Upload Yok)'
description: >-
  Yuvarlak bir profil resmi veya logosu mu gerekiyor? İşte tarayıcınızda,
  ücretsiz, upload olmadan ve kaydolmadan bir fotoğrafı daire şekline nasıl
  kıracağınız.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Yuvarlak profil resimleri her yerde görülüyor — Slack, Zoom, Teams, Google hesapları, WhatsApp, WordPress yazar avatarları, çoğu web sitesi ekip sayfası. Yani biri fotoğrafı daire şekline nasıl kıracağını sorduğunda, dürüst cevap genellikle onları şaşırtır: **neredeyse hiçbir zaman dairesel bir dosyaya ihtiyacınız olmaz.** Özneyi merkeze alınmış mükemmel bir kareye ihtiyacınız var ve uygulama dairenin geri kalanını çiziyor.

İşte o kareyi doğru almak ve nadir durumlarda gerçekten saydam köşeleri olan yuvarlak bir resme ihtiyaç duymanız gerekiyorsa ne yapacağınız.

## Zamanın %90'ında kare kırpma neden cevap

Dairesel avatarları görüntüleyen uygulamalar yuvarlak resim depolamaz. Kare (veya dikdörtgen) yüklemeinizi depolar ve üstüne CSS dairesel maskesi uygular. Bir kareye yazılı bir daire karenin her kenarının ortasına dokunur, bu nedenle görünen alan kare eksi dört köşedir — resmin yaklaşık %21'i gizlenmiş halde kalır.

İşte insanların yanlış yaptığı kısım. Başınızın çerçeveyi kenardan kenara doldurduğu bir fotoğraf yüklerseniz, dairesel maske saçınızın üstünü ve her iki kulağınızı kesecektir. Kare için değil, daire için kırpın.

## Adım adım: ortalanmış kare kırpma

1. Tarayıcınızda [kırpma aracını](/crop-image) açın. Hiçbir şey yüklenmez — görüntü kendi cihazınızda işlenir, bu nedenle yüzünüzün fotoğrafı asla dizüstü bilgisayarınızdan çıkmaz.
2. Bir **1:1 kare** seçim sürükleyin. Araç bunu sunuyorsa en boy oranını kilitleyin, böylece 4 piksel kapalı kalmayıp ezilmiş bir avatar elde etmeyin.
3. Seçimi önemli içeriğin orta üçte oturacak şekilde konumlandırın. Başsalı için: gözler aşağıdan kabaca üçte bir bölümde ve baş üstünde ve her iki tarafında görünür arka plan boşluğu.
4. Dışa aktarın, ardından içine çizilmiş bir daire hayal ederek sonucu kontrol edin. Bir köşeye dokunan her şey kaybolacak.
5. Dosya ihtiyacınızdan daha büyükse, [boyutlandırmadan](/resize-image) geçirin — 400×400 veya 512×512 neredeyse her avatar yuvası için yeterlidir — ve ardından bir upload boyutu sınırı varsa [sıkıştırın](/compress-image).

Hızlı bir mantık kontrolü: dışa aktarılan görüntünün her köşesinin üzerine başparmağınızı tutun. Başparmağınızın altında önemli bir şey yoksa, dairesel kırpma iyi görünecektir.

### Logolar ve ürün çekimleri

Logolar en zor durumdur, çünkü bir kelime işareti geniş ve daire dar değildir. Tüm logoyu dairenin içine sığana kadar küçültmeyin — çok küçük görünecektir. Bunun yerine ikon veya monogram bölümüne, ortalanmış şekilde, rahat bir alan ile kırpın. Logo istemediğiniz bir arka plana oturuyorsa, [arka planı ilk olarak kaldırın](/remove-background) ve şeffaf alan platformun kullandığı herhangi bir renge karışsın diye PNG olarak kaydedin.

## Gerçekten yuvarlak bir resme ihtiyaç duyduğunuzda

Karenin işe yaramadığı birkaç durum vardır: renkli bir slayda yuvarlak bir başsalı yerleştirmek, basılı bir el ilanı veya CSS maskesinin olmadığı bir e-posta imzası. Seçenekler, en kolay olanı önce:

- **PowerPoint / Google Slaytlar / Canva:** kare resminizi ekleyin, sonra şekil kırpmasını kullanın ("Şekle kırp → Oval"). Resminiz zaten kare olduğundan, oval mükemmel bir daire haline gelir.
- **Web sayfaları:** kare dosyasını tutun ve CSS'ye `border-radius: 50%` ekleyin. Tek bir satır, resim düzenleme yok ve dosya daha küçük kalır.
- **Word veya e-posta imzası:** resmi ekleyin, ardından Resim Biçimi → Şekle Kırp → Oval.

Bu duramlarda, düzgün ortalanmış bir kare kırpmadan başlamak sonucun kaza eseri başsız yerine kasıtlı görünmesini sağlayan şeydir.

## Saydamlık varsa PNG olarak kaydedin

Yuvarlak resminizin saydam köşeleri olacaksa, PNG olması gerekir — JPG'nin alfa kanalı yoktur ve köşeleri beyaz ile dolduracaktır. Biçimleri değiştirmeniz gerekiyorsa, [resim dönüştürücü](/convert-image) PNG, JPG ve WebP'yi tarayıcı içinde işler.

Gizlilik üzerine son bir not: profil fotoları kişiseldir ve çoğu "ücretsiz daire kırpma" sitesi dosyanızı işlemek için bir sunucuya yükler. Her cutbg aracı tamamen tarayıcınızda çalışır — upload yok, hesap yok, yüzünüzün bir kopyası kimsenin depolama alanında yok. Sekmeyi kapatın ve kaybolmuş olur.
