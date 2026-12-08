---
title: Jak zejść ze zdjęciem poniżej 100 KB i go nie zepsuć
updated: 2026-11-13
---

### Ile pikseli mieści się w 100 KB: pomiary

Wzięliśmy dwa prawdziwe 12-megapikselowe zdjęcia z iPhone'a 13 Pro (4032 × 3024). Jedno to ruchliwa scena uliczna, drugie to szyld na gładkiej ścianie. Każde zmniejszyliśmy i zapisaliśmy jako JPG koderem canvas z Chromium, tym samym, którego ta strona używa w Chrome i Edge. Rozmiary podane są w KB po 1000 bajtów. **Pogrubienie** oznacza, że plik mieści się poniżej 100 KB.

**Ruchliwa scena uliczna**

| Dłuższy bok | Jakość 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (oryginał) | 3398 | 1864 | 1152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Szyld na gładkiej ścianie**

| Dłuższy bok | Jakość 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (oryginał) | 3116 | 1468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Odpowiedź na pytanie „ile pikseli to 100 KB” brzmi więc: przy zwykłym zdjęciu mniej więcej **800–1000 px na dłuższym boku w dobrej jakości**. Drobne szczegóły, jak liście, żwir, tłum czy woda, spychają cię w stronę dolnej granicy. Płaskie powierzchnie, jak ściany, niebo czy jednolite tło, pozwalają pójść wyżej. Safari i Firefox używają innych koderów JPEG, więc ich rozmiary będą nieco inne.

### Co ta strona robi ze zdjęciem 12 MP

Cel to **100 000 bajtów**. Narzędzie najpierw próbuje jakości 92%. Jeśli plik jest za duży, szuka najwyższej jakości między 92% a 40%, która się zmieści. Jeśli nawet 40% się nie mieści, zmniejsza szerokość i wysokość i szuka ponownie. Nigdy nie schodzi poniżej 40%, bo tam JPEG rozpada się na bloki.

Dla dwóch zdjęć powyżej ustawienia domyślne dały:

| Zdjęcie | Wynik | Rozmiar |
|---|---|---|
| Scena uliczna | 1111 × 833 px w jakości około 48% | 99,3 KB |
| Szyld na ścianie | 1416 × 1062 px w jakości około 48% | 99,9 KB |

To tyle pikseli, ile się da, przy dość niskiej jakości. Jeśli formularz i tak pokazuje zdjęcie w małym rozmiarze, sam ogranicz wymiary, a jakość wzrośnie. Z *Maks. bok (px)* ustawionym na 1000 px w [Kompresuj obraz](/compress-image) (cel 100 KB) te same zdjęcia wyszły w jakości **61%** i **80%**.

### Jak dostać czystszy plik 100 KB

1. **Przytnij** do tego, co ważne, np. samej twarzy albo samego dokumentu. Użyj [Przytnij obraz](/crop-image).
2. **Zmień rozmiar** do około 1000 px na dłuższym boku w [Zmień rozmiar obrazu](/resize-image) albo ustaw *Maks. bok (px)* w [Kompresuj obraz](/compress-image).
3. **Dopiero potem kompresuj** tutaj.

Do zdjęć trzymaj się JPG. PNG jest bezstratny i rzadko udaje się nim zejść ze zdjęciem poniżej 100 KB w użytecznym rozmiarze.

### 100 KB czy 100 KiB?

Kilobajt może oznaczać 1000 albo 1024 bajty, a formularze prawie nigdy nie mówią, o który chodzi. Ta strona celuje w 100 000 bajtów, mniejszą z tych dwóch wartości, więc plik przejdzie w obu przypadkach.

Dlatego też wynik pokazuje **98 KB**. Narzędzie podaje rozmiary w jednostkach po 1024 bajty, a 100 000 bajtów ÷ 1024 = 97,7. Eksplorator plików w Windows liczy tak samo i też pokazuje 98 KB. Finder w macOS używa jednostek po 1000 bajtów, więc ten sam plik pokazuje jako 100 KB. Z plikiem wszystko w porządku.

### Gdzie pojawiają się limity 100 KB

Jeden przykład, który sprawdziliśmy: niedawne ogłoszenia egzaminów bankowych IBPS w Indiach (2025–26) wymagają **odręcznego oświadczenia** jako JPG o rozmiarze 50–100 KB, około 800 × 400 px w 200 DPI. Te same ogłoszenia wymagają zdjęcia o rozmiarze 20–50 KB i podpisu 10–20 KB. Do nich użyj presetów [50 KB](/compress-image) i [20 KB](/compress-image-to-20kb).

Limity zmieniają się między ogłoszeniami, więc zawsze kieruj się tym dla twojego egzaminu lub portalu.

### „Od 50 KB do 100 KB”

Takie zakresy są częste. Ta strona celuje tuż poniżej górnej wartości, więc duże zdjęcie zwykle ląduje trochę poniżej 100 KB, w środku zakresu. Uważaj na takie przypadki:

- **Twój plik już mieści się w limicie.** Jeśli nie ma EXIF, GPS ani XMP, dostajesz go z powrotem bez zmian. Jeśli ma, jest zapisywany ponownie bez metadanych, w rozmiarze nie większym niż oryginalny. Tak czy inaczej plik 30 KB zostaje w okolicach 30 KB. Jeśli to poniżej minimum, dodaj pikseli w [Zmień rozmiar obrazu](/resize-image) (więcej pikseli to więcej bajtów) i sprawdź ponownie.
- **Formularz wymaga też dokładnych wymiarów**, np. 800 × 400 px. Najpierw zmień rozmiar dokładnie na te wymiary. W małych rozmiarach zdjęcie często mieści się poniżej 100 KB w pełnej jakości.

### Gdy nadal nie działa

- **Wynik zostaje PNG.** Twój obraz ma przezroczyste piksele (częste w podpisach i logotypach), więc zostaje jako PNG i jest tylko zmniejszany w pikselach. Jeśli formularz nie potrzebuje przezroczystości, najpierw przekonwertuj go w [PNG na JPG](/convert-image).
- **Formularz odrzuca WebP.** WebP zostaje tutaj WebP-em. Przekonwertuj go w [WebP na JPG](/convert-image).
- **Zdjęcia HEIC z iPhone'a** możesz wrzucać bezpośrednio. Są dekodowane na twoim urządzeniu i wychodzą jako JPG.
- **Potrzebujesz innego limitu.** Przy ostrzejszych limitach spróbuj [50 KB](/compress-image) albo [20 KB](/compress-image-to-20kb). [150 KB](/compress-image) albo [200 KB](/compress-image) zachowują wyraźnie więcej szczegółów.

Możesz upuścić kilka plików naraz. Każdy jest przetwarzany osobno, a dostajesz ZIP. Dane GPS i aparatu są usuwane z każdego pliku wynikowego.
