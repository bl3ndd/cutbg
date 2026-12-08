---
title: Jak podzielić PDF na strony lub zakresy
updated: 2026-10-07
---

### Dwa sposoby podziału

Po upuszczeniu pliku PDF w polu powyżej narzędzie pokazuje liczbę stron i oferuje dwa tryby:

- **Każda strona osobno** — każda strona staje się osobnym, jednostronicowym PDF. Dostajesz wszystkie w jednym archiwum ZIP, nazwane według oryginału: `raport-page-1.pdf`, `raport-page-2.pdf` itd.
- **Wyodrębnij strony** — wpisujesz, których stron potrzebujesz, a one trafiają do **jednego nowego PDF**.

Wszystko dzieje się w przeglądarce. Plik jest odczytywany na Twoim urządzeniu i nigdy nie jest wysyłany — to ważne, gdy PDF to umowa, wyciąg z banku czy wynik badań.

### Jak wpisać zakres stron

Pole przyjmuje numery stron i zakresy oddzielone przecinkami. Spacje nie mają znaczenia.

| Wpisujesz | Otrzymujesz |
|---|---|
| `3` | Tylko stronę 3 |
| `1-5` | Strony od 1 do 5 |
| `1-3,7` | Strony 1, 2, 3 i 7 |
| `2,4,6,8` | Tylko te cztery strony |
| `10-12, 15-20` | Dwa bloki w jednym pliku |

Kilka zasad, które oszczędzą drugą próbę:

- Strony liczy się od **1**, tak jak w polu numeru strony w czytniku PDF — nie według numeru wydrukowanego w stopce, który może zaczynać się później (okładka, spis treści).
- Strony zawsze wychodzą **w oryginalnej kolejności**. Wpisanie `5,1` daje najpierw stronę 1, potem 5. Powtórzenie strony nie tworzy duplikatu.
- Numer większy niż ostatnia strona daje czytelny błąd z poprawnym zakresem zamiast uszkodzonego pliku.

### Który tryb do czego

- **Wysłać tylko potrzebną część.** Wyodrębnij `4-6` z 40-stronicowej umowy i dołącz mały plik zamiast całego dokumentu.
- **Formularze wymagające jednego dokumentu na plik.** Wnioski często chcą dowodu osobistego, świadectwa i zaświadczenia o zarobkach jako osobnych załączników. Jeśli zeskanowano wszystko do jednego PDF, wybierz *Każda strona osobno* i weź pliki z ZIP.
- **Wydrukować część dokumentu.** Wyodrębniony zakres to plik, który wyślesz do punktu ksero albo koledze bez tłumaczenia „drukuj tylko strony 12–18".
- **Zmieścić się w limicie poczty.** Podziel plik na dwa zakresy (`1-50` i `51-100`) i wyślij osobno. Jeśli strony to ciężkie skany, może wystarczyć [kompresja PDF](/compress-pdf).

### Co zostaje w podzielonych plikach

Strony są kopiowane bez zmian: tekst da się zaznaczać, obrazy zachowują rozdzielczość, format i orientacja strony się nie zmieniają. Odnośniki do innych stron, zakładki i pola formularzy zależne od reszty dokumentu mogą zniknąć, bo stron, do których prowadzą, nie ma już w pliku.

### PDF chronione hasłem

Jeśli PDF jest zaszyfrowany, narzędzie od razu o tym informuje, zamiast tworzyć puste strony. Otwórz plik w czytniku PDF z hasłem, użyj **Drukuj → Zapisz jako PDF** (w Windows „Microsoft Print to PDF"), by utworzyć kopię bez zabezpieczeń, i podziel tę kopię.

### Na telefonie

Narzędzie działa w przeglądarkach mobilnych. Na iPhonie ZIP z pojedynczymi stronami trafia do aplikacji Pliki (Pobrane) — stuknij, aby rozpakować. Na Androidzie ląduje w Pobranych, a większość menedżerów plików otwiera ZIP bezpośrednio. Przy jednej czy dwóch stronach *Wyodrębnij strony* jest na telefonie wygodniejsze, bo dostajesz jeden PDF zamiast archiwum.

### Inne narzędzia PDF

- Połączyć strony z powrotem albo złączyć różne pliki: [Połącz PDF](/merge-pdf).
- Usunąć kilka stron i zachować resztę w jednym pliku: [Usuń strony PDF](/delete-pdf-pages).
- Wyprostować krzywe skany przed podziałem: [Obróć PDF](/rotate-pdf).
- Potrzebujesz stron jako obrazów? [PDF do JPG](/pdf-to-jpg).
