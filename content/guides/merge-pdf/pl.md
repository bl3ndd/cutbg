---
title: Jak połączyć pliki PDF — kolejność, rozmiary stron i co się gubi
updated: 2026-11-13
---

### Jak to działa

1. Zaznacz wszystkie PDF-y, które chcesz połączyć, **za jednym razem**: Shift- albo Command/Ctrl-klik w oknie wyboru plików albo przeciągnij je wszystkie naraz na pole.
2. Narzędzie wyświetli je z numerami (1., 2., 3.…) i od razu połączy w tej kolejności.
3. Sprawdź linijkę pod przyciskiem pobierania: pokazuje, ile PDF-ów weszło i ile stron wyszło. Pobierz `merged.pdf`.

Dwie rzeczy, które ludzi zaskakują:

- **Każdy nowy wybór zastępuje poprzedni.** Nie dodasz czwartego pliku do trzech już wybranych. Wybierz wszystkie cztery jeszcze raz razem. Jeśli pliki leżą w różnych folderach, najpierw skopiuj je do jednego.
- **Pliki, które nie są PDF-ami, są po cichu pomijane.** Jeśli wrzucisz trzy PDF-y i jeden JPG, połączone zostaną trzy PDF-y. Żeby dołączyć obrazy, najpierw zamień je na PDF w [JPG na PDF](/jpg-to-pdf) albo [Obraz na PDF](/image-to-pdf), a potem połącz.

### Właściwa kolejność

Ponumerowana lista *jest* kolejnością połączonego pliku. Najpierw idzie strona 1 pliku 1, potem cały plik 1, potem plik 2 i tak dalej. Kolejność bierze się z okna wyboru plików albo z przeciągania. Na liście nie ma jeszcze zmiany kolejności przez przeciąganie.

Jeśli lista wychodzi w złej kolejności:

- Zmień nazwy plików tak, żeby sortowały się po twojej myśli: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Zera na początku sprawiają, że `10` nie trafi przed `2`.
- Zaznacz je jeszcze raz w folderze posortowanym po nazwie i sprawdź listę.
- Albo łącz etapami: połącz dwa pierwsze, a potem wybierz wynik razem z kolejnym plikiem.

Zawsze zerknij na ponumerowaną listę przed pobraniem. To jedyne miejsce, gdzie widać kolejność.

### Różne rozmiary stron

Narzędzie niczego nie skaluje. Każda strona zachowuje własny rozmiar i orientację, więc raport A4, formularz US Letter i poziomy wydruk arkusza lądują w jednym pliku w oryginalnych rozmiarach. Czytniki tak je też pokazują. Przy drukowaniu sprawdź opcję skalowania w oknie drukowania, żeby strony o nietypowym rozmiarze zmieściły się na papierze.

Zwykle właśnie o to chodzi, bo nic nie zostaje ściśnięte ani przycięte. Jeśli jakiś plik wyszedł ze skanera bokiem, popraw go w [Obróć PDF](/rotate-pdf) przed łączeniem. Obracanie działa na wszystkie strony pliku, więc zrób to, póki strony leżące bokiem są jeszcze w osobnym pliku.

### Co się gubi przy łączeniu PDF-ów

Połączony plik to nowy PDF złożony ze stron twoich plików. Strony przechodzą nienaruszone, ale to, co należy do każdego dokumentu jako całości, zostaje po drodze:

| Element PDF | W `merged.pdf` |
|---|---|
| Tekst, obrazy, skany | Bez zmian. Tekst nadal da się zaznaczać, nic nie jest ponownie kompresowane |
| Rozmiar i orientacja strony | Zachowane dla każdej strony |
| Linki do stron WWW | Działają dalej |
| Odsyłacze do innej strony | Przestają działać |
| Zakładki (konspekt) | Nie są przenoszone |
| Wypełnialne pola formularzy | Nie da się ich już wypełniać. To, co już wpisano, może nadal być widoczne na stronie |
| Etykiety stron (i, ii, iii…) | Nie są przenoszone. Strony liczone są od 1 do N |
| Tytuł, autor i inne właściwości | Nie są przenoszone |
| Podpisy cyfrowe | Nie są przenoszone, a podpisany plik po połączeniu przestaje być „podpisany” |

Dlatego **formularze wypełniaj, a dokumenty podpisuj na samym końcu**, gdy ostateczny plik jest już złożony. Jeśli musisz zachować zakładki albo działający formularz przy łączeniu, użyj Podglądu na Macu albo desktopowego edytora PDF, który potrafi łączyć konspekty i pola formularzy.

### Pliki chronione hasłem

Każdy plik jest sprawdzany przed łączeniem. Jeśli któryś jest zaszyfrowany, łączenie się zatrzymuje, a błąd podaje nazwę tego pliku. Dzięki temu wiesz, który poprawić, zamiast dostać połączony plik z pustymi stronami. Pliki, które otwierają się bez hasła, ale blokują edycję, też liczą się jako zaszyfrowane.

Jak to naprawić: otwórz zablokowany plik w czytniku (z hasłem, jeśli o nie prosi), wydrukuj go do nowego PDF (**Zapisz jako PDF** na Macu, **Microsoft Print to PDF** w Windows) i połącz tę kopię. Wydrukowana kopia traci własne linki i pola formularzy, ale przy wyciągu z konta czy zeskanowanym liście to bez znaczenia.

### Ograniczenia

Narzędzie nie ogranicza liczby plików ani stron. Wszystko działa w pamięci przeglądarki, więc prawdziwym limitem jest twoje urządzenie. Telefonowi może zabraknąć pamięci przy bardzo dużych skanach. Jeśli coś stanie, łącz w mniejszych grupach, a potem połącz wyniki, albo najpierw zmniejsz najcięższe pliki w [Kompresja PDF](/compress-pdf).

Strony są kopiowane tak, jak są, bez ponownej kompresji, więc nie spodziewaj się, że połączony plik będzie mniejszy niż suma oryginałów.

### Łączenie na Macu bez strony internetowej

W Podglądzie otwórz PDF-y, w każdym wybierz Widok → Miniatury i przeciągnij miniatury z jednego paska bocznego do drugiego. Żeby dodać cały plik, przeciągnij jego ikonę z Findera na pasek boczny. Podgląd zapisuje zmianę w pliku, na który upuściłeś strony, więc jeśli chcesz zachować oryginał, najpierw go zduplikuj.

### Po połączeniu

- Dodaj jedną ciągłą numerację w całym połączonym pliku: [Dodawanie numerów stron do PDF](/add-page-numbers). Najpierw łącz, potem numeruj.
- Wyrzuć niepotrzebne strony z połączonego pliku: [Usuwanie stron PDF](/delete-pdf-pages).
- Chcesz wysłać tylko część? [Podziel PDF](/split-pdf).
