---
title: Zo onderteken je een PDF, en wat een getekende handtekening echt is
updated: 2026-11-13
---

### Zo werkt ondertekenen hier

1. **Sleep de PDF erin.** De tool telt de pagina's en kiest alvast de **laatste pagina**, waar de handtekeningregels meestal staan.
2. **Teken je handtekening** in het witte vak met een muis, trackpad, vinger of stylus. Met **Wissen** veeg je hem weg, zodat je het opnieuw kunt proberen.
3. **Kies de pagina** en daarna **waar hij komt**: rechtsonder (standaard), linksonder, rechtsboven of linksboven.
4. **Stel de grootte in** met de schuifregelaar.
5. Klik op **Handtekening plaatsen** en download `signed.pdf`.

De handtekening wordt in donkere inkt op een **transparante achtergrond** gezet, dus hij ligt bovenop lijnen, stempels of een gedrukte naam zonder wit vlak eromheen.

### De plaatsing in exacte cijfers

- **Alleen in de hoeken**, met 24 punten afstand (ongeveer 8,5 mm of ⅓ inch) tot de randen. Je kunt de handtekening niet naar een bepaalde regel slepen. Staat de handtekeningregel midden op de pagina, dan komt deze tool daar niet terecht.
- **De grootte** loopt van 12% tot 50% van de paginabreedte, standaard 28%. Op een US Letter-pagina is 28% ongeveer 2,4 inch breed, op A4 ongeveer 5,9 cm.
- **De hoogte is een derde van de breedte**, omdat het hele tekenvak wordt geplaatst, inclusief lege ruimte. Teken je klein in één hoek van het vak, dan komt de handtekening klein en uit het midden uit. Vul het vak.
- **Gedraaide en bijgesneden pagina's gaan goed.** De plaatsing volgt de pagina zoals je die in een PDF-lezer ziet, dus op een liggende of gedraaide scan komt de handtekening toch rechtop in de hoek die je kiest.

### Meerdere pagina's of meerdere ondertekenaars

Elke ronde zet één handtekening op één pagina. Wil je elke pagina parafen of een tweede ondertekenaar toevoegen, onderteken dan één keer, laad `signed.pdf` opnieuw in en herhaal. Elke ronde voegt een handtekening toe bovenop de eerdere.

Er is geen getypte handtekening, datumveld of tekstvak. Moet de datum naast je naam, dan is de eerlijke oplossing om die samen met je handtekening in het tekenvak te schrijven.

### Wat een getekende handtekening juridisch is, en wat niet

Dit is een gewone uitleg, geen juridisch advies.

**Wat het is: een elektronische handtekening in de alledaagse juridische betekenis.** In de VS zegt de ESIGN Act dat een handtekening of contract "may not be denied legal effect … solely because it is in electronic form" (geen rechtsgevolg mag worden ontzegd enkel omdat het elektronisch is) bij transacties in de handel tussen staten of met het buitenland. De wet definieert een elektronische handtekening breed: een geluid, symbool of proces dat aan een document is gekoppeld en "executed or adopted by a person with the intent to sign" (door iemand is uitgevoerd of aangenomen met de bedoeling te ondertekenen). Een getekende afbeelding van je handtekening op een PDF valt onder die definitie. In de EU zegt eIDAS (artikel 25) dat een elektronische handtekening niet als bewijs mag worden geweigerd alleen omdat hij elektronisch is, of omdat hij niet het hoogste, "gekwalificeerde" niveau heeft.

**Wat het niet is:**

- **Het is geen digitale handtekening.** Geen certificaat, geen verzegeling tegen manipulatie, geen audittrail die vastlegt wie wanneer heeft getekend. Iedereen met een PDF-editor kan het document later aanpassen of de afbeelding van de handtekening kopiëren, en niets in het bestand zou dat laten zien.
- **In de EU staat het niet automatisch gelijk aan inkt op papier.** Alleen een *gekwalificeerde* elektronische handtekening, gemaakt met een gecertificeerd middel of via een gecertificeerde aanbieder, heeft die status volgens de wet. Een eenvoudige handtekening als deze is toelaatbaar als bewijs, maar de rechter beslist hoeveel gewicht hij krijgt.
- **Het wordt niet voor alles geaccepteerd.** ESIGN zelf sluit onder meer testamenten en testamentaire trusts uit, adoptie, echtscheiding en andere familierechtelijke zaken, gerechtelijke stukken, en bepaalde kennisgevingen zoals over executie, uitzetting of het afsluiten van nutsvoorzieningen. Banken, overheden en notarissen hebben daarnaast vaak hun eigen regels.

In de praktijk werkt een getekende handtekening voor wat de meeste mensen ondertekenen: huurcontracten, geheimhoudingsverklaringen, freelancecontracten, formulieren van school en HR, ontvangstbevestigingen. Vraagt de andere partij om een "digitale handtekening", een "gekwalificeerde handtekening" of ondertekening via een bepaald platform, gebruik dan wat ze vragen.

### PDF's die al ondertekend zijn

De tool bouwt het bestand opnieuw op bij het opslaan. Heeft de PDF al een handtekening **op basis van een certificaat** (het soort dat in Acrobat een balk toont met "ondertekend en alle handtekeningen zijn geldig"), dan zorgt een getekende handtekening er meestal voor dat die handtekening als ongeldig of gewijzigd wordt getoond. Vraag de afzender hoe je mee moet ondertekenen. PDF's met een wachtwoord worden direct geweigerd, met uitleg over hoe je een ontgrendelde kopie maakt.

### Je echte inkthandtekening gebruiken

Sommige mensen gebruiken liever de handtekening die ze op papier zetten dan een die met een muis is getekend. Een foto daarvan kun je omzetten in een schone afbeelding:

1. Teken op gewoon wit papier met een donkere pen en fotografeer het bij gelijkmatig licht, van dichtbij, zonder schaduw van je telefoon.
2. Haal de foto door [Achtergrond van afbeelding verwijderen](/remove-background). Je krijgt een PNG zonder het papier (opgeslagen met het achtervoegsel `-nobg`). Zoom in en controleer de dunne lijnen en de uiteinden van letters voordat je erop vertrouwt. Achtergrondverwijdering is afgestemd op foto's, en fijne penlijnen zijn het lastigste geval.
3. Werk de randen bij met [Afbeelding bijsnijden](/crop-image).

De tool PDF ondertekenen hier **accepteert nog geen geüploade handtekeningafbeelding**, alleen een getekende. De transparante PNG werkt wel overal waar je een afbeelding kunt invoegen: Word, Google Docs, e-mailhandtekeningen of PDF-apps die een afbeelding van een handtekening accepteren. Op een Mac kan Voorvertoning ook direct een inkthandtekening vastleggen: open de markeringsbalk, klik op **Onderteken**, kies **Camera** en houd het ondertekende papier voor de camera.

### Verwante tools

- Nummer de pagina's van een contract vóór het ondertekenen: [Paginanummers toevoegen aan PDF](/add-page-numbers)
- Haal pagina's weg die niet mee moeten: [PDF-pagina's verwijderen](/delete-pdf-pages)
- Voeg de ondertekende pagina's samen met bijlagen: [PDF samenvoegen](/merge-pdf)
