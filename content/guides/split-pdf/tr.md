---
title: PDF bölme — tek tek sayfalar veya sayfa aralığı
updated: 2026-10-07
---

### PDF'yi bölmenin iki yolu

Yukarıdaki alana bir PDF bıraktığınızda araç sayfa sayısını gösterir ve iki mod sunar:

- **Her sayfa ayrı** — her sayfa tek sayfalık ayrı bir PDF olur. Hepsini orijinal dosyanın adıyla tek bir ZIP içinde alırsınız: `rapor-page-1.pdf`, `rapor-page-2.pdf` vb.
- **Sayfaları çıkar** — istediğiniz sayfaları yazarsınız ve bunlar **tek bir yeni PDF'ye** kopyalanır.

Her şey tarayıcınızda olur. Dosya cihazınızda okunur ve asla yüklenmez; PDF bir sözleşme, banka dökümü veya tahlil sonucu olduğunda bu önemlidir.

### Sayfa aralığı nasıl yazılır

Alan, virgülle ayrılmış sayfa numaralarını ve aralıkları kabul eder. Boşlukların önemi yoktur.

| Yazdığınız | Aldığınız |
|---|---|
| `3` | Yalnızca 3. sayfa |
| `1-5` | 1'den 5'e kadar sayfalar |
| `1-3,7` | 1, 2, 3 ve 7. sayfalar |
| `2,4,6,8` | Yalnızca bu dört sayfa |
| `10-12, 15-20` | İki blok tek dosyada |

İkinci denemeye gerek bırakmayan birkaç kural:

- Sayfalar, PDF okuyucunuzun sayfa kutusundaki gibi **1'den** sayılır — belgenin altına basılı numaraya göre değil; o numara kapak veya içindekiler yüzünden daha geç başlayabilir.
- Sayfalar her zaman **orijinal sıralarıyla** çıkar. `5,1` yazmak önce 1., sonra 5. sayfayı verir. Bir sayfayı tekrar yazmak onu çoğaltmaz.
- Son sayfadan büyük bir numara, bozuk dosya yerine geçerli aralığı gösteren net bir hata verir.

### Hangi iş için hangi mod

- **Sadece gereken kısmı göndermek.** 40 sayfalık bir sözleşmeden `4-6`'yı çıkarın ve belgenin tamamı yerine küçük bir dosya ekleyin.
- **Her belgeyi ayrı dosya isteyen formlar.** Başvurular çoğu zaman kimlik, diploma ve maaş bordrosunu ayrı yüklemeler olarak ister. Hepsi tek PDF'ye tarandıysa *Her sayfa ayrı* modunu kullanıp ZIP'ten dosyaları seçin.
- **Belgenin bir kısmını yazdırmak.** Çıkarılan aralık, fotokopiciye veya bir iş arkadaşına "sadece 12–18'i bas" diye açıklamadan gönderebileceğiniz bir dosyadır.
- **E-posta sınırının altına inmek.** Dosyayı iki aralığa bölün (`1-50` ve `51-100`) ve ayrı ayrı gönderin. Sayfalar ağır taramalarsa tek başına [PDF sıkıştırma](/compress-pdf) yetebilir.

### Bölünen dosyalarda neler korunur

Sayfalar olduğu gibi kopyalanır: metin seçilebilir kalır, görseller çözünürlüğünü korur, sayfa boyutu ve yönü değişmez. Diğer sayfalara giden bağlantılar, yer imleri ve belgenin geri kalanına bağlı form alanları kaybolabilir; çünkü işaret ettikleri sayfalar artık dosyada yoktur.

### Şifreli PDF'ler

PDF şifreliyse araç boş sayfalar üretmek yerine bunu hemen söyler. Dosyayı PDF okuyucunuzda şifresiyle açın, **Yazdır → PDF olarak kaydet** (Windows'ta "Microsoft Print to PDF") ile korumasız bir kopya oluşturun ve o kopyayı bölün.

### Telefonda

Araç mobil tarayıcılarda çalışır. iPhone'da tek sayfaların ZIP'i Dosyalar uygulamasına (İndirilenler) düşer — açmak için dokunun. Android'de İndirilenler klasörüne gider; çoğu dosya yöneticisi ZIP'i doğrudan açar. Bir iki sayfa için telefonda *Sayfaları çıkar* daha kolaydır, çünkü ZIP yerine tek bir PDF alırsınız.

### Diğer PDF araçları

- Sayfaları yeniden birleştirmek veya farklı dosyaları bir araya getirmek: [PDF birleştirme](/merge-pdf).
- Birkaç sayfayı silip kalanını tek dosyada tutmak: [PDF sayfası silme](/delete-pdf-pages).
- Yan taranmış sayfaları bölmeden önce düzeltmek: [PDF döndürme](/rotate-pdf).
- Sayfalar görsel olarak mı lazım? [PDF'den JPG'ye](/pdf-to-jpg).
