---
title: Een foto onder 100 KB krijgen zonder hem te verpesten
updated: 2026-11-13
---

### Hoeveel pixels passen er in 100 KB: gemeten

We namen twee echte foto's van 12 megapixel van een iPhone 13 Pro (4032 × 3024). De ene is een drukke straatscène, de andere een bord op een effen muur. We hebben ze allebei verkleind en als JPG opgeslagen met de canvas-encoder van Chromium, dezelfde encoder die deze pagina in Chrome en Edge gebruikt. Groottes zijn in KB van 1.000 bytes. **Vet** betekent dat het onder 100 KB past.

**Drukke straatscène**

| Lange zijde | Kwaliteit 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (origineel) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Bord op een effen muur**

| Lange zijde | Kwaliteit 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (origineel) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Het antwoord op "hoeveel pixels is 100 KB" is dus ongeveer **800–1.000 px aan de lange zijde bij goede kwaliteit** voor een gewone foto. Druk detail zoals gebladerte, grind, mensenmassa's of water duwt je naar de onderkant. Vlakke delen zoals muren, lucht of een effen achtergrond laten je groter gaan. Safari en Firefox gebruiken andere JPEG-encoders, dus daar zijn de groottes net iets anders.

### Wat deze pagina doet met een foto van 12 MP

Het doel is **100.000 bytes**. De tool probeert eerst 92% kwaliteit. Is dat te groot, dan zoekt hij de hoogste kwaliteit tussen 92% en 40% die past. Past zelfs 40% niet, dan verkleint hij de breedte en hoogte en zoekt opnieuw. Hij gaat nooit onder 40%, omdat JPEG daar uiteenvalt in blokken.

Bij de twee foto's hierboven gaven de standaardinstellingen:

| Foto | Resultaat | Grootte |
|---|---|---|
| Straatscène | 1111 × 833 px bij ongeveer 48% kwaliteit | 99,3 KB |
| Bord op een muur | 1416 × 1062 px bij ongeveer 48% kwaliteit | 99,9 KB |

Dat zijn zoveel mogelijk pixels bij een vrij lage kwaliteit. Toont het formulier je foto toch klein, begrens de afmeting dan zelf, dan gaat de kwaliteit omhoog. Met *Max. zijde (px)* op 1.000 px in [Afbeelding comprimeren](/compress-image) (doel 100 KB) kwamen dezelfde foto's uit op **61%** en **80%** kwaliteit.

### Een schoner bestand van 100 KB

1. **Snij bij** tot wat ertoe doet, zoals alleen het gezicht of alleen het document. Gebruik [Afbeelding bijsnijden](/crop-image).
2. **Verklein** tot ongeveer 1.000 px aan de lange zijde met [Afbeeldingsformaat wijzigen](/resize-image), of stel *Max. zijde (px)* in bij [Afbeelding comprimeren](/compress-image).
3. **Comprimeer daarna** hier.

Gebruik JPG voor foto's. PNG is verliesvrij en krijgt een foto zelden onder 100 KB op een bruikbaar formaat.

### 100 KB of 100 KiB?

Een kilobyte kan 1.000 bytes of 1.024 bytes betekenen, en uploadformulieren zeggen bijna nooit welke ze bedoelen. Deze pagina mikt op 100.000 bytes, de kleinste van de twee, zodat het bestand hoe dan ook door de controle komt.

Daarom staat er bij het resultaat ook **98 KB**. De tool toont groottes in eenheden van 1.024 bytes, en 100.000 bytes ÷ 1.024 = 97,7. Verkenner in Windows telt op dezelfde manier en toont ook 98 KB. De Finder in macOS gebruikt eenheden van 1.000 bytes, dus die toont hetzelfde bestand als 100 KB. Er is niets mis met het bestand.

### Waar je limieten van 100 KB tegenkomt

Eén voorbeeld dat we hebben gecontroleerd: recente aankondigingen van de IBPS-bankexamens in India (2025–26) vragen om een **handgeschreven verklaring** als JPG van 50–100 KB, ongeveer 800 × 400 px bij 200 DPI. Dezelfde aankondigingen vragen de foto in 20–50 KB en de handtekening in 10–20 KB. Gebruik daarvoor [50 KB](/compress-image) en [20 KB](/compress-image-to-20kb).

Limieten verschillen per aankondiging, dus ga altijd uit van die voor jouw examen of portaal.

### "Tussen 50 KB en 100 KB"

Zulke bereiken komen vaak voor. Deze pagina mikt net onder de bovengrens, dus een grote foto komt meestal net onder 100 KB uit, binnen het bereik. Let op deze gevallen:

- **Je bestand zit al onder de limiet.** Heeft het geen EXIF, GPS of XMP, dan krijg je het ongewijzigd terug. Heeft het dat wel, dan wordt het zonder de metadata opnieuw opgeslagen, niet groter dan het origineel. Hoe dan ook blijft een bestand van 30 KB rond de 30 KB. Zit dat onder het minimum, voeg dan pixels toe met [Afbeeldingsformaat wijzigen](/resize-image) (meer pixels betekent meer bytes) en controleer opnieuw.
- **Het formulier wil ook exacte afmetingen**, zoals 800 × 400 px. Wijzig eerst het formaat naar precies die maat. Op kleine formaten past de foto vaak onder 100 KB op volle kwaliteit.

### Als het nog steeds niet lukt

- **Het resultaat blijft PNG.** Je afbeelding heeft transparante pixels (vaak bij handtekeningen en logo's), dus hij blijft PNG en wordt alleen in pixels verkleind. Heeft het formulier geen transparantie nodig, zet hem dan eerst om met [PNG naar JPG](/convert-image).
- **Het formulier weigert WebP.** Een WebP blijft hier WebP. Zet hem om met [WebP naar JPG](/convert-image).
- **HEIC-foto's van een iPhone** kunnen er direct in. Ze worden op je apparaat gedecodeerd en komen eruit als JPG.
- **Je hebt een andere limiet nodig.** Probeer [50 KB](/compress-image) of [20 KB](/compress-image-to-20kb) voor strengere grenzen. [150 KB](/compress-image) of [200 KB](/compress-image) houden merkbaar meer detail.

Je kunt meerdere bestanden tegelijk neerzetten. Elk bestand wordt apart verwerkt en je krijgt een ZIP. GPS- en cameragegevens worden uit elk uitvoerbestand verwijderd.
