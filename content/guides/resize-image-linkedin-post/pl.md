---
title: "Obraz do posta na LinkedIn 1200×627: podglądy linków, posty ze zdjęciem i rozmycie"
updated: 2026-11-13
---

### Co robi ten preset

Obraz o wymiarach dokładnie **1200 × 627 pikseli** — poziomy format 1,91:1, którego LinkedIn używa w podglądach linków i postach z linkiem.

- **Wypełnij (przytnij)** — domyślnie. Obraz jest skalowany tak, żeby pokrył całą ramkę, a nadmiar jest obcinany po równo z obu stron (u większości zdjęć z góry i z dołu).
- **Dopasuj (bez przycinania)** — cały obraz jest skalowany tak, żeby zmieścił się w ramce, a reszta jest dopełniana: **na biało** w wynikach JPG, **przezroczyście** w PNG i WebP.
- **Format zależy od pliku:** JPG zostaje JPG-iem w jakości 92%, PNG zostaje PNG, HEIC z iPhone'a staje się JPG-iem. W Safari WebP wychodzi jako JPG (albo PNG, jeśli ma przezroczystość), bo Safari nie umie zapisywać WebP.
- **Metadane są usuwane** (EXIF, GPS), a plik dostaje nazwę w stylu `slide-linkedin-post.jpg`.

### Którego rozmiaru na LinkedIn naprawdę potrzebujesz?

LinkedIn ma różne zasady dla różnych rodzajów obrazów. Oto co mówią jego strony pomocy (stan na listopad 2026):

| Zastosowanie | Specyfikacja LinkedIn | Limit pliku |
|---|---|---|
| Podgląd linku (`og:image` na twojej stronie) | minimum 1200 × 627, zalecane proporcje 1,91:1 | 5 MB |
| Obraz w poście strony firmowej z adresem URL | 1,91:1 (1200 × 627), ponad 200 px szerokości | 3 MB, PNG lub JPEG |
| Zdjęcie wgrane do posta osobistego | co najmniej 552 × 276; zalecane 1080 px szerokości; proporcje od 3:1 do 4:5 | 5 MB |
| Sponsorowana reklama z jednym obrazem | 1200 × 628 poziomo, 1200 × 1200 kwadrat, 720 × 900 pionowo (4:5) | 5 MB, JPG/PNG/GIF |

Co to oznacza w praktyce:

- **Udostępniasz link albo ustawiasz obraz podglądu dla własnej strony lub bloga?** 1200 × 627 to właściwy rozmiar — to minimum, które LinkedIn podaje dla `og:image`. Ten preset powstał właśnie do tego.
- **Wgrywasz zdjęcie bezpośrednio do posta?** 1200 × 627 jest dozwolone (1,91:1 mieści się w zakresie 3:1–4:5), ale to najniższy kształt w feedzie. Kwadratowe i pionowe obrazy zajmują więcej wysokości ekranu, zwłaszcza na telefonach. Dla kwadratów albo pionowych obrazów 4:5 o szerokości 1080 px presety [1080 × 1080](/resize-image-instagram-post) i [1080 × 1350](/resize-image) dają dokładnie te rozmiary — w nazwie jest Instagram, ale liczą się piksele.
- **Baner profilu?** To inny kształt: [baner LinkedIn, 1584 × 396](/resize-image).

Obrazy spoza zakresu 3:1–4:5 LinkedIn sam wyśrodkowuje i przycina. Pamiętaj też, że po opublikowaniu zdjęć nie da się edytować ani zmienić ich rozmiaru — popraw obraz przed publikacją.

### Podglądy linków a wgrane obrazy

Działają inaczej, a pomylenie ich to źródło większości skarg na „zły obraz”.

**Podgląd linku.** Gdy wklejasz adres URL, LinkedIn pobiera stronę i czyta jej tagi Open Graph. Obraz pochodzi z `og:image` strony, a nie z twojego komputera. Żeby go zmienić, właściciel strony podmienia ten obraz (najlepiej 1200 × 627, poniżej 5 MB) — a potem odświeżasz kopię LinkedIn w **Post Inspector**: wpisujesz adres URL i sprawdzasz podgląd. Odświeżenie dotyczy tylko nowych postów; istniejące zachowują stary podgląd. Jeśli poprawny obraz nadal się nie pojawia, LinkedIn podaje, że strona może blokować mu pobieranie obrazu albo obraz leży w chronionym katalogu.

**Wgrany obraz.** Gdy dołączasz zdjęcie, wyświetla się ten właśnie plik, w rozmiarze i kształcie, w jakim go wgrałeś (w granicach proporcji LinkedIn). Ten preset sprawdza się w obu przypadkach, ale tylko nad wgranym obrazem masz bezpośrednią kontrolę.

### Co Wypełnij obcina z obrazu

1,91:1 to szeroki format, więc większość obrazów coś traci:

| Oryginał | Wypełnij (przytnij) | Dopasuj (bez przycinania) |
|---|---|---|
| Slajd lub zrzut ekranu 1920 × 1080 (16:9) | obcięte około 7% wysokości | 1115 × 627, pasy po około 43 px z każdej strony |
| Zdjęcie z telefonu 4032 × 3024 (4:3) | obcięte 30% wysokości | 836 × 627, pasy po 182 px z każdej strony |
| Zdjęcie pionowe 3024 × 4032 | obcięte 61% wysokości | 470 × 627, pasy po 365 px z każdej strony |
| Kwadrat 1080 × 1080 | obcięte 48% wysokości | 627 × 627, pasy po 287 px z każdej strony |

Przy slajdach i zrzutach 16:9 Wypełnij prawie nic nie kosztuje. Przy zdjęciach pionowych Wypełnij zostawia tylko pas ze środka, a Dopasuj zostawia duże pasy. Lepiej: najpierw wytnij to, co chcesz, w [Przytnij obraz](/crop-image) (16:9 to tam najbliższe gotowe proporcje; Wypełnij obetnie niewielką resztę) albo opublikuj zdjęcie jako pionowe.

Pasy z Dopasuj są w JPG-u białe. Na białej karcie w feedzie wygląda to na celowe, w trybie ciemnym już nie. Jeśli ci to przeszkadza, zacznij od PNG — pasy zostaną przezroczyste — albo przytnij obraz.

### Dlaczego obrazy na LinkedIn wyglądają na rozmyte

- **Źródło było za małe.** Pomoc LinkedIn sama zaznacza, że małe zdjęcia w niskiej rozdzielczości mogą wyświetlać się w niskiej jakości. Ten preset powiększy mały obraz do 1200 × 627, ale powiększanie tylko rozciąga piksele — nie doda szczegółów. Zacznij od co najmniej 1200 px szerokości.
- **Drobny tekst.** Slajdy i infografiki z maleńkim tekstem stają się nieczytelne na telefonie, gdzie obraz jest wyświetlany w ułamku z 1200 px. Mniej słów, większa czcionka.
- **Wielokrotne zapisywanie.** Zrzut ekranu ze zrzutu ekranu albo JPG zapisany ponownie przez kilka aplikacji zbiera artefakty kompresji. Wyeksportuj oryginalny slajd lub projekt prosto do PNG albo JPG, a potem zmień rozmiar raz.
- **Zły kształt.** Jeśli obraz nie pasuje do kształtu, w jakim jest wyświetlany, LinkedIn znowu go przycina lub skaluje. Wgranie dokładnego rozmiaru oszczędza drugiego skalowania.

JPG 1200 × 627 w jakości 92% mieści się z dużym zapasem w każdym limicie z tabeli powyżej. PNG tego rozmiaru też nie przekroczy 5 MB (bez kompresji 1200 × 627 RGBA to około 3 MB), choć zaszumione zdjęcie zapisane jako PNG może zbliżyć się do limitu 3 MB dla stron firmowych — do zdjęć używaj JPG. Jeśli potrzebujesz mniejszego pliku, [Kompresuj obraz](/compress-image) zmniejszy jego rozmiar bez zmiany wymiarów.

Obraz jest przetwarzany w twojej przeglądarce i nigdzie nie jest wysyłany.
