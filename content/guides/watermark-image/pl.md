---
title: "Jak dodać znak wodny na zdjęcie: praktyczny poradnik"
updated: 2026-10-07
---

### Co znak wodny może, a czego nie

Znak wodny to tekst wtopiony w piksele. Pokazuje, kto zrobił zdjęcie, zniechęca do bezrefleksyjnego kopiowania i oznacza przeznaczenie obrazu: „PODGLĄD”, „SZKIC” albo na kopii dowodu osobistego „Kopia wyłącznie do wniosku o najem, 10/2026”.

Kopiowania nie powstrzyma. Znak w rogu da się uciąć w kilka sekund, a blady znak na jednolitym tle można wyretuszować, coraz częściej narzędziami automatycznymi. Traktuj go jako odstraszacz i etykietę, a nie zabezpieczenie. Im trudniej go usunąć, tym bardziej zasłania zdjęcie — to kompromis, który wybierasz.

### Tekst w rogu czy powtarzany wzór

- **Pojedynczy znak** trafia w jedno z dziewięciu miejsc: rogi, środki krawędzi lub środek. Prawy dolny róg to klasyczne miejsce na podpis — dyskretne, ale też najłatwiejsze do odcięcia.
- **Na środku** trudniej go usunąć bez zniszczenia zdjęcia, ale leży na głównym motywie.
- **Powtórz na całym obrazie** rozkłada tekst ukośnie po całym zdjęciu. To dobry wybór przy próbkach dla klienta, zdjęciach produktów wysyłanych przed płatnością i kopiach dokumentów: nie zostaje żaden czysty fragment do wycięcia.

### Ustawienia, które działają

- **Tekst.** Krótko: imię, @nick, strona lub „© 2026 Imię”. Do 60 znaków.
- **Rozmiar** to procent krótszego boku obrazu (2–16%), więc to samo ustawienie wygląda proporcjonalnie na zdjęciu 1000 px i 6000 px. Około 4–6% pasuje do podpisu w rogu, 8–12% do znaku na środku. W trybie powtarzania mniejszy rozmiar daje gęstszy wzór.
- **Krycie** od 10 do 100%. 30–50% jest widoczne, ale nie psuje zdjęcia; przy wzorze na całym obrazie 15–25% pozwala nadal oglądać zdjęcie; przy próbkach i dokumentach daj więcej.
- **Kolor.** Biały sprawdza się na większości zdjęć; ciemny tekst jest lepszy na bardzo jasnych scenach, jak śnieg czy produkt na białym tle. Tekst ma delikatny cień, dzięki któremu biel jest czytelna także na jasnych fragmentach.

### Znak wodny na wielu zdjęciach

Upuść kilka zdjęć naraz. Podgląd pokazuje pierwsze; te same ustawienia trafiają do wszystkich, a pobierasz jeden ZIP z plikami nazwanymi `…-watermarked`. Ponieważ rozmiar jest względny, a pozycja zakotwiczona przy krawędziach, mieszanka zdjęć pionowych i poziomych wychodzi spójnie.

Sprawdzając podgląd, pomyśl o swoim najjaśniejszym i najciemniejszym zdjęciu: biały znak wyraźny na nocnym ujęciu może zniknąć na zdjęciu z plaży. Jeśli paczka jest bardzo zróżnicowana, podziel ją na dwa przebiegi z różnymi kolorami.

### Format i jakość

Wynik zachowuje format każdego pliku: JPG zostaje JPG (zapisany z jakością 92%), PNG zostaje PNG z przezroczystością, WebP zostaje WebP, jeśli przeglądarka potrafi go zakodować. Oryginalne pliki nie są zmieniane, więc je zachowaj — w nowej kopii znak wodny jest trwały.

Obecne ograniczenia: znak wodny to wyłącznie tekst, pogrubioną czcionką systemową; logo w postaci obrazu nie jest obsługiwane. Zdjęcia powyżej ok. 16,7 megapiksela są najpierw zmniejszane do tego rozmiaru — to limit canvas w Safari na iPhonie.

### Dobra kolejność kroków

1. Najpierw [zmień rozmiar](/resize-image) na docelowy. Zmniejszanie po dodaniu znaku rozmywa cienkie litery.
2. Ukryj prywatne elementy — twarze, tablice rejestracyjne, adresy — za pomocą [Pikselizacji obrazu](/pixelate-image).
3. Dodaj tutaj znak wodny.
4. Jeśli obowiązuje limit wysyłki, na końcu [skompresuj](/compress-image).

Przy dodawaniu znaku obraz zapisuje się też ponownie bez danych EXIF, w tym lokalizacji GPS. Aby sprawdzić plik przed publikacją, użyj [przeglądarki EXIF](/exif-viewer). Wszystko działa w przeglądarce; zdjęcia nigdy nie są wysyłane.
