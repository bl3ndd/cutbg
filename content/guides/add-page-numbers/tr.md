---
title: PDF'e sayfa numarası nasıl eklenir
updated: 2026-11-13
---

### Araçta neleri ayarlayabilirsin

Yukarıdaki kutuya bir PDF bırak, varsayılan ayarlarla hemen numaralanır: alt orta, 1'den başlayarak. Herhangi bir seçeneği değiştirdiğinde araç numaralandırmayı orijinal dosyandan baştan yapar, yani bir sayfada asla üst üste iki numara olmaz. Sonucu `numbered.pdf` olarak indir.

| Seçenek | Seçenekler |
|---|---|
| **Konum** | Alt orta, sağ alt, sol alt, üst orta, sağ üst, sol üst |
| **Başlangıç** | 0'dan itibaren herhangi bir tam sayı. Boş bırakırsan 1 olur |
| **Toplamı göster** | Kapalı: `1`, `2`, `3`. Açık: `1 / 12`, `2 / 12`, `3 / 12` |

Değiştiremeyeceğin şeyler: numara her zaman koyu gri, 11 pt Helvetica'dır ve kenarlardan yaklaşık 1 cm (28 pt) içeride durur. "Sayfa" ön eki yok, "Sayfa X / Y" gibi bir ifade yok (toplam `X / Y` olarak görünür), yazı tipi ya da renk seçici de yok. Müşterin tam olarak "Sayfa 3 / 12" yazısını istiyorsa bu araç bunu üretmez.

### Numaralar nasıl yerleştirilir

- **Her sayfaya numara konur**, ilk sayfa dahil. Kapağı numarasız bırakmanın yolu aşağıda.
- **Her sayfa ayrı ayrı ölçülür.** A4, Letter ve yatay sayfaların karıştığı bir dosyada "sağ alt" her sayfanın kendi sağ alt köşesine gelir; ilk sayfadan alınmış sabit bir noktaya değil.
- **Döndürülmüş ve kırpılmış sayfalar sorun değil.** Araç, sayfanın bir okuyucuda gerçekte nasıl göründüğünü (kayıtlı döndürme ve kırpmadan sonra) hesaplar ve numarayı seçtiğin kenara dik olarak koyar. Yatay bir tarama dikey sayfa olarak döndürülmüş şekilde kayıtlıysa bile numara okurken gördüğün alt kenarda çıkar.
- **Numara gerçek metindir** ve sayfanın üstüne çizilir. Aranabilir ve seçilebilir, sayfada zaten ne varsa onun üzerine basılır. Arkasında beyaz bir kutu yoktur.

Son madde, sayfada zaten bir altbilgi varsa önemlidir. Çoğu sayfada boş olan bir konum seç (üst köşeler genelde boştur), yoksa yeni numara eski altbilgi metniyle çakışır. Siyah arka planlı slaytlar gibi koyu sayfalarda gri numara zor okunur.

### Farklı bir numaradan başlamak

**Başlangıç** ilk sayfadaki numarayı belirler. Sayfa atlamaz. Bazı yaygın durumlar:

- **Dosya daha uzun bir belgenin 2. kısmı.** 1. kısım 40. sayfada bittiyse 41'den başla. *Toplamı göster* açıkken ikinci sayı sayfa adedi değil, son sayfanın numarasıdır: 41'den başlayan 20 sayfalık bir dosya `41 / 60`, `42 / 60` … `60 / 60` gösterir.
- **Kapak sayılsın ama numarası görünmesin.** Araç sayfa atlayamaz; bu yüzden kapağı ayır, kalanları 2'den başlayarak numarala, sonra birleştir. Adımlar aşağıda.
- **Kapağın 0. sayfa olmasını istiyorsun.** 0'dan başla. Kapakta `0`, sonraki sayfada `1` görünür. Bölmeden "ilk içerik sayfası 1" elde etmenin tek yolu bu, ama kapakta görünür bir 0 olur.

### İlk sayfayı numarasız bırakmak

1. [PDF Böl](/split-pdf) aracını aç ve *Sayfaları çıkar* seçeneğini iki kez kullan: bir kez `1` (kapak), bir kez `2-N` (geri kalan her şey) için.
2. İkinci dosyayı burada numarala. Kapak sayılmayacaksa 1'den, sayılacaksa 2'den başla.
3. Kapağı ve numaralı dosyayı [PDF Birleştir](/merge-pdf) ile bir araya getir. İndirmeden önce kapağın listede ilk sırada olduğunu kontrol et.

İçindekiler ya da ek bölümünü atlamak için de aynı mantık geçerli: numaralanmaması gereken kısmı ayır, kalanı numarala, sonra tekrar birleştir.

### Önce birleştir, sonra numarala

Birkaç dosyayı tek bir belgede topluyorsan, numaralandırmadan **önce** birleştir. Her dosyayı ayrı ayrı numaralarsan her biri 1'den başlayan birkaç ayrı dizi elde edersin. Birleştirilmiş dosyayı numaralarsan tek ve kesintisiz bir dizi olur. Sonradan sayfa ekler ya da silersen basılmış numaralar güncellenmez. Sayfaları numarasız sürümde [PDF Sayfalarını Sil](/delete-pdf-pages) ile sil, sonra yeniden numarala.

### Basılı numaralar ve sayfa etiketleri

Bir PDF ayrıca **sayfa etiketleri** de taşıyabilir: okuyucuya sayfa kutusunda ne göstereceğini söyleyen görünmez bir ayar; örneğin ön bölüm için `i, ii, iii`, sonrası için `1, 2, 3`. Bu araç onlara dokunmaz. Sayfalara görünür numaralar çizer ve mevcut etiketleri olduğu gibi bırakır. Yani okuyucunun sayfa kutusunda `iv` yazarken sayfanın kendisinde `4` görünmesi normaldir. Basılı kopyalarda ve kâğıttan okuyanlar yalnızca basılmış numarayı görür.

### Bates numaralandırması ne olacak?

Bates numaralandırması, hukuk dünyasının sayfa numaralandırma biçimidir. Bir belge setindeki (örneğin delil ibrazı kapsamında sunulan bir dosya) her sayfa benzersiz bir kimlik alır; genelde bir dava ya da taraf ön eki ile başında sıfırlar olan bir sayı, örneğin `SMITH000123`. Numaralar dosya başına değil, setteki tüm belgeler boyunca devam eder.

Bu araç ön ek ya da başa sıfır ekleyemez, bu yüzden gerçek Bates numarası üretmez. *Yapabileceği* şey, dosyalar arasında düz bir diziyi sürdürmek: ilk dosyayı 1'den başlayarak numarala, son numarasını not al ve sonraki dosyayı bir fazlasından başlat. Ya da önce her şeyi birleştirip tek seferde numarala. Gerçek bir hukuki ibraz için düzgün bir Bates özelliği olan bir araç kullan, çünkü biçimi genelde mahkeme ya da karşı taraf belirler.

### Göndermeden önce

- `numbered.pdf` dosyasında bir kez baştan sona kaydır. Numaranın mevcut metnin üstüne geldiği sayfalara bak.
- Sayfaları döndürmen de gerekiyorsa önce [PDF Döndür](/rotate-pdf) ile döndür, sonra numarala. Döndürmeden önce basılan numaralar sayfayla birlikte döner ve yan tarafa düşer.
- Yer imleri, form alanları, sayfa etiketleri ve başlık numaralı dosyada kalır. Dijital imza kalmaz: imzalı bir dosyadaki her değişiklik imzayı geçersiz kılar, bu yüzden imzalamadan önce numarala.
- Şifreli PDF'ler reddedilir; parola olmadan açılan ama düzenlemeyi engelleyenler de dahil. Dosyayı yeni bir PDF'e yazdır ve o kopyayı numarala.
