---
title: "Zdjęcie paszportowe 2×2 (600×600): rozmiary, zasady dotyczące głowy i druk"
updated: 2026-11-13
---

### Co robi ta strona

- **Dokładnie 600 × 600 px, zawsze JPEG.** Wydrukowane w 300 DPI 600 px to 2 cale, czyli amerykański format 2 × 2 cale.
- **Najwyżej 240 KB (240 000 bajtów).** To limit dla zdjęć do wizy amerykańskiej. Narzędzie zapisuje w jakości 92% i obniża ją tylko wtedy, gdy plik przekroczyłby limit. W praktyce rzadko musi: trzy zdjęcia testowe (dwa portrety i jedno ruchliwe ujęcie z ulicy) wyszły po **53 KB, 67 KB i 125 KB**, wszystkie w pełnej jakości.
- **Bez metadanych.** GPS, aparat i data są usuwane.
- **Bez wartości DPI w pliku.** JPEG nie mówi „300 DPI”, więc przy drukowaniu sam ustaw rozmiar 2 × 2 cale.
- **Wypełnij** skaluje zdjęcie tak, żeby pokryło kwadrat, i obcina brzegi, tnąc **wokół środka**. **Dopasuj** zachowuje całe zdjęcie i dodaje białe pasy.

Czego nie robi: nie wykrywa twarzy, nie mierzy głowy i nie sprawdza tła. Kadr jest zawsze wyśrodkowany, więc jeśli twarz nie jest na środku oryginału, najpierw przytnij zdjęcie (patrz niżej).

### Do jakich dokumentów ten rozmiar naprawdę pasuje

Sprawdzone na oficjalnych stronach w listopadzie 2026:

| Dokument | Oficjalna specyfikacja | Używać tej strony? |
|---|---|---|
| Wiza do USA (DS-160, Diversity Visa) | Kwadratowy JPEG, od 600 × 600 do 1200 × 1200 px, ≤ 240 KB, kolory sRGB | **Tak** |
| Paszport USA, wniosek papierowy | Wydruk 2 × 2 cale (51 × 51 mm), zdjęcie z ostatnich 6 miesięcy | **Tak**, wydrukowane w rozmiarze 2 × 2 cale |
| Paszport USA, odnowienie online | JPG, PNG lub HEIC, **od 54 KB do 10 MB** | Zwykle nie. Wgraj zdjęcie z telefonu. Zwykły portret w 600 × 600 może wyjść poniżej 54 KB (jeden z naszych miał 53 KB) |
| e-Wiza do Indii | Kwadratowy JPEG, od 10 KB do 1 MB | **Tak** |
| Zwykła wiza do Indii | Kwadrat, od 350 × 350 do 1000 × 1000 px, ≤ 300 KB | **Tak** |
| Paszport brytyjski, online | Co najmniej 600 × 750 px, od 50 KB do 10 MB. Serwis sam przycina zdjęcie: nie przycinaj | **Nie.** Wgraj nieprzycięty oryginał |
| Paszport brytyjski, wydruk | 35 × 45 mm, głowa 29–34 mm, tło kremowe lub jasnoszare, zdjęcie z ostatniego miesiąca | Nie. Użyj [35×45 mm](/resize-image) |
| Niemcy, paszport i wiza Schengen | 35 × 45 mm, twarz 32–36 mm (70–80% wysokości) | Nie. Użyj [35×45 mm](/resize-image) |
| Paszport kanadyjski | 50 × 70 mm, twarz 31–36 mm, zdjęcie od zawodowego fotografa; domowe wydruki nie są akceptowane | **Nie** |

Pozostałe kraje strefy Schengen mogą ustalać własne szczegóły, więc sprawdź wymagania konsulatu, w którym składasz wniosek.

### Wielkość głowy i linia oczu w pikselach

Według zasad USA głowa, od dołu brody do czubka włosów, zajmuje **50–69% wysokości obrazu**, a oczy znajdują się **na 56–69% wysokości, licząc od dołu**. W pliku 600 × 600 wychodzi to tak:

| Pomiar | Dozwolony zakres |
|---|---|
| Od brody do czubka włosów | 300–414 px |
| Linia oczu, od górnej krawędzi | 186–264 px |

Dla zdjęcia drukowanego Departament Stanu podaje od 1 do 1⅜ cala (25–35 mm) od brody do czubka głowy. W 300 DPI to te same 300–413 px. Celuj więc w głowę zajmującą nieco ponad połowę wysokości kadru, z oczami odrobinę powyżej środka.

### Jak dobrze przyciąć

Większość zdjęć z telefonu to pionowe ujęcia 3:4 z twarzą w górnej jednej trzeciej. Wypełnij wycięłoby kwadrat ze środka, co może uciąć czubek głowy albo zostawić za dużo klatki piersiowej.

1. Otwórz zdjęcie w [Przytnij obraz](/crop-image), wybierz **1:1** i wykadruj tak, żeby głowa wypełniała około 55–60% kwadratu, była wyśrodkowana w poziomie, a oczy znalazły się trochę powyżej środka.
2. Upuść przycięty kwadrat tutaj i zostaw **Wypełnij**. Skoro jest już kwadratowy, nic więcej nie zostanie ucięte. Zostanie tylko przeskalowany do 600 × 600 i utrzymany poniżej 240 KB.
3. Otwórz wynik i porównaj go z zakresami w pikselach powyżej.

Niech zdjęcie zrobi ci ktoś inny, z odległości metra czy dwóch, a nie z wyciągniętej ręki. Stań pod gładką białą lub złamaną bielą ścianą, z równym światłem z przodu.

[Usuń tło z obrazu](/remove-background) może wstawić za tobą białe tło. Pamiętaj jednak, że oficjalne zasady zabraniają zmienianych zdjęć. Wielka Brytania mówi „nie zmieniane programowo”, Kanada „niezmienione”, a USA odrzucają filtry i retusz. Zdjęcie na tle prawdziwej gładkiej ściany jest bezpieczniejsze niż edycja.

### Druk na odbitce 4 × 6

Odbitka 4 × 6 cali w 300 DPI to 1200 × 1800 px. Mieści dokładnie sześć kopii 600 × 600: dwie w poziomie, trzy w pionie. Jedna zwykła odbitka daje zapas na następny wniosek.

cutbg nie robi jeszcze arkuszy do druku. W dowolnym edytorze obrazów utwórz płótno 1200 × 1800 px, wklej zdjęcie sześć razy krawędź w krawędź i zapisz. Zamów je jako zwykłą odbitkę 4 × 6 bez przycinania typu „dopasuj” czy „wypełnij”, a potem potnij wzdłuż krawędzi. Użyj papieru fotograficznego. Departament Stanu prosi o matowy lub błyszczący papier fotograficznej jakości.

### Dlaczego zdjęcia są odrzucane

Najczęstsze powody według Departamentu Stanu USA, z jego kampanii z 2016 roku:

- odblaski na okularach (od listopada 2016 okulary nie są dozwolone na zdjęciach do amerykańskich paszportów i wiz bez zaświadczenia lekarskiego);
- zdjęcie za jasne albo za ciemne;
- zdjęcie za stare (musi być z ostatnich 6 miesięcy);
- zła wielkość głowy, bo stało się za blisko albo za daleko;
- niska jakość obrazu albo słaby papier.

Inne częste: cienie na twarzy lub tle, filtry upiększające albo retusz, włosy na oczach i przechylona głowa. Wielka Brytania wymaga też neutralnego wyrazu twarzy z zamkniętymi ustami i odrzuca inne osoby lub przedmioty w kadrze, czerwone oczy oraz jakiekolwiek przycinanie czy edycję zdjęcia cyfrowego.

Jeśli formularz ma jeszcze ostrzejszy limit rozmiaru pliku, przepuść plik 600 × 600 przez [Kompresuj obraz do 100 KB](/compress-image-to-100kb) albo mniejszy preset. Najpierw obniża jakość, a liczbę pikseli zmniejsza tylko wtedy, gdy sama jakość nie wystarczy, więc potem sprawdź wymiary.
