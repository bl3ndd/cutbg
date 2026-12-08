---
title: Metadane zdjęć — co się w nich kryje i jak je usunąć
updated: 2026-11-13
---

### Co niesie prawdziwe zdjęcie z telefonu

Oto prawdziwy JPG ulicy z iPhone'a 13 Pro, odczytany ExifToolem:

- **14 tagów GPS**: szerokość i długość geograficzna, do tego wysokość (27,8 m), kierunek kompasu, w którym patrzył aparat, i własna ocena dokładności telefonu (8,4 m). To wystarczy, żeby znaleźć budynek i stronę ulicy.
- **Aparat i czas**: model, obiektyw („back triple camera 5.7mm f/1.5”), wersja iOS i czas wykonania zdjęcia z przesunięciem strefy czasowej.
- **25 tagów maker note od Apple**: prywatne pola, które dokumentuje tylko Apple.
- **Miniatura 160 × 120**: malutka kopia zdjęcia zapisana w bloku EXIF.
- **Mapa wzmocnienia HDR 2016 × 1512**: drugi obraz, którego iPhone używa do rozjaśniania świateł na ekranach HDR.
- **Profil kolorów Display P3.**

Inne pliki mogą też zawierać **IPTC/XMP** (autor, prawa autorskie, podpisy, historia edycji z Lightrooma lub Photoshopa) i **bloki tekstowe PNG** (nazwa programu, komentarze, czasem prompty generatorów AI).

### Pułapka miniatury

Osadzona miniatura to osobny mały JPG. Niektóre edytory przycinają lub rozmywają główny obraz, a starą miniaturę zostawiają nietkniętą. W systemie zgłoszeń GIMP-a i na forum XnView są zgłoszenia dokładnie tego problemu, a nawet figuruje on jako klasa podatności: edytowany JPEG, którego miniatura nadal pokazuje to, co wycięto. Każdy może ją wyciągnąć jednym poleceniem:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

To narzędzie nie próbuje naprawiać ani przebudowywać miniatury. Usuwa ją razem z całą resztą.

### Jak działa czyszczenie

1. Upuść jedno zdjęcie. Narzędzie odczyta każdy blok metadanych i wypisze, co znalazło: współrzędne GPS, aparat, obiektyw, datę wykonania, oprogramowanie, ekspozycję, orientację i autora/prawa autorskie, każde oznaczone jako usunięte.
2. Rysuje piksele na pustym płótnie i zapisuje nowy plik. Płótno przechowuje tylko piksele, więc EXIF, GPS, maker notes, miniatura, XMP i IPTC nie mają jak się przedostać.
3. Nowy plik jest analizowany ponownie. Jeśli nic nie zostało, zielona linijka potwierdza, że pobierany plik ma **0** czytelnych tagów metadanych. To sprawdzenie prawdziwego wyniku.
4. Pobierz plik. Zapisuje się z dopiskiem `-clean`.

Czyszczenie odbywa się na twoim urządzeniu. Żeby to sprawdzić, wczytaj stronę, włącz tryb samolotowy i upuść zdjęcie.

### Co się zmienia oprócz metadanych

| Wgrywasz | Dostajesz | Uwaga |
|---|---|---|
| JPG | JPG | Zapisany ponownie w jakości 95% |
| PNG | PNG | Bezstratnie, przezroczystość zachowana |
| WebP | WebP | PNG lub JPG w przeglądarkach, które nie zapisują WebP (Safari) |
| HEIC (iPhone) | JPG | Tagi są najpierw odczytywane z oryginalnego HEIC, potem obraz jest dekodowany na twoim urządzeniu |
| GIF | PNG | Tylko pierwsza klatka |

Kilka efektów ubocznych, o których warto wiedzieć:

- **Plik może urosnąć.** Ten JPG z iPhone'a o rozmiarze 3,76 MB wyszedł na 4,05 MB. iPhone zapisuje w niższej jakości niż 95%, a ponowne kodowanie nie zmniejszy pliku z powrotem. Jeśli potrzebujesz mniejszego, skompresuj potem czystą kopię.
- **HDR znika.** Mapa wzmocnienia jest usuwana, więc na ekranach HDR zdjęcie wygląda jak zwykłe (SDR).
- **Kolory są konwertowane do sRGB.** Wynik w Chrome ma ogólny profil sRGB, a nie Display P3. Większość zdjęć wygląda tak samo. Bardzo nasycone czerwienie i zielenie mogą wyglądać trochę bardziej matowo.
- **Orientacja jest wtapiana w obraz.** Zdjęcie zapisuje się tak, jak jest wyświetlane, więc nie potrzebuje tagu orientacji.
- **Duże obrazy są zmniejszane.** Wszystko powyżej około 16,7 megapiksela jest najpierw zmniejszane, bo przeglądarki (zwłaszcza Safari na iPhonie) nie potrafią narysować większego płótna. Narzędzie informuje, kiedy tak się dzieje.

### Czy mogę usunąć tylko GPS?

Nie tutaj. Albo wszystko, albo nic: znika każdy tag, łącznie z prawami autorskimi i danymi aparatu. Jeśli chcesz zachować resztę:

- **iPhone, przy udostępnianiu**: w Zdjęciach zaznacz zdjęcia, stuknij Udostępnij, potem **Opcje** i wyłącz **Lokalizację**. Nad przyciskiem Opcje pojawi się „Bez lokalizacji”. Apple zaznacza, że inne metadane, jak data i urządzenie, nadal mogą zostać wysłane.
- **iPhone, na stałe**: otwórz zdjęcie, stuknij przycisk **(i)**, potem **Dostosuj informacje → Dostosuj lokalizację → Brak lokalizacji**.
- **Zdjęcia na Macu**: zaznacz zdjęcia, potem **Obrazek → Lokalizacja → Ukryj lokalizację**.
- **Podgląd na Macu**: **Narzędzia → Pokaż Inspektora**, potem karta **(i)**, potem **GPS**, potem **Usuń informacje o lokalizacji** i zapisz. To czyści tylko GPS. Karta EXIF zostaje bez zmian.
- **Windows**: kliknij plik prawym przyciskiem, wybierz **Właściwości → Szczegóły → Usuń właściwości i informacje osobiste**. Możesz zaznaczyć poszczególne pola albo zrobić kopię z „usuniętymi wszystkimi możliwymi właściwościami”. Działa z JPG, ale nie każdy format to obsługuje, więc sprawdź wynik.
- **ExifTool** (każdy system): `exiftool -gps:all= photo.jpg` usuwa tylko blok GPS.

Przepuść wynik przez [Przeglądarka EXIF](/exif-viewer), żeby potwierdzić, że GPS naprawdę zniknął.

### Czy aplikacje usuwają je za ciebie?

Tylko częściowo. Sprawdzone w listopadzie 2026, na podstawie źródeł z datą:

| Kanał | Co dociera | Źródło |
|---|---|---|
| Arkusz udostępniania iPhone'a (Wiadomości, Mail, AirDrop) | Lokalizacja jest dołączana, chyba że wyłączysz ją w Opcjach | Przewodnik Apple po bezpieczeństwie osobistym, wrzesień 2026 |
| WhatsApp, zwykłe wysłanie zdjęcia | Blok EXIF usunięty. Obraz jest ponownie kompresowany | Praca dyplomowa z informatyki śledczej, Univ. of Colorado Denver, 2020 |
| WhatsApp „Dokument” | Wybrany plik idzie jako plik, bez ponownej kompresji. Zakładaj, że wszystkie metadane idą razem z nim | — |
| Wgranie na Facebooka | Większość EXIF i całe XMP usunięte. Kilka pól praw (twórca, prawa autorskie) zachowanych | Test IPTC, wiosna 2019 |
| Załącznik do maila, link do dysku w chmurze | Plik dokładnie taki, jaki dołączyłeś | — |

Dla Telegrama („wyślij jako plik” kontra zdjęcie), Discorda i Instagrama nie znaleźliśmy datowanego, powtarzalnego testu, więc nie zgadujemy. Aplikacje zmieniają zachowanie między wersjami, a wszystko wysłane jako *plik* czy *dokument* idzie jako oryginał. Wyczyść zdjęcie najpierw, a nie musisz tego wiedzieć.

### Czego usunięcie metadanych nie zrobi

Nie zmienia tego, co **widać** na zdjęciu. Tablica z nazwą ulicy, numer domu, tablica rejestracyjna, odbicie albo list na stole mogą zdradzić tyle samo co GPS. Zakryj te miejsca w [Rozmyj i pikselizuj obraz](/pixelate-image), zanim udostępnisz zdjęcie.

Nie cofa też niczego. Jeśli oryginał jest już opublikowany gdzieś, gdzie metadane zostają, jedynym wyjściem jest usunięcie go tam.

### Inne narzędzia, które też je usuwają

[Zmień rozmiar obrazu](/resize-image), [Przytnij obraz](/crop-image) i [Konwerter HEIC na JPG](/heic-to-jpg) też dają pliki bez metadanych, bo rysują obraz od nowa w ten sam sposób. [Kompresuj obraz do 100 KB](/compress-image-to-100kb) również je usuwa, nawet gdy zdjęcie mieści się już w limicie.

Żeby nowe zdjęcia nie były oznaczane lokalizacją: na iPhonie wejdź w **Ustawienia → Prywatność i ochrona → Usługi lokalizacji → Aparat → Nigdy**. Na Androidzie wyłącz znacznik lokalizacji w ustawieniach aplikacji Aparat (nazwa zależy od producenta).
