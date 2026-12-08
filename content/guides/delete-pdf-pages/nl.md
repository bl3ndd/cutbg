---
title: Pagina's uit een PDF verwijderen zonder Acrobat
updated: 2026-11-13
---

### Zo werkt het

1. Sleep een PDF in het vak hierboven. Je ziet hoeveel pagina's hij heeft.
2. Typ bij **Pagina's verwijderen** de pagina's die weg moeten, bijvoorbeeld `2,5-7`.
3. Klik op **Pagina's verwijderen**. De tool bouwt een nieuwe PDF van alle pagina's die je niet hebt genoemd en laat zien hoeveel er over zijn.
4. Download `edited.pdf`. Je origineel blijft onaangeroerd.

Paginanummers tellen vanaf 1, zoals het paginavak van je PDF-lezer telt. Dat is niet altijd het nummer dat in de voettekst staat.

### De pagina's intypen die weg moeten

| Doel | Typ (in een bestand van 20 pagina's) |
|---|---|
| Het voorblad weghalen | `1` |
| De laatste pagina weghalen | `20` |
| De eerste drie en de laatste weghalen | `1-3,20` |
| Een lege pagina na elk hoofdstuk weghalen | `6,11,17` |
| Een blok in het midden weghalen | `8-12` |

Zo leest het vak je invoer:

- Spaties maken niet uit, en de volgorde ook niet (`7,2` werkt hetzelfde als `2,7`). Een bereik dat je achterstevoren typt, zoals `7-5`, betekent nog steeds pagina 5 tot en met 7.
- Een pagina twee keer noemen is geen probleem. Hij wordt maar één keer verwijderd.
- Een paginanummer voorbij het einde geeft een foutmelding met het geldige bereik, zodat je nooit een half bewerkt bestand overhoudt.
- Je kunt niet alle pagina's verwijderen. Er moet er minstens één blijven.

### Lege pagina's verwijderen

De tool vindt lege pagina's niet zelf. Jij geeft aan welke weg moeten. De snelste manier om ze te vinden is de miniaturenbalk van je PDF-lezer: kies in Voorvertoning Weergave → Miniaturen. Open in Acrobat Reader of een PDF-viewer in de browser de zijbalk. Noteer de nummers van de lege pagina's en typ ze in als lijst.

Scanners die dubbelzijdig scannen, voegen vaak na elk vel een lege achterkant toe. In een scan van 10 vellen vallen die op de even pagina's, dus de lijst is `2,4,6,8,10,12,14,16,18,20`. Kijk wel eerst naar de miniaturen. Een achterkant met één regel tekst ziet er op miniatuurformaat leeg uit.

### Wat er gebeurt met bladwijzers, links en formulieren

Het nieuwe bestand wordt alleen opgebouwd uit de pagina's die je houdt, niet door pagina's uit het oude bestand te knippen. Dat geeft een schoon resultaat, maar alles wat bij het document als geheel hoort, gaat niet mee:

| Onderdeel van de PDF | In `edited.pdf` |
|---|---|
| Pagina-inhoud: tekst, afbeeldingen, scans | Ongewijzigd, tekst blijft selecteerbaar |
| Paginaformaten en oriëntatie | Ongewijzigd, per pagina |
| Bladwijzers (overzicht) | Verwijderd, ook die naar pagina's verwezen die je hebt gehouden |
| Klikbare links naar andere pagina's | Werken niet meer, ook als de doelpagina er nog is |
| Links naar websites | Blijven werken |
| Invulbare formuliervelden | Geen werkend formulier meer. De vakjes kunnen nog tonen wat erin was getypt |
| Paginalabels (i, ii, iii…) | Verwijderd. De viewer telt gewoon 1, 2, 3 |
| Titel en auteur | Verwijderd |
| Digitale handtekeningen | Weg. Onderteken het ingekorte document zo nodig opnieuw |

Moet je een werkend formulier of bladwijzers behouden, verwijder de pagina's dan in Voorvertoning of Acrobat. Die apps bewerken het bestaande document.

### Verwijderen is geen redigeren

Pagina's die je verwijdert, verschijnen niet in het resultaat. Maar de tool kopieert alles waar je overgebleven pagina's naar verwijzen, en daar zit één addertje. Heeft een pagina die je houdt een **klikbare link naar een pagina die je hebt verwijderd**, zoals een regel in de inhoudsopgave, dan kunnen de gegevens van die verwijderde pagina als verborgen restant in het bestand terechtkomen. Je ziet het in geen enkele lezer, maar iemand die in de ruwe inhoud van het bestand gaat graven, kan het vinden.

Verwijder je pagina's dus *omdat* ze vertrouwelijk zijn en heeft het document interne links (inhoudsopgaven, links als "zie pagina 12"), haal ze dan niet zomaar hier weg. Maak eerst een platte kopie met Afdrukken → Opslaan als PDF en verwijder de pagina's uit die kopie. Voor vertrouwelijke tekst *op* een pagina die je houdt, heb je echte redactie nodig, niet het verwijderen van pagina's.

### Met wat er al op je apparaat staat

- **Mac (Voorvertoning):** Weergave → Miniaturen, selecteer de pagina's (Command-klik voor meerdere) en druk op Delete. Voorvertoning bewaart wijzigingen automatisch, dus dupliceer het bestand eerst als je het origineel wilt houden.
- **iPhone/iPad (Bestanden):** open de PDF, veeg vanaf de linkerrand om de miniaturen te tonen, houd een pagina ingedrukt en tik op Verwijder.
- **Windows:** er is geen ingebouwde pagina-editor. De bekende truc is **Afdrukken → Microsoft Print to PDF** met alleen de pagina's die je wilt in het paginabereik. Dat werkt voor eenvoudige documenten, maar de afgedrukte kopie verliest links, bladwijzers en invulvelden, net als bij deze tool.

### Verwijderen, splitsen of extraheren?

- Een paar pagina's weghalen en één bestand houden: deze tool.
- Maar een paar pagina's van de vele houden: dan is het makkelijker om in [PDF splitsen](/split-pdf) (Pagina's extraheren) te typen wat je *houdt* dan om alles op te sommen wat weg moet.
- Een bestand opdelen in meerdere kleinere bestanden: ook [PDF splitsen](/split-pdf).
- Zijwaartse pagina's rechtzetten in plaats van ze te verwijderen: [PDF draaien](/rotate-pdf).

### Vergrendelde bestanden

Is de PDF versleuteld, dan meldt de tool dat zodra je hem kiest, nog voordat je iets typt. Dat geldt ook voor bestanden die zonder wachtwoord opengaan maar bewerken blokkeren. Open het bestand in een lezer die het kan tonen, print het naar een nieuwe PDF en verwijder de pagina's uit die kopie.

### Wordt het bestand kleiner?

Meestal wel, omdat alleen de lettertypen en afbeeldingen die de overgebleven pagina's gebruiken worden meegekopieerd. Het hangt wel af van hoe het origineel is opgebouwd, dus controleer de grootte voordat je erop rekent. Is het bestand nog te groot om te mailen, haal het dan daarna door [PDF comprimeren](/compress-pdf).
