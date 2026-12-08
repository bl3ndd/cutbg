---
title: PDF-bestanden samenvoegen — volgorde, paginaformaten en wat er verloren gaat
updated: 2026-11-13
---

### Zo werkt het

1. Selecteer alle PDF's die je wilt combineren **in één keer**: Shift- of Command/Ctrl-klik ze in de bestandskiezer, of sleep ze allemaal tegelijk op het vak.
2. De tool zet ze in een genummerde lijst (1., 2., 3.…) en voegt ze meteen in die volgorde samen.
3. Controleer de regel onder de downloadknop: daar staat hoeveel PDF's erin gingen en hoeveel pagina's eruit kwamen. Download `merged.pdf`.

Twee dingen die mensen verrassen:

- **Elke nieuwe selectie vervangt de oude.** Je kunt geen vierde bestand toevoegen aan drie die je al had gekozen. Kies alle vier opnieuw tegelijk. Staan je bestanden in verschillende mappen, kopieer ze dan eerst naar één map.
- **Bestanden die geen PDF zijn, worden stilletjes overgeslagen.** Sleep je drie PDF's en een JPG erin, dan krijg je de drie PDF's samengevoegd. Wil je afbeeldingen meenemen, maak er dan eerst een PDF van met [JPG naar PDF](/jpg-to-pdf) of [Afbeelding naar PDF](/image-to-pdf) en voeg daarna samen.

### De volgorde goed krijgen

De genummerde lijst *is* de volgorde van het samengevoegde bestand. Pagina 1 van bestand 1 komt eerst, dan heel bestand 1, dan bestand 2, enzovoort. De volgorde komt uit je bestandskiezer of van het slepen. In de lijst kun je de volgorde nog niet met slepen wijzigen.

Komt de lijst in de verkeerde volgorde uit:

- Hernoem de bestanden zodat ze sorteren zoals jij wilt: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Voorloopnullen zorgen dat `10` niet vóór `2` komt.
- Selecteer ze opnieuw uit een map die op naam is gesorteerd en controleer de lijst.
- Of voeg samen in stappen: voeg de eerste twee samen en selecteer dat resultaat daarna samen met het volgende bestand.

Kijk altijd even naar de genummerde lijst voordat je downloadt. Dat is de enige plek waar de volgorde te zien is.

### Gemengde paginaformaten

De tool past geen formaten aan. Elke pagina houdt zijn eigen formaat en oriëntatie, dus een A4-rapport, een US Letter-formulier en een liggende spreadsheetprint komen in één bestand terecht op hun oorspronkelijke formaat. PDF-lezers tonen ze ook zo. Controleer bij het printen de schaaloptie in je afdrukvenster, zodat de afwijkende pagina's op het papier passen.

Meestal is dat precies wat je wilt, want er wordt niets platgedrukt of afgesneden. Kwam één bestand zijwaarts uit de scanner, zet dat dan recht met [PDF draaien](/rotate-pdf) voordat je samenvoegt. Draaien geldt voor alle pagina's in een bestand, dus doe het zolang de zijwaartse pagina's nog in hun eigen bestand zitten.

### Wat er verloren gaat bij het samenvoegen

Het samengevoegde bestand is een nieuwe PDF, opgebouwd uit de pagina's van je bestanden. De pagina's komen er intact doorheen, maar wat bij elk document als geheel hoort, blijft achter:

| Onderdeel van de PDF | In `merged.pdf` |
|---|---|
| Tekst, afbeeldingen, scans | Ongewijzigd. Tekst blijft selecteerbaar, er wordt niets opnieuw gecomprimeerd |
| Paginaformaat en oriëntatie | Per pagina behouden |
| Links naar websites | Blijven werken |
| Links die naar een andere pagina springen | Werken niet meer |
| Bladwijzers (overzicht) | Niet meegenomen |
| Invulbare formuliervelden | Niet meer invulbaar. Wat er al was getypt, kan nog op de pagina staan |
| Paginalabels (i, ii, iii…) | Niet meegenomen. Pagina's worden geteld van 1 tot N |
| Titel, auteur en andere eigenschappen | Niet meegenomen |
| Digitale handtekeningen | Niet meegenomen, en een ondertekend bestand is niet meer "ondertekend" zodra het is samengevoegd |

Dus **vul formulieren in en onderteken documenten als laatste**, nadat het eindbestand is samengesteld. Moet je bladwijzers of een werkend formulier behouden bij het samenvoegen, gebruik dan Voorvertoning op een Mac of een desktop-PDF-editor die overzichten en formuliervelden kan samenvoegen.

### Bestanden met een wachtwoord

Elk bestand wordt gecontroleerd voordat het wordt samengevoegd. Is er één versleuteld, dan stopt het samenvoegen en noemt de foutmelding dat bestand. Zo weet je welk bestand je moet aanpassen, in plaats van een samengevoegd bestand met lege pagina's te krijgen. Bestanden die zonder wachtwoord opengaan maar bewerken blokkeren, tellen ook als versleuteld.

Om dat op te lossen open je het vergrendelde bestand in je PDF-lezer (met het wachtwoord als daarom wordt gevraagd), print je het naar een nieuwe PDF (**Bewaar als PDF** op een Mac, **Microsoft Print to PDF** op Windows) en voeg je die kopie samen. De geprinte kopie verliest zijn eigen links en formuliervelden, maar voor een afschrift of een gescande brief maakt dat niet uit.

### Limieten

De tool beperkt het aantal bestanden of pagina's niet. Alles draait in het geheugen van je browser, dus de echte grens is je apparaat. Een telefoon kan bij heel grote scans zonder geheugen komen te zitten. Loopt het vast, voeg dan in kleinere groepen samen en voeg daarna de resultaten samen, of maak de zwaarste bestanden eerst kleiner met [PDF comprimeren](/compress-pdf).

Pagina's worden gekopieerd zoals ze zijn, niet opnieuw gecomprimeerd, dus verwacht niet dat het samengevoegde bestand kleiner is dan de originelen bij elkaar.

### Samenvoegen op een Mac zonder website

Open de PDF's in Voorvertoning, kies in elk Weergave → Miniaturen en sleep miniaturen van de ene zijbalk naar de andere. Wil je een heel bestand toevoegen, sleep dan het pictogram vanuit de Finder naar de zijbalk. Voorvertoning bewaart de wijziging in het bestand waarop je hebt gesleept, dus dupliceer het eerst als je het origineel wilt houden.

### Na het samenvoegen

- Zet één doorlopende reeks nummers op het gecombineerde bestand: [Paginanummers toevoegen aan PDF](/add-page-numbers). Eerst samenvoegen, dan nummeren.
- Haal pagina's die je niet nodig hebt uit het gecombineerde bestand: [PDF-pagina's verwijderen](/delete-pdf-pages).
- Wil je maar een deel versturen? [PDF splitsen](/split-pdf).
