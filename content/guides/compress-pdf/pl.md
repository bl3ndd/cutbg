---
title: Jak działa ten kompresor PDF i kiedy nie pomoże
updated: 2026-11-13
---

### Co naprawdę dzieje się z plikiem

Większość kompresorów PDF próbuje ścisnąć obrazy w środku pliku, a resztę zostawia w spokoju. Ten działa inaczej i warto to wiedzieć, zanim komuś wyślesz wynik:

1. Każda strona jest rysowana („renderowana”) do obrazu w rozdzielczości zależnej od wybranego poziomu.
2. Ten obraz jest zapisywany jako JPEG.
3. Powstaje nowy PDF z jednym JPEG-iem na stronę, w dokładnie takim rozmiarze strony jak w oryginale.

Wynik to więc PDF złożony z **obrazów stron**. W zeskanowanym dokumencie nic nie tracisz, bo strony i tak były obrazami. W dokumencie napisanym w Wordzie albo wyeksportowanym z Google Docs zmienia się natura pliku: tekst zamienia się w piksele.

### Cztery poziomy w liczbach

Strony PDF mierzy się w punktach (72 na cal), więc skala renderowania przekłada się wprost na DPI.

| Poziom | Rozdzielczość renderowania | Jakość JPEG | Do czego |
|---|---|---|---|
| Mniejsza (lepsza jakość) | 144 DPI | 82 | Skany, które możesz jeszcze drukować, drobny druk, rysunki |
| **Zalecana** (domyślna) | 108 DPI | 65 | Czytanie na ekranie, e-mail, portale do przesyłania plików |
| Większa | 86 DPI | 50 | Zmieszczenie się w ostrym limicie rozmiaru |
| Ekstremalna | 72 DPI | 40 | Ostateczność. Drobny tekst robi się trudny do odczytania |

Po zmianie poziomu plik jest od razu kompresowany ponownie, więc możesz wypróbować wszystkie i zostawić najmniejszy, który nadal dobrze się czyta. Powiększ do 100% i sprawdź najdrobniejszy tekst na stronie: przypisy, pieczątki, liczby w tabelach. To tam niskie poziomy sypią się najpierw.

### Jakich rozmiarów się spodziewać

Zmierzyliśmy to na pliku testowym zbudowanym tak, żeby przypominał typowy biurowy skan: 5 stron US Letter zeskanowanych w 300 DPI na lekko kremowym papierze, zapisanych jako JPEG, razem **10,0 MB**. Przepuściliśmy go przez ten sam kod, którego używa ta strona, w Chromium:

| Poziom | Wynik | Oszczędność |
|---|---|---|
| Mniejsza | 1,81 MB | −82% |
| Zalecana | 0,87 MB | −91% |
| Większa | 0,53 MB | −95% |
| Ekstremalna | 0,29 MB | −97% |

Wychodzi więc mniej więcej od 60 do 380 KB na stronę, zależnie od poziomu. Strony ze zdjęciami albo dużym ziarnem lądują przy górnej granicy każdego zakresu, a czyste strony czarno na białym przy dolnej. Twoje liczby będą inne, ale skany zwykle zmniejszają się kilkukrotnie.

Ten sam test na 5-stronicowym PDF-ie **z samym tekstem** (6 KB) dał odwrotny wynik. Plik wyjściowy miał od 0,46 do 2,1 MB, czyli był sto razy *większy*, bo obraz strony waży dużo więcej niż kilka znaków, które ją opisują.

### „Ten PDF jest już kompaktowy”

Jeśli skompresowany plik wychodzi tej samej wielkości co oryginał albo większy, zamiast pobierania dostajesz ten komunikat. Prawie zawsze oznacza to, że PDF jest tekstowy albo był już dobrze skompresowany. Co nie pomoże:

- **Mocniejszy poziom.** Jeśli Ekstremalna nie pobiła oryginału, nic tutaj tego nie zrobi.
- **Dwukrotna kompresja.** Drugie przejście renderuje obraz obrazu. Traci na jakości, a oszczędza niewiele.

Co działa przy tekstowym PDF-ie, który wciąż jest za duży:

- **Wyeksportuj go ponownie z programu, w którym powstał.** Word, Pages i Google Docs eksportują do PDF. Duży tekstowy PDF zwykle ma w środku wielkie zdjęcia, więc najpierw zmniejsz je w [Kompresuj obraz](/compress-image) i wyeksportuj jeszcze raz.
- **Na Macu filtr samego Podglądu:** Plik → Eksportuj → Filtr Quartz → *Reduce File Size*. Apple ostrzega, że wynik może mieć niższą jakość niż oryginał, więc sprawdź obrazy.
- **Podziel go.** Jeśli problemem jest limit załącznika (prywatny Gmail pozwala na 25 MB), często łatwiej wysłać dwie połówki zrobione w [Podziel PDF](/split-pdf).

### Co tracisz w skompresowanym pliku

Przy pobieraniu pojawia się o tym ostrzeżenie, a oto pełna lista:

- **Tekstu nie da się zaznaczyć, wyszukać ani skopiować.** Ctrl+F nic nie znajdzie, a czytniki ekranu nie mają czego czytać.
- **Linki przestają działać**, zarówno linki do stron WWW, jak i odsyłacze „idź do strony” w spisie treści.
- **Pola formularzy zostają spłaszczone.** To, co w nie wpisano, nadal widać, ale nie da się już ich edytować.
- **Zakładki, załączniki i informacje o dokumencie** (tytuł, autor) nie są przenoszone, bo nowy plik powstaje od zera.
- **Podpisy cyfrowe znikają.** Podpis certyfikatem nie przetrwa przebudowy pliku, więc nigdy nie kompresuj PDF-a, którego podpis musi pozostać ważny.

Co zostaje: liczba i kolejność stron, rozmiar i orientacja każdej strony oraz to, jak wszystko *wygląda*, łącznie z zaznaczeniami i komentarzami, które były widoczne na stronie.

### Kiedy nie używać tego narzędzia

- **CV do aplikacji przez internet.** Systemy ATS czytają warstwę tekstową, a zrasteryzowane CV jej nie ma.
- **Umowy i instrukcje, które ludzie muszą przeszukiwać**, albo formularze, które ktoś jeszcze ma wypełnić.
- **Wszystko, co idzie do profesjonalnego druku.** 108 DPI wystarcza na ekranie, ale na papierze wychodzi miękko. Jeśli musisz, użyj *Mniejsza* (144 DPI).

Do skanów, dokumentów sfotografowanych telefonem, broszur pełnych obrazów i albumów ze zdjęciami zamienionych w PDF to dokładnie właściwe narzędzie.

### Błędy, które możesz zobaczyć

- **PDF chroniony hasłem.** Narzędzie nie otwiera zaszyfrowanych plików. Otwórz plik z hasłem w czytniku PDF, użyj Drukuj → Zapisz jako PDF, żeby zrobić odblokowaną kopię, i skompresuj ją.
- **„Nie udało się wyrenderować strony N”.** Przeglądarki ograniczają maksymalny rozmiar canvasu (na iPhonie około 16,7 megapiksela). Bardzo duże strony, jak plakaty i rysunki techniczne, są renderowane w niższej rozdzielczości, żeby się zmieściły, a na telefonie z małą ilością pamięci strona i tak może się nie udać. Spróbuj na komputerze.

Plik pobiera się jako `compressed.pdf`. Cała praca dzieje się w karcie przeglądarki, więc nic nie jest wysyłane.

### Powiązane narzędzia

- Zmniejsz zdjęcia, *zanim* trafią do PDF: [Kompresuj obraz](/compress-image)
- Zbuduj PDF ze zdjęć lub skanów: [JPG na PDF](/jpg-to-pdf)
- Najpierw wytnij niepotrzebne strony: [Usuwanie stron PDF](/delete-pdf-pages)
