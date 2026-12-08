---
title: Jak obrócić PDF i zapisać to na stałe
updated: 2026-11-13
---

### Dlaczego obrót ciągle wraca do poprzedniego stanu

Programy do PDF mogą nazywać „obracaniem” dwie różne rzeczy:

- **Obrót widoku.** Program po prostu obraca stronę na twoim ekranie. W pliku nic się nie zmienia, więc kiedy następnym razem go otworzysz (albo otworzy go ktoś inny), strona znowu leży bokiem.
- **Obrót strony.** Każda strona PDF-a ma wpis `/Rotate`, liczbę, która zawsze jest wielokrotnością 90. Mówi każdemu czytnikowi, jak obrócić stronę przed wyświetleniem. Zmień tę liczbę, zapisz, a nowa orientacja pojedzie wszędzie razem z plikiem.

Kiedy ktoś mówi „obróciłem, ale się nie zapisało”, program prawie zawsze zrobił to pierwsze. To narzędzie robi to drugie. Ustawia `/Rotate` na stronach i zapisuje nowy plik, `rotated.pdf`.

### Jak działa narzędzie

1. Upuść PDF w polu powyżej. Pojawi się liczba stron, a plik od razu zostanie przetworzony z ustawieniem domyślnym, **90° w prawo**.
2. W razie potrzeby wybierz inny kierunek z menu: **90° w prawo**, **180°** albo **90° w lewo**. Każdy wybór zaczyna od nowa od oryginalnego pliku, więc przejście z 90° na 180° daje łącznie 180°, a nie 270°.
3. Pobierz `rotated.pdf`.

Kilka ważnych szczegółów:

- **Wszystkie strony obracają się tak samo.** Narzędzie nie wybiera jeszcze pojedynczych stron (o poprawianiu jednej strony niżej).
- **Obrót dodaje się do już istniejącego.** Jeśli strona była już zapisana z obrotem 90° i wybierzesz 90° w prawo, skończy na 180°. Właśnie tego chcesz, gdy czytnik pokazuje stronę bokiem: obracasz ją w tę stronę, w którą wygląda źle.
- **Nic nie jest renderowane od nowa.** Zmienia się tylko liczba obrotu. Tekst nadal da się zaznaczać, skany zachowują rozdzielczość, a jakość nie spada ani trochę.

### Co przechodzi do obróconego pliku

Narzędzie edytuje twój PDF na miejscu, zamiast budować go od nowa, więc przetrwa więcej niż przy większości edycji PDF:

| Element PDF | Po obrocie |
|---|---|
| Tekst, obrazy, grafika wektorowa | Bez zmian |
| Zakładki (konspekt) | Zachowane |
| Wypełnialne pola formularzy | Zachowane |
| Etykiety stron (i, ii, iii…) | Zachowane |
| Tytuł i autor | Zachowane |
| Pole „Producer” | Zmienione na pdf-lib, bibliotekę, która zapisuje plik |
| Podpisy cyfrowe | **Przestają być ważne.** Cały plik jest zapisywany od nowa, więc podpisane bajty się zmieniają |

Jeśli dokument potrzebuje ważnego podpisu, najpierw go obróć, a podpisz potem. Możesz to zrobić w [Podpisz PDF](/sign-pdf), jeśli wystarczy podpis odręczny.

Zaszyfrowane PDF-y są odrzucane z jasnym komunikatem. Dotyczy to też plików, które otwierają się bez hasła, ale mają ograniczenie „bez edycji”, bo one również są zaszyfrowane. Najpierw wydrukuj plik do nowego PDF, ale uwaga: drukowanie gubi linki, zakładki i pola formularzy.

### Co naprawdę robią inne programy

| Program | Co robi jego przycisk obrotu |
|---|---|
| **Adobe Acrobat Reader (darmowy)** | Obraca tylko widok. Według odpowiedzi na forum samego Adobe trwały obrót wymaga płatnego Acrobata (Organizuj strony). |
| **Podgląd na Macu** | Obraca same strony. Kliknij Obróć (z Option w prawo). Przy kilku stronach najpierw zaznacz je w Widok → Miniatury. Podgląd zapisuje zmiany automatycznie. |
| **Aplikacja Pliki na iPhonie/iPadzie** | Otwórz PDF, przesuń palcem od lewej krawędzi, żeby pokazać miniatury, przytrzymaj stronę i wybierz Obróć w lewo albo Obróć w prawo. Działa na tę jedną stronę. |
| **Przeglądarkowe podglądy PDF (Chrome, Edge, Firefox)** | Zachowanie zależy od przeglądarki i wersji. Traktuj to jako obrót samego widoku, dopóki test ponownego otwarcia poniżej nie pokaże czegoś innego. |

Na Macu albo iPhonie możesz w ogóle nie potrzebować tego narzędzia, a te programy potrafią obrócić pojedynczą stronę, czego to narzędzie nie umie.

### Sprawdź, czy obrót naprawdę się zapisał

Nie ufaj ekranowi zaraz po obróceniu. Zrób te trzy testy na pobranym pliku:

1. **Zamknij go i otwórz ponownie** w tym samym programie. Obrót samego widoku już zniknął.
2. **Otwórz go w innym programie**, np. w przeglądarce, jeśli używałeś czytnika na komputerze, albo odwrotnie. Każdy program czyta `/Rotate` tak samo.
3. **Wyślij go sobie** i otwórz na telefonie. Jeśli tam strona stoi prosto, będzie stała prosto u każdego, komu go wyślesz.

Jeśli plik wygląda dobrze we wszystkich trzech, gotowe.

### Tylko niektóre strony leżą bokiem

Skanery często robią bałagan: większość stron prosto, a kilka poziomych tabel bokiem. Skoro to narzędzie obraca wszystko, oto obejście:

1. W [Podziel PDF](/split-pdf) wyodrębnij strony leżące bokiem do osobnego pliku (a resztę do drugiego albo jako zakresy).
2. Obróć tutaj tylko ten plik.
3. Złóż kawałki z powrotem w [Połącz PDF](/merge-pdf). Przed pobraniem sprawdź kolejność plików na liście.

Na Macu albo iPhonie szybciej poprawisz te strony w Podglądzie albo Plikach, jak opisano wyżej.

### Rozwiązywanie problemów

- **Wyszło do góry nogami.** Przepuść `rotated.pdf` jeszcze raz ze 180° albo zacznij od nowa od oryginału z przeciwnym kierunkiem.
- **Tutaj wygląda dobrze, a w innym programie leży bokiem.** Najpewniej patrzysz na oryginał, a nie na `rotated.pdf`. Sprawdź nazwę pliku w Pobranych.
- **Numery stron wylądowały z boku.** Najpierw obróć, a potem użyj [Dodawanie numerów stron do PDF](/add-page-numbers). Narzędzie umieszcza numery według tego, jak strona wygląda po obrocie, więc lądują na dole strony tak, jak ją widzisz.
