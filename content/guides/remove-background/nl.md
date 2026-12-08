---
title: Achtergrond van een foto verwijderen — praktische gids
updated: 2026-11-25
---

### Wat de tool precies doet

De achtergrondverwijderaar draait een segmentatiemodel (IS-Net) in je browser. Het bekijkt elke pixel, schat hoe waarschijnlijk het is dat die bij het hoofdonderwerp hoort — een persoon, een product, een huisdier, een logo — en maakt al het andere transparant. Pixels aan de rand worden gedeeltelijk transparant; daarom zien haar en zachte randen er niet uit alsof ze met een schaar zijn uitgeknipt.

Er wordt niets naar een server gestuurd. Het enige wat wordt gedownload is de engine zelf: ongeveer 56 MB (het model plus de runtime), eenmalig. Op een telefoon gebeurt dat pas als je op het uploadvak tikt, er een bestand naartoe sleept of een voorbeeld probeert. Op een computer kan het downloaden ook starten als je met de muis over het uploadvak gaat of een paar seconden op de pagina bent, zodat het eerste resultaat sneller klaar is; dat gebeurt niet als je browser data bespaart of de verbinding traag is. Daarna start hij in dezelfde browser meestal veel sneller.

### Stap voor stap

1. Tik op **Kies een afbeelding** of sleep een bestand erin. JPG, PNG en WebP gaan direct naar het model; HEIC van een iPhone, AVIF en andere formaten die je browser kan lezen, worden eerst automatisch omgezet naar PNG.
2. Wacht op het resultaat. Op een laptop duurt het een paar seconden, op een oudere telefoon duidelijk langer. De balk blijft bewegen zolang het model bezig is.
3. Kies de achtergrond: **transparant**, **wit**, **zwart** of een eigen kleur uit de kleurkiezer.
4. Download. Het bestand is altijd een PNG met de naam `jouwfoto-nobg.png`.

Eén afbeelding tegelijk: het model is zwaar, en bestanden een voor een verwerken voorkomt dat het tabblad op je telefoon zonder geheugen komt.

### Welke foto's het mooiste resultaat geven

Het model werkt het best met één duidelijk onderwerp dat loskomt van de omgeving. De randen worden het netst als:

- het onderwerp scherp is en de achtergrond zachter of eenvoudiger;
- er kleur- of helderheidscontrast is tussen onderwerp en achtergrond (een donkere jas voor een donkere muur is lastig);
- het onderwerp niet ongelukkig is afgesneden aan de rand van de foto.

Minder goed gaat het met glas, rook, fijne vacht voor een drukke achtergrond, dunne voorwerpen zoals fietsspaken en groepsfoto's waarop niet duidelijk is wat "het onderwerp" is. Schaduwen op de vloer verdwijnen meestal ook, waardoor een productfoto lijkt te zweven — voeg zo nodig later een zachte schaduw toe.

### Transparant, wit of gekleurd?

| Je hebt het nodig voor | Kies | Waarom |
|---|---|---|
| Logo's, stickers, ontwerpen | Transparant | Past op elke achtergrond |
| Advertenties op marktplaatsen, pasfoto-achtige foto's | Wit | Veel webshops en formulieren willen een effen, lichte achtergrond |
| Huisstijlkleur, profielbanner | Eigen kleur | Sluit precies aan op je ontwerp |

Laat een app je transparante PNG op een **zwarte** achtergrond zien, dan is er niets mis met het bestand: sommige chat-apps en fotogalerijen op telefoons tonen transparantie als zwart. Kies Wit als de afbeelding in zulke apps bekeken wordt.

### Grote afbeeldingen en bestandsgrootte

Heel grote foto's worden eerst verkleind: alles boven 4096 px aan de lange kant of ongeveer 16 megapixel. Een telefoonfoto van 48 MP komt dus kleiner terug dan het origineel — nog steeds ruim genoeg voor web, sociale media en afdrukken op gangbare formaten.

Een transparante PNG is groter dan een JPG. Heb je een effen achtergrond gekozen en heb je een klein bestand nodig voor een formulier, zet het dan om met [PNG naar JPG](/convert-image) en verklein het daarna naar bijvoorbeeld [200 KB](/compress-image). Houd transparante logo's als PNG: JPG kan geen transparantie opslaan en vult die op.

### Wat je daarna kunt doen

- Haal de lege ruimte rond het onderwerp weg met [Afbeelding bijsnijden](/crop-image).
- Voor een ronde profielfoto haal je het resultaat door [Rond bijsnijden](/circle-crop).
- Stel een exacte maat in met [Afbeeldingsformaat wijzigen](/resize-image) of een preset zoals [Profielfoto](/resize-image).
- Voordat je een foto van jezelf of je huis plaatst: bekijk in [EXIF-gegevens bekijken](/exif-viewer) wat er in het originele bestand zit. De PNG die je hier downloadt is opnieuw gecodeerd; cameragegevens en GPS van het origineel gaan niet mee.

### Als het niet lukt

- **"De engine kon niet worden geladen."** De download van 56 MB is onderbroken — meestal door een zwakke mobiele verbinding of een contentblocker. Tik op *Opnieuw proberen* met een stabiele verbinding.
- **Het tabblad herlaadt of crasht op je telefoon.** Sluit andere tabbladen of verklein de foto eerst met [Afbeeldingsformaat wijzigen](/resize-image); het model heeft veel geheugen nodig.
- **Een deel van het onderwerp is verdwenen.** Het model heeft verkeerd ingeschat wat moest blijven. Snijd de foto strakker bij rond wat je wilt houden en probeer het opnieuw.
