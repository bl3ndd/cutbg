---
title: Jak dodać numery stron do PDF
updated: 2026-11-13
---

### Co możesz ustawić

Upuść PDF w polu powyżej, a od razu zostanie ponumerowany z ustawieniami domyślnymi: na dole pośrodku, od 1. Gdy zmienisz dowolną opcję, narzędzie numeruje plik od nowa, zawsze na podstawie oryginału, więc na stronie nigdy nie wylądują dwa numery jeden na drugim. Wynik pobierasz jako `numbered.pdf`.

| Opcja | Możliwości |
|---|---|
| **Położenie** | Na dole pośrodku, na dole po prawej, na dole po lewej, na górze pośrodku, na górze po prawej, na górze po lewej |
| **Zacznij od** | Dowolna liczba całkowita od 0 w górę. Puste pole oznacza 1 |
| **Pokaż łączną liczbę (1 / N)** | Wyłączone: `1`, `2`, `3`. Włączone: `1 / 12`, `2 / 12`, `3 / 12` |

Czego nie zmienisz: numer to zawsze Helvetica 11 pt w ciemnoszarym kolorze, około 1 cm (28 pt) od krawędzi. Nie ma przedrostka „Strona”, nie ma formułki „Strona X z Y” (łączna liczba pojawia się jako `X / Y`), nie ma też wyboru czcionki ani koloru. Jeśli klient upiera się przy dokładnym brzmieniu „Strona 3 z 12”, to narzędzie tego nie zrobi.

### Jak umieszczane są numery

- **Numer dostaje każda strona**, także pierwsza. Niżej opisujemy, jak zostawić okładkę bez numeru.
- **Każda strona jest mierzona osobno.** W pliku, który miesza strony A4, Letter i poziome, „na dole po prawej” oznacza prawy dolny róg każdej strony, a nie stałe miejsce wzięte z pierwszej.
- **Strony obrócone i przycięte są obsługiwane.** Narzędzie ustala, jak strona naprawdę wygląda w czytniku (po zapisanym obrocie i przycięciu), i stawia numer prosto przy wybranej krawędzi. Jeśli poziomy skan jest zapisany jako obrócona strona pionowa, numer i tak pojawi się na dole tak, jak ją czytasz.
- **Numer to prawdziwy tekst** narysowany na wierzchu strony. Da się go wyszukać i zaznaczyć, a drukowany jest na tym, co już na stronie jest. Pod spodem nie ma białego prostokąta.

Ten ostatni punkt ma znaczenie, jeśli strona ma już stopkę. Wybierz miejsce, które na większości stron jest puste (górny róg często jest wolny), bo inaczej nowy numer nałoży się na tekst starej stopki. Na ciemnych stronach, np. slajdach z czarnym tłem, szary numer będzie słabo widoczny.

### Numeracja od innej liczby

**Zacznij od** ustawia numer pierwszej strony. Nie pomija stron. Kilka typowych sytuacji:

- **Plik to część 2 dłuższego dokumentu.** Część 1 skończyła się na stronie 40, więc zacznij od 41. Przy włączonej łącznej liczbie druga liczba to numer ostatniej strony, a nie liczba stron: 20-stronicowy plik zaczynający się od 41 pokaże `41 / 60`, `42 / 60` … `60 / 60`.
- **Okładka ma się liczyć, ale bez widocznego numeru.** Narzędzie nie umie pominąć strony, więc odetnij okładkę, ponumeruj resztę od 2 i połącz je z powrotem. Kroki poniżej.
- **Chcesz, żeby okładka była stroną 0.** Zacznij od 0. Okładka pokaże `0`, a następna strona `1`. To jedyny sposób, żeby „pierwsza strona treści miała 1” bez dzielenia pliku, ale na okładce będzie widoczne 0.

### Pierwsza strona bez numeru

1. Otwórz [Podziel PDF](/split-pdf) i użyj *Wyodrębnij strony* dwa razy: raz dla `1` (okładka), raz dla `2-N` (cała reszta).
2. Ponumeruj tutaj drugi plik. Zacznij od 1, jeśli okładka ma się nie liczyć, albo od 2, jeśli ma.
3. Połącz okładkę z ponumerowanym plikiem w [Połącz PDF](/merge-pdf). Przed pobraniem sprawdź, czy okładka jest pierwsza na liście.

Tak samo pominiesz spis treści albo aneks: odetnij część, która nie ma mieć numerów, ponumeruj resztę i połącz z powrotem.

### Najpierw połącz, potem numeruj

Jeśli składasz kilka plików w jeden dokument, połącz je **przed** numerowaniem. Numerowanie każdego pliku osobno da kilka ciągów, z których każdy zaczyna się od 1. Numerowanie połączonego pliku da jeden ciągły ciąg. Jeśli później dodasz lub usuniesz strony, nadrukowane numery się nie zaktualizują. Usuń strony w [Usuwanie stron PDF](/delete-pdf-pages) na wersji bez numerów, a potem ponumeruj ją jeszcze raz.

### Nadrukowane numery a etykiety stron

PDF może też zawierać **etykiety stron**: niewidoczne ustawienie, które mówi czytnikowi, co pokazać w polu numeru strony, np. `i, ii, iii` dla części wstępnej i `1, 2, 3` dalej. To narzędzie ich nie rusza. Rysuje widoczne numery na stronach, a istniejące etykiety zostawia bez zmian. Dlatego to normalne, że pole strony w czytniku pokazuje `iv`, a na samej stronie widać `4`. Na wydruku i dla osób czytających na papierze liczy się tylko nadrukowany numer.

### A co z numeracją Batesa?

Numeracja Batesa to prawnicza wersja numerowania stron. Każda strona w zbiorze dokumentów (np. w materiałach przekazywanych w ramach discovery) dostaje unikalny identyfikator, zwykle przedrostek sprawy lub strony plus numer uzupełniony zerami, np. `SMITH000123`. Numery biegną przez wszystkie dokumenty w zbiorze, a nie osobno w każdym pliku.

To narzędzie nie dodaje przedrostków ani zer wiodących, więc prawdziwych numerów Batesa nie wygeneruje. Może za to *ciągnąć* zwykłą numerację przez kilka plików: ponumeruj pierwszy plik od 1, zapamiętaj ostatni numer i zacznij następny plik od kolejnej liczby. Albo najpierw połącz wszystko i ponumeruj raz. Do prawdziwych materiałów procesowych użyj narzędzia z porządną funkcją Batesa, bo format zwykle narzuca sąd albo druga strona.

### Zanim wyślesz

- Przewiń raz `numbered.pdf`. Szukaj stron, na których numer wylądował na istniejącym tekście.
- Jeśli musisz też obrócić strony, zrób to najpierw w [Obróć PDF](/rotate-pdf), a dopiero potem numeruj. Numery nadrukowane przed obrotem obracają się razem ze stroną i lądują z boku.
- Zakładki, pola formularzy, etykiety stron i tytuł zostają w ponumerowanym pliku. Podpis cyfrowy nie: każda zmiana podpisanego pliku go unieważnia, więc numeruj przed podpisaniem.
- Zaszyfrowane PDF-y są odrzucane, nawet te, które otwierają się bez hasła, ale blokują edycję. Wydrukuj plik do nowego PDF i ponumeruj tę kopię.
