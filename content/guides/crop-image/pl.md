---
title: Przycinanie zdjęć — proporcje, rozmiary i pułapki
updated: 2026-10-07
---

### Przycinanie to nie zmiana rozmiaru

Te dwie rzeczy ciągle się mylą. **Przycinanie** usuwa część obrazu: zostawiasz prostokąt oryginalnych pikseli, a resztę wyrzucasz. **Zmiana rozmiaru** zachowuje cały obraz, ale zmienia liczbę pikseli. Jeśli formularz wymaga „1080 × 1080”, zwykle potrzebujesz obu: najpierw przytnij do właściwego kształtu (1:1), potem zmień rozmiar na dokładną liczbę pikseli.

To narzędzie robi pierwszą część — bez przeliczania: piksele wewnątrz ramki są kopiowane jeden do jednego, więc przycięty fragment jest dokładnie tak ostry jak w oryginale.

### Jak przyciąć zdjęcie tutaj

1. Upuść zdjęcie JPG, PNG, WebP albo HEIC z iPhone'a.
2. Wybierz proporcje: **Dowolnie**, **1:1**, **4:3**, **3:2** lub **16:9**.
3. Przeciągnij wnętrze ramki, aby ją przesunąć; przeciągnij okrągły uchwyt w prawym dolnym rogu, aby ją powiększyć lub zmniejszyć. Przy wybranych proporcjach ramka zachowuje kształt.
4. Obserwuj podpis pod obrazem: pokazuje zaznaczenie w rzeczywistych pikselach oryginału, np. `2400×1800 px`.
5. Kliknij **Przytnij**, sprawdź podgląd i pobierz. Plik dostaje dopisek `-cropped`.

Ramka nie może być mniejsza niż 5% szerokości obrazu — maleńki wycinek ogromnego zdjęcia i tak byłby rozmyty przy normalnym oglądaniu.

### Jakie proporcje do czego

| Proporcje | Typowe zastosowanie |
|---|---|
| 1:1 | Awatary, zdjęcia profilowe, kwadratowe posty, miniatury produktów |
| 4:3 | Większość zdjęć z telefonu już jest 4:3; starsze projektory |
| 3:2 | Odbitki 10×15 cm, zdjęcia z lustrzanek |
| 16:9 | Miniatury wideo, slajdy panoramiczne, tapety, banery na stronę |
| Dowolnie | Usuwanie ramki, zostawienie jednego okna ze zrzutu ekranu, dokumenty |

Gotowe proporcje są poziome (szerokość większa niż wysokość). Dla formatów pionowych, jak 4:5 czy 9:16, wybierz **Dowolnie** i ustaw ramkę według licznika pikseli — dla 4:5 wysokość musi być 1,25 raza większa od szerokości. Jeśli liczy się dokładny rozmiar w pikselach, przytną za Ciebie ustawienia zmiany rozmiaru: [Instagram pionowy](/resize-image) (1080 × 1350) i [Relacja na Instagramie](/resize-image-instagram-story) (1080 × 1920) wypełniają kadr od środka.

### Co dzieje się z formatem i jakością

- **JPG zostaje JPG**, zapisany ponownie z jakością 92%. Jednorazowy zapis na tym poziomie jest niewidoczny; unikaj jednak przycinania tego samego JPG dziesięć razy z rzędu.
- **PNG zostaje PNG**, bezstratnie, a przezroczyste obszary pozostają przezroczyste.
- **WebP zostaje WebP** w przeglądarkach, które potrafią go zapisać; Safari zapisze PNG (przy przezroczystości) albo JPG.
- **HEIC** jest dekodowany w przeglądarce i zapisywany jako JPG.

Ponieważ obraz jest rysowany od nowa na płótnie, przycięty plik nie zawiera już danych EXIF ani lokalizacji GPS. Bardzo duże obrazy (powyżej ok. 16,7 megapiksela) są zmniejszane przy otwieraniu, bo przeglądarki nie potrafią narysować większego płótna; pojawi się wtedy komunikat.

### Wskazówki na lepszy kadr

- **Zasada trójpodziału.** Umieść oczy, horyzont lub główny obiekt w jednej trzeciej od krawędzi zamiast dokładnie na środku — zwykle wygląda to naturalniej.
- **Zostaw zapas przy awatarach.** Wiele serwisów wyświetla zdjęcie profilowe w kółku, które ucina rogi. Trzymaj twarz na środku z odrobiną miejsca dookoła.
- **Najpierw przytnij, potem kompresuj.** Mniej pikseli to mniejszy plik, więc przycięcie ułatwia zejście np. do [50 KB](/compress-image) bez widocznych artefaktów.
- **Najpierw wyprostuj.** Jeśli zdjęcie leży bokiem, popraw je w [Obróć obraz](/rotate-image) przed przycinaniem.

### Powiązane narzędzia

- [Zmień rozmiar obrazu](/resize-image) — ustaw dokładną szerokość i wysokość po przycięciu.
- [Przycinanie do koła](/circle-crop) — okrągły awatar z przezroczystymi rogami; najpierw przytnij tu do 1:1, żeby wybrać, co trafi do koła.
- [Usuń tło](/remove-background) — wytnij obiekt zamiast przycinać wokół niego.
- [Rozmyj i pikselizuj obraz](/pixelate-image) — ukryj szczegół, którego nie da się wyciąć z kadru.
- [Siatka na Instagram](/instagram-grid) — podziel szerokie zdjęcie na kafelki do profilu.
