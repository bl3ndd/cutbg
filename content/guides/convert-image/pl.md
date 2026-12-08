---
title: "JPG, PNG, WebP czy AVIF: jak wybrać format obrazu"
updated: 2026-10-07
---

### Który format do czego

- **JPG** — zdjęcia do wysłania, wydruku lub wrzucenia gdziekolwiek. Małe pliki, otwierają się wszędzie, bez przezroczystości.
- **PNG** — zrzuty ekranu, logo, grafiki z tekstem, wszystko z przezroczystym tłem. Bezstratny, więc przy zdjęciach ciężki.
- **WebP** — obrazy na strony internetowe. Wyraźnie lżejszy od JPG przy podobnej jakości i obsługuje przezroczystość. Każda aktualna przeglądarka go wyświetla, ale niektóre starsze programy i formularze wysyłki nadal go odrzucają.
- **AVIF** — jeszcze lżejszy, ale obsługa kodowania jest ograniczona i wiele aplikacji jeszcze go nie otwiera.
- **GIF** — stary format prostych animacji, ograniczony do 256 kolorów.

| Format | Przezroczystość | Waga zdjęcia | Otwiera się w | Dobry do |
|---|---|---|---|---|
| JPG | Nie | Mała | Wszędzie | Zdjęć |
| PNG | Tak | Duża (bezstratnie) | Wszędzie | Grafik, zrzutów ekranu, logo |
| WebP | Tak | Mniejsza niż JPG | Nowoczesne przeglądarki, większość aplikacji | Stron WWW |
| AVIF | Tak | Najmniejsza | Nowoczesne przeglądarki, mniej aplikacji | Stron WWW, gdzie jest obsługa |
| GIF | Tylko tak/nie | Duża, 256 kolorów | Wszędzie | Prostych animacji |

### Co potrafi wygenerować ten konwerter

Możesz konwertować do JPG, PNG, WebP i AVIF. Kodowaniem zajmuje się Twoja przeglądarka, więc dostępne opcje zależą od niej:

- **JPG i PNG** działają w każdej przeglądarce.
- **WebP** działa w Chrome, Edge i Firefoksie. W niektórych przeglądarkach, zwłaszcza w Safari, opcja jest wyszarzona, bo przeglądarka nie umie zapisać WebP.
- **AVIF** większość przeglądarek wyświetla, ale nie potrafi utworzyć, więc opcja jest zwykle wyłączona i oznaczona jako nieobsługiwana. Konwerter nigdy nie da Ci PNG ze zmienioną nazwą na `.avif` — jeśli przeglądarka nie może wygenerować prawdziwego formatu, poinformuje o tym.

Na wejściu działa wszystko, co otworzy przeglądarka: JPG, PNG, WebP, GIF, BMP, SVG, ICO i AVIF. Animowany GIF jest konwertowany z pierwszej klatki. SVG jest renderowany z dłuższym bokiem 2048 px. Do zdjęć z iPhone'a w HEIC użyj osobnego konwertera [HEIC na JPG](/heic-to-jpg).

### Przezroczystość

JPG nie obsługuje przezroczystości. Po konwersji logo PNG lub wyciętego obiektu do JPG przezroczyste obszary stają się **białe** (a nie czarne, jak w niektórych konwerterach). PNG, WebP i AVIF zachowują przezroczystość bez zmian.

Jeśli najpierw potrzebujesz przezroczystego tła, zrób je w [Usuń tło](/remove-background) i zapisz jako PNG lub WebP.

### Jakość i wielokrotne konwersje

JPG, WebP i AVIF to formaty stratne; konwerter zapisuje je z jakością 92%, dzięki czemu zdjęcia wyglądają czysto. Każdy kolejny stratny zapis odrzuca trochę więcej, więc konwertuj z najlepszego oryginału, a nie z kopii kopii.

Zamiana JPG na PNG nie przywraca utraconej jakości — plik po prostu robi się kilka razy większy. Rób to tylko, gdy program lub formularz wymaga PNG. W drugą stronę zdjęcie zapisane jako PNG zwykle mocno chudnie po zamianie na JPG lub WebP.

Nie ma tu suwaka jakości. Jeśli plik musi zmieścić się w limicie, najpierw przekonwertuj, a potem użyj [Kompresji obrazu](/compress-image).

### Konwersja wielu plików

Wybierz kilka plików naraz: wszystkie zostaną przekonwertowane do tego samego formatu i pobrane jako jeden ZIP. Pliki o tej samej nazwie dostają numer zamiast się nadpisywać. Zmiana formatu docelowego przetwarza całą paczkę od nowa.

### Ograniczenia, o których warto wiedzieć

- Obrazy powyżej ok. 16,7 megapiksela są zmniejszane do tego rozmiaru (limit canvas w Safari na iPhonie, stosowany wszędzie); pojawi się wtedy komunikat.
- Metadane EXIF — aparat, data, GPS — nie są przenoszone. Aby celowo je usunąć bez konwersji, użyj [Usuń metadane](/remove-metadata).
- Wszystko dzieje się w przeglądarce; pliki nigdy nie są wysyłane.

Dla konkretnej pary szybsze są strony bezpośrednie: [PNG na JPG](/convert-image), [JPG na PNG](/convert-image), [WebP na JPG](/convert-image), [JPG na WebP](/convert-image), [AVIF na JPG](/convert-image).
