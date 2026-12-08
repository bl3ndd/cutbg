---
title: "Przycinanie do koła: okrągłe PNG, przezroczystość i rozmiary awatarów"
updated: 2026-11-13
---

### Co daje narzędzie

Upuść obraz, a dostaniesz **okrągły PNG z przezroczystymi rogami**. Nie ma żadnych ustawień: narzędzie bierze największy kwadrat ze środka obrazu, wycina z niego koło z gładką (wygładzoną antyaliasingiem) krawędzią i wszystko poza kołem robi całkowicie przezroczyste.

- **Rozmiar:** średnica równa się krótszemu bokowi obrazu. Zdjęcie z telefonu 4032 × 3024 staje się 3024 × 3024; zrzut ekranu 1080 × 1920 staje się 1080 × 1080. Nic nie jest powiększane ani zmniejszane.
- **Format:** zawsze PNG, niezależnie od tego, co wgrasz (JPG, PNG, WebP, HEIC…), bo tylko PNG zachowuje przezroczyste rogi.
- **Nazwa:** oryginalna nazwa z dopiskiem `-circle`, np. `me-circle.png`.
- **Bardzo duże obrazy** (powyżej około 16,7 megapiksela) są najpierw zmniejszane, bo przeglądarki nie potrafią narysować większego płótna. Komunikat informuje, kiedy tak się dzieje.

### Gdy obiekt nie jest na środku

Koło jest zawsze wyśrodkowane, więc twarz przy brzegu zdjęcia grupowego zostanie ucięta. Naprawisz to w dwóch krokach:

1. Otwórz zdjęcie w [Przytnij obraz](/crop-image), wybierz **1:1** i przesuń kwadrat tak, żeby twarz była na środku z zapasem miejsca wokół.
2. Upuść ten kwadrat tutaj. Skoro jest już kwadratowy, koło dotknie wszystkich czterech boków zaznaczenia — co wykadrowałeś, to dostaniesz.

Wszystko, co jest w rogach kwadratu, znika. W ujęciu głowy i ramion trzymaj czubek włosów i brodę wyraźnie w kadrze.

### Czy w ogóle potrzebujesz okrągłego pliku?

Do profili społecznościowych zwykle nie. Większość platform przyjmuje **kwadratowe** zdjęcie i przy wyświetlaniu nakłada własną maskę (koło albo w niektórych aplikacjach zaokrąglony kwadrat). Wgranie tam przezroczystego okrągłego PNG nic nie daje i może wywołać problem z tłem opisany niżej.

Okrągły PNG to dobry wybór, gdy to *ty* kontrolujesz układ i nic nie nałoży maski za ciebie: stopki maili, slajdy, dokumenty, strony „nasz zespół”, naklejki i odznaki.

### Oficjalne wymagania dla awatarów (stan na listopad 2026)

Z własnych stron pomocy każdej platformy. Gdy platforma nie podaje rozmiaru w pikselach, nie zgadujemy.

| Platforma | Wymagany rozmiar | Limit pliku | Formaty |
|---|---|---|---|
| LinkedIn (zdjęcie profilowe) | od 400 × 400 do 7680 × 4320 px | 8 MB | PNG, JPG (bez GIF) |
| LinkedIn (logo strony firmowej) | zalecane 400 × 400, min. 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | zalecane 400 × 400 | 2 MB | JPEG, GIF, PNG |
| YouTube | wyświetlane w 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (bez animowanych GIF) |
| Strona na Facebooku | wgrywasz 320 × 320; wyświetlane w 176 × 176 (komputer), 196 × 196 (telefony) | — | — |
| Slack | min. 512 × 512, maks. 1024 × 1024 | — | — |
| GitHub | zalecane około 500 × 500, poniżej 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Dwa praktyczne wnioski z tej tabeli. Slack wymaga co najmniej 512 × 512, więc okrągły awatar wycięty z obrazu 400 px jest tam za mały. A limit 1 MB na GitHubie łatwo przekroczyć pełnowymiarowym okrągłym PNG: koło w pełnej rozdzielczości ze zdjęcia z telefonu, zapisane jako PNG, prawie na pewno przekroczy 1 MB, więc najpierw zmniejsz je w [Zmień rozmiar obrazu](/resize-image).

### Dlaczego przezroczysty awatar pokazuje białe lub czarne tło

Zrobiłeś idealny okrągły PNG, wgrałeś go, a teraz za kołem jest biały albo czarny kwadrat. Typowe przyczyny:

- **Platforma przekonwertowała go do JPEG.** Serwisy często zapisują wgrane awatary ponownie, żeby oszczędzić miejsce, a JPEG nie przechowuje przezroczystości. Przezroczyste rogi muszą zostać czymś wypełnione, a wynik zależy od oprogramowania: jedne wypełniają na biało, inne na czarno. Przetestowaliśmy wbudowany koder JPEG przeglądarki: przezroczyste rogi wyszły czarne (`#040000`).
- **Platforma pokazuje własne tło.** Jeśli ramka awatara to zaokrąglony kwadrat albo aplikacja rysuje twoje zdjęcie na kolorowym kafelku, przezroczyste rogi przepuszczają ten kolor.
- **Winny jest podgląd, a nie plik.** Niektóre galerie, podglądy w czatach i menedżery plików rysują przezroczyste obszary na czarnym, szarym albo białym tle. Plik nadal jest przezroczysty; żeby to sprawdzić, umieść go na stronie albo otwórz w przeglądarce.

Rozwiązanie jest w każdym przypadku takie samo: daj rogom prawdziwy kolor. Przepuść zdjęcie przez [Usuń tło z obrazu](/remove-background), wybierz tam jednolity kolor tła i albo wgraj ten kwadrat bezpośrednio, albo przytnij go potem do koła. Wtedy platforma nie ma już czego wypełniać.

### PNG czy JPG na okrągły awatar?

| | PNG (to, co daje to narzędzie) | JPG |
|---|---|---|
| Przezroczyste rogi | Zachowane | Niemożliwe — rogi wypełnione jednolitym kolorem |
| Rozmiar pliku przy zdjęciu | Duży | Kilka razy mniejszy |
| Najlepszy do | Stopek maili, slajdów, stron internetowych z kolorowym tłem | Platform, które i tak nakładają maskę koła |

Jeśli potrzebujesz JPG — na przykład z powodu ostrego limitu wgrywania — przekonwertuj plik w [PNG na JPG](/convert-image): rogi zrobią się białe, co jest niewidoczne na białych stronach, ale na ciemnym lub kolorowym tle widać biały kwadrat. Na ciemnej stronie wybierz PNG.

### Jak uzyskać ostry wynik

Awatary są wyświetlane w małym rozmiarze, ale ekrany o wysokiej gęstości pikseli pokazują je w dwu- lub trzykrotności nominalnego rozmiaru w pikselach. Zacznij od co najmniej 400–500 px prawdziwych szczegółów wokół twarzy. Skoro to narzędzie nigdy nie powiększa, rozmyte małe źródło zostanie małe — wynik nie może być ostrzejszy niż środek oryginału.

Do kwadratowych zdjęć profilowych dopasowanych do platform społecznościowych użyj zamiast koła [presetu na zdjęcie profilowe](/resize-image) (400 × 400); do małych, okrągławych ikon zajrzyj do [Discord Emoji](/resize-image) (128 × 128) albo [Generator favikon](/favicon-generator).
