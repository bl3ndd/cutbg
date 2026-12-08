---
title: Zo werkt afbeeldingen comprimeren, en hoe ver je kunt gaan
updated: 2026-10-07
---

### Twee manieren om te comprimeren

De tool heeft twee modi, elk voor een ander soort klus:

- **Kwaliteit** – je kiest een kwaliteitsniveau (standaard 70%) en elke afbeelding wordt met die instelling opnieuw gecodeerd. Handig als je gewoon lichtere bestanden wilt voor een website, chat of archief, zonder vast getal.
- **Doelgrootte** – je typt een limiet in KB en de tool zoekt de hoogste kwaliteit die er nog onder past. Gebruik dit als een formulier, portaal of mailbox een harde grens stelt.

Beide modi werken met een hele reeks bestanden tegelijk. Bij meerdere bestanden zie je een lijst met de grootte voor en na, en download je alles als één ZIP.

### Wat er met elk formaat gebeurt

| Je uploadt | Modus kwaliteit | Modus doelgrootte |
|---|---|---|
| JPG | Blijft JPG | Blijft JPG |
| WebP | Blijft WebP (als je browser het kan coderen) | Blijft WebP (zelfde voorwaarde) |
| PNG met transparantie | Blijft PNG | Blijft PNG – alleen de afmetingen kunnen kleiner |
| PNG zonder transparantie | Blijft PNG | Wordt JPG, voor foto's veel kleiner |
| Andere formaten die je browser opent | Worden JPG | Worden JPG (PNG bij transparantie) |

PNG is verliesvrij: een kwaliteitsschuif doet er weinig mee. Daarom krimpt een PNG die in de kwaliteitsmodus nauwelijks kleiner wordt, in de doelgroottemodus vaak enorm: zonder transparante pixels wordt hij als JPG opgeslagen. Wil je de transparantie houden en toch een kleiner bestand, dan is [PNG naar WebP](/convert-image) meestal de betere route.

### Hoe de doelgrootte wordt gehaald

Er wordt geteld in decimale kilobytes: een doel van 200 KB betekent 200.000 bytes. Zo blijft het bestand onder de limiet, of de site 1 KB nu als 1.000 of als 1.024 bytes telt. (Het resultaatpaneel rekent in eenheden van 1.024 bytes, dus een bestand precies op de limiet lijkt iets kleiner: 200.000 bytes wordt weergegeven als 195 KB.)

Het zoeken gaat in twee stappen:

1. Kwaliteitsniveaus tussen 92% en 40% worden geprobeerd; de hoogste die past, blijft over.
2. Past het zelfs bij 40% niet, dan worden breedte en hoogte verkleind en wordt het opnieuw geprobeerd – in plaats van onder 40% te gaan, waar JPG zichtbare blokjes krijgt.

Een klein doel voor een grote foto geeft je dus een kleiner beeld, geen kapot beeld. Lukt het een bestand echt niet (zelden, vooral bij heel kleine limieten voor transparante PNG's), dan zie je een waarschuwing naast het resultaat.

### Hoe klein kan een foto realistisch worden?

Ruwe waarden voor een gewone telefoonfoto in redelijke kwaliteit; drukke beelden (bladeren, grind, menigten) hebben meer bytes nodig, egale achtergronden minder.

- **50 KB** – ongeveer 700–900 px aan de lange zijde
- **100 KB** – ongeveer 1.000–1.300 px
- **250 KB** – ongeveer 1.600–2.000 px
- **1 MB** – 3.000 px of meer
- **2 MB en hoger** – meestal het volledige origineel van 12 megapixel

Voor de meest voorkomende limieten zijn er kant-en-klare pagina's: [50 KB](/compress-image), [100 KB](/compress-image-to-100kb), [200 KB](/compress-image), [500 KB](/compress-image), [1 MB](/compress-image-to-1mb) en [2 MB](/compress-image-to-2mb).

### Eerst verkleinen voor een schoner resultaat

De bestandsgrootte hangt veel meer af van het aantal pixels dan van de kwaliteitsinstelling. Een foto van 4.000 × 3.000 heeft twaalf keer zoveel pixels als een van 1.200 × 900. Wordt de afbeelding alleen op een scherm bekeken, vul dan vóór het comprimeren een **max. zijde** in (bijvoorbeeld 1.600 of 2.000 px). Je krijgt een kleiner bestand met een hogere kwaliteit dan wanneer je de foto op volle grootte samenperst. Voor exacte afmetingen gebruik je eerst [Afbeeldingsformaat wijzigen](/resize-image).

Bijsnijden helpt ook: elke pixel muur of lucht die je [wegsnijdt](/crop-image), hoeft niet opgeslagen te worden.

### Veelgestelde vragen

- **"Het bestand is nauwelijks kleiner geworden."** Het was waarschijnlijk al goed gecomprimeerd, of het is een PNG met transparantie. Verlaag de kwaliteit, stel een max. zijde in of schakel over naar doelgrootte.
- **"Kan de tool een afbeelding groter maken?"** Nee, comprimeren maakt alleen kleiner. Voor meer pixels gebruik je [Afbeeldingsformaat wijzigen](/resize-image).
- **"Mijn iPhone-foto opent niet."** Zet hem eerst om met [HEIC naar JPG](/heic-to-jpg) en comprimeer hem daarna.
- **"Blijft de locatie bewaard?"** Bij het opnieuw coderen ontstaat een nieuw bestand zonder het oorspronkelijke EXIF-blok. Wil je dat apart controleren of verwijderen, gebruik dan de [EXIF-viewer](/exif-viewer) of [Metadata verwijderen](/remove-metadata).

Alles gebeurt in je browser: de afbeeldingen worden nooit geüpload, dus zelfs een grote reeks wordt alleen begrensd door het geheugen van je apparaat.
