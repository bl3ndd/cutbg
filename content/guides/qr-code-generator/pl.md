---
title: "Kody QR, które nigdy nie wygasają: rodzaje, rozmiar do druku i co jest w środku"
updated: 2026-11-30
---

### Co robi generator

Wybierz rodzaj, wypełnij pola, a podgląd odświeża się w trakcie pisania. Rodzajów jest sześć:

- **Link** — adres strony. Jeśli wpiszesz `example.com` bez `https://`, zostanie on dodany automatycznie; inaczej wiele aparatów w telefonach pokazuje kod jako zwykły tekst, zamiast zaproponować jego otwarcie.
- **Tekst** — wszystko inne, zakodowane dokładnie tak, jak to wpiszesz: notatka, numer seryjny, krótka wiadomość.
- **Wi-Fi** — nazwa sieci, hasło i rodzaj zabezpieczeń. Telefony proponują połączenie z siecią bez wpisywania hasła.
- **Kontakt** — wizytówka (vCard 3.0): imię i nazwisko, telefon, e-mail, firma, stanowisko, strona WWW, adres. Telefony proponują zapisanie jej jako nowego kontaktu.
- **E-mail** — otwiera nową wiadomość z wypełnionym adresem i opcjonalnie tematem i treścią.
- **SMS** — otwiera wiadomość tekstową do wybranego numeru, opcjonalnie z gotową treścią.

Możesz pobrać **PNG** (1024 × 1024 px) albo **SVG**, który pozostaje ostry w każdym rozmiarze. Możesz zmienić kolor kodu i tła, margines oraz korekcję błędów, a także dodać logo na środku.

Czego nie robi, żebyś nie szukał na próżno:

- **Bez kodów dynamicznych.** Po wydrukowaniu nie zmienisz, dokąd prowadzi kod (dlaczego — niżej).
- **Bez statystyk skanów.** Nikt nie liczy skanów — ani my, ani żaden link śledzący.
- **Bez masowego generowania** setek kodów z arkusza kalkulacyjnego. Jeden kod naraz.

### Statyczny a dynamiczny: dlaczego te kody nie wygasają

Są dwa rodzaje kodów QR. Kod **statyczny** zawiera samą treść: link, hasło do Wi-Fi albo wizytówka są zapisane bezpośrednio w czarno-białym wzorze. Kod **dynamiczny** zawiera krótki link do usługi, a ta przekierowuje na Twój właściwy adres. To przekierowanie pozwala później zmienić cel i liczyć skany — i właśnie przez nie kod przestaje działać, gdy usługa zostanie zamknięta albo gdy skończy się darmowy okres próbny i przekierowanie zostanie wyłączone.

Każdy kod tutaj jest statyczny. Między kodem a jego treścią nic nie stoi, więc działa tak długo, jak treść: link działa, dopóki strona jest online, a kod Wi-Fi — dopóki nie zmienisz hasła. Druga strona medalu: literówka zostaje na zawsze. Zanim wydrukujesz całą partię, zeskanuj podgląd telefonem.

### Co faktycznie jest w środku każdego rodzaju

Formaty są standardowe, rozumiane przez aparaty w telefonach, więc możesz sprawdzić, co zawiera kod:

| Rodzaj | Zakodowany jako |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Kontakt | `BEGIN:VCARD` … `END:VCARD`, wersja 3.0 |
| E-mail | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Kilka szczegółów, dzięki którym kody skanują się poprawnie:

- W kodach Wi-Fi znaki `\ ; , : "` w nazwie sieci lub haśle są poprzedzane ukośnikiem wstecznym. Bez tego hasło takie jak `cafe;2024` zostałoby ucięte na średniku, a telefon próbowałby złego hasła.
- **Sieć ukryta** dodaje `H:true`, żeby telefony szukały sieci, która nie rozgłasza swojej nazwy.
- Sieć otwarta (zabezpieczenia „Brak”) nie dostaje żadnego hasła.
- Puste pola kontaktu są pomijane, dzięki czemu kod jest mniejszy. Z numerów telefonów usuwane są spacje, myślniki i nawiasy.

### Jak duży robi się kod

Im więcej kodujesz, tym więcej kwadratów (modułów) potrzebuje kod. Zmierzone w tym generatorze:

| Treść | Rozmiar | L | M | Q | H |
|---|---|---|---|---|---|
| Krótki link | 23 bajty | 25 | 25 | 29 | 29 |
| Link do strony | 39 bajtów | 29 | 29 | 33 | 37 |
| Link z parametrami śledzącymi | 108 bajtów | 41 | 45 | 49 | 57 |
| Sieć Wi-Fi | 44 bajty | 29 | 33 | 33 | 37 |
| Kontakt z imieniem, firmą, telefonem, e-mailem i stroną | 157 bajtów | 49 | 53 | 61 | 69 |

Liczby to moduły na bok, bez marginesu. Jeden kod mieści najwyżej 2953 bajty przy L i 1273 przy H. Powyżej tego generator informuje, że danych jest za dużo.

Litery spoza alfabetu łacińskiego zajmują więcej miejsca: jeden znak tajski lub japoński to 3 bajty, więc zdanie po tajsku daje gęstszy kod niż angielskie tej samej długości.

### Druk: rozmiar, margines, kontrast

**Praktyczna zasada 10:1.** Telefon zeskanuje kod z odległości mniej więcej dziesięciokrotnie większej niż jego szerokość. Kod czytany z 30 cm (wizytówka, menu) potrzebuje około 3 cm; z 1 m (plakat) — około 10 cm; z 3 m (witryna sklepu) — około 30 cm. To minimum. Przy słabym świetle albo starszych telefonach drukuj większy.

**Rozmiar modułu liczy się bardziej niż rozmiar kodu.** Przy szerokości 3 cm kod linku z 29 modułami ma moduły około 1 mm, co jest bardzo bezpieczne. Wizytówka z 69 modułami na poziomie H ma moduły około 0,43 mm, co na tanich drukarkach jest na granicy. Jeśli kod kontaktu wychodzi gęsty, usuń zbędne pola, obniż korekcję błędów albo wydrukuj go większy.

**PNG czy SVG.** PNG ma 1024 px szerokości, co wystarcza na ekrany i do wydruków do około 8,7 cm przy 300 dpi. Do większych, albo gdy drukarnia prosi o plik wektorowy, użyj SVG.

**Zostaw margines.** Standard wymaga pustej ramki o szerokości czterech modułów wokół kodu i tak jest tu domyślnie. Skanery po niej znajdują krawędzie kodu. Obcięcie jej albo umieszczenie tekstu czy ramki tuż przy kodzie to częsty powód, dla którego wydrukowany kod się nie skanuje. Ustaw 0 tylko wtedy, gdy sam dodasz wolne miejsce w swoim projekcie.

**Ciemne na jasnym.** Skanery porównują jasność, a nie odcień. Generator ostrzega, gdy kod jest jaśniejszy niż tło (odwrócony kod, którego wiele skanerów nie odczyta) albo gdy kontrast jest niższy niż 3:1. Granatowy kod na białym jest w porządku. Średnio niebieski kod na średnio szarym — nie, nawet jeśli Tobie wydaje się czytelny.

### Korekcja błędów i logo

Korekcja błędów to nadmiarowe dane, dzięki którym skaner odtwarza uszkodzoną lub zasłoniętą część kodu: około **7% przy L, 15% przy M, 25% przy Q i 30% przy H**. Więcej korekcji oznacza gęstszy kod. Domyślnie jest M, bo radzi sobie ze zwykłym zużyciem, nie zagęszczając kodu.

Dodane logo zajmuje 20% szerokości kodu i leży na podkładce w kolorze tła. Korekcja błędów przełącza się wtedy na **H** i zostaje tak, dopóki nie usuniesz logo. Logo jest przycinane do kwadratu od środka. Logo z własnym tłem zwykle wygląda lepiej, jeśli najpierw [usuniesz tło](/remove-background) albo zrobisz [okrągłą wersję](/circle-crop).

Logo zużywa część zapasu korekcji błędów, więc zostaje mniej miejsca na brud, zagięcia i odblaski. Zawsze testowo skanuj wydrukowany kod, a nie tylko ten na ekranie.

### Prywatność

Wszystko dzieje się w Twojej przeglądarce. Hasła do Wi-Fi, numery telefonów i linki nigdzie nie są wysyłane: nie ma serwera, który generuje kod, ani konta.

Żeby umieścić kilka kodów na jednym arkuszu do druku, pobierz je jako PNG i połącz za pomocą narzędzia [obraz do PDF](/image-to-pdf).
