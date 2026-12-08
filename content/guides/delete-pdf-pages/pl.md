---
title: Jak usunąć strony z PDF bez Acrobata
updated: 2026-11-13
---

### Jak to działa

1. Upuść PDF w polu powyżej. Zobaczysz, ile ma stron.
2. W polu **Usuń strony** wpisz strony, których chcesz się pozbyć, np. `2,5-7`.
3. Kliknij **Usuń strony**. Narzędzie zbuduje nowy PDF ze wszystkich stron, których nie wpisałeś, i powie, ile zostało.
4. Pobierz `edited.pdf`. Oryginał zostaje nietknięty.

Strony liczone są od 1, tak jak w polu numeru strony w czytniku PDF. To nie zawsze ten sam numer, który jest wydrukowany w stopce.

### Jak wpisać strony do usunięcia

| Cel | Co wpisać (w pliku 20-stronicowym) |
|---|---|
| Usunąć okładkę | `1` |
| Usunąć ostatnią stronę | `20` |
| Usunąć trzy pierwsze i ostatnią | `1-3,20` |
| Usunąć pustą stronę po każdym rozdziale | `6,11,17` |
| Usunąć blok ze środka | `8-12` |

Jak pole odczytuje to, co wpiszesz:

- Spacje nie mają znaczenia, kolejność też nie (`7,2` działa tak samo jak `2,7`). Zakres wpisany od tyłu, np. `7-5`, nadal oznacza strony od 5 do 7.
- Podanie strony dwa razy niczego nie psuje. Zostanie usunięta tylko raz.
- Numer strony spoza zakresu daje błąd z prawidłowym zakresem, więc nigdy nie zostaniesz z w połowie przerobionym plikiem.
- Nie możesz usunąć wszystkich stron. Przynajmniej jedna musi zostać.

### Usuwanie pustych stron

Narzędzie samo nie wykrywa pustych stron. To ty mówisz mu, które usunąć. Najszybciej znajdziesz je na pasku miniatur w czytniku: w Podglądzie wybierz Widok → Miniatury. W Acrobat Readerze albo przeglądarkowym podglądzie PDF otwórz panel boczny. Zapisz numery pustych stron i wpisz je jako listę.

Skanery dwustronne często dodają pusty tył po każdej kartce. W skanie 10 kartek lądują one na stronach parzystych, więc lista to `2,4,6,8,10,12,14,16,18,20`. Najpierw jednak przejrzyj miniatury. Tył kartki z jedną linijką tekstu w rozmiarze miniatury wcale nie wygląda na zapisany.

### Co dzieje się z zakładkami, linkami i formularzami

Nowy plik jest budowany tylko ze stron, które zostawiasz, a nie przez wycinanie stron ze starego pliku. Dzięki temu wynik jest czysty, ale wszystko, co należy do dokumentu jako całości, nie przechodzi dalej:

| Element PDF | W `edited.pdf` |
|---|---|
| Treść stron: tekst, obrazy, skany | Bez zmian, tekst nadal da się zaznaczać |
| Rozmiary i orientacja stron | Bez zmian, strona po stronie |
| Zakładki (konspekt) | Usunięte, także te, które wskazywały zachowane strony |
| Klikalne odsyłacze do innych stron | Przestają działać, nawet gdy strona docelowa nadal jest w pliku |
| Linki do stron WWW | Działają dalej |
| Wypełnialne pola formularzy | To już nie jest działający formularz. Pola mogą nadal pokazywać to, co w nie wpisano |
| Etykiety stron (i, ii, iii…) | Usunięte. Czytnik liczy po prostu 1, 2, 3 |
| Tytuł i autor | Usunięte |
| Podpisy cyfrowe | Znikają. W razie potrzeby podpisz skrócony dokument ponownie |

Jeśli musisz zachować działający formularz albo zakładki, usuń strony w Podglądzie lub Acrobacie. Te programy edytują istniejący dokument.

### Usunięcie to nie anonimizacja

Usuniętych stron nie zobaczysz w wyniku. Ale narzędzie kopiuje wszystko, do czego odwołują się zachowane strony, i tu jest jeden haczyk. Jeśli zachowana strona ma **klikalny odsyłacz do usuniętej strony**, np. pozycję w spisie treści, dane tej usuniętej strony mogą trafić do pliku jako ukryta pozostałość. Żaden czytnik jej nie pokaże, ale ktoś, kto pogrzebie w surowej zawartości pliku, może ją znaleźć.

Jeśli więc usuwasz strony *dlatego*, że są poufne, a dokument ma wewnętrzne odsyłacze (spis treści, linki typu „patrz strona 12”), nie usuwaj ich po prostu tutaj. Najpierw zrób płaską kopię przez Drukuj → Zapisz jako PDF, a potem usuń strony z tej kopii. Do poufnego tekstu *na* stronie, którą zostawiasz, potrzebujesz prawdziwej anonimizacji (redakcji), a nie usuwania stron.

### Jak to zrobić tym, co już masz na urządzeniu

- **Mac (Podgląd):** Widok → Miniatury, zaznacz strony (Command-klik dla kilku), naciśnij Delete. Podgląd zapisuje zmiany automatycznie, więc jeśli chcesz zachować oryginał, najpierw zduplikuj plik.
- **iPhone/iPad (Pliki):** otwórz PDF, przesuń palcem od lewej krawędzi, żeby pokazać miniatury, przytrzymaj stronę i stuknij Usuń.
- **Windows:** nie ma wbudowanego edytora stron. Popularny trik to **Drukuj → Microsoft Print to PDF** z samymi potrzebnymi stronami w zakresie stron. Działa przy prostych dokumentach, ale wydrukowana kopia gubi linki, zakładki i wypełnialne pola, tak samo jak to narzędzie.

### Usunąć, podzielić czy wyodrębnić?

- Usuwasz kilka stron i zostaje jeden plik: to narzędzie.
- Zostawiasz tylko kilka stron z wielu: łatwiej wpisać to, co *zostaje*, w [Podziel PDF](/split-pdf) (Wyodrębnij strony), niż wymieniać wszystko, co wyrzucasz.
- Dzielisz plik na kilka mniejszych: też [Podziel PDF](/split-pdf).
- Chcesz poprawić strony leżące bokiem zamiast je usuwać: [Obróć PDF](/rotate-pdf).

### Zablokowane pliki

Jeśli PDF jest zaszyfrowany, narzędzie powie ci o tym od razu po wybraniu pliku, zanim cokolwiek wpiszesz. Dotyczy to też plików, które otwierają się bez hasła, ale blokują edycję. Otwórz plik w czytniku, który potrafi go wyświetlić, wydrukuj go do nowego PDF i usuń strony z tej kopii.

### Czy plik będzie mniejszy?

Zwykle tak, bo kopiowane są tylko czcionki i obrazy używane przez pozostałe strony. To jednak zależy od tego, jak zbudowano oryginał, więc sprawdź rozmiar, zanim na to liczysz. Jeśli plik nadal jest za duży do wysłania mailem, przepuść go potem przez narzędzie [Kompresja PDF](/compress-pdf).
