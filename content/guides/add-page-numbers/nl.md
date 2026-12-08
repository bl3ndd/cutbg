---
title: Zo voeg je paginanummers toe aan een PDF
updated: 2026-11-13
---

### Wat je kunt instellen

Sleep een PDF in het vak hierboven en hij wordt meteen genummerd met de standaardinstellingen: onder in het midden, beginnend bij 1. Pas je een optie aan, dan nummert de tool opnieuw vanaf je originele bestand, dus je krijgt nooit twee nummers op elkaar op één pagina. Download het resultaat als `numbered.pdf`.

| Optie | Keuzes |
|---|---|
| **Positie** | Onder midden, rechtsonder, linksonder, boven midden, rechtsboven, linksboven |
| **Beginnen bij** | Elk heel getal vanaf 0. Laat je het leeg, dan begint het bij 1 |
| **Totaal tonen (1 / N)** | Uit: `1`, `2`, `3`. Aan: `1 / 12`, `2 / 12`, `3 / 12` |

Wat je niet kunt aanpassen: het nummer is altijd 11 pt Helvetica in donkergrijs, op ongeveer 1 cm (28 pt) van de randen. Er is geen voorvoegsel "Pagina", geen formulering als "Pagina X van Y" (het totaal verschijnt als `X / Y`) en geen keuze voor lettertype of kleur. Wil een klant per se letterlijk "Pagina 3 van 12" zien, dan kan deze tool dat niet.

### Hoe de nummers worden geplaatst

- **Elke pagina krijgt een nummer**, ook de eerste. Verderop lees je hoe je een voorblad zonder nummer laat.
- **Elke pagina wordt apart gemeten.** In een bestand met A4-, Letter- en liggende pagina's door elkaar staat "rechtsonder" in de rechteronderhoek van elke pagina, niet op een vaste plek die van pagina één is overgenomen.
- **Gedraaide en bijgesneden pagina's gaan goed.** De tool berekent hoe de pagina er echt uitziet in een PDF-lezer (na een opgeslagen rotatie en bijsnijding) en zet het nummer rechtop aan de rand die je kiest. Is een liggende scan opgeslagen als gedraaide staande pagina, dan staat het nummer toch onderaan zoals jij hem leest.
- **Het nummer is echte tekst** die bovenop de pagina wordt gezet. Je kunt erop zoeken en hem selecteren, en hij komt over alles heen wat er al staat. Er zit geen wit vlak achter.

Dat laatste is belangrijk als de pagina al een voettekst heeft. Kies een positie die op de meeste pagina's leeg is (een bovenhoek is vaak vrij), anders overlapt het nieuwe nummer de oude voettekst. Op donkere pagina's, zoals dia's met een zwarte achtergrond, is het grijze nummer slecht leesbaar.

### Beginnen bij een ander nummer

**Beginnen bij** bepaalt het nummer op de eerste pagina. Er worden geen pagina's overgeslagen. Een paar veelvoorkomende situaties:

- **Het bestand is deel 2 van een langer document.** Deel 1 eindigde op pagina 40, dus begin je bij 41. Met *Totaal tonen* aan is het tweede getal het laatste paginanummer, niet het aantal pagina's: een bestand van 20 pagina's dat begint bij 41 toont `41 / 60`, `42 / 60` … `60 / 60`.
- **Het voorblad moet meetellen maar geen nummer tonen.** De tool kan geen pagina overslaan, dus haal je het voorblad eruit, nummer je de rest vanaf 2 en voeg je ze weer samen. De stappen staan hieronder.
- **Je wilt dat het voorblad pagina 0 is.** Begin bij 0. Het voorblad toont `0` en de volgende pagina `1`. Dit is de enige manier om "de eerste inhoudspagina is 1" te krijgen zonder te splitsen, maar op het voorblad staat dan wel zichtbaar een 0.

### De eerste pagina zonder nummer laten

1. Open [PDF splitsen](/split-pdf) en gebruik *Pagina's extraheren* twee keer: één keer voor `1` (het voorblad) en één keer voor `2-N` (de rest).
2. Nummer het tweede bestand hier. Begin bij 1 als het voorblad niet meetelt, of bij 2 als het wel meetelt.
3. Voeg het voorblad en het genummerde bestand samen met [PDF samenvoegen](/merge-pdf). Controleer voor het downloaden dat het voorblad bovenaan de lijst staat.

Hetzelfde werkt voor het overslaan van een inhoudsopgave of bijlage: splits het deel af dat geen nummers mag krijgen, nummer de rest en voeg alles weer samen.

### Eerst samenvoegen, dan nummeren

Maak je van meerdere bestanden één document, voeg ze dan **voor** het nummeren samen. Nummer je elk bestand apart, dan krijg je meerdere reeksen die elk bij 1 beginnen. Nummer je het samengevoegde bestand, dan krijg je één doorlopende reeks. Voeg je later pagina's toe of haal je er weg, dan worden de geplaatste nummers niet bijgewerkt. Verwijder pagina's met [PDF-pagina's verwijderen](/delete-pdf-pages) in de versie zonder nummers en nummer daarna opnieuw.

### Geplaatste nummers vs. paginalabels

Een PDF kan ook **paginalabels** bevatten: een onzichtbare instelling die de PDF-lezer vertelt wat hij in het paginavak moet tonen, zoals `i, ii, iii` voor de voorwerk-pagina's en daarna `1, 2, 3`. Deze tool komt daar niet aan. Hij zet zichtbare nummers op de pagina's en laat bestaande labels zoals ze waren. Het is dus normaal dat het paginavak van je lezer `iv` zegt terwijl op de pagina zelf `4` staat. Wie een geprinte versie of papier leest, ziet alleen het geplaatste nummer.

### En Bates-nummering?

Bates-nummering is de juridische variant van paginanummering. Elke pagina in een set documenten (bijvoorbeeld een stukkenproductie in een procedure) krijgt een unieke code, meestal een voorvoegsel voor de zaak of partij plus een nummer met voorloopnullen, zoals `SMITH000123`. De nummers lopen door over alle documenten in de set, niet per bestand.

Deze tool kan geen voorvoegsels of voorloopnullen toevoegen, dus echte Bates-nummers maakt hij niet. Wat hij *wel* kan, is een gewone reeks laten doorlopen over meerdere bestanden: nummer het eerste bestand vanaf 1, noteer het laatste nummer en laat het volgende bestand één hoger beginnen. Of voeg eerst alles samen en nummer het in één keer. Voor een echte juridische productie gebruik je een tool met een volwaardige Bates-functie, omdat het formaat meestal door de rechtbank of de wederpartij wordt bepaald.

### Voordat je het verstuurt

- Scroll één keer door `numbered.pdf`. Let op pagina's waar het nummer bovenop bestaande tekst valt.
- Moet je ook pagina's draaien, doe dat dan eerst met [PDF draaien](/rotate-pdf) en nummer daarna. Nummers die je vóór het draaien plaatst, draaien mee met de pagina en komen op de zijkant terecht.
- Bladwijzers, formuliervelden, paginalabels en de titel blijven behouden in het genummerde bestand. Een digitale handtekening niet: elke wijziging aan een ondertekend bestand maakt die ongeldig, dus nummer vóór het ondertekenen.
- Versleutelde PDF's worden geweigerd, ook als ze zonder wachtwoord opengaan maar bewerken blokkeren. Print het bestand naar een nieuwe PDF en nummer die kopie.
