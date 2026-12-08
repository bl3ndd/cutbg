---
title: Zo werkt deze PDF-compressor, en wanneer hij niet helpt
updated: 2026-11-13
---

### Wat er echt met je bestand gebeurt

De meeste PDF-compressors proberen de afbeeldingen in een PDF kleiner te maken en laten de rest met rust. Deze werkt anders, en dat is handig om te weten voordat je het resultaat naar iemand stuurt:

1. Elke pagina wordt getekend ("gerenderd") als afbeelding, met een resolutie die afhangt van het niveau dat je kiest.
2. Die afbeelding wordt opgeslagen als JPEG.
3. Er wordt een nieuwe PDF gebouwd met één JPEG per pagina, op exact hetzelfde paginaformaat als het origineel.

De uitvoer is dus een PDF van **pagina-afbeeldingen**. Bij een gescand document verlies je daar niets mee, want de pagina's waren al afbeeldingen. Bij een document dat in Word is getypt of uit Google Docs is geëxporteerd, verandert het wat het bestand is: de tekst wordt pixels.

### De vier niveaus in cijfers

PDF-pagina's worden gemeten in punten (72 per inch), dus een renderschaal komt direct overeen met DPI.

| Niveau | Renderresolutie | JPEG-kwaliteit | Geschikt voor |
|---|---|---|---|
| Minder (betere kwaliteit) | 144 DPI | 82 | Scans die je misschien opnieuw print, kleine letters, tekeningen |
| **Aanbevolen** (standaard) | 108 DPI | 65 | Lezen op een scherm, e-mail, uploadportalen |
| Meer | 86 DPI | 50 | Onder een strenge groottelimiet blijven |
| Extreem | 72 DPI | 40 | Laatste redmiddel. Kleine tekst wordt moeilijk leesbaar |

Verander je het niveau, dan wordt het bestand meteen opnieuw gecomprimeerd. Je kunt dus alle niveaus proberen en het kleinste houden dat nog goed leesbaar is. Zoom in tot 100% en bekijk de kleinste tekst op de pagina, zoals voetnoten, stempels en cijfers in tabellen. Daar gaan lage niveaus het eerst mis.

### Welke groottes je kunt verwachten

We hebben het gemeten met een testbestand dat lijkt op een typische kantoorscan: 5 US Letter-pagina's, gescand op 300 DPI op gebroken wit papier, opgeslagen als JPEG, **10,0 MB** in totaal. We hebben het door dezelfde code gehaald die deze pagina gebruikt, in Chromium:

| Niveau | Resultaat | Bespaard |
|---|---|---|
| Minder | 1,81 MB | −82% |
| Aanbevolen | 0,87 MB | −91% |
| Meer | 0,53 MB | −95% |
| Extreem | 0,29 MB | −97% |

Het resultaat komt dus uit op zo'n 60 tot 380 KB per pagina, afhankelijk van het niveau. Pagina's met foto's of veel korrel komen aan de bovenkant van elk bereik uit, schone zwart-op-witpagina's aan de onderkant. Jouw cijfers zullen anders zijn, maar scans worden meestal een paar keer zo klein.

Dezelfde test met een PDF van 5 pagina's **alleen tekst** (6 KB) gaf het omgekeerde resultaat. De uitvoer was 0,46 tot 2,1 MB, honderd keer *groter*, omdat een afbeelding van een pagina veel meer weegt dan de paar tekens die hem beschrijven.

### "Deze PDF is al compact"

Komt het gecomprimeerde bestand even groot of groter uit dan het origineel, dan krijg je deze melding in plaats van een download. Dat betekent bijna altijd dat de PDF uit tekst bestaat of al goed gecomprimeerd was. Wat niet helpt:

- **Een sterker niveau.** Als Extreem het origineel niet kleiner kreeg, lukt het hier met niets.
- **Twee keer comprimeren.** Een tweede ronde rendert een afbeelding van een afbeelding. Je verliest kwaliteit en wint weinig.

Wat wel werkt voor een PDF met veel tekst die nog te groot is:

- **Exporteer hem opnieuw vanuit de app waarmee hij is gemaakt.** Word, Pages en Google Docs exporteren allemaal naar PDF. Een grote tekst-PDF bevat meestal enorme foto's, dus maak die eerst kleiner met [Afbeelding comprimeren](/compress-image) en exporteer opnieuw.
- **Op een Mac het filter van Voorvertoning:** Archief → Exporteer → Quartz-filter → *Verklein bestandsgrootte*. Apple waarschuwt dat het resultaat een lagere kwaliteit kan hebben dan het origineel, dus controleer de afbeeldingen.
- **Splits hem.** Gaat het om een limiet voor bijlagen (een persoonlijk Gmail-account staat 25 MB toe), dan is het vaak makkelijker om twee helften te sturen die je maakt met [PDF splitsen](/split-pdf).

### Wat je verliest in het gecomprimeerde bestand

Bij de download staat hier een waarschuwing over, en dit is de volledige lijst:

- **Tekst kan niet meer geselecteerd, doorzocht of gekopieerd worden.** Ctrl+F vindt niets, en schermlezers hebben niets om voor te lezen.
- **Links werken niet meer**, zowel weblinks als "ga naar pagina"-links in de inhoudsopgave.
- **Formuliervelden worden platgeslagen.** Wat erin was getypt blijft zichtbaar, maar je kunt het niet meer bewerken.
- **Bladwijzers, bijlagen en documentgegevens** (titel, auteur) worden niet meegenomen, omdat het nieuwe bestand vanaf nul wordt opgebouwd.
- **Digitale handtekeningen verdwijnen.** Een certificaathandtekening overleeft een opnieuw opgebouwd bestand niet, dus comprimeer nooit een PDF waarvan de handtekening geldig moet blijven.

Wat blijft: het aantal en de volgorde van de pagina's, het formaat en de oriëntatie van elke pagina, en hoe alles *eruitziet*, inclusief markeringen en opmerkingen die zichtbaar op de pagina stonden.

### Wanneer je deze tool niet moet gebruiken

- **Cv's voor online sollicitaties.** Sollicitatiesystemen (ATS) lezen de tekstlaag, en een cv dat een afbeelding is geworden heeft die niet.
- **Contracten en handleidingen waarin mensen moeten zoeken**, of formulieren die iemand nog moet invullen.
- **Alles voor professioneel drukwerk.** 108 DPI is prima op een scherm en zacht op papier. Moet het toch, gebruik dan *Minder* (144 DPI).

Voor scans, documenten gefotografeerd met een telefoon, brochures vol afbeeldingen en fotoalbums die een PDF zijn geworden, is het precies de juiste tool.

### Foutmeldingen die je kunt tegenkomen

- **PDF met wachtwoord.** De tool kan geen versleutelde bestanden openen. Open het bestand met het wachtwoord in je PDF-lezer, gebruik Afdrukken → Opslaan als PDF om een ontgrendelde kopie te maken en comprimeer die.
- **"Pagina N kon niet worden weergegeven."** Browsers begrenzen hoe groot een canvas mag worden (ongeveer 16,7 megapixel op iPhone). Heel grote pagina's, zoals posters en technische tekeningen, worden op een lagere resolutie gerenderd zodat ze passen, en op een telefoon met weinig geheugen kan een pagina alsnog mislukken. Probeer het dan op een computer.

Het bestand wordt gedownload als `compressed.pdf`. Al het werk gebeurt in je browsertabblad, dus er wordt niets geüpload.

### Verwante tools

- Maak foto's kleiner *voordat* je ze in een PDF zet: [Afbeelding comprimeren](/compress-image)
- Maak een PDF van foto's of scans: [JPG naar PDF](/jpg-to-pdf)
- Haal eerst pagina's weg die je niet nodig hebt: [PDF-pagina's verwijderen](/delete-pdf-pages)
