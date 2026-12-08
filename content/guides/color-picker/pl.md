---
title: "Pobierz kolor z obrazu: HEX, RGB i skąd biorą się różnice w wartościach"
updated: 2026-11-13
---

### Co dokładnie robi próbnik

Upuść zdjęcie, zrzut ekranu albo logo i kliknij w nie. Narzędzie odczytuje **jeden piksel** — ten pod kliknięciem — i pokazuje go jako HEX (`#1e88e5`) i RGB (`rgb(30, 136, 229)`). **Kopiuj** wrzuca kod HEX do schowka. Zaraz po wczytaniu pobierany jest środkowy piksel, więc od razu widzisz jakąś wartość.

Każdy nowy kolor trafia do rzędu maksymalnie ośmiu ostatnich próbek. Kliknięcie próbki przywraca jej HEX i RGB, więc możesz pobrać kolor przycisku, jego obramowania i tła strony, a potem wrócić do tego, którego akurat potrzebujesz.

Czego nie robi, żebyś nie szukał na próżno:

- **Bez uśredniania.** To zawsze jeden piksel, a nie średnia z 3×3 czy 5×5.
- **Bez HSL, CMYK i Pantone** — tylko HEX i RGB.
- **Bez pobierania spoza obrazu.** Widzi tylko upuszczony plik, a nie resztę ekranu.

Obejścia każdego z tych ograniczeń są niżej. Jeszcze jeden szczegół: obrazy powyżej około 16,7 megapiksela (np. zdjęcie 48 MP z telefonu) są zmniejszane przy wczytywaniu, o czym informuje komunikat. W takich obrazach każdy klikany piksel jest już mieszanką kilku oryginalnych.

### Jeden piksel a uśredniona próbka

Pojedynczy piksel jest dokładnie tym, czego trzeba przy płaskiej grafice: logotypach, zrzutach interfejsu, ilustracjach. W zdjęciach może wprowadzać w błąd, bo sąsiednie piksele różnią się przez szum matrycy, fakturę i kompresję JPEG. Dwa kliknięcia kilka pikseli od siebie na gładkiej ścianie często dają kody HEX różniące się o kilka jednostek w każdym kanale.

Jeśli chcesz typowego koloru obszaru, a nie jednego piksela:

1. Kliknij trzy lub cztery miejsca w tym obszarze i porównaj próbki; wybierz tę ze środka zakresu.
2. Albo najpierw zmniejsz obraz w [Zmień rozmiar obrazu](/resize-image) — zmniejszanie miesza sąsiednie piksele, więc każdy piksel małej kopii jest w praktyce średnią z bloku oryginału. Potem pobieraj kolor z małej kopii.

Unikaj krawędzi. Tekst i kształty są wygładzane (antyaliasing): piksele wzdłuż krawędzi to mieszanka pierwszego planu i tła, więc kliknięcie w brzeg litery daje pośredni odcień, którego w projekcie w ogóle nie ma.

### HEX, RGB i HSL

Wszystkie trzy opisują ten sam kolor sRGB; są tylko inaczej zapisane.

| Format | Przykład | Gdzie się go używa |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, księgi znaku, ustawienia motywów |
| RGB | `rgb(30, 136, 229)` | CSS, okna wyboru koloru w Office, suwaki w narzędziach graficznych |
| HSL | `hsl(208, 79%, 51%)` | CSS; przydatny do tworzenia jaśniejszych i ciemniejszych wariantów |

Próbnik podaje HEX i RGB. Żeby dostać HSL, wklej HEX w pole koloru w Figmie, Photoshopie albo DevTools przeglądarki i tam przełącz format. HSL jest wart dodatkowego kroku, gdy potrzebujesz odcieni koloru marki: zostaw barwę i nasycenie, zmieniaj tylko jasność.

### Dlaczego pobrany kolor może różnić się od tego, co widzisz

**Profile kolorów.** Obraz jest rysowany na płótnie w przestrzeni barw sRGB, domyślnej w przeglądarce i tej, w której żyją kody HEX z CSS. Jeśli plik ma inny profil, przeglądarka konwertuje każdy piksel do sRGB, zanim narzędzie go odczyta. Zdjęcia z iPhone'a są oznaczone jako **Display P3**, a zrzuty ekranu z Maca mają profil wyświetlacza, na którym zostały zrobione (Display P3 na nowszych MacBookach albo własny profil zewnętrznego monitora).

Sprawdziliśmy to w Chrome: PNG wypełniony wartością `200, 60, 60` i oznaczony jako Display P3 odczytuje się jako `#d92a34` (`217, 42, 52`), a nie `#c83c3c`. Te same wartości w pliku bez profilu odczytują się jako `#c83c3c`. To poprawne: `#d92a34` to kod sRGB tego, jak ten kolor P3 naprawdę wygląda. Oznacza to jednak, że HEX nie zgodzi się z surowymi liczbami w pliku ani z tym, co pokazuje aplikacja obsługująca P3, jak Photoshop pracujący w P3.

**Kolory spoza sRGB są obcinane.** Display P3 mieści bardziej nasycone czerwienie i zielenie, niż sRGB potrafi opisać. W tym samym teście czysta czerwień P3 i czysta czerwień sRGB wyszły jako `#ff0000`, choć ta z P3 na ekranie P3 wygląda wyraźnie intensywniej. Jeśli żywy kolor na zdjęciu wygląda mocniej niż jego próbka, to dlatego — żaden kod HEX sRGB nie jest w stanie go odtworzyć.

**Przezroczyste piksele.** W pełni przezroczysty piksel odczytuje się jako `#000000`. Półprzezroczysty piksel daje własny kolor bez tła, na którym by leżał — niebieski z 50% przezroczystości odczyta się jako ten niebieski, a nie jaśniejsza mieszanka, którą widzisz na białej stronie. Pobieraj kolor z widocznej, pełnej części logo.

### Kopiowanie kolorów ze strony, aplikacji albo gry

Zrób zrzut ekranu (Windows: **Win + Shift + S**; Mac: **Cmd + Shift + 4**; iPhone: przycisk boczny + głośniej; większość telefonów z Androidem: zasilanie + ciszej) i upuść go tutaj.

- Night Shift, Podświetlenie nocne i True Tone zabarwiają to, co *widzisz*, więc próbka może wyglądać inaczej niż oryginał obok na ekranie. Porównuj kolory z tymi funkcjami wyłączonymi.
- Tryb ciemny strony to zupełnie inny zestaw kolorów — zrób zrzut motywu, którego naprawdę chcesz.
- W grach pobieraj kolor z płaskiego elementu interfejsu (paska zdrowia, panelu menu), a nie ze sceny 3D: oświetlenie, mgła i postprocessing zmieniają kolor z klatki na klatkę.
- Na stronie internetowej prawdziwa wartość jest w CSS. Kliknij element prawym przyciskiem → **Zbadaj** i odczytaj tam `color` albo `background-color` — to wartość dokładna, a zrzut ekranu to tylko jej wyrenderowanie.

### Pobieranie kolorów spoza obrazu

Chrome i Edge na komputerze (wersja 95+) obsługują **EyeDropper API**, które pozwala stronie pobrać dowolny piksel z ekranu. Firefox, Safari i przeglądarki mobilne go nie obsługują, a to narzędzie z niego nie korzysta. Zamiast tego możesz użyć:

- **DevTools w Chrome/Edge:** otwórz dowolną próbkę koloru w panelu Styles i użyj ikony pipety.
- **Windows:** **Color Picker** z PowerToys, domyślny skrót **Win + Shift + C**. Domyślnie kopiuje HEX i trzyma historię 20 kolorów.
- **Mac:** **Digital Color Meter** (Aplikacje → Narzędzia). Ustaw w menu podręcznym sRGB, żeby wartości zgadzały się z CSS, i kopiuj skrótem **Shift + Cmd + C**.

### Sprawdzanie kontrastu pod kątem dostępności

Jeśli pobierasz kolor tekstu i jego tła, sprawdź tę parę według WCAG, zanim jej użyjesz:

| Poziom | Zwykły tekst | Duży tekst (18 pt+ albo 14 pt+ pogrubiony) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Ikony, obramowania pól i inne elementy interfejsu potrzebują 3:1 względem tego, co jest obok. Progi nie są zaokrąglane, więc 4,49:1 nie przechodzi AA. Pobierz tutaj oba kolory, wklej dwa kody HEX do narzędzia do sprawdzania kontrastu, a jeśli współczynnik jest za niski, przyciemnij tekst, obniżając jasność HSL o kilka punktów. Kolor tekstu pobieraj ze środka kreski litery, a nie z krawędzi, bo antyaliasing sprawi, że kontrast będzie wyglądał na niższy, niż jest.

### Powiązane narzędzia

- Wytnij obiekt, a potem pobieraj z niego kolory bez tła: [Usuń tło z obrazu](/remove-background).
- Wyodrębnij mały detal, żeby łatwiej było w niego kliknąć: [Przytnij obraz](/crop-image).
- Użyj pobranego koloru jako tła ikony Apple touch w [Generator favikon](/favicon-generator).
