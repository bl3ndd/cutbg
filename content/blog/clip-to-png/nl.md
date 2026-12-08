---
title: Hoe zet je een CLIP-bestand om naar PNG (Clip Studio Paint)
description: >-
  Een .clip-bestand is een Clip Studio Paint-project, geen afbeelding. Dit is
  hoe je het als PNG exporteert, plus gratis browsertools om het resultaat te
  vergroten of verkleinen.
date: '2026-09-07'
keyword: clip to png
tool: convert-image
---

Als iemand je een `.clip`-bestand heeft gestuurd — of je bent er zelf een tegengekomen in je kunstmap — dan heb je waarschijnlijk al ontdekt dat niets het opent. Je fotokijker weigert het, Photoshop weigert het, en de meeste "converteer alles"-websites falen stilzwijgend of geven je een beschadigd bestand terug. Dat is geen bug. Een `.clip`-bestand is helemaal geen afbeelding, en als je dat begrijpt, wordt de oplossing duidelijk.

## Wat een .clip-bestand eigenlijk is

`.clip` is het projectformaat voor **Clip Studio Paint** (voorheen Manga Studio). Net als een `.psd`- of `.ai`-bestand is het een container die alles over je werkdocument opslaat: elke laag, laagmap, masker, vectorlijn, tekstobject, framegrens, toon, liniaal en canvasinstelling. Het is een propriëtair formaat dat eigendom is van Celsys, en de specificatie is niet openbaar.

Dat betekent dat er geen eerlijke manier voor een browsergebaseerde converter is om het te lezen. Een afbeeldingenconverter kan PNG, JPG, WebP, GIF, BMP en vergelijkbare formaten lezen omdat dit open, gedocumenteerde afbeeldingsformaten zijn. Een `.clip`-bestand moet *gerenderd* worden — de lagen afgevlakt, mengmodi toegepast, vectoren gerasteriseerd — en alleen Clip Studio Paint weet hoe dat correct moet.

Dus de echte vraag is niet "welke converter handelt .clip af" — het is "hoe exporteer ik een PNG uit Clip Studio Paint."

## Een .clip-bestand naar PNG exporteren in Clip Studio Paint

Als je de app hebt (desktop of tablet):

1. Open het `.clip`-bestand in Clip Studio Paint.
2. Ga naar **Bestand → Exporteren (Enkele laag) → .png (PNG)**.
3. Kies een map en bestandsnaam, klik vervolgens op **Opslaan**.
4. Stel in het exportinstellingendialoogvenster **Uitvoerafbeelding** in om de lagen op te nemen die je wilt. Laat *Concept*-lagen uitgeschakeld. Als je een transparante achtergrond wilt, vink je de papier-/achtergrondlaag in het Lagen-palet *voordat* je exporteert uit.
5. Onder **Uitdrukkingskleur** kies je **RGB-kleur** voor alles dat online gaat.
6. Bevestig de grootte. Stel **Uitvoergrootte** in op 100% voor een export met volledige resolutie, of geef een breedte op als je iets kleiner nodig hebt.

Dat is het — je hebt nu een normale PNG die elke app op aarde kan openen.

### Als je Clip Studio Paint niet hebt

Je hebt drie realistische opties:

- **Installeer de gratis proefversie.** Deze exporteert normaal gedurende de proefperiode, wat voldoende is om een handvol bestanden te converteren.
- **Gebruik Clip Studio Paint Debut** als het bij een tekenpad hoorde (veel Wacom- en XP-Pen-pads bevatten een licentie).
- **Vraag de persoon die het heeft verzonden** om een PNG- of JPG-export. Dit is meestal het snelste pad, en het betekent ook dat zij kiezen welke lagen zichtbaar zijn — wat van belang is als het bestand schetsen of referentielagen bevat die zij liever niet delen.

Een belangrijk opmerking: bestanden met de naam `.clip` zijn soms helemaal geen Clip Studio-bestanden. Als het bestand slechts enkele kilobytes groot is, kan het een uitsnij-/tekstbestand van een ander programma zijn. Controleer de grootte en waar het vandaan komt voordat je aanneemt dat het een Clip Studio-bestand is.

## Wat te doen met de PNG als je die hebt

Clip Studio-exports zijn meestal enorm — een illustratie of mangapagina met volledige resolutie kan gemakkelijk 20–40 MB als PNG zijn, wat veel te groot is om te e-mailen of te posten. Als je die PNG eenmaal hebt, kan al het andere in je browser zonder uploads:

- **Wijzig het formaat.** PNG is geweldig voor lijntekeningen en transparantie, maar als je werk een volledige kleurillustratie is zonder transparante gebieden, zal JPG of WebP dramatisch kleiner zijn. [Converteer de afbeelding](/convert-image) naar wat past.
- **Verklein het bestand.** Voer het uit via [comprimeren](/compress-image) om een export van 30 MB terug te brengen tot iets wat een website of e-mailclient accepteert, zonder de kunstwerk zichtbaar te beschadigen.
- **Wijzig de grootte voor een platform.** Afbeeldingen met printresolutie (350 dpi in Clip Studio is gebruikelijk) zijn wild overmaatse voor sociale media. [Wijzig het formaat](/resize-image) naar de pixelafmetingen die je echt nodig hebt.
- **Trim het canvas.** Als je de hele pagina hebt geëxporteerd maar slechts één paneel wilt, [snijd](/crop-image) het uit.
- **Verwijder metagegevens.** Exports kunnen software- en tijdstempellabels bevatten. [Verwijder metagegevens](/remove-metadata) voordat je post als je die details liever niet deelt.

Al deze uitvoeringsprocessen vinden volledig in je browser op cutbg plaats. Je kunstwerk wordt nooit naar een server geüpload, er is geen account om aan te maken, en niets wordt opgeslagen — wat belangrijk is als het bestand onuitgegeven werk is.

## Korte samenvatting

Er is geen legitieme `.clip` naar PNG-converter, online of offline, behalve Clip Studio Paint zelf, omdat `.clip` een gesloten projectformaat is in plaats van een afbeelding. Exporteer de PNG uit de app (**Bestand → Exporteren (Enkele laag) → .png**), gebruik vervolgens gratis in-browserhulpprogramma's om het resultaat om te zetten, te vergroten, toe te snijden of te comprimeren naar wat je eindbestemming nodig heeft.
