---
title: HEIC omzetten naar JPG — wat je moet weten
updated: 2026-10-07
---

### Wat HEIC is en waarom je foto's in dit formaat staan

Sinds iOS 11 slaat de iPhone foto's standaard op als **HEIC** (High Efficiency Image Container). Hetzelfde beeld neemt ongeveer de helft van de ruimte van een JPG in, en het bestand kan dingen bevatten die JPG niet kan opslaan: 10-bits kleur, dieptekaarten van de portretmodus, de beelden van Live Photos en op recente iPhones HDR-gegevens.

Het probleem is compatibiliteit. Windows heeft een extra codec nodig om HEIC te openen, veel websites en uploadformulieren weigeren het, oudere Android-telefoons kunnen het niet tonen en bijna elk formulier dat om "een foto kleiner dan 200 KB" vraagt, verwacht een JPG. Dan moet je omzetten.

### Zo werkt het omzetten hier

1. Sleep een of meer `.heic`- of `.heif`-bestanden naar het vak hierboven — een hele reeks tegelijk kan ook.
2. Kies JPG (kleiner, werkt overal) of PNG (verliesvrij, groter).
3. Download elk bestand apart of alles tegelijk in één ZIP.

Het decoderen gebeurt **in je browser** met een WebAssembly-versie van libheif, dezelfde opensource-decoder die desktopprogramma's gebruiken. Je foto's worden nergens geüpload. Bij HEIC is dat extra belangrijk: iPhone-foto's bevatten meestal de GPS-locatie waar ze gemaakt zijn.

### Welke iPhone-foto's je kunt omzetten

| Foto | Lukt het? | Opmerking |
|---|---|---|
| Gewone iPhone-foto (iOS 11–17) | Ja | Meest voorkomend |
| HDR-foto vanaf iOS 18 | Ja | Wordt een JPG met standaard dynamisch bereik |
| Portretmodus | Ja | De dieptekaart vervalt, de onscherpte blijft |
| Live Photo | Ja | Je krijgt het stilstaande beeld; het korte filmpje zit niet in de HEIC |
| Burst | Ja | Elk beeld is een eigen bestand |
| ProRAW (`.dng`) | Nee | Dat is een ander formaat, geen HEIC |

### JPG of PNG?

Kies **JPG** voor bijna alles: delen, mailen, uploaden in formulieren, afdrukken. Een iPhone-foto van 12 MP is als JPG in hoge kwaliteit meestal 2 tot 4 MB. Kies **PNG** alleen als je de afbeelding nog verder gaat bewerken en geen enkel compressie-artefact wilt — reken op bestanden die drie tot vijf keer zo groot zijn.

Is het resultaat nog te zwaar voor een formulier, haal het dan door [Afbeelding comprimeren](/compress-image) of direct naar een vaste grootte zoals [100 KB](/compress-image-to-100kb).

### Veelvoorkomende problemen

- **"De foto staat gedraaid na het omzetten."** HEIC slaat de oriëntatie apart op; deze converter past die toe, dus de JPG staat rechtop. Liet een ander programma de foto op zijn kant zien, dan negeerde dat programma de oriëntatie.
- **"De kleuren lijken iets vlakker."** HDR-foto's vanaf iOS 18 moeten voor JPG worden teruggebracht naar het standaardbereik. Dat is normaal: de foto ziet er dan uit zoals op een scherm zonder HDR.
- **"Ik wil de locatie verwijderen voor ik deel."** Bij het omzetten wordt de afbeelding al opnieuw gecodeerd zonder de oorspronkelijke metadata. Controleer wat er over is met de [EXIF-viewer](/exif-viewer), of [verwijder metadata](/remove-metadata) uit elke willekeurige foto.

### Voorkomen dat de iPhone in HEIC opslaat

Op de iPhone: **Instellingen → Camera → Formaten → Meest compatibel**. Nieuwe foto's worden dan als JPG opgeslagen. Foto's die je al hebt gemaakt blijven HEIC — daarvoor is deze converter. Een alternatief: met **Instellingen → Foto's → Zet over naar Mac of pc → Automatisch** zet de iPhone foto's om naar JPG wanneer je ze via een kabel kopieert.
