---
title: Usuwanie tła ze zdjęcia — praktyczny poradnik
updated: 2026-11-25
---

### Co właściwie robi to narzędzie

Narzędzie do usuwania tła uruchamia w przeglądarce model segmentacji (IS-Net). Analizuje każdy piksel, ocenia, na ile prawdopodobne jest, że należy on do głównego obiektu — osoby, produktu, zwierzaka, logo — a całą resztę robi przezroczystą. Piksele na krawędzi dostają częściową przezroczystość, dlatego włosy i miękkie kontury nie wyglądają jak wycięte nożyczkami.

Nic nie jest wysyłane na serwer. Pobierany jest tylko sam silnik: około 56 MB (model i jego środowisko uruchomieniowe), tylko raz. Na telefonie dopiero wtedy, gdy dotkniesz pola wysyłania, przeciągniesz na nie plik albo wypróbujesz przykład. Na komputerze pobieranie może też ruszyć, gdy najedziesz kursorem na pole wysyłania lub po kilku sekundach na stronie, żeby pierwszy wynik pojawił się szybciej; nie dzieje się to, gdy przeglądarka oszczędza dane albo połączenie jest wolne. Przy kolejnych użyciach w tej samej przeglądarce zwykle startuje dużo szybciej.

### Krok po kroku

1. Kliknij **Wybierz obraz** albo upuść plik. JPG, PNG i WebP trafiają prosto do modelu; HEIC z iPhone'a, AVIF i inne formaty, które przeglądarka potrafi odczytać, są najpierw automatycznie zamieniane na PNG.
2. Poczekaj na wycięcie. Na laptopie to kilka sekund, na starszym telefonie wyraźnie dłużej. Pasek porusza się, dopóki model pracuje.
3. Wybierz tło: **przezroczyste**, **białe**, **czarne** albo dowolny kolor z próbnika.
4. Pobierz. Plik to zawsze PNG o nazwie `twojezdjecie-nobg.png`.

Jeden obraz naraz: model jest ciężki, a przetwarzanie po kolei chroni kartę przed brakiem pamięci na telefonie.

### Które zdjęcia dają najczystszy efekt

Model najlepiej radzi sobie z jednym wyraźnym obiektem, który odcina się od otoczenia. Krawędzie wychodzą najczyściej, gdy:

- obiekt jest ostry, a tło bardziej rozmyte lub proste;
- jest kontrast koloru lub jasności między obiektem a tłem (ciemny płaszcz na ciemnej ścianie to trudny przypadek);
- obiekt nie jest dziwnie ucięty przy krawędzi kadru.

Słabiej wychodzi szkło, dym, cienka sierść na tle pełnym szczegółów, cienkie przedmioty jak szprychy roweru i zdjęcia grupowe, na których nie wiadomo, kto jest „obiektem”. Cienie na podłodze zwykle znikają, więc produkt może wyglądać, jakby wisiał w powietrzu — w razie potrzeby dodaj delikatny cień później.

### Przezroczyste, białe czy kolorowe?

| Do czego | Wybierz | Dlaczego |
|---|---|---|
| Logo, naklejki, projekty graficzne | Przezroczyste | Pasuje na każde tło |
| Ogłoszenia w sklepach internetowych, zdjęcia w stylu legitymacyjnym | Białe | Wiele sklepów i formularzy wymaga jednolitego jasnego tła |
| Kolor marki, baner profilu | Własny kolor | Dokładnie pasuje do projektu |

Jeśli jakaś aplikacja pokazuje Twój przezroczysty PNG na **czarnym** tle, z plikiem wszystko w porządku — niektóre komunikatory i galerie w telefonach wyświetlają przezroczystość jako czerń. Wybierz białe tło, jeśli obraz będzie oglądany w takich aplikacjach.

### Duże zdjęcia i rozmiar pliku

Bardzo duże zdjęcia są pomniejszane przed przetwarzaniem: wszystko powyżej 4096 px na dłuższym boku lub ok. 16 megapikseli. Zdjęcie 48 MP z telefonu wraca więc mniejsze niż oryginał — to wciąż w zupełności wystarcza do internetu, mediów społecznościowych i wydruku w typowych formatach.

Przezroczysty PNG waży więcej niż JPG. Jeśli wybrałeś jednolite tło i potrzebujesz lekkiego pliku do formularza, zamień go przez [PNG na JPG](/convert-image), a potem zmniejsz do celu, np. [200 KB](/compress-image). Przezroczyste logo zostaw w PNG — JPG nie przechowuje przezroczystości i ją wypełni.

### Co dalej z wyciętym obiektem

- Usuń pustą przestrzeń wokół obiektu w [Przytnij obraz](/crop-image).
- Na okrągły awatar przepuść wynik przez [Przycinanie do koła](/circle-crop).
- Ustaw dokładny rozmiar w [Zmień rozmiar obrazu](/resize-image) lub gotowym ustawieniu, np. [Zdjęcie profilowe](/resize-image).
- Zanim opublikujesz zdjęcie siebie lub swojego mieszkania, sprawdź w [Przeglądarce EXIF](/exif-viewer), co kryje oryginalny plik. PNG pobrany tutaj jest zakodowany od nowa — dane aparatu i GPS z oryginału nie są przenoszone.

### Gdy coś nie działa

- **„Nie udało się załadować silnika.”** Pobieranie 56 MB zostało przerwane — zwykle przez słaby internet mobilny lub bloker treści. Kliknij *Spróbuj ponownie* przy stabilnym połączeniu.
- **Karta na telefonie się przeładowuje lub zawiesza.** Zamknij inne karty albo najpierw zmniejsz zdjęcie w [Zmień rozmiar obrazu](/resize-image); model potrzebuje dużo pamięci.
- **Zniknęła część obiektu.** Model źle zgadł, co zostawić. Przytnij zdjęcie ciaśniej wokół tego, co chcesz zachować, i spróbuj jeszcze raz.
