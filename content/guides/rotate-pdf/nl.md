---
title: Zo draai je een PDF en sla je dat blijvend op
updated: 2026-11-13
---

### Waarom je rotatie steeds terugspringt

Er zijn twee verschillende dingen die een PDF-app "draaien" kan noemen:

- **De weergave draaien.** De app draait alleen de pagina op je scherm. In het bestand verandert niets, dus de volgende keer dat je het opent (of iemand anders), ligt de pagina weer op zijn kant.
- **De pagina draaien.** Elke pagina in een PDF heeft een `/Rotate`-waarde, een getal dat altijd een veelvoud van 90 is. Die vertelt elke PDF-lezer hoe de pagina gedraaid moet worden voordat hij wordt getoond. Verander dat getal, sla op, en de nieuwe stand gaat mee waar het bestand ook heen gaat.

Als mensen zeggen "ik heb hem gedraaid maar het is niet opgeslagen", deed de app bijna altijd het eerste. Deze tool doet het tweede. Hij zet `/Rotate` op de pagina's en schrijft een nieuw bestand, `rotated.pdf`.

### Hoe de tool werkt

1. Sleep een PDF in het vak hierboven. Het aantal pagina's verschijnt en het bestand wordt meteen verwerkt met de standaardinstelling, **90° rechtsom**.
2. Kies zo nodig een andere richting in het menu: **90° rechtsom**, **180°** of **90° linksom**. Elke keuze begint opnieuw vanaf je originele bestand, dus van 90° naar 180° gaan geeft in totaal 180°, niet 270°.
3. Download `rotated.pdf`.

Een paar details die ertoe doen:

- **Elke pagina draait dezelfde kant op.** De tool kan nog geen losse pagina's kiezen (zie hieronder voor het rechtzetten van één pagina).
- **De draai komt bovenop wat er al was.** Stond een pagina al op 90° opgeslagen en kies je 90° rechtsom, dan komt hij op 180° uit. Dat is precies wat je wilt als een viewer de pagina op zijn kant toont: draai hem de kant op die er verkeerd uitziet.
- **Er wordt niets opnieuw gerenderd.** Alleen het rotatiegetal verandert. Tekst blijft selecteerbaar, scans houden hun resolutie en je verliest nul kwaliteit.

### Wat er meegaat naar het gedraaide bestand

De tool bewerkt je PDF ter plekke in plaats van hem opnieuw op te bouwen, dus er blijft meer behouden dan bij de meeste PDF-bewerkingen:

| Onderdeel van de PDF | Na het draaien |
|---|---|
| Tekst, afbeeldingen, vectorafbeeldingen | Ongewijzigd |
| Bladwijzers (overzicht) | Behouden |
| Invulbare formuliervelden | Behouden |
| Paginalabels (i, ii, iii…) | Behouden |
| Titel en auteur | Behouden |
| Veld "Producer" | Gewijzigd in pdf-lib, de bibliotheek die het bestand opslaat |
| Digitale handtekeningen | **Niet meer geldig.** Het hele bestand wordt herschreven, dus de ondertekende bytes veranderen |

Heeft een document een geldige handtekening nodig, draai het dan eerst en onderteken het daarna. Volstaat een getekende handtekening, dan kun je achteraf ondertekenen met [PDF ondertekenen](/sign-pdf).

Versleutelde PDF's worden geweigerd met een duidelijke melding. Dat geldt ook voor bestanden die zonder wachtwoord opengaan maar beperkingen als "geen bewerking" hebben, want die zijn ook versleuteld. Print het bestand eerst naar een nieuwe PDF, maar let op: bij het printen verdwijnen links, bladwijzers en formuliervelden.

### Wat andere apps echt doen

| App | Wat de draaiknop doet |
|---|---|
| **Adobe Acrobat Reader (gratis)** | Draait alleen de weergave. Volgens de antwoorden op Adobes eigen forum heb je voor een blijvende rotatie de betaalde Acrobat nodig (Pagina's ordenen). |
| **Voorvertoning op een Mac** | Draait de pagina's zelf. Klik op Roteer (Option-klik voor rechtsom). Voor meerdere pagina's selecteer je ze eerst via Weergave → Miniaturen. Voorvertoning bewaart wijzigingen automatisch. |
| **Bestanden-app op iPhone/iPad** | Open de PDF, veeg vanaf de linkerrand om de miniaturen te tonen, houd een pagina ingedrukt en kies Roteer naar links of Roteer naar rechts. Dat geldt voor die ene pagina. |
| **PDF-viewers in de browser (Chrome, Edge, Firefox)** | Het gedrag hangt af van de browser en versie. Ga ervan uit dat alleen de weergave draait, tot de heropentest hieronder het tegendeel bewijst. |

Op een Mac of iPhone heb je deze tool misschien helemaal niet nodig, en die apps kunnen ook één losse pagina draaien, wat deze tool niet kan.

### Controleer of de rotatie echt is blijven staan

Vertrouw niet op het scherm direct na het draaien. Doe deze drie checks op het gedownloade bestand:

1. **Sluit het en open het opnieuw** in dezelfde app. Een rotatie die alleen de weergave betrof, is nu verdwenen.
2. **Open het in een andere app**, zoals je browser als je een desktoplezer gebruikte, of andersom. Elke app leest `/Rotate` op dezelfde manier.
3. **Stuur het naar jezelf** en open het op je telefoon. Staat het daar rechtop, dan staat het ook rechtop bij degene naar wie je het stuurt.

Ziet het bestand er in alle drie goed uit, dan ben je klaar.

### Maar een paar pagina's liggen op hun kant

Scanners maken er vaak een mengelmoes van: de meeste pagina's rechtop, een paar liggende tabellen op hun kant. Omdat deze tool alles draait, is dit de omweg:

1. Haal in [PDF splitsen](/split-pdf) de zijwaartse pagina's eruit naar een eigen bestand (en de rest naar een ander bestand, of als bereiken).
2. Draai hier alleen dat bestand.
3. Zet de stukken weer samen met [PDF samenvoegen](/merge-pdf). Controleer de volgorde van de bestanden in de lijst voordat je downloadt.

Op een Mac of iPhone is het sneller om die pagina's in Voorvertoning of Bestanden recht te zetten, zoals hierboven beschreven.

### Problemen oplossen

- **Hij staat ondersteboven.** Haal `rotated.pdf` nog een keer door de tool met 180°, of begin opnieuw vanaf het origineel met de andere richting.
- **Hier ziet het er goed uit, maar in een andere app ligt het op zijn kant.** Je kijkt waarschijnlijk naar het origineel, niet naar `rotated.pdf`. Controleer de bestandsnaam in je Downloads.
- **Paginanummers staan op de zijkant.** Draai eerst en gebruik daarna [Paginanummers toevoegen aan PDF](/add-page-numbers). Die plaatst de nummers op basis van hoe de pagina er na het draaien uitziet, dus ze komen onderaan de pagina zoals jij hem ziet.
