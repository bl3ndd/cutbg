---
title: Gemengde formaten en iPhone-foto's in één PDF
updated: 2026-11-13
---

### Elke afbeelding die je browser kan openen

Deze pagina maakt één PDF met één afbeelding per pagina, net als [JPG naar PDF](/jpg-to-pdf). Het verschil is wat hij accepteert. Je kunt **HEIC, WebP, GIF, BMP, AVIF, PNG en JPG door elkaar** in dezelfde batch slepen, en elk bestand wordt omgezet naar iets wat een PDF kan bevatten, zonder dat jij eerst iets hoeft te converteren.

Zo wordt elk formaat verwerkt:

| Je voegt toe | Wat er in de PDF komt | Kwaliteit |
|---|---|---|
| JPG | Het originele bestand, ongewijzigd | Identiek aan de bron |
| PNG | Dezelfde pixels, verliesvrij opnieuw ingepakt | Identiek, transparantie blijft |
| HEIC / HEIF (iPhone) | Op je apparaat gedecodeerd, daarna JPG of PNG (zie hieronder) | Visueel hetzelfde |
| WebP, GIF, BMP, AVIF en andere | Eerst omgezet naar PNG | Verliesvrij ten opzichte van wat de browser decodeert |

Het converteren heeft een paar beperkingen: van **GIF's** wordt alleen het eerste frame gebruikt. **Geanimeerde WebP** werkt op dezelfde manier. Een bestand dat je browser helemaal niet kan decoderen (een RAW-camerabestand, een PSD, een TIFF in de meeste browsers) stopt het maken met een foutmelding in plaats van een lege pagina achter te laten. Haal dat bestand eruit of zet het eerst om met de [Afbeeldingsconverter](/convert-image).

### iPhone-foto's (HEIC) direct naar PDF

iPhones slaan foto's standaard op als HEIC, en de meeste PDF-tools weigeren die of vragen je ze eerst naar JPG om te zetten. Hier kun je ze gewoon zo neerzetten:

- **In Chrome, Edge en Firefox**, die geen HEIC kunnen lezen, decodeert de pagina elke foto met een ingebouwde decoder en maakt er een JPG van hoge kwaliteit van (kwaliteit 92) voordat de PDF wordt gemaakt. Hij leest ook de nieuwere HEIC-bestanden in HDR-stijl die iOS 18 en later maken.
- **In Safari**, dat HEIC zelf kan lezen, wordt de foto in plaats daarvan omgezet naar een verliesvrije PNG. De pagina's zien er hetzelfde uit, maar de PDF kan merkbaar groter uitvallen dan in Chrome.
- **Heel grote beelden worden verkleind.** Browsers begrenzen de canvasgrootte, en op iPhone ligt die grens rond 16,7 megapixel. Een foto van 48 MP van een recente iPhone wordt teruggebracht tot ongeveer 16,7 MP (zo'n 4.700 × 3.500 px). Dat is nog steeds veel meer detail dan een A4-pagina nodig heeft.

Hoe dan ook: reken erop dat de PDF groter is dan de HEIC-bestanden waarmee je begon. HEIC is een heel efficiënt formaat en een PDF kan het niet direct opslaan. Is de grootte belangrijk, kijk dan bij de laatste sectie.

Tientallen HEIC-bestanden omzetten duurt even, omdat ze een voor een worden gedecodeerd zodat een telefoon niet zonder geheugen komt te zitten. Grote batches gaan prima, ze zijn alleen niet direct klaar.

### Een paginaformaat kiezen

| Instelling | Resultaat |
|---|---|
| **A4** (standaard) | Elke pagina is A4. De afbeelding wordt binnen marges van 0,5″ ingepast en gecentreerd |
| **US Letter** | Hetzelfde, op pagina's van 8,5 × 11 inch |
| **Zelfde als afbeelding** | Elke pagina krijgt de vorm van zijn eigen afbeelding, zonder marges |

Als je bronnen mengt, maakt deze keuze meer uit dan normaal. Een batch staande telefoonfoto's, brede screenshots en vierkante PNG's op **A4 of Letter** geeft een net document waarin elke pagina even groot is. Brede afbeeldingen krijgen automatisch een liggende pagina, zodat ze niet verkleind worden.

Met **Zelfde als afbeelding** houdt elke pagina de verhoudingen van zijn afbeelding, dus de PDF leest als een fotoalbum, en de pagina's verschillen in grootte als je afbeeldingen dat doen. De pagina wordt bemeten alsof de afbeelding op 96 DPI wordt getoond. Een iPhone-foto van 4032 × 3024 geeft een pagina van 42 × 31,5 inch. Op een scherm is dat prima, maar gebruik A4 of Letter als iemand het gaat printen.

Transparante PNG's en logo's houden hun transparantie, dus in elke viewer zie je het wit van de pagina erachter.

### Volgorde en rotatie

De pagina's volgen de volgorde van je selectie, en een nieuwe selectie vervangt de vorige in plaats van eraan toe te voegen. Er is geen scherm om de volgorde te wijzigen, dus geef de bestanden namen als `01`, `02`, `03`… en selecteer ze gesorteerd op naam.

Zijwaartse telefoonfoto's worden rechtop gezet aan de hand van hun oriëntatievlag. Komt er toch een pagina zijwaarts uit, zet die dan recht in het eindbestand met [PDF draaien](/rotate-pdf).

### Op een telefoon

De pagina werkt hetzelfde in Safari op iOS en Chrome op Android. Kies foto's direct uit Foto's of Bestanden, en de kant-en-klare PDF komt in Downloads terecht. Mislukt een heel grote batch op een telefoon, maak hem dan in twee of drie delen en voeg ze samen met [PDF samenvoegen](/merge-pdf).

### De PDF klein houden

De PDF is ongeveer zo groot als de afbeeldingen erin, na de conversie. Zo houd je hem geschikt voor e-mail:

1. **Maak de foto's eerst kleiner** met [Afbeelding comprimeren](/compress-image), bijvoorbeeld tot 2000 px aan de lange zijde. Dat is ruim genoeg voor een pagina.
2. **Of comprimeer de kant-en-klare PDF** met [PDF comprimeren](/compress-pdf). Die rendert elke pagina opnieuw als JPEG, wat goed werkt voor PDF's met alleen foto's, zoals deze.

Heb je de foto's alleen als JPG-bestanden nodig en niet als PDF, dan is [HEIC naar JPG](/heic-to-jpg) de snellere route.
