---
title: Kompresja obrazów do 5 MB – kiedy jest potrzebna i jak
updated: 2026-10-07
---

### Większość zdjęć z telefonu już się mieści

Zacznij od sprawdzenia pliku. Zwykłe zdjęcie z telefonu 12 Mpx waży jako JPG zwykle 2–5 MB, więc może już być poniżej 5 MB – wtedy ta strona zwróci je nietknięte, zamiast bez sensu kompresować ponownie.

Limit 5 MB zaczyna mieć znaczenie przy:

- **zdjęciach z aparatu** – JPG 24–45 Mpx z bezlusterkowca lub lustrzanki ma często 8–20 MB,
- **trybach wysokiej rozdzielczości w telefonach** – zdjęcia 48, 50 czy 200 Mpx mogą ważyć 10–30 MB,
- **dużych plikach PNG** – zrzuty ekranu 4K, eksporty projektów graficznych, skany plakatów lub map,
- **edytowanych obrazach** zapisanych w maksymalnej jakości z programu graficznego.

### Co mieści się w 5 MB

5 MB to sporo. JPG w wysokiej jakości (ok. 85–90%) mieści mniej więcej **12–20 megapikseli** typowego zdjęcia – i tyle mniej więcej przeglądarka jest w stanie przetworzyć. Dlatego kompresja do 5 MB zwykle oznacza niewielkie obniżenie jakości, a nie mniejszy obraz.

Na każdym urządzeniu obowiązuje techniczne ograniczenie: obrazy większe niż ok. **16,7 megapiksela** są przed kompresją skalowane do rozmiaru płótna przeglądarki. Zdjęcie 24 Mpx (6000 × 4000) wychodzi w ok. 5000 × 3350, zdjęcie 4:3 w ok. 4700 × 3500. To wciąż z zapasem wystarcza na wydruk całostronicowy albo ekran 4K.

### Gdzie pojawia się limit 5 MB

To typowy limit na plik w formularzach przesyłania i zgłoszeniach do portfolio czy konkursów, częsty sufit dla załączników w czatach i społecznościach oraz praktyczny rozmiar do e-maila: wiele usług pozwala na 20–25 MB łącznie na wiadomość, więc ze zdjęciami po 5 MB wyślesz około czterech bez linku do pobrania. To ogólne wzorce – zawsze sprawdzaj dokładny limit podany przez serwis.

### Jak ta strona kompresuje do 5 MB

- Celem jest **5 000 000 bajtów**, czyli 5 MB liczone w jednostkach dziesiętnych. Plik zmieści się nawet tam, gdzie 1 MB to dokładnie 1 000 000 bajtów, a z zapasem tam, gdzie 1 048 576. Panel wyniku liczy w jednostkach po 1024 bajty, więc pokaże taki plik jako ok. **4,77 MB** – to normalne.
- Testowane są jakości od 92% do 40%, zostaje najwyższa, która się mieści. Szerokość i wysokość są zmniejszane tylko wtedy, gdy 40% nie wystarcza – przy 5 MB praktycznie się to nie zdarza.
- Wrzuć cały folder zdjęć z aparatu; każde zostanie skompresowane osobno, a ty pobierzesz ZIP.

### Duże PNG – jedyny trudniejszy przypadek

PNG jest bezstratny, więc ustawienie jakości go nie zmniejsza. Wynik zależy od przezroczystości:

- **Bez przezroczystości** (zrzuty ekranu, skany, większość eksportów): plik zapisywany jest jako JPG i zwykle spada z kilkudziesięciu MB do kilku. Przy zrzutach z drobnym tekstem obejrzyj wynik – JPG może zostawić delikatne otoczki wokół liter. Jeśli to ważne, spróbuj [PNG na WebP](/convert-image), o ile serwis przyjmuje WebP.
- **Z przezroczystością** (logo, wycięte obiekty, naklejki): zostaje PNG, a zmniejszane są tylko wymiary, aż plik się zmieści. [PNG na WebP](/convert-image) zachowa przezroczystość przy ułamku rozmiaru.

### „Zamień zdjęcie na 5 MB" – czyli powiększyć?

Niektórzy szukają „obrazu 5 MB", bo formularz wymaga minimalnego rozmiaru albo pliku w wysokiej rozdzielczości. Kompresja nie doda danych: plik poniżej 5 MB zostaje taki, jaki jest. Jeśli naprawdę potrzebujesz większego pliku:

- Zwiększ wymiary w pikselach przez [zmianę rozmiaru obrazu](/resize-image) – więcej pikseli to większy plik, choć bez dodatkowych szczegółów.
- Zapisz go jako PNG przez [JPG na PNG](/convert-image); zdjęcie w PNG waży zwykle kilka razy więcej niż JPG.

Jeśli formularz faktycznie wymaga wysokiej rozdzielczości, użyj oryginału z aparatu lub telefonu, a nie kopii z komunikatora – ta zwykle jest już skompresowana.

### Sąsiednie rozmiary

Przy ostrzejszych zasadach użyj [3 MB](/compress-image), [2 MB](/compress-image-to-2mb) lub [1 MB](/compress-image-to-1mb). Jeśli musisz wysłać wiele zdjęć naraz, zajrzyj też do [obrazu do PDF](/image-to-pdf), by zebrać je w jednym dokumencie. Nic nigdy nie jest wysyłane – cała kompresja odbywa się w przeglądarce.
