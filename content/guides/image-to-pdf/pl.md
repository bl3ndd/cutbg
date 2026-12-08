---
title: Różne formaty i zdjęcia z iPhone'a w jednym PDF
updated: 2026-11-13
---

### Każdy obraz, który otworzy twoja przeglądarka

Ta strona tworzy jeden PDF z jednym obrazem na stronę, tak jak [JPG na PDF](/jpg-to-pdf). Różnica polega na tym, co przyjmuje. Możesz wrzucić **HEIC, WebP, GIF, BMP, AVIF, PNG i JPG naraz** w jednej paczce, a każdy plik zostanie zamieniony na coś, co PDF potrafi przechować, bez wcześniejszej konwersji z twojej strony.

Tak traktowany jest każdy format:

| Dodajesz | Co trafia do PDF | Jakość |
|---|---|---|
| JPG | Oryginalny plik, bez zmian | Identyczna jak w źródle |
| PNG | Te same piksele, przepakowane bezstratnie | Identyczna, przezroczystość zachowana |
| HEIC / HEIF (iPhone) | Dekodowany na twoim urządzeniu, potem JPG lub PNG (patrz niżej) | Wizualnie taka sama |
| WebP, GIF, BMP, AVIF i inne | Najpierw konwertowane do PNG | Bezstratnie względem tego, co zdekoduje przeglądarka |

Konwersja ma kilka ograniczeń: z **GIF-ów** trafia tylko pierwsza klatka. **Animowany WebP** zachowuje się tak samo. Plik, którego przeglądarka w ogóle nie zdekoduje (plik RAW z aparatu, PSD, TIFF w większości przeglądarek), zatrzymuje tworzenie PDF-a z błędem, zamiast zostawić pustą stronę. Usuń ten plik albo najpierw przekonwertuj go w [Konwerter obrazów](/convert-image).

### Zdjęcia z iPhone'a (HEIC) prosto do PDF

iPhone domyślnie zapisuje zdjęcia jako HEIC, a większość narzędzi PDF ich nie przyjmuje albo każe najpierw zamienić je na JPG. Tutaj wrzucasz je tak, jak są:

- **W Chrome, Edge i Firefoksie**, które nie czytają HEIC, strona dekoduje każde zdjęcie wbudowanym dekoderem i zamienia je na JPG wysokiej jakości (jakość 92), zanim zbuduje PDF. Czyta też nowsze pliki HEIC w stylu HDR, które tworzy iOS 18 i nowsze.
- **W Safari**, które czyta HEIC natywnie, zdjęcie jest zamiast tego konwertowane do bezstratnego PNG. Strony wyglądają tak samo, ale PDF może wyjść wyraźnie większy niż w Chrome.
- **Bardzo duże kadry są zmniejszane.** Przeglądarki ograniczają rozmiar canvasu, a na iPhonie limit to około 16,7 megapiksela. Zdjęcie 48 MP z nowego iPhone'a zostanie zmniejszone do mniej więcej 16,7 MP (około 4700 × 3500 px). To i tak dużo więcej szczegółów, niż potrzebuje strona A4.

Tak czy inaczej, licz się z tym, że PDF będzie większy niż wyjściowe pliki HEIC. HEIC to bardzo wydajny format, a PDF nie potrafi go przechować bezpośrednio. Jeśli rozmiar ma znaczenie, zajrzyj do ostatniej sekcji.

Konwersja kilkudziesięciu plików HEIC chwilę trwa, bo każdy jest dekodowany po kolei, żeby telefonowi nie zabrakło pamięci. Duże paczki przechodzą bez problemu, po prostu nie od ręki.

### Wybór rozmiaru strony

| Ustawienie | Wynik |
|---|---|
| **A4** (domyślnie) | Każda strona ma format A4. Obraz jest dopasowany w marginesach 0,5″ i wyśrodkowany |
| **US Letter** | To samo, na stronach 8,5 × 11 cala |
| **Jak obraz** | Każda strona przyjmuje kształt swojego obrazu, bez marginesów |

Gdy mieszasz źródła, ten wybór ma większe znaczenie niż zwykle. Paczka wysokich zdjęć z telefonu, szerokich zrzutów ekranu i kwadratowych PNG na **A4 lub Letter** daje porządny dokument, w którym każda strona ma ten sam rozmiar. Szerokie obrazy automatycznie dostają stronę poziomą, więc nie są pomniejszane.

Przy **Jak obraz** każda strona zachowuje proporcje swojego obrazu, więc PDF wygląda jak album ze zdjęciami, a strony różnią się rozmiarem, jeśli różnią się obrazy. Strona ma taki wymiar, jakby obraz był wyświetlany w 96 DPI. Zdjęcie 4032 × 3024 z iPhone'a daje stronę 42 × 31,5 cala. Na ekranie to nie problem, ale jeśli ktoś będzie to drukował, wybierz A4 lub Letter.

Przezroczyste PNG i logotypy zachowują przezroczystość, więc w każdym czytniku prześwituje przez nie biel strony.

### Kolejność i obrót

Strony idą w kolejności wyboru, a nowy wybór zastępuje poprzedni, zamiast się do niego dopisywać. Nie ma ekranu do zmiany kolejności, więc nazwij pliki `01`, `02`, `03`… i wybierz je posortowane po nazwie.

Zdjęcia z telefonu zrobione bokiem są prostowane na podstawie znacznika orientacji. Jeśli jakaś strona i tak wyjdzie bokiem, popraw ją w gotowym pliku w [Obróć PDF](/rotate-pdf).

### Na telefonie

Strona działa tak samo w Safari na iOS i w Chrome na Androidzie. Wybierz zdjęcia prosto z aplikacji Zdjęcia albo Pliki, a gotowy PDF trafi do Pobranych. Jeśli bardzo duża paczka nie przejdzie na telefonie, zbuduj PDF w dwóch czy trzech częściach i połącz je w [Połącz PDF](/merge-pdf).

### Jak utrzymać mały PDF

PDF waży mniej więcej tyle, ile obrazy w nim po konwersji. Żeby nadawał się do maila:

1. **Najpierw zmniejsz zdjęcia** w [Kompresuj obraz](/compress-image), np. do 2000 px na dłuższym boku. To w zupełności wystarcza na stronę.
2. **Albo skompresuj gotowy PDF** w [Kompresja PDF](/compress-pdf). Narzędzie renderuje każdą stronę od nowa jako JPEG, co dobrze sprawdza się przy PDF-ach z samych zdjęć, takich jak ten.

Jeśli potrzebujesz zdjęć tylko jako plików JPG, a nie PDF, szybsza droga to [Konwerter HEIC na JPG](/heic-to-jpg).
