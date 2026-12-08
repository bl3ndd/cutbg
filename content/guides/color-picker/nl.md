---
title: "Een kleur uit een afbeelding halen: HEX, RGB en waarom waarden verschillen"
updated: 2026-11-13
---

### Wat de kleurenkiezer precies doet

Sleep een foto, screenshot of logo erin en klik erop. De tool leest **één pixel** — de pixel onder je klik — en toont die als HEX (`#1e88e5`) en RGB (`rgb(30, 136, 229)`). **Kopiëren** zet de HEX-code op je klembord. Direct na het laden wordt de middelste pixel gekozen, zodat je meteen een waarde ziet.

Elke nieuwe kleur komt in een rij van maximaal acht recente stalen. Klik je op een staal, dan komen de HEX en RGB ervan terug, dus je kunt een knop, de rand ervan en de achtergrond van de pagina samplen en daarna teruggaan naar degene die je nodig hebt.

Wat hij niet doet, zodat je er niet naar gaat zoeken:

- **Geen gemiddelde.** Het is altijd één pixel, geen gemiddelde van 3×3 of 5×5.
- **Geen uitvoer in HSL, CMYK of Pantone** — alleen HEX en RGB.
- **Geen kleuren kiezen buiten de afbeelding.** Hij ziet alleen het bestand dat je erin hebt gesleept, niet de rest van je scherm.

Voor elk daarvan staat hieronder een omweg. Nog één detail: afbeeldingen boven ongeveer 16,7 megapixel (bijvoorbeeld een telefoonfoto van 48 MP) worden bij het laden verkleind, en een melding zegt dat ook. Bij die afbeeldingen is elke pixel waarop je klikt al een mengsel van een paar originele pixels.

### Eén pixel vs. een gemiddelde

Eén pixel is precies goed voor vlakke graphics: logo's, screenshots van interfaces, illustraties. Bij foto's kan het misleiden, omdat naburige pixels verschillen door sensorruis, textuur en JPEG-compressie. Twee klikken een paar pixels uit elkaar op een effen muur geven vaak HEX-codes die in elk kanaal een paar eenheden verschillen.

Wil je de typische kleur van een gebied in plaats van één pixel:

1. Klik op drie of vier plekken in het gebied en vergelijk de stalen; kies degene in het midden van het bereik.
2. Of verklein de afbeelding eerst met [Afbeeldingsformaat wijzigen](/resize-image) — verkleinen mengt naburige pixels, dus elke pixel van een kleine kopie is in feite een gemiddelde van een blok uit het origineel. Kies daarna uit de kleine kopie.

Blijf weg bij randen. Tekst en vormen zijn anti-aliased: pixels langs een rand zijn een mengsel van voorgrond en achtergrond, dus klik je op de rand van een letter, dan krijg je een tussentint die nergens in het ontwerp voorkomt.

### HEX, RGB en HSL

Alle drie beschrijven dezelfde sRGB-kleur; ze worden alleen anders geschreven.

| Formaat | Voorbeeld | Waar het wordt gebruikt |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, huisstijlgidsen, thema-instellingen |
| RGB | `rgb(30, 136, 229)` | CSS, kleurvensters in Office, schuifregelaars in ontwerptools |
| HSL | `hsl(208, 79%, 51%)` | CSS; handig om lichtere/donkerdere varianten te maken |

De kiezer geeft HEX en RGB. Voor HSL plak je de HEX in het kleurveld van Figma, Photoshop of de DevTools van je browser en schakel je daar het formaat om. HSL is die extra stap waard als je tinten van een huisstijlkleur nodig hebt: houd de tint en verzadiging gelijk en verander alleen de lichtheid.

### Waarom de gekozen kleur kan afwijken van wat je ziet

**Kleurprofielen.** De afbeelding wordt getekend op een canvas in de sRGB-kleurruimte, de standaard van de browser en de ruimte waarin CSS-HEX-codes leven. Heeft het bestand een ander profiel, dan zet de browser elke pixel om naar sRGB voordat de tool hem leest. iPhone-foto's zijn getagd als **Display P3**, en screenshots op een Mac hebben het profiel van het scherm waarop ze zijn gemaakt (Display P3 op recente MacBooks, of het eigen profiel van je externe monitor).

We hebben dit in Chrome getest: een PNG gevuld met de waarde `200, 60, 60` en getagd als Display P3 wordt gelezen als `#d92a34` (`217, 42, 52`), niet als `#c83c3c`. Dezelfde waarden in een bestand zonder tag worden gelezen als `#c83c3c`. Dat klopt: `#d92a34` is de sRGB-code voor hoe die P3-kleur er echt uitziet. Maar het betekent dat de HEX niet overeenkomt met de ruwe getallen in het bestand, of met wat een app die P3 begrijpt, zoals Photoshop, toont als hij in P3 werkt.

**Kleuren buiten sRGB worden afgekapt.** Display P3 bevat meer verzadigde rode en groene tinten dan sRGB kan beschrijven. In dezelfde test kwamen puur P3-rood en puur sRGB-rood allebei uit als `#ff0000`, terwijl de P3-versie op een P3-scherm zichtbaar intenser is. Ziet een felle kleur in een foto er sterker uit dan zijn staal, dan is dat de reden — geen enkele sRGB-HEX-code kan hem weergeven.

**Transparante pixels.** Een volledig transparante pixel wordt gelezen als `#000000`. Een halftransparante pixel geeft zijn eigen kleur zonder de achtergrond waarop hij zou liggen — een blauw met 50% transparantie wordt gelezen als dat blauw, niet als de lichtere mix die je op een witte pagina ziet. Kies uit het zichtbare, dekkende deel van een logo.

### Kleuren overnemen van een website, app of game

Maak een screenshot (Windows: **Win + Shift + S**; Mac: **Cmd + Shift + 4**; iPhone: zijknop + volume omhoog; de meeste Android-telefoons: aan/uit + volume omlaag) en sleep die hierin.

- Night Shift, Nachtlampje en True Tone kleuren wat je *ziet*, dus een staal kan er op het scherm afwijkend uitzien naast het origineel. Vergelijk kleuren met die functies uit.
- De donkere modus van een site is een heel andere set kleuren — maak een screenshot van het thema dat je echt wilt.
- Kies in games uit een vlak interface-element (een levensbalk, een menupaneel), niet uit de 3D-scène: belichting, mist en nabewerking veranderen de kleur van frame tot frame.
- Bij een website staat de echte waarde in de CSS. Klik met de rechtermuisknop op het element → **Inspecteren** en lees daar de `color` of `background-color` af — die is exact, terwijl een screenshot er een weergave van is.

### Kleuren kiezen buiten de afbeelding

Chrome en Edge op desktop (versie 95+) ondersteunen de **EyeDropper API**, waarmee een webpagina elke pixel op je scherm kan kiezen. Firefox, Safari en mobiele browsers ondersteunen hem niet, en deze tool gebruikt hem niet. Je kunt in plaats daarvan dit gebruiken:

- **DevTools in Chrome/Edge:** open een willekeurig kleurstaal in het paneel Styles en gebruik het pipetpictogram.
- **Windows:** **Color Picker** van PowerToys, standaardsneltoets **Win + Shift + C**. Hij kopieert standaard de HEX en bewaart een geschiedenis van 20 kleuren.
- **Mac:** **Digitale kleurenmeter** (Apps → Hulpprogramma's). Zet het venstermenu op sRGB zodat de waarden overeenkomen met CSS, en kopieer met **Shift + Cmd + C**.

### Contrast controleren voor toegankelijkheid

Kies je een tekstkleur en de achtergrond ervan, controleer het paar dan aan de hand van WCAG voordat je het gebruikt:

| Niveau | Normale tekst | Grote tekst (18 pt+, of 14 pt+ vet) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Pictogrammen, randen van invoervelden en andere interface-onderdelen hebben 3:1 nodig ten opzichte van wat ernaast staat. De drempels worden niet afgerond, dus 4,49:1 haalt AA niet. Kies hier beide kleuren, plak de twee HEX-codes in een contrastchecker, en is de verhouding te laag, maak de tekst dan donkerder door de HSL-lichtheid een paar punten te verlagen. Kies tekstkleuren uit het midden van de lijn van een letter, niet uit de rand, anders laat de anti-aliasing het contrast lager lijken dan het is.

### Verwante tools

- Knip het onderwerp uit en sample het zonder achtergrond: [Achtergrond van afbeelding verwijderen](/remove-background).
- Isoleer een klein detail zodat je er makkelijker op kunt klikken: [Afbeelding bijsnijden](/crop-image).
- Gebruik een gekozen kleur als achtergrond van het Apple touch icon in de [Favicon-generator](/favicon-generator).
