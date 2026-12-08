---
title: "JPG, PNG, WebP of AVIF: het juiste afbeeldingsformaat kiezen"
updated: 2026-10-07
---

### Welk formaat waarvoor

- **JPG** — foto's om overal te delen, af te drukken of te uploaden. Kleine bestanden, opent overal, geen transparantie.
- **PNG** — screenshots, logo's, afbeeldingen met tekst, alles met een transparante achtergrond. Verliesvrij, dus groot bij foto's.
- **WebP** — afbeeldingen voor websites. Flink kleiner dan JPG bij vergelijkbare kwaliteit en ondersteunt transparantie. Elke actuele browser toont het, maar sommige oudere programma's en uploadformulieren weigeren het nog.
- **AVIF** — nog kleiner, maar coderen wordt beperkt ondersteund en veel apps openen het nog niet.
- **GIF** — het oude formaat voor eenvoudige animaties, beperkt tot 256 kleuren.

| Formaat | Transparantie | Grootte bij foto's | Opent in | Geschikt voor |
|---|---|---|---|---|
| JPG | Nee | Klein | Alles | Foto's |
| PNG | Ja | Groot (verliesvrij) | Alles | Graphics, screenshots, logo's |
| WebP | Ja | Kleiner dan JPG | Moderne browsers, de meeste apps | Websites |
| AVIF | Ja | Kleinst | Moderne browsers, minder apps | Websites, waar ondersteund |
| GIF | Alleen aan/uit | Groot, 256 kleuren | Alles | Eenvoudige animatie |

### Wat deze converter kan maken

Je kunt omzetten naar JPG, PNG, WebP en AVIF. Het coderen doet je browser, dus de beschikbare opties hangen daarvan af:

- **JPG en PNG** werken in elke browser.
- **WebP** werkt in Chrome, Edge en Firefox. In sommige browsers, vooral Safari, is de optie grijs omdat de browser geen WebP kan schrijven.
- **AVIF** kunnen de meeste browsers wel tonen maar niet maken, dus de optie is meestal uitgeschakeld en als niet ondersteund gemarkeerd. De converter geeft je nooit een PNG die alleen is hernoemd naar `.avif` — kan de browser het echte formaat niet maken, dan meldt hij dat.

Als invoer werkt alles wat je browser kan openen: JPG, PNG, WebP, GIF, BMP, SVG, ICO en AVIF. Een geanimeerde GIF wordt omgezet vanaf het eerste frame. SVG wordt gerenderd op 2048 px aan de lange zijde. Gebruik voor iPhone-foto's in HEIC de aparte converter [HEIC naar JPG](/heic-to-jpg).

### Transparantie

JPG kent geen transparantie. Zet je een PNG-logo of een vrijstaande uitsnede om naar JPG, dan worden transparante delen **wit** (niet zwart, zoals bij sommige converters). PNG, WebP en AVIF behouden de transparantie zoals die is.

Heb je eerst een transparante achtergrond nodig, maak die dan met [Achtergrond verwijderen](/remove-background) en sla op als PNG of WebP.

### Kwaliteit en herhaald omzetten

JPG, WebP en AVIF zijn formaten met verlies; de converter slaat ze op met 92% kwaliteit, zodat foto's er schoon uitzien. Elke nieuwe opslag met verlies gooit weer iets weg, dus zet om vanaf het beste origineel, niet vanaf een kopie van een kopie.

JPG omzetten naar PNG brengt verloren kwaliteit niet terug — het bestand wordt alleen een paar keer groter. Doe het alleen als een programma of formulier echt PNG vereist. Andersom krimpt een als PNG opgeslagen foto meestal flink als JPG of WebP.

Er is hier geen kwaliteitsschuif. Moet het bestand onder een limiet blijven, zet dan eerst om en gebruik daarna [Afbeelding comprimeren](/compress-image).

### Meerdere bestanden tegelijk

Selecteer meerdere bestanden in één keer: ze worden allemaal naar hetzelfde formaat omgezet en als één ZIP gedownload. Bestanden met dezelfde naam krijgen een nummer in plaats van elkaar te overschrijven. Als je het doelformaat wijzigt, wordt de hele reeks opnieuw verwerkt.

### Beperkingen om te kennen

- Afbeeldingen boven ongeveer 16,7 megapixel worden tot dat formaat verkleind (de canvaslimiet van Safari op de iPhone, overal toegepast); je krijgt dan een melding.
- EXIF-gegevens — camera, datum, GPS — worden niet meegenomen. Om ze bewust te wissen zonder om te zetten, gebruik [Metadata verwijderen](/remove-metadata).
- Alles gebeurt in je browser; bestanden worden nooit geüpload.

Voor een vast paar zijn de directe pagina's sneller: [PNG naar JPG](/convert-image), [JPG naar PNG](/convert-image), [WebP naar JPG](/convert-image), [JPG naar WebP](/convert-image), [AVIF naar JPG](/convert-image).
