---
title: PDF naar JPG, met de resolutie achter elke kwaliteitsinstelling
updated: 2026-11-13
---

### Wat je krijgt

Elke pagina van de PDF wordt gerenderd als afbeelding, JPG of PNG. Eén pagina wordt gedownload als losse afbeelding. Twee of meer krijg je terug als `pages.zip`, met bestanden die naar je PDF zijn vernoemd: `report-page-1.jpg`, `report-page-2.jpg`, enzovoort. Het resultaatpaneel toont een voorbeeld van de eerste zes pagina's, zodat je kunt controleren voordat je downloadt.

Hiermee worden **hele pagina's** afbeeldingen, met tekst, plaatjes en al. De foto's die in een PDF zitten, worden er niet op hun oorspronkelijke resolutie uitgehaald.

### Wat "Standaard", "Hoog" en "Maximaal" betekenen

PDF-pagina's worden gemeten in punten, 72 per inch. De kwaliteitsinstelling vermenigvuldigt dat, dus elk niveau staat voor een vaste DPI:

| Instelling | DPI | US Letter-pagina | A4-pagina |
|---|---|---|---|
| Standaard | 72 | 612 × 792 px | 595 × 841 px |
| **Hoog** (standaardinstelling) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Maximaal | 216 | 1836 × 2376 px | 1785 × 2525 px |

Welke kies je:

- **Standaard (72 DPI):** miniaturen, een voorbeeld in een chat of op een dia, of even snel een pagina bekijken op een telefoon. Kleine tekst wordt wazig.
- **Hoog (144 DPI):** de keuze voor elke dag. Lopende tekst is schoon leesbaar op volledig scherm, en het is goed voor uploadformulieren die "een foto van het document" willen en om een pagina in een presentatie te plakken.
- **Maximaal (216 DPI):** inzoomen op kleine lettertjes, tabellen en tekeningen, een deel van een pagina uitsnijden, of thuis printen op een redelijk formaat.

Er is geen optie voor 300 DPI. Voor professioneel drukwerk stuur je de PDF zelf. Die print scherper dan welke afbeelding ervan ook.

Verander je het formaat of de kwaliteit, dan wordt het hele document meteen opnieuw gerenderd.

### JPG of PNG?

JPG's worden opgeslagen met kwaliteit 92, een hoge instelling waarbij compressie-artefacten moeilijk te zien zijn. PNG is verliesvrij. Geen van beide houdt transparantie: allebei krijgen ze de witte pagina-achtergrond die een PDF-lezer toont.

We hebben beide formaten gemeten op twee soorten pagina's, in Chromium met dezelfde rendercode als deze pagina. De ene was een volle pagina getypte tekst, de andere een kantoorscan op 300 DPI, beide US Letter:

| Instelling | Tekstpagina: JPG | Tekstpagina: PNG | Gescande pagina: JPG | Gescande pagina: PNG |
|---|---|---|---|---|
| Standaard | 196 KB | 209 KB | 163 KB | 835 KB |
| Hoog | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Maximaal | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

Wat je hieruit haalt:

- Voor **scans en fotopagina's** is JPG 4 tot 6 keer kleiner zonder zichtbaar verlies. Gebruik JPG.
- Voor **tekst, grafieken en screenshots van dia's** liggen de groottes dicht bij elkaar, en PNG houdt de randen van letters perfect scherp. Kies PNG als je de afbeelding gaat bewerken of erop inzoomt. [PDF naar PNG](/pdf-to-png) is dezelfde converter met PNG als uitvoer.
- De meeste uploadformulieren die om "alleen JPG" vragen, accepteren een JPG op Hoog. Geldt er een maximale bestandsgrootte, vergelijk dan met de tabel hierboven. Een JPG op Hoog van één pagina van een gewoon document blijft meestal ruim onder 1 MB.

### Alleen sommige pagina's omzetten

De tool zet altijd elke pagina om. Wil je één pagina uit een lang document, knip die dan eerst los met [PDF splitsen](/split-pdf) (gebruik *Pagina's extraheren* en typ het paginanummer) en zet dat kleine bestand om. Dat is ook sneller, want een document van 200 pagina's op Maximaal kan in een browser even duren, vooral op een telefoon.

### Een schoon resultaat krijgen

- **Wazige tekst in de afbeelding?** Schakel over naar Maximaal, of controleer of de PDF om te beginnen een scan met lage resolutie was. Renderen kan geen detail toevoegen dat er niet is.
- **Afbeelding ligt op zijn kant?** De pagina heeft dezelfde rotatie als in je PDF-lezer. Zet de PDF eerst recht met [PDF draaien](/rotate-pdf), of draai de afbeelding achteraf met [Afbeelding draaien en spiegelen](/rotate-image).
- **"Pagina N kon niet worden weergegeven."** Browsers begrenzen de afbeeldingsgrootte (ongeveer 16,7 megapixel op iPhone). Te grote pagina's, zoals posters, kaarten en CAD-tekeningen, worden automatisch verkleind zodat ze passen. Mislukt er toch een, dan had het apparaat te weinig geheugen. Probeer een lagere instelling of een computer.
- **PDF met wachtwoord?** Die kan hier niet worden geopend. Open hem met het wachtwoord in je PDF-lezer, bewaar een ontgrendelde kopie met Afdrukken → Opslaan als PDF en zet die om.
- **Ontbrekende lettertypen of rare tekens?** De renderer heeft standaardlettertypen en Aziatische tekentabellen aan boord, dus documenten in het Chinees, Japans of Koreaans worden goed weergegeven, ook als de lettertypen niet zijn ingesloten.

### Op een telefoon

Op een iPhone komen downloads in Bestanden → Downloads. Tik daar op een ZIP om hem uit te pakken en deel de afbeeldingen naar Foto's als je ze in je bibliotheek wilt. Op Android gaat alles naar Downloads.

### De andere kant op

De afbeeldingen aangepast en weer een PDF nodig? [JPG naar PDF](/jpg-to-pdf) zet ze weer samen, één afbeelding per pagina. Wil je een PDF vol scans kleiner maken zonder hem om te zetten, gebruik dan [PDF comprimeren](/compress-pdf).
