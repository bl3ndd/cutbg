---
title: PDF splitsen in losse pagina's of paginabereiken
updated: 2026-10-07
---

### Twee manieren om te splitsen

Zodra je een PDF in het vak hierboven sleept, toont de tool het aantal pagina's en biedt hij twee modi:

- **Elke pagina apart** — elke pagina wordt een eigen PDF van één pagina. Je krijgt ze allemaal in één ZIP, genoemd naar het origineel: `rapport-page-1.pdf`, `rapport-page-2.pdf`, enzovoort.
- **Pagina's extraheren** — je typt welke pagina's je wilt, en die worden gekopieerd naar **één nieuwe PDF**.

Alles gebeurt in je browser. Het bestand wordt op je apparaat gelezen en nooit geüpload — prettig als de PDF een contract, bankafschrift of medisch verslag is.

### Een paginabereik invullen

Het veld accepteert paginanummers en bereiken, gescheiden door komma's. Spaties maken niet uit.

| Je typt | Je krijgt |
|---|---|
| `3` | Alleen pagina 3 |
| `1-5` | Pagina 1 tot en met 5 |
| `1-3,7` | Pagina 1, 2, 3 en 7 |
| `2,4,6,8` | Alleen die vier pagina's |
| `10-12, 15-20` | Twee blokken in één bestand |

Een paar regels die een tweede poging besparen:

- Pagina's tellen vanaf **1**, zoals in het paginavak van je PDF-lezer — niet volgens het nummer dat onderaan in het document staat, dat later kan beginnen (voorblad, inhoudsopgave).
- Pagina's komen altijd **in hun oorspronkelijke volgorde** terug. `5,1` geeft eerst pagina 1, dan pagina 5. Een pagina twee keer noemen dupliceert haar niet.
- Een nummer voorbij de laatste pagina geeft een duidelijke foutmelding met het geldige bereik in plaats van een kapot bestand.

### Welke modus waarvoor

- **Alleen het nodige deel versturen.** Pak `4-6` uit een contract van 40 pagina's en voeg een klein bestand bij in plaats van het hele document.
- **Formulieren die één document per bestand willen.** Aanvragen vragen vaak om een ID-bewijs, diploma en loonstrook als aparte uploads. Is alles in één PDF gescand, kies dan *Elke pagina apart* en pak de bestanden uit de ZIP.
- **Een deel van een document printen.** Een uitgepakt bereik is een bestand dat je naar de copyshop of een collega stuurt zonder uit te leggen "print alleen 12 t/m 18".
- **Onder een e-maillimiet blijven.** Splits in twee bereiken (`1-50` en `51-100`) en verstuur ze los. Zijn de pagina's zware scans, dan is [PDF comprimeren](/compress-pdf) misschien al genoeg.

### Wat er bewaard blijft

Pagina's worden ongewijzigd gekopieerd: tekst blijft selecteerbaar, afbeeldingen houden hun resolutie, paginaformaat en -richting veranderen niet. Links naar andere pagina's, bladwijzers en formuliervelden die van de rest van het document afhangen, kunnen verdwijnen, omdat de pagina's waar ze naar wijzen niet meer in het bestand zitten.

### PDF's met een wachtwoord

Is de PDF versleuteld, dan meldt de tool dat meteen in plaats van lege pagina's te maken. Open het bestand met het wachtwoord in je PDF-lezer, kies **Afdrukken → Opslaan als PDF** (of "Microsoft Print to PDF" op Windows) om een onbeveiligde kopie te maken en splits die kopie.

### Op je telefoon

De tool werkt in mobiele browsers. Op de iPhone komt de ZIP met losse pagina's in de Bestanden-app (Downloads) — tik erop om hem uit te pakken. Op Android gaat hij naar Downloads, en de meeste bestandsbeheerders openen ZIP's direct. Voor een of twee pagina's is *Pagina's extraheren* op je telefoon handiger, want dan krijg je één PDF in plaats van een ZIP.

### Andere PDF-tools

- Pagina's weer samenvoegen of bestanden combineren: [PDF samenvoegen](/merge-pdf).
- Een paar pagina's weghalen en de rest in één bestand houden: [PDF-pagina's verwijderen](/delete-pdf-pages).
- Scheve scans rechtzetten vóór het splitsen: [PDF draaien](/rotate-pdf).
- Pagina's als afbeelding nodig? [PDF naar JPG](/pdf-to-jpg).
