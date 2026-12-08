---
title: Scans, bonnetjes en foto's van documenten samenvoegen tot één PDF
updated: 2026-11-13
---

### Waar deze tool voor is

De gebruikelijke klus: je hebt een paar pagina's gefotografeerd of gescand, zoals een ondertekend formulier, bonnetjes voor een onkostendeclaratie of de pagina's van een identiteitsbewijs of certificaat, en iemand wil **één PDF**. Kies de JPG- of PNG-bestanden en elk bestand wordt een pagina in één PDF, die wordt gedownload als `images.pdf`.

### Stappen

1. Klik op **Kies afbeeldingen** en selecteer alle pagina's tegelijk (Ctrl/Cmd-klik of Shift-klik), of sleep ze in het vak.
2. Controleer de regel onder de knop: daar staat hoeveel afbeeldingen je hebt gekozen, één pagina per afbeelding.
3. Kies een paginaformaat (zie hieronder). De PDF wordt opnieuw gemaakt telkens als je het wijzigt.
4. Download, open de PDF en blader er doorheen voordat je hem verstuurt.

### De paginavolgorde goed krijgen

Pagina's verschijnen **in de volgorde waarin de browser de bestanden doorgeeft**. Er is geen scherm om de volgorde met slepen te wijzigen, dus regel de volgorde voordat je de bestanden kiest:

- **Geef de bestanden namen met voorloopnullen**, zoals `01.jpg`, `02.jpg` … `10.jpg`. Zonder de nullen kan `10.jpg` vóór `2.jpg` gesorteerd worden.
- **Selecteer ze in een map die op naam is gesorteerd**, en selecteer ze dan allemaal tegelijk.
- **Controleer het resultaat.** Staat er één pagina verkeerd, dan is het meestal sneller om de naam aan te passen en de bestanden opnieuw te kiezen dan de PDF achteraf te bewerken.
- **Een pagina vergeten?** Kies de hele set opnieuw. Een nieuwe selectie vervangt de oude, hij voegt niets toe.

Wil je deze PDF combineren met een andere PDF (bijvoorbeeld een begeleidende brief plus gescande bijlagen), maak dan eerst deze en voeg de twee daarna samen met [PDF samenvoegen](/merge-pdf).

### Paginaformaat: A4, Letter of "Zelfde als afbeelding"

| Optie | Pagina | Waar de afbeelding komt |
|---|---|---|
| **A4** (standaard) | 210 × 297 mm | Ingepast binnen marges van 0,5″ (12,7 mm), gecentreerd, beeldverhouding behouden |
| **US Letter** | 8,5 × 11 inch | Hetzelfde, op Letter-papier |
| **Zelfde als afbeelding** | Precies de vorm van de afbeelding | Vult de pagina van rand tot rand, geen marges |

Met A4 en Letter wordt de pagina **vanzelf liggend** als de afbeelding breder is dan hoog, zodat een zijwaarts bonnetje of een brede foto van een spreadsheet niet verkleind op een staande pagina belandt.

Gebruik **A4/Letter** als de PDF misschien geprint wordt of de ontvanger gewone pagina's verwacht. Elke pagina wordt even groot, hoe de foto's er ook uitzagen. Gebruik **Zelfde als afbeelding** voor netjes bijgesneden scans waarbij je geen witte randen wilt. De pagina wordt bemeten alsof de afbeelding op 96 DPI wordt getoond, dus een scan van 1240 × 1754 px wordt een pagina van 12,9 × 18,3 inch. Op een scherm is dat prima, en "aanpassen aan pagina" lost het op bij het printen.

### Kwaliteit en bestandsgrootte

JPG's worden **ongewijzigd in de PDF gezet**, byte voor byte, zonder opnieuw te comprimeren. Daar volgen twee dingen uit:

- **Pagina's zijn precies zo scherp als je foto's.** Er komt geen extra onscherpte of JPEG-artefacten bij.
- **De PDF weegt ongeveer evenveel als al je afbeeldingen samen.** Tien telefoonfoto's van 3 MB geven een PDF van ongeveer 30 MB. Dat is te groot voor veel uploadformulieren, en het zit boven de bijlagelimiet van 25 MB van een persoonlijk Gmail-account.

Voor een kleinere PDF maak je de foto's eerst kleiner met [Afbeelding comprimeren](/compress-image) (een foto van een document op 1600 px aan de lange zijde is meestal nog goed leesbaar), of je maakt de PDF en haalt hem daarna door [PDF comprimeren](/compress-pdf), die elke pagina opnieuw rendert op een lagere resolutie.

PNG-bestanden worden verliesvrij opnieuw ingepakt, dus ze kunnen groter of kleiner uitvallen dan de originele PNG, maar ze verliezen nooit kwaliteit.

### Zijwaarts genomen foto's

Telefoons slaan een foto vaak zijwaarts op in het bestand, met een vlag die viewers vertelt hem te draaien. De tool leest die vlag (EXIF-oriëntatie) bij JPG's en draait de pagina mee, nog steeds zonder opnieuw te coderen. Komt een pagina toch zijwaarts uit, dan is de foto zelf zijwaarts genomen. Draai de afbeelding met [Afbeelding draaien en spiegelen](/rotate-image) en maak de PDF opnieuw, of draai het eindbestand met [PDF draaien](/rotate-pdf).

### Tips voor gefotografeerde documenten

- **Snij bij tot het papier.** Een tafel, een hand of een schaduw rond de pagina verspilt ruimte en ziet er slordig uit op papier. Met [Afbeelding bijsnijden](/crop-image) kost dat een paar seconden per pagina.
- **Fotografeer recht van boven** bij gelijkmatig licht. De tool zet pagina's niet recht en corrigeert geen perspectief.
- **De tekst is niet doorzoekbaar.** Dit maakt een PDF met alleen afbeeldingen, zonder OCR. Moet de ontvanger er tekst uit kopiëren, dan heb je een aparte tool nodig.

### Niet alleen JPG?

De bestandskiezer toont JPG en PNG. Voor WebP, GIF, HEIC-foto's van een iPhone of een mix van formaten in één PDF gebruik je [Afbeelding naar PDF](/image-to-pdf). Die draait op dezelfde engine, maar accepteert elke afbeelding die je browser kan openen.
