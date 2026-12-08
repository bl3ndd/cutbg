---
title: "Zmiana rozmiaru zdjęcia: piksele, proporcje i waga pliku"
updated: 2026-10-07
---

### Co zmienia się przy skalowaniu, a co nie

Zmiana rozmiaru to zmiana liczby pikseli. Zdjęcie z telefonu 4000 × 3000 ma 12 milionów pikseli; po zmniejszeniu do 1600 × 1200 zostaje ich mniej niż 2 miliony. Na zwykłym ekranie wygląda tak samo, ale otwiera się szybciej i waży ułamek oryginału.

Kadr się nie zmienia. Jeśli potrzebujesz innego kształtu — na przykład kwadratu z poziomego zdjęcia — to jest kadrowanie. To narzędzie skaluje cały obraz; do konkretnych formatów użyj gotowych rozmiarów poniżej albo [Przytnij obraz](/crop-image).

### Trzy sposoby ustawienia rozmiaru

- **Szerokość lub wysokość z włączonym „zablokuj proporcje”.** Wpisujesz jedną wartość, druga liczy się sama. To bezpieczna opcja: nic się nie rozciąga.
- **Skala w procentach.** 50% zmniejsza oba boki o połowę; pole przyjmuje od 1 do 400%.
- **Obie wartości przy wyłączonej blokadzie.** Obraz zostaje rozciągnięty lub ściśnięty dokładnie do wpisanych wymiarów. Sensowne tylko przy minimalnych różnicach — twarz ściśnięta o 10% już wygląda dziwnie.

### Piksele a waga pliku

Waga pliku z grubsza idzie za liczbą pikseli. Po zmniejszeniu szerokości i wysokości o połowę zostaje ćwierć pikseli, więc zdjęcie 3 MB zwykle schodzi do około 0,6–1 MB. Nigdy nie da się tego przewidzieć dokładnie: szczegóły, szum i format liczą się tak samo jak wymiary.

Jeśli formularz podaje limit w KB, a nie w pikselach, samo skalowanie to zgadywanie. Skorzystaj z [Kompresji obrazu](/compress-image) albo stałego celu, np. [kompresja do 200 KB](/compress-image) — tam jakość dobiera się, aż plik się zmieści.

### Jaki rozmiar wybrać

| Gdzie trafi obraz | Dłuższy bok, zwykle |
|---|---|
| Załącznik e-mail, komunikator | 1280–1600 px |
| Blog, strona internetowa | 1200–2000 px |
| Slajd lub tapeta na cały ekran | 1920 px ([Full HD](/resize-image-1920x1080)) lub 3840 px ([4K](/resize-image-4k)) |
| Zdjęcie profilowe | 400–1024 px |
| Wydruk A4 w 300 DPI | 3508 px ([A4](/resize-image)) |

Do mediów społecznościowych wygodniejsze są gotowe rozmiary: [post na Instagram](/resize-image-instagram-post), [relacja na Instagram](/resize-image-instagram-story), [miniatura YouTube](/resize-image). W przeciwieństwie do dowolnego rozmiaru, one też przycinają obraz lub dodają marginesy, by uzyskać właściwy kształt.

### Powiększanie zdjęć

Można powiększyć do 400%, ale powiększenie nie dodaje szczegółów. Przeglądarka interpoluje między istniejącymi pikselami, więc krawędzie miękną. Do ok. 1,5× na ekranie zwykle wygląda dobrze; od 2× tekst i drobne faktury robią się rozmyte. Jeśli potrzebujesz dużego obrazu, zacznij od największego oryginału, a nie od kopii pobranej z czatu.

### Format i jakość wyniku

Wynik zachowuje format pliku: JPG zostaje JPG, PNG zostaje PNG z przezroczystością, a WebP zostaje WebP, jeśli przeglądarka potrafi go zakodować (w przeciwnym razie powstaje JPG, a przy przezroczystych obszarach PNG). GIF i SVG zapisują się jako PNG, a animowany GIF zachowuje tylko pierwszą klatkę. JPG i WebP są zapisywane z jakością 92% — na zdjęciach różnicy nie widać. Aby świadomie zmienić format, użyj [konwertera obrazów](/convert-image).

Przy zapisie nowego pliku znikają też metadane EXIF, takie jak model aparatu i lokalizacja GPS. Co zawiera plik, sprawdzisz w [przeglądarce EXIF](/exif-viewer).

### Limit rozmiaru

Wynik może mieć najwyżej ok. 16,7 megapiksela, np. 4096 × 4096 lub 5000 × 3350. To limit canvas w Safari na iPhonie, a narzędzie stosuje go na każdym urządzeniu, żeby telefon i komputer dawały ten sam wynik. Jeśli wpiszesz więcej, rozmiar zostanie proporcjonalnie zmniejszony, a komunikat pokaże faktyczne wymiary.

Wszystko działa w przeglądarce: obraz nigdy nie jest wysyłany, więc czas skalowania zdjęcia 20 MB zależy od urządzenia, a nie od łącza.
