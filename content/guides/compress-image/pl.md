---
title: Jak działa kompresja zdjęć i jak bardzo można je zmniejszyć
updated: 2026-10-07
---

### Dwa sposoby kompresji

Narzędzie ma dwa tryby i każdy pasuje do innego zadania:

- **Jakość** – wybierasz poziom jakości (domyślnie 70%), a każde zdjęcie zostaje ponownie zakodowane z tym ustawieniem. Dobre, gdy chcesz po prostu lżejszych plików na stronę, do komunikatora albo archiwum i nie potrzebujesz konkretnej liczby.
- **Rozmiar docelowy** – wpisujesz limit w KB, a narzędzie szuka najwyższej jakości, przy której plik wciąż się mieści. Używaj go, gdy formularz, portal albo poczta wyznacza sztywny limit.

Oba tryby obsługują wiele plików naraz. Przy kilku plikach zobaczysz listę rozmiarów przed i po oraz pobierzesz wszystko jako jeden ZIP.

### Co dzieje się z każdym formatem

| Wrzucasz | Tryb jakości | Tryb rozmiaru docelowego |
|---|---|---|
| JPG | Zostaje JPG | Zostaje JPG |
| WebP | Zostaje WebP (jeśli przeglądarka umie go zakodować) | Zostaje WebP (ten sam warunek) |
| PNG z przezroczystością | Zostaje PNG | Zostaje PNG – zmniejszyć można tylko wymiary |
| PNG bez przezroczystości | Zostaje PNG | Staje się JPG, przy zdjęciach dużo mniejszym |
| Inne formaty, które otwiera przeglądarka | Stają się JPG | Stają się JPG (PNG, jeśli są przezroczyste) |

PNG jest bezstratny, więc suwak jakości prawie na niego nie działa. Dlatego PNG, który w trybie jakości prawie się nie zmniejsza, w trybie rozmiaru docelowego często chudnie kilkukrotnie: jeśli nie ma przezroczystych pikseli, zostaje zapisany jako JPG. Jeśli przezroczystość musi zostać, a plik ma być mniejszy, lepszą drogą jest zwykle [PNG na WebP](/convert-image).

### Jak osiągany jest rozmiar docelowy

Rozmiary liczone są w kilobajtach dziesiętnych: cel 200 KB to 200 000 bajtów. Dzięki temu plik zmieści się w limicie niezależnie od tego, czy strona liczy 1 KB jako 1000, czy 1024 bajty. (Panel wyniku pokazuje jednostki po 1024 bajty, więc plik dokładnie na limicie wygląda na nieco mniejszy – 200 000 bajtów widać jako 195 KB.)

Wyszukiwanie ma dwa kroki:

1. Narzędzie próbuje poziomów jakości od 92% do 40% i wybiera najwyższy, który się mieści.
2. Jeśli nawet 40% to za dużo, zmniejsza szerokość i wysokość i próbuje ponownie, zamiast schodzić poniżej 40%, gdzie JPG rozpada się na widoczne kwadraty.

Mały cel dla dużego zdjęcia daje więc mniejszy obraz, a nie zniszczony. Jeśli plik naprawdę nie da się zmieścić (rzadko, głównie przy bardzo małych limitach dla przezroczystych PNG), obok wyniku pojawi się ostrzeżenie.

### Jak bardzo realnie da się zmniejszyć zdjęcie?

Orientacyjne wartości dla zwykłego zdjęcia z telefonu w przyzwoitej jakości; szczegółowe sceny (liście, żwir, tłum) potrzebują więcej bajtów, gładkie tła mniej.

- **50 KB** – około 700–900 px na dłuższym boku
- **100 KB** – około 1000–1300 px
- **250 KB** – około 1600–2000 px
- **1 MB** – 3000 px i więcej
- **2 MB i więcej** – zwykle pełny 12-megapikselowy oryginał

Dla najczęstszych limitów są gotowe strony: [50 KB](/compress-image), [100 KB](/compress-image-to-100kb), [200 KB](/compress-image), [500 KB](/compress-image), [1 MB](/compress-image-to-1mb) i [2 MB](/compress-image-to-2mb).

### Najpierw zmniejsz wymiary – wynik będzie czystszy

Rozmiar pliku zależy dużo bardziej od liczby pikseli niż od poziomu jakości. Zdjęcie 4000 × 3000 ma dwanaście razy więcej pikseli niż 1200 × 900. Jeśli obraz będzie oglądany tylko na ekranie, przed kompresją ustaw **maks. bok** (np. 1600 lub 2000 px). Dostaniesz mniejszy plik w wyższej jakości niż przy ściskaniu zdjęcia w pełnym rozmiarze. Do dokładnych wymiarów użyj najpierw [zmiany rozmiaru obrazu](/resize-image).

Kadrowanie też pomaga: każdy piksel ściany czy nieba, który [przytniesz](/crop-image), to piksel, którego nie trzeba zapisywać.

### Częste pytania

- **„Plik prawie się nie zmniejszył."** Prawdopodobnie był już dobrze skompresowany albo to PNG z przezroczystością. Obniż jakość, ustaw maksymalny bok albo przełącz się na rozmiar docelowy.
- **„Czy da się powiększyć obraz?"** Nie, kompresja tylko zmniejsza. Aby zwiększyć wymiary, użyj [zmiany rozmiaru obrazu](/resize-image).
- **„Zdjęcie z iPhone'a się nie otwiera."** Najpierw przekonwertuj je przez [HEIC na JPG](/heic-to-jpg), potem kompresuj.
- **„Czy dane o lokalizacji zostają?"** Ponowne kodowanie tworzy nowy plik bez oryginalnego bloku EXIF. Aby sprawdzić lub usunąć metadane osobno, użyj [przeglądarki EXIF](/exif-viewer) albo [usuwania metadanych](/remove-metadata).

Wszystko dzieje się w przeglądarce: zdjęcia nie trafiają na żaden serwer, więc nawet dużą paczkę ogranicza tylko pamięć twojego urządzenia.
