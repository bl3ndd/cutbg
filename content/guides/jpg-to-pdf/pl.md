---
title: Skany, paragony i zdjęcia dokumentów w jednym PDF
updated: 2026-11-13
---

### Do czego służy to narzędzie

Typowa sytuacja: sfotografowałeś albo zeskanowałeś kilka stron, np. podpisany formularz, paragony do rozliczenia wydatków albo strony dowodu czy zaświadczenia, a ktoś chce dostać **jeden PDF**. Wybierz pliki JPG lub PNG, a każdy z nich stanie się stroną jednego PDF-a, który pobierzesz jako `images.pdf`.

### Kroki

1. Kliknij **Wybierz obrazy** i zaznacz wszystkie strony naraz (Ctrl/Cmd-klik albo Shift-klik) lub przeciągnij je do pola.
2. Sprawdź linijkę pod przyciskiem: pokazuje, ile obrazów wybrano, po jednej stronie na każdy.
3. Wybierz rozmiar strony (patrz niżej). PDF tworzy się od nowa przy każdej zmianie.
4. Pobierz plik, otwórz PDF i przejrzyj go przed wysłaniem.

### Właściwa kolejność stron

Strony pojawiają się **w kolejności, w jakiej przeglądarka przekazuje pliki**. Nie ma ekranu do przeciągania i zmiany kolejności, więc ustal ją, zanim wybierzesz pliki:

- **Nazwij pliki z zerami na początku**, np. `01.jpg`, `02.jpg` … `10.jpg`. Bez zer `10.jpg` może trafić przed `2.jpg`.
- **Zaznacz je w folderze posortowanym po nazwie**, wszystkie naraz.
- **Sprawdź wynik.** Jeśli jedna strona jest nie na swoim miejscu, zwykle szybciej poprawić nazwę i wybrać pliki jeszcze raz, niż edytować PDF później.
- **Zapomniałeś strony?** Wybierz cały zestaw jeszcze raz. Nowy wybór zastępuje poprzedni, a nie się do niego dopisuje.

Żeby połączyć ten PDF z innym PDF-em (np. list motywacyjny plus zeskanowane załączniki), najpierw zrób ten, a potem połącz oba w [Połącz PDF](/merge-pdf).

### Rozmiar strony: A4, Letter czy „Jak obraz”

| Opcja | Strona | Gdzie trafia obraz |
|---|---|---|
| **A4** (domyślnie) | 210 × 297 mm | Dopasowany w marginesach 0,5″ (12,7 mm), wyśrodkowany, proporcje zachowane |
| **US Letter** | 8,5 × 11 cala | To samo, na papierze Letter |
| **Jak obraz** | Dokładnie kształt obrazu | Wypełnia stronę od krawędzi do krawędzi, bez marginesów |

Przy A4 i Letter strona **sama przechodzi w poziom**, gdy obraz jest szerszy niż wyższy, więc paragon zrobiony bokiem albo zdjęcie szerokiego arkusza nie zostanie ściśnięte na pionową stronę.

Wybierz **A4/Letter**, gdy PDF może zostać wydrukowany albo odbiorca oczekuje zwykłych stron. Każda strona wychodzi tego samego rozmiaru, niezależnie od tego, jak wyglądały zdjęcia. **Jak obraz** sprawdzi się przy starannie przyciętych skanach, na których nie chcesz białych ramek. Strona ma taki wymiar, jakby obraz był wyświetlany w 96 DPI, więc skan 1240 × 1754 px daje stronę 12,9 × 18,3 cala. Na ekranie to nie problem, a przy drukowaniu załatwia to opcja „dopasuj do strony”.

### Jakość i rozmiar pliku

Pliki JPG **trafiają do PDF-a bez zmian**, bajt w bajt, bez ponownej kompresji. Wynikają z tego dwie rzeczy:

- **Strony są dokładnie tak ostre jak twoje zdjęcia.** Żadnego dodatkowego rozmycia ani artefaktów JPEG.
- **PDF waży mniej więcej tyle, co wszystkie obrazy razem.** Dziesięć zdjęć z telefonu po 3 MB daje PDF około 30 MB. To za dużo dla wielu formularzy do przesyłania plików i ponad limit załącznika 25 MB w prywatnym Gmailu.

Żeby dostać mniejszy PDF, albo najpierw zmniejsz zdjęcia w [Kompresuj obraz](/compress-image) (zdjęcie dokumentu z 1600 px na dłuższym boku zwykle nadal da się przeczytać), albo zrób PDF i przepuść go przez narzędzie [Kompresja PDF](/compress-pdf), które renderuje każdą stronę od nowa w niższej rozdzielczości.

Pliki PNG są przepakowywane bezstratnie, więc mogą wyjść większe lub mniejsze niż oryginalny PNG, ale nigdy nie tracą na jakości.

### Zdjęcia zrobione bokiem

Telefony często zapisują zdjęcie w pliku bokiem, ze znacznikiem, który każe przeglądarkom je obrócić. Narzędzie czyta ten znacznik (orientacja EXIF) w plikach JPG i obraca stronę zgodnie z nim, nadal bez ponownego kodowania. Jeśli strona i tak wychodzi bokiem, to samo zdjęcie zostało zrobione bokiem. Obróć obraz w [Obróć i odbij obraz](/rotate-image) i zbuduj PDF jeszcze raz albo obróć gotowy plik w [Obróć PDF](/rotate-pdf).

### Wskazówki do fotografowanych dokumentów

- **Przytnij do kartki.** Stół, dłoń albo cień wokół strony marnują miejsce i wyglądają niechlujnie na wydruku. [Przytnij obraz](/crop-image) zajmuje kilka sekund na stronę.
- **Rób zdjęcie prosto z góry** przy równym świetle. Narzędzie nie prostuje stron i nie poprawia perspektywy.
- **Tekstu nie da się wyszukać.** Powstaje PDF z samych obrazów, bez OCR. Jeśli odbiorca musi z niego kopiować tekst, potrzebne jest osobne narzędzie.

### Nie tylko JPG?

Okno wyboru plików pokazuje JPG i PNG. Do WebP, GIF, zdjęć HEIC z iPhone'a albo mieszanki formatów w jednym PDF użyj [Obraz na PDF](/image-to-pdf). Działa na tym samym silniku, ale przyjmuje każdy obraz, który otworzy twoja przeglądarka.
