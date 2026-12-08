---
title: HEIC na JPG — co warto wiedzieć
updated: 2026-10-07
---

### Czym jest HEIC i dlaczego Twoje zdjęcia są w tym formacie

Od iOS 11 iPhone domyślnie zapisuje zdjęcia w formacie **HEIC** (High Efficiency Image Container). Ten sam obraz zajmuje mniej więcej o połowę mniej miejsca niż JPG, a plik może przechowywać rzeczy, których JPG nie obsługuje: 10-bitowy kolor, mapę głębi z trybu Portret, klatki Live Photos, a w nowszych iPhone'ach także dane HDR.

Problemem jest zgodność. Windows potrzebuje dodatkowego kodeka, żeby otworzyć HEIC, wiele stron i formularzy go odrzuca, starsze Androidy go nie wyświetlą, a niemal każdy formularz z wymogiem „zdjęcie do 200 KB” oczekuje JPG. Wtedy trzeba przekonwertować plik.

### Jak działa konwersja tutaj

1. Przeciągnij jeden lub kilka plików `.heic` albo `.heif` do pola powyżej — cała paczka też przejdzie.
2. Wybierz JPG (mniejszy, otwiera się wszędzie) lub PNG (bezstratny, większy).
3. Pobierz pliki pojedynczo albo wszystkie naraz w jednym archiwum ZIP.

Dekodowanie odbywa się **w Twojej przeglądarce** dzięki wersji WebAssembly biblioteki libheif — tego samego otwartego dekodera, z którego korzystają programy na komputer. Zdjęcia nie są nigdzie wysyłane, co przy HEIC ma szczególne znaczenie: zdjęcia z iPhone'a zwykle zawierają lokalizację GPS miejsca, w którym je zrobiono.

### Które zdjęcia z iPhone'a da się przekonwertować

| Zdjęcie | Działa? | Uwagi |
|---|---|---|
| Zwykłe zdjęcie (iOS 11–17) | Tak | Najczęstszy przypadek |
| Zdjęcie HDR z iOS 18 i nowszych | Tak | Zamieniane na JPG o standardowym zakresie |
| Tryb Portret | Tak | Mapa głębi znika, rozmycie tła zostaje |
| Live Photo | Tak | Dostajesz nieruchomą klatkę; krótkie wideo nie jest częścią pliku HEIC |
| Seria zdjęć | Tak | Każda klatka to osobny plik |
| ProRAW (`.dng`) | Nie | To inny format, nie HEIC |

### JPG czy PNG?

**JPG** sprawdzi się prawie wszędzie: udostępnianie, e-mail, formularze, druk. Zdjęcie 12 MP z iPhone'a w JPG wysokiej jakości waży zwykle od 2 do 4 MB. **PNG** wybieraj tylko wtedy, gdy zamierzasz dalej edytować obraz i nie chcesz żadnych artefaktów kompresji — pliki będą trzy do pięciu razy większe.

Jeśli wynik nadal jest za ciężki dla formularza, przepuść go przez [kompresję obrazu](/compress-image) albo od razu zmniejsz do konkretnego rozmiaru, np. [100 KB](/compress-image-to-100kb).

### Częste problemy

- **„Po konwersji zdjęcie jest obrócone.”** HEIC zapisuje orientację osobno; ten konwerter ją uwzględnia, więc JPG wychodzi prosto. Jeśli inne narzędzie pokazywało zdjęcie bokiem, po prostu zignorowało informację o orientacji.
- **„Kolory są trochę bardziej płaskie.”** Zdjęcia HDR z iOS 18 i nowszych trzeba sprowadzić do standardowego zakresu, żeby zmieściły się w JPG. To normalne — zdjęcie wygląda tak samo jak na ekranie bez HDR.
- **„Chcę usunąć lokalizację przed wysłaniem.”** Konwersja i tak koduje obraz od nowa bez oryginalnych metadanych. Co zostało, sprawdzisz w [przeglądarce EXIF](/exif-viewer), a [usunąć metadane](/remove-metadata) możesz z dowolnego zdjęcia.

### Jak sprawić, by iPhone nie zapisywał w HEIC

Na iPhonie: **Ustawienia → Aparat → Formaty → Najbardziej zgodne**. Nowe zdjęcia będą zapisywane jako JPG. Te już zrobione zostaną w HEIC — do nich służy ten konwerter. Inna opcja: **Ustawienia → Zdjęcia → Przenoś na Maca lub PC → Automatycznie** sprawi, że iPhone przekonwertuje zdjęcia na JPG podczas kopiowania przez kabel.
