---
title: 'Hoe een foto in een cirkel uitsnijden (Gratis, geen upload)'
description: >-
  Wil je een rond profielfoto of logo? Dit is hoe je een foto in je browser in
  een cirkel uitsnijdt, gratis, zonder upload en zonder registratie.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Ronde profielfoto's zijn overal te vinden — Slack, Zoom, Teams, Google-accounts, WhatsApp, WordPress-auteuravatar's, de meeste teampagina's op websites. Dus wanneer iemand vraagt hoe je een foto in een cirkel uitsnijdt, is het eerlijke antwoord meestal verrassend: **je hebt bijna nooit een cirkelvormig bestand nodig.** Je hebt een perfect vierkant nodig met het onderwerp gecentreerd, en de app tekent de cirkel voor je.

Hier leest u hoe u dat vierkant correct krijgt, en wat u moet doen in het zeldzame geval dat u echt een rond beeld met transparante hoeken nodig hebt.

## Waarom een vierkante uitsnijding in 90% van de gevallen het antwoord is

Apps die cirkelvormige avatar's weergeven, slaan geen ronde afbeeldingen op. Ze slaan uw vierkante (of rechthoekige) upload op en passen een CSS-cirkelvormig masker erbovenop toe. Een cirkel ingeschreven in een vierkant raakt het midden van elke rand, dus het zichtbare gebied is het vierkant minus de vier hoeken — ongeveer 21% van de afbeelding wordt verborgen.

Dat is het onderdeel dat mensen verkeerd begrijpen. Als u een foto uploadt waarin uw hoofd van rand tot rand het frame vult, zal het cirkelvormige masker de bovenkant van uw haar en beide oren afsnijden. Snijd uit voor de cirkel, niet voor het vierkant.

## Stap voor stap: een gecentreerde vierkante uitsnijding

1. Open het [uitsnijdgereedschap](/crop-image) in uw browser. Niets wordt geüpload — de afbeelding wordt op uw eigen apparaat verwerkt, dus een foto van uw gezicht verlaat uw laptop nooit.
2. Sleep een **1:1 vierkante** selectie. Vergrendel de aspectverhouding als het gereedschap dit biedt, zodat u niet 4 pixels ernaast zit en een platte avatar krijgt.
3. Plaats de selectie zo dat de belangrijke inhoud in het middelste derde zit. Voor een paspoortfoto: ogen ongeveer een derde naar beneden, en een zichtbare ruimte achtergrond boven het hoofd en aan beide zijden.
4. Exporteer en controleer het resultaat door je een cirkel in te beelden die erin is getekend. Alles wat een hoek raakt, verdwijnt.
5. Als het bestand groter is dan je nodig hebt, voer het uit via [formaat wijzigen](/resize-image) — 400×400 of 512×512 is voldoende voor bijna elke avatar-slot — en vervolgens [comprimeren](/compress-image) als er een uploadgrootteslimiet is.

Een snelle gezondheidstest: hou je duim over elke hoek van de geëxporteerde afbeelding. Als niets belangrijks onder je duim zit, zal de cirkelvormige uitsnijding er goed uitzien.

### Logo's en productafbeeldingen

Logo's zijn het lastigste geval, omdat een woordmerk breed is en een cirkel niet. Verklein niet het hele logo totdat het in de cirkel past — het ziet er dan uit als ontzettend klein. Snijd in plaats daarvan het pictogram- of monogramonderdeel uit, gecentreerd, met ademruimte. Als het logo op een achtergrond staat die je niet wilt, [verwijder eerst de achtergrond](/remove-background) en sla op als PNG zodat het transparante gebied aansluit bij de kleur die het platform gebruikt.

## Wanneer je echt een rond beeld nodig hebt

Er zijn enkele gevallen waarin een vierkant niet volstaat: een rond portret op een gekleurde dia plaatsen, een gedrukt pamflet, of een e-mailhandtekening waar geen CSS-masker bestaat. Opties, van eenvoudig tot complex:

- **PowerPoint / Google Slides / Canva:** voeg uw vierkante afbeelding in en gebruik vervolgens de vormuitsnijding ("Uitsnijden naar vorm → Ovaal"). Omdat uw afbeelding al vierkant is, wordt de ovaal een perfecte cirkel.
- **Webpagina's:** bewaar het vierkante bestand en voeg `border-radius: 50%` in CSS toe. Eén regel, geen beeldbewerking, en het bestand blijft kleiner.
- **Word of e-mailhandtekening:** voeg de afbeelding in, dan Afbeeldingsindeling → Uitsnijden naar vorm → Ovaal.

In elk van deze gevallen is het starten met een correct gecentreerde vierkante uitsnijding wat het resultaat opzettelijk laat ogen in plaats van per ongeluk de kop eraf.

## Opslaan als PNG bij transparantie

Als uw ronde afbeelding transparante hoeken heeft, moet het een PNG zijn — JPG heeft geen alfakanaal en vult de hoeken met wit. Als u van indeling moet wijzigen, verwerkt de [afbeeldingsconverter](/convert-image) PNG, JPG en WebP in-browser.

Nog een opmerking over privacy: profielfoto's zijn persoonlijk, en de meeste "gratis cirkeluitsnijdingsites" uploaden uw bestand naar een server om het te verwerken. Elk cutbg-gereedschap wordt volledig in uw browser uitgevoerd — geen upload, geen account, geen kopie van uw gezicht in de opslagemmer van iemand anders. Sluit het tabblad en het is weg.
