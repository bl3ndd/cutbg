---
title: Kompresja zdjęcia do 2 MB bez utraty rozdzielczości
updated: 2026-10-07
---

### 2 MB zwykle wystarcza na całe zdjęcie

W przeciwieństwie do małych limitów, takich jak 100 KB, granica 2 MB rzadko kosztuje piksele. Typowe zdjęcie z telefonu 12 Mpx (4000 × 3000) zapisane jako JPG wysokiej jakości waży ok. 2,5–5 MB; zejście poniżej 2 MB zwykle oznacza tylko nieco niższy poziom jakości JPG, trudny do zauważenia bez powiększenia do 100%.

Czego się spodziewać, w przybliżeniu:

- **Zdjęcie z telefonu 12 Mpx** – w większości przypadków mieści się w pełnej rozdzielczości, przy jakości ok. 70–85%
- **Zdjęcie z aparatu 24 Mpx** (6000 × 4000) – często mieści się w pełnym rozmiarze przy niższej jakości; bardzo szczegółowe ujęcia są lekko zmniejszane
- **Tryby 48–200 Mpx w telefonach** – wszystko powyżej ok. 16,7 megapiksela jest najpierw skalowane do limitu płótna przeglądarki (ok. 4700 × 3500 dla zdjęcia 4:3), a potem kompresowane
- **Skany i zrzuty ekranu** – jako JPG spokojnie poniżej 2 MB, nawet w wysokiej rozdzielczości

To wartości orientacyjne: zdjęcie gęstego lasu potrzebuje więcej bajtów niż portret na tle ściany.

### Gdzie pojawia się limit 2 MB

To bardzo popularna wartość domyślna w formularzach przesyłania: portale dokumentów, wnioski wymagające skanu dowodu lub dyplomu, zgłoszenia do supportu, platformy szkolne i firmowe, załączniki na forach i w czatach oraz niektóre pola zdjęcia profilowego. Takie systemy zwykle przechowują oryginał, więc starannie skompresowane zdjęcie w pełnej rozdzielczości jest lepsze niż mocno pomniejszone.

### Jak ta strona kompresuje do 2 MB

- Celem jest **2 000 000 bajtów**, czyli 2 MB liczone w jednostkach dziesiętnych. Plik zmieści się nawet tam, gdzie 1 MB to dokładnie 1 000 000 bajtów, a z zapasem tam, gdzie 1 048 576. Panel wyniku liczy w jednostkach po 1024 bajty, więc pokaże taki plik jako ok. **1,91 MB** – to normalne.
- Narzędzie próbuje jakości od 92% do 40% i zostawia najwyższą, która się mieści. Wymiary zmniejsza tylko wtedy, gdy 40% to wciąż za dużo – przy 2 MB zdarza się to rzadko.
- JPG, PNG lub WebP, który już mieści się w limicie, wraca bez zmian.

### Wybór formatu

- **JPG** to właściwa odpowiedź dla zdjęć i skanów. Akceptowany wszędzie, bez trudu mieści się w 2 MB.
- **PNG** to format sprawiający kłopoty. Zrzut ekranu Full HD czy duży skan w PNG łatwo przekracza 2 MB. Bez przezroczystości ta strona automatycznie zapisze go jako JPG. Z przezroczystością zostaje PNG i może zostać zmniejszony – [PNG na WebP](/convert-image) zachowa przezroczystość w mniejszym pliku, jeśli serwis przyjmuje WebP.
- **HEIC** z iPhone'a: najpierw przekonwertuj przez [HEIC na JPG](/heic-to-jpg); wiele formularzy i tak nie przyjmuje HEIC.

### Potrzebujesz PDF poniżej 2 MB?

Portale dokumentów często chcą PDF zamiast obrazu. Najpierw skompresuj tu skany lub zdjęcia, potem połącz je przez [JPG na PDF](/jpg-to-pdf). Pliki JPG trafiają do PDF bez zmian, bez ponownej kompresji, więc skompresowane strony dają mały PDF. Jeśli masz już ciężki PDF, użyj [kompresji PDF](/compress-pdf).

### Czy da się „podbić" plik do 2 MB?

Nie. Wyszukiwania typu „zdjęcie 2 MB" biorą się czasem z formularzy z *minimalnym* rozmiarem, ale kompresja tylko zmniejsza pliki. Plik poniżej 2 MB wraca bez zmian. Aby powiększyć plik, zwiększ wymiary w pikselach przez [zmianę rozmiaru obrazu](/resize-image) albo zapisz go jako PNG przez [JPG na PNG](/convert-image) – PNG jest zawsze większy niż JPG.

### Sąsiednie limity

Jeśli formularz pozwala na mniej, [1 MB](/compress-image-to-1mb) wciąż utrzyma większość zdjęć ostrych w rozmiarze ekranu. Jeśli pozwala na więcej, [3 MB](/compress-image) lub [5 MB](/compress-image-to-5mb) pozwolą zachować najwyższą jakość. Przetwarzanie wielu plików działa tak samo na każdej stronie, z jednym ZIP-em na końcu, i nic nie jest wysyłane – kompresja odbywa się na twoim urządzeniu.
