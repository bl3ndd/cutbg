---
title: Metadata in foto's — wat er verborgen zit en hoe je het verwijdert
updated: 2026-11-13
---

### Wat een echte telefoonfoto met zich meedraagt

Dit is een echte JPG van een straat, gemaakt met een iPhone 13 Pro en uitgelezen met ExifTool:

- **14 GPS-tags**: breedte- en lengtegraad, plus hoogte (27,8 m), de kompasrichting waarin de camera wees en de eigen schatting van de nauwkeurigheid door de telefoon (8,4 m). Genoeg om het gebouw en de kant van de straat te vinden.
- **Camera en tijd**: model, lens ("back triple camera 5.7mm f/1.5"), iOS-versie en het opnametijdstip met de tijdzoneverschuiving.
- **25 maker notes van Apple**: privévelden die alleen Apple documenteert.
- **Een miniatuur van 160 × 120**: een piepkleine kopie van de foto, opgeslagen in het EXIF-blok.
- **Een HDR-gainmap van 2016 × 1512**: een tweede afbeelding die de iPhone gebruikt om lichte delen op HDR-schermen helderder te maken.
- **Een Display P3-kleurprofiel.**

Andere bestanden kunnen ook **IPTC/XMP** bevatten (auteur, copyright, bijschriften, bewerkingsgeschiedenis uit Lightroom of Photoshop) en **PNG-tekstblokken** (naam van de software, opmerkingen, soms prompts van AI-generatoren).

### De valkuil van de miniatuur

De ingesloten miniatuur is een aparte kleine JPG. Sommige editors snijden de hoofdafbeelding bij of vervagen hem, en laten de oude miniatuur onaangeroerd. Op de issuetracker van GIMP en het forum van XnView staan meldingen van precies dit, en het staat zelfs als kwetsbaarheidsklasse te boek: een bewerkte JPEG waarvan de miniatuur nog laat zien wat er was weggesneden. Iedereen kan hem er met één commando uithalen:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Deze tool probeert de miniatuur niet te repareren of opnieuw op te bouwen. Hij gooit hem weg, samen met al het andere.

### Hoe de schoonmaker werkt

1. Sleep één foto erin. De tool leest elk metadatablok en toont wat hij heeft gevonden: GPS-coördinaten, camera, lens, opnamedatum, software, belichting, oriëntatie en auteur/copyright, elk gemarkeerd als verwijderd.
2. Hij tekent de pixels opnieuw op een leeg canvas en slaat een nieuw bestand op. Een canvas bevat alleen pixels, dus EXIF, GPS, maker notes, de miniatuur, XMP en IPTC kunnen niet mee.
3. Het nieuwe bestand wordt opnieuw uitgelezen. Is er niets over, dan bevestigt een groene regel dat de download **0** leesbare metadatatags heeft. Dat is een controle van de echte uitvoer.
4. Download het bestand. Het wordt opgeslagen met het achtervoegsel `-clean`.

Het schoonmaken gebeurt op je apparaat. Wil je het controleren, laad dan de pagina, zet vliegtuigmodus aan en sleep een foto erin.

### Wat er verandert naast de metadata

| Je uploadt | Je krijgt | Opmerking |
|---|---|---|
| JPG | JPG | Opnieuw opgeslagen met 95% kwaliteit |
| PNG | PNG | Verliesvrij, transparantie blijft |
| WebP | WebP | PNG of JPG in browsers die geen WebP kunnen schrijven (Safari) |
| HEIC (iPhone) | JPG | De tags worden eerst uit de originele HEIC gelezen, daarna wordt de afbeelding op je apparaat gedecodeerd |
| GIF | PNG | Alleen het eerste frame |

Een paar bijwerkingen die je moet kennen:

- **De bestandsgrootte kan omhooggaan.** Die iPhone-JPG van 3,76 MB kwam uit op 4,05 MB. iPhones slaan op met een lagere kwaliteit dan 95%, en opnieuw coderen maakt het bestand niet weer kleiner. Moet het kleiner, comprimeer de schone kopie dan achteraf.
- **HDR verdwijnt.** De gainmap wordt weggegooid, dus de foto ziet er op HDR-schermen uit als een standaardfoto (SDR).
- **Kleuren worden omgezet naar sRGB.** In Chrome krijgt de uitvoer een algemeen sRGB-profiel, niet Display P3. De meeste foto's zien er hetzelfde uit. Heel verzadigde rode en groene tinten kunnen iets doffer ogen.
- **De oriëntatie wordt vastgelegd.** De afbeelding wordt opgeslagen zoals hij wordt weergegeven, dus er is geen oriëntatietag nodig.
- **Grote afbeeldingen worden verkleind.** Alles boven ongeveer 16,7 megapixel wordt eerst verkleind, omdat browsers (vooral Safari op iPhone) geen grotere canvassen kunnen tekenen. De tool meldt het als dat gebeurt.

### Kan ik alleen de GPS verwijderen?

Hier niet. Het is alles of niets: elke tag gaat eruit, ook copyright en cameragegevens. Wil je de rest houden:

- **iPhone, bij het delen**: selecteer in Foto's de foto's, tik op Deel, daarna op **Opties**, en zet **Locatie** uit. Boven de knop Opties staat dan "Locatie niet inbegrepen". Apple wijst erop dat andere metadata, zoals datum en apparaat, nog steeds mee kan gaan.
- **iPhone, blijvend**: open de foto, tik op de knop **(i)** en daarna op **Wijzig info → Wijzig locatie → Geen locatie**.
- **Foto's op de Mac**: selecteer de foto's en kies **Afbeelding → Locatie → Verberg locatie**.
- **Voorvertoning op de Mac**: **Extra → Toon infovenster**, dan het tabblad **(i)**, dan **GPS**, dan **Verwijder locatie-info**, en sla op. Dit wist alleen de GPS. Het tabblad EXIF blijft zoals het is.
- **Windows**: klik met de rechtermuisknop op het bestand en kies **Eigenschappen → Details → Eigenschappen en persoonlijke gegevens verwijderen**. Je kunt losse velden aanvinken, of een kopie maken waarbij "alle mogelijke eigenschappen zijn verwijderd". Het werkt voor JPG, maar niet elk formaat ondersteunt het, dus controleer het resultaat.
- **ExifTool** (elk besturingssysteem): `exiftool -gps:all= photo.jpg` verwijdert alleen het GPS-blok.

Haal het resultaat door [EXIF-gegevens bekijken](/exif-viewer) om te controleren of de GPS echt weg is.

### Halen apps het voor je weg?

Maar gedeeltelijk. Gecontroleerd in november 2026, met bronnen die een datum hebben:

| Kanaal | Wat er aankomt | Bron |
|---|---|---|
| Deelmenu van de iPhone (Berichten, Mail, AirDrop) | Locatie gaat mee, tenzij je die uitzet onder Opties | Apple-handleiding Persoonlijke veiligheid, sept. 2026 |
| WhatsApp, gewone foto versturen | EXIF-blok verwijderd. De afbeelding wordt opnieuw gecomprimeerd | Forensisch proefschrift University of Colorado Denver, 2020 |
| WhatsApp "Document" | Het bestand dat je kiest wordt als bestand verstuurd, zonder hercompressie. Ga ervan uit dat alle metadata meegaat | — |
| Upload naar Facebook | Meeste EXIF en alle XMP verwijderd. Een paar rechtenvelden (maker, copyright) blijven | IPTC-test, voorjaar 2019 |
| Bijlage in e-mail, link naar clouddrive | Het bestand precies zoals je het hebt bijgevoegd | — |

Voor Telegram ("als bestand versturen" vs. foto), Discord en Instagram hebben we geen gedateerde, reproduceerbare test gevonden, dus we gaan niet gokken. Apps veranderen hun gedrag tussen versies, en alles wat als *bestand* of *document* wordt verstuurd, gaat als origineel de deur uit. Maak de foto eerst schoon, dan hoef je het niet te weten.

### Wat het verwijderen van metadata niet kan

Het verandert niets aan wat er **zichtbaar** op de foto staat. Een straatnaambord, een huisnummer, een kenteken, een weerspiegeling of een brief op tafel kan net zoveel verraden als GPS. Maak die stukken onherkenbaar met [Afbeelding vervagen & pixelen](/pixelate-image) voordat je deelt.

Het kan ook niets terugdraaien. Staat het origineel al ergens online waar metadata bewaard blijft, dan is het daar verwijderen de enige oplossing.

### Andere tools die het ook verwijderen

[Afbeeldingsformaat wijzigen](/resize-image), [Afbeelding bijsnijden](/crop-image) en [HEIC naar JPG](/heic-to-jpg) maken ook bestanden zonder metadata, omdat ze de afbeelding op dezelfde manier opnieuw tekenen. [Afbeelding comprimeren naar 100 KB](/compress-image-to-100kb) verwijdert het ook, zelfs als de foto al onder de limiet zit.

Om te voorkomen dat nieuwe foto's een locatie krijgen: ga op een iPhone naar **Instellingen → Privacy en beveiliging → Locatievoorzieningen → Camera → Nooit**. Zet op Android de locatietag uit in de instellingen van de Camera-app (de naam verschilt per fabrikant).
