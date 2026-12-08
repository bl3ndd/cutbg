---
title: '1080 Wyjaśnione: 1080p vs 1080x1080 vs 1080x1920'
description: >-
  Co dokładnie oznacza 1080 w rozmiarach obrazu? Prosty przewodnik po 1080p,
  1080x1080, 1080x1350 i 1080x1920, plus jak osiągnąć każdy z nich dokładnie.
date: '2026-09-28'
keyword: 1080 size
tool: resize-image
---

"Zrób to 1080" to jedno z najtrudniejszych instrukcji w pracy nad zdjęciami. W zależności od tego, kto to powiedział, może oznaczać 1920 × 1080, 1080 × 1080, 1080 × 1350 lub 1080 × 1920 — cztery zupełnie różne proporcje. Jeśli otrzymałeś kartę specyfikacji, która mówi tylko "rozmiar 1080" i nie jesteś pewien, jaki rozmiar eksportować, tutaj wyjaśnimy, co ta liczba naprawdę oznacza i jak to osiągnąć bez ściskania zdjęcia.

## Skąd pochodzi liczba 1080

1080 to początkowo liczba związana z **wideo**. "1080p" oznacza klatkę, która ma 1080 pikseli wysokości i 1920 pikseli szerokości — standard Full HD. Litera *p* oznacza skanowanie progresywne, a nie piksele, i nie ma nic wspólnego z ustawieniami jakości obrazu lub DPI.

Platformy społecznościowe następnie zaczęły używać tej liczby z innego powodu. Instagram (a później większość aplikacji opartych na kanałach) ogranicza przesyłane obrazy do **1080 pikseli na długiej krawędzi kanału**, co w praktyce oznacza 1080 pikseli szerokości. Tak więc w wideo 1080 zwykle oznacza wysokość. W mediach społecznościowych 1080 zwykle oznacza szerokość. To jedno przerzucenie jest źródłem większości zamieszania.

## Cztery popularne rozmiary "1080"

### 1920 × 1080 — krajobraz, 16:9
Full HD. Używaj tego do miniatur filmów, slajdów prezentacji, tapet pulpitu, ekranów telewizyjnych i podglądów w stylu YouTube. Wszystko w orientacji poziomej, które wspomina "1080", prawie zawsze oznacza to.

### 1080 × 1080 — kwadrat, 1:1
Klasyczny kwadrat kanału Instagram/Facebook. Wciąż bezpieczny wszędzie, wciąż najbardziej przychylny kadr, jeśli nie wiesz, gdzie obraz się skończy.

### 1080 × 1350 — portret, 4:5
Najwyższa forma, jaką może mieć standardowy wpis kanału. Zajmuje więcej pionowej przestrzeni ekranu niż kwadrat, dlatego większość osób publikujących zdjęcia teraz go używa. Jeśli widzisz "1080 1350" w briefie, to jest to.

### 1080 × 1920 — pionowe, 9:16
Pełnoekranowy telefon: Stories, Reels, TikTok, Shorts, tapety telefonu. Taka sama liczba pikseli jak 1920 × 1080, tylko obrócone.

Są też dziwne — 1500 × 1080, 1920 × 1920 — ale to niestandardowe kadrowania, a nie standardy. Jeśli klient prosi o jedno, traktuj dwie liczby jako dosłowną szerokość × wysokość.

## Jak osiągnąć dokładny rozmiar bez zniekształcenia zdjęcia

To jest część, którą większość narzędzi ci nie udostępnia. Jeśli twój oryginalny plik to zdjęcie telefonu o proporcjach 4:3 (powiedzmy 4032 × 3024) i wymuszasz je na 1080 × 1350, coś musi ustąpić: albo obraz się rozciąga, albo część zostaje przycięta. Rozciąganie wygląda źle od razu — twarze stają się wąskie, horyzonty się wyginają.

Niezawodną kolejność operacji jest **najpierw przycięcie, potem zmiana rozmiaru**:

1. Oblicz docelowe proporcje (1080 × 1350 = 4:5; 1080 × 1920 = 9:16; 1920 × 1080 = 16:9).
2. [Przetnij obraz](/crop-image) do tego stosunku, sami wybierając, co pozostaje w kadrze, zamiast pozwolić narzędziu domyślać się.
3. Następnie [zmień rozmiar](/resize-image) na dokładne liczby pikseli. Ponieważ proporcja już się zgadza, ten krok tylko skaluje — nic się nie zniekształca.

Jeśli ujęcie jest poprzeczne od początku, [obróć je](/rotate-image) przed przycięciem, aby nie próbować naprawiać orientacji i kadrowania jednocześnie.

## Nie powiększaj do 1080

Jeśli twoje źródło ma 600 pikseli szerokości, zmiana rozmiaru na 1080 nie dodaje szczegółów — tylko rozkłada istniejące piksele na więcej miejsca i wygląda miękko. Eksportuj w rozmiarze natywnym i pozwól platformie go skalować, lub zacznij od większego oryginalnego pliku. Zmniejszanie *w dół* do 1080 z dużego pliku z aparatu jest zawsze OK; zmniejszanie w *górę* rzadko.

## Piksele i rozmiar pliku to różne rzeczy

Obraz 1080 × 1350 może mieć 180 KB lub 4 MB w zależności od formatu i kompresji. Jeśli formularz przesyłania narzeka na rozmiar, rozwiązaniem nie jest mniejsze wymiary — to [kompresja](/compress-image), lub zmiana formatu. PNG jest ogromny dla zdjęć; JPEG przy 80–85% jakości zwykle jest nie do odróżnienia i ułamek wagi. Jeśli otrzymałeś plik HEIC, WebP lub TIFF, który program do przesyłania odrzuca, [konwertuj go](/convert-image) na JPEG lub PNG najpierw i zachowaj wymiary 1080.

## Robienie tego wszystkiego prywatnie

Każde narzędzie cutbg działa całkowicie wewnątrz karty przeglądarki. Twoje zdjęcie jest dekodowane i ponownie kodowane przez twoje urządzenie — nic nie jest przesyłane na serwer, nie ma konta do utworzenia i nic do usunięcia później. To ważne, gdy obraz jest zasobem klienta, zdjęciem produktu pod embargo, czy po prostu zdjęciem twojej rodziny, którą raczej nie chciałbyś udostępniać losowej stronie internetowej. Otwórz narzędzie, upuść plik, ustaw 1080 gdzie należy, i pobierz.
