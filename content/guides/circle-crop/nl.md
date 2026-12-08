---
title: "Rond bijsnijden: ronde PNG's, transparantie en avatarformaten"
updated: 2026-11-13
---

### Wat de tool maakt

Sleep een afbeelding erin en je krijgt een **ronde PNG met transparante hoeken**. Er zijn geen instellingen: de tool neemt het grootste vierkant uit het midden van de afbeelding, snijdt daar een cirkel uit met een gladde (anti-aliased) rand en maakt alles buiten de cirkel volledig transparant.

- **Grootte:** de diameter is gelijk aan de korte zijde van je afbeelding. Een telefoonfoto van 4032 × 3024 wordt 3024 × 3024; een screenshot van 1080 × 1920 wordt 1080 × 1080. Er wordt niets vergroot of verkleind.
- **Formaat:** altijd PNG, wat je ook uploadt (JPG, PNG, WebP, HEIC…), omdat alleen PNG de transparante hoeken bewaart.
- **Naam:** de oorspronkelijke naam plus `-circle`, bijvoorbeeld `me-circle.png`.
- **Heel grote afbeeldingen** (boven ongeveer 16,7 megapixel) worden eerst verkleind, omdat browsers geen grotere canvassen kunnen tekenen. Een melding laat je weten wanneer dat gebeurt.

### Als het onderwerp niet in het midden staat

De cirkel is altijd gecentreerd, dus een gezicht aan de rand van een groepsfoto wordt afgesneden. Dat los je op in twee stappen:

1. Open de foto in [Afbeelding bijsnijden](/crop-image), kies **1:1** en sleep het vierkant zo dat het gezicht in het midden staat met ruimte eromheen.
2. Sleep dat vierkant hierheen. Omdat het al vierkant is, raakt de cirkel alle vier de zijden van je selectie — wat je hebt ingekaderd, krijg je ook.

Alles in de hoeken van het vierkant verdwijnt. Houd bij een foto van hoofd en schouders de bovenkant van het haar en de kin ruim binnen het kader.

### Heb je eigenlijk wel een rond bestand nodig?

Voor sociale profielen meestal niet. De meeste platforms willen een **vierkante** upload en passen bij het tonen hun eigen masker toe (een cirkel, of in sommige apps een vierkant met afgeronde hoeken). Upload je daar een transparante ronde PNG, dan win je niets en kun je het achtergrondprobleem krijgen dat verderop wordt beschreven.

Een ronde PNG is de juiste keuze als *jij* de opmaak bepaalt en niets hem voor je maskeert: e-mailhandtekeningen, dia's, documenten, "ons team"-pagina's, stickers en badges.

### Officiële eisen voor avatars (gecontroleerd in november 2026)

Uit de eigen helppagina's van elk platform. Waar een platform geen pixelformaat publiceert, gaan we er geen gokken.

| Platform | Eis voor de grootte | Bestandslimiet | Formaten |
|---|---|---|---|
| LinkedIn (profielfoto) | 400 × 400 tot 7680 × 4320 px | 8 MB | PNG, JPG (geen GIF) |
| LinkedIn (logo van bedrijfspagina) | 400 × 400 aanbevolen, minimaal 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 aanbevolen | 2 MB | JPEG, GIF, PNG |
| YouTube | wordt getoond op 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (geen geanimeerde GIF) |
| Facebook-pagina | upload 320 × 320; getoond op 176 × 176 (desktop), 196 × 196 (telefoons) | — | — |
| Slack | minimaal 512 × 512, maximaal 1024 × 1024 | — | — |
| GitHub | ongeveer 500 × 500 aanbevolen, onder 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Twee praktische punten uit deze tabel. Slack vraagt minstens 512 × 512, dus een ronde avatar uit een afbeelding van 400 px is daar te klein. En de limiet van 1 MB bij GitHub is makkelijk te overschrijden met een ronde PNG op volle grootte: een cirkel op volledige resolutie uit een telefoonfoto, opgeslagen als PNG, is vrijwel zeker groter dan 1 MB, dus verklein hem eerst met [Afbeeldingsformaat wijzigen](/resize-image).

### Waarom een transparante avatar een witte of zwarte achtergrond toont

Je hebt een perfecte ronde PNG gemaakt, hem geüpload, en nu staat er een wit of zwart vierkant achter de cirkel. De gebruikelijke oorzaken:

- **Het platform heeft hem omgezet naar JPEG.** Diensten slaan geüploade avatars vaak opnieuw op om ruimte te besparen, en JPEG kan geen transparantie opslaan. De transparante hoeken moeten met *iets* worden gevuld, en het resultaat hangt af van de software: sommige vullen wit, andere zwart. We hebben de eigen JPEG-encoder van een browser getest: transparante hoeken werden zwart (`#040000`).
- **Het platform toont zijn eigen achtergrond.** Is het avatarkader een vierkant met afgeronde hoeken of tekent de app je foto op een gekleurde tegel, dan laten de transparante hoeken die kleur door.
- **De viewer, niet het bestand.** Sommige galerijen, chatvoorbeelden en bestandsbeheerders tekenen transparante delen op zwart, grijs of wit. Het bestand is nog steeds transparant; zet het op een pagina of open het in de browser om dat te controleren.

De oplossing is in elk geval dezelfde: geef de hoeken een echte kleur. Haal de foto door [Achtergrond van afbeelding verwijderen](/remove-background), kies daar een effen achtergrondkleur en upload dat vierkant direct of snijd het daarna rond bij. Dan is er voor een platform niets meer om te vullen.

### PNG of JPG voor een ronde avatar?

| | PNG (wat deze tool maakt) | JPG |
|---|---|---|
| Transparante hoeken | Behouden | Onmogelijk — hoeken gevuld met een effen kleur |
| Bestandsgrootte bij een foto | Groot | Een paar keer kleiner |
| Het meest geschikt voor | Handtekeningen, dia's, webpagina's met een gekleurde achtergrond | Platforms die toch al tot een cirkel maskeren |

Heb je een JPG nodig — voor een strenge uploadlimiet bijvoorbeeld — zet hem dan om met [PNG naar JPG](/convert-image): de hoeken worden wit, wat op witte pagina's onzichtbaar is, maar op donkere of gekleurde achtergronden als wit vierkant opvalt. Op een donkere site kies je beter PNG.

### Een scherp resultaat krijgen

Avatars worden klein getoond, maar schermen met een hoge pixeldichtheid tonen ze op twee tot drie keer hun nominale pixelgrootte. Begin met minstens 400–500 px echt detail rond het gezicht. Omdat deze tool nooit vergroot, blijft een wazige kleine bron klein — de uitvoer kan niet scherper zijn dan het midden van je origineel.

Voor vierkante profielfoto's op maat voor sociale platforms gebruik je de [preset voor profielfoto's](/resize-image) (400 × 400) in plaats van een cirkel; voor kleine, min of meer ronde pictogrammen kijk je bij [Discord-emoji](/resize-image) (128 × 128) of de [Favicon-generator](/favicon-generator).
