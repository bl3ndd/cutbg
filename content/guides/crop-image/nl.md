---
title: Afbeelding bijsnijden — verhoudingen, formaten en valkuilen
updated: 2026-10-07
---

### Bijsnijden is iets anders dan verkleinen

Die twee worden steeds door elkaar gehaald. **Bijsnijden** knipt een deel van de afbeelding weg: je houdt een rechthoek van de originele pixels en gooit de rest weg. **Formaat wijzigen** houdt de hele afbeelding, maar verandert het aantal pixels. Vraagt een formulier om "1080 × 1080", dan heb je meestal allebei nodig: eerst bijsnijden tot de juiste vorm (1:1), daarna het formaat aanpassen tot het exacte aantal pixels.

Deze tool doet het eerste deel, zonder herberekening: de pixels binnen het kader worden één op één gekopieerd, dus de uitsnede is precies zo scherp als in het origineel.

### Zo snijd je hier bij

1. Sleep een JPG-, PNG-, WebP- of iPhone-HEIC-foto erin.
2. Kies een verhouding: **Vrij**, **1:1**, **4:3**, **3:2** of **16:9**.
3. Sleep binnen het kader om het te verplaatsen; sleep de ronde greep rechtsonder om het groter of kleiner te maken. Met een gekozen verhouding blijft de vorm van het kader behouden.
4. Let op de aanduiding onder de afbeelding: die toont de selectie in echte pixels van het origineel, bijvoorbeeld `2400×1800 px`.
5. Klik op **Bijsnijden**, bekijk het voorbeeld en download. Het bestand krijgt het achtervoegsel `-cropped`.

Het kader kan niet kleiner worden dan 5% van de breedte van de afbeelding — een piepkleine uitsnede van een enorme foto zou op normale grootte toch wazig zijn.

### Welke verhouding waarvoor

| Verhouding | Gebruikelijk voor |
|---|---|
| 1:1 | Avatars, profielfoto's, vierkante posts, productminiaturen |
| 4:3 | De meeste telefoonfoto's zijn al 4:3; oudere beamers |
| 3:2 | Afdrukken van 10×15 cm, foto's van spiegelreflexcamera's |
| 16:9 | Videominiaturen, breedbeeldslides, achtergronden, websitebanners |
| Vrij | Een rand weghalen, een screenshot tot één venster beperken, documenten |

De vaste verhoudingen zijn liggend (breder dan hoog). Wil je een staande vorm zoals 4:5 of 9:16, kies dan **Vrij** ("vrije vorm") en stel het kader in aan de hand van de pixelaanduiding — voor 4:5 moet de hoogte 1,25 keer de breedte zijn. Kom het op de exacte pixelmaat aan, dan snijden de formaatpresets voor je bij: [Instagram staand](/resize-image) (1080 × 1350) en [Instagram Story](/resize-image-instagram-story) (1080 × 1920) vullen het kader vanuit het midden.

### Wat er met formaat en kwaliteit gebeurt

- **JPG blijft JPG**, opnieuw opgeslagen op 92% kwaliteit. Eén keer opslaan op dit niveau zie je niet; snijd hetzelfde JPG-bestand alleen niet tien keer achter elkaar bij.
- **PNG blijft PNG**, verliesvrij, en transparante delen blijven transparant.
- **WebP blijft WebP** in browsers die het kunnen schrijven; Safari slaat PNG (bij transparantie) of JPG op.
- **HEIC** wordt in de browser gedecodeerd en als JPG opgeslagen.

Omdat de afbeelding opnieuw op een canvas wordt getekend, bevat het bijgesneden bestand geen EXIF-gegevens of GPS-locatie meer. Zeer grote afbeeldingen (boven ongeveer 16,7 megapixel) worden bij het openen verkleind, omdat browsers geen groter canvas kunnen tekenen; je ziet dan een melding.

### Tips voor een betere uitsnede

- **Regel van derden.** Zet ogen, horizon of het hoofdonderwerp op een derde vanaf de rand in plaats van precies in het midden — dat oogt meestal natuurlijker.
- **Laat ruimte bij avatars.** Veel sites tonen profielfoto's als cirkel, waardoor de hoeken wegvallen. Houd het gezicht in het midden met wat ruimte eromheen.
- **Eerst bijsnijden, dan comprimeren.** Minder pixels betekent een kleiner bestand, dus eerst bijsnijden maakt het makkelijker om bijvoorbeeld [50 KB](/compress-image) te halen zonder zichtbare artefacten.
- **Eerst rechtzetten.** Ligt de foto op zijn kant, draai hem dan eerst met [Afbeelding draaien](/rotate-image).

### Handige tools erbij

- [Afbeeldingsformaat wijzigen](/resize-image) — na het bijsnijden een exacte breedte en hoogte instellen.
- [Rond bijsnijden](/circle-crop) — ronde avatar met transparante hoeken; snijd hier eerst 1:1 bij om te kiezen wat in de cirkel komt.
- [Achtergrond verwijderen](/remove-background) — het onderwerp uitknippen in plaats van eromheen bij te snijden.
- [Afbeelding vervagen & pixelen](/pixelate-image) — een detail verbergen dat je niet kunt wegsnijden.
- [Instagram-raster](/instagram-grid) — een brede foto in tegels opdelen voor je profiel.
