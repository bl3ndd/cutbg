---
title: PDF na JPG i rozdzielczość kryjąca się za każdym ustawieniem jakości
updated: 2026-11-13
---

### Co dostajesz

Każda strona PDF-a jest renderowana do obrazu, JPG albo PNG. Jedna strona pobiera się jako pojedynczy obraz. Dwie lub więcej przychodzą jako `pages.zip`, z plikami nazwanymi od twojego PDF-a: `report-page-1.jpg`, `report-page-2.jpg` i tak dalej. Panel wyników pokazuje podgląd pierwszych sześciu stron, więc możesz sprawdzić wszystko przed pobraniem.

Narzędzie zamienia **całe strony** w obrazy, razem z tekstem, grafikami i wszystkim innym. Nie wyciąga zdjęć osadzonych w PDF-ie w ich oryginalnej rozdzielczości.

### Co znaczą „Standardowa”, „Wysoka” i „Maksymalna”

Strony PDF mierzy się w punktach, 72 na cal. Ustawienie jakości to mnożnik, więc każdy poziom odpowiada stałemu DPI:

| Ustawienie | DPI | Strona US Letter | Strona A4 |
|---|---|---|---|
| Standardowa | 72 | 612 × 792 px | 595 × 841 px |
| **Wysoka** (domyślna) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Maksymalna | 216 | 1836 × 2376 px | 1785 × 2525 px |

Którą wybrać:

- **Standardowa (72 DPI):** miniatury, podgląd na czacie lub w slajdzie albo szybki rzut oka na stronę na telefonie. Drobny tekst się rozmywa.
- **Wysoka (144 DPI):** wybór na co dzień. Tekst główny czyta się czysto na pełnym ekranie, sprawdza się też w formularzach, które chcą „zdjęcia dokumentu”, i przy wklejaniu strony do prezentacji.
- **Maksymalna (216 DPI):** powiększanie drobnego druku, tabel i rysunków, wycinanie tylko fragmentu strony albo drukowanie w domu w rozsądnym rozmiarze.

Nie ma opcji 300 DPI. Do profesjonalnego druku wyślij sam PDF. Wydrukuje się ostrzej niż jakikolwiek obraz z niego zrobiony.

Zmiana formatu lub jakości od razu renderuje cały dokument od nowa.

### JPG czy PNG?

Pliki JPG są zapisywane z jakością 92, czyli wysoką, przy której artefakty kompresji trudno dostrzec. PNG jest bezstratny. Żaden z nich nie zachowuje przezroczystości: oba dostają białe tło strony, które pokazuje czytnik PDF.

Zmierzyliśmy oba formaty na dwóch rodzajach stron, w Chromium, tym samym kodem renderującym co na tej stronie. Jedna była gęsto zapisaną stroną tekstu, druga biurowym skanem w 300 DPI, obie w formacie US Letter:

| Ustawienie | Strona tekstowa: JPG | Strona tekstowa: PNG | Zeskanowana strona: JPG | Zeskanowana strona: PNG |
|---|---|---|---|---|
| Standardowa | 196 KB | 209 KB | 163 KB | 835 KB |
| Wysoka | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Maksymalna | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

Wnioski:

- Przy **skanach i stronach ze zdjęciami** JPG jest 4 do 6 razy mniejszy bez widocznej straty. Wybierz JPG.
- Przy **tekście, wykresach i zrzutach slajdów** rozmiary są zbliżone, a PNG zachowuje idealnie ostre krawędzie liter. Wybierz PNG, jeśli będziesz obraz edytować albo powiększać. [PDF na PNG](/pdf-to-png) to ten sam konwerter z wynikiem w PNG.
- Większość formularzy, które wymagają „tylko JPG”, przyjmie JPG w jakości Wysoka. Jeśli twój ogranicza rozmiar pliku, porównaj z tabelą powyżej. Jednostronicowy JPG w jakości Wysoka ze zwykłego dokumentu ma zwykle dużo mniej niż 1 MB.

### Konwersja tylko wybranych stron

Narzędzie zawsze konwertuje wszystkie strony. Jeśli potrzebujesz jednej strony z długiego dokumentu, najpierw wytnij ją w [Podziel PDF](/split-pdf) (użyj *Wyodrębnij strony* i wpisz numer strony), a potem przekonwertuj ten mały plik. To też szybsze, bo 200-stronicowy dokument w jakości Maksymalna może się w przeglądarce trochę mielić, zwłaszcza na telefonie.

### Jak uzyskać czysty wynik

- **Rozmyty tekst na obrazie?** Przełącz na Maksymalna albo sprawdź, czy PDF nie był od początku skanem w niskiej rozdzielczości. Renderowanie nie doda szczegółów, których nie ma.
- **Obraz leży bokiem?** Strona ma taki sam obrót, jaki pokazuje twój czytnik PDF. Najpierw popraw PDF w [Obróć PDF](/rotate-pdf) albo obróć obraz potem w [Obróć i odbij obraz](/rotate-image).
- **„Nie udało się wyrenderować strony N”.** Przeglądarki ograniczają rozmiar obrazu (na iPhonie około 16,7 megapiksela). Zbyt duże strony, jak plakaty, mapy i rysunki CAD, są automatycznie zmniejszane, żeby się zmieściły. Jeśli któraś i tak się nie uda, urządzeniu zabrakło pamięci. Spróbuj niższego ustawienia albo komputera.
- **PDF chroniony hasłem?** Tutaj go nie otworzysz. Otwórz go z hasłem w czytniku, zapisz odblokowaną kopię przez Drukuj → Zapisz jako PDF i przekonwertuj ją.
- **Brakujące czcionki albo dziwne znaki?** Renderer ma wbudowane standardowe czcionki i mapy znaków azjatyckich, więc dokumenty po chińsku, japońsku czy koreańsku renderują się poprawnie, nawet gdy czcionki nie są osadzone.

### Na telefonie

Na iPhonie pobrane pliki lądują w Pliki → Pobrane. Stuknij tam ZIP, żeby go rozpakować, a potem udostępnij obrazy do Zdjęć, jeśli chcesz je mieć w bibliotece. Na Androidzie wszystko trafia do Pobranych.

### W drugą stronę

Zmieniłeś obrazy i znowu potrzebujesz PDF-a? [JPG na PDF](/jpg-to-pdf) złoży je z powrotem, po jednym obrazie na stronę. Żeby zmniejszyć PDF pełen skanów bez konwertowania go, użyj [Kompresja PDF](/compress-pdf).
