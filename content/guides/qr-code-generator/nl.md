---
title: "QR-codes die nooit verlopen: soorten, printformaat en wat erin zit"
updated: 2026-11-30
---

### Wat de generator maakt

Kies een soort, vul de velden in en de preview wordt opnieuw getekend terwijl je typt. Er zijn zes soorten:

- **Link** — een webadres. Typ je `example.com` zonder `https://`, dan wordt dat voor je toegevoegd; anders tonen veel telefooncamera's de code als gewone tekst in plaats van aan te bieden hem te openen.
- **Tekst** — al het andere, gecodeerd precies zoals je het typt: een notitie, een serienummer, een kort bericht.
- **Wifi** — netwerknaam, wachtwoord en soort beveiliging. Telefoons bieden aan om verbinding te maken zonder dat iemand het wachtwoord hoeft in te typen.
- **Contact** — een contactkaart (vCard 3.0): naam, telefoon, e-mail, bedrijf, functie, website, adres. Telefoons bieden aan om hem als nieuw contact op te slaan.
- **E-mail** — opent een nieuwe e-mail met het adres, en eventueel het onderwerp en de tekst, al ingevuld.
- **Sms** — opent een sms naar een nummer, eventueel met het bericht al uitgeschreven.

Je kunt een **PNG** (1024 × 1024 px) downloaden of een **SVG**, die op elk formaat scherp blijft. Je kunt de kleur van de code en de achtergrond, de marge en de foutcorrectie aanpassen, en een logo in het midden zetten.

Wat hij niet doet, zodat je er niet naar gaat zoeken:

- **Geen dynamische codes.** Je kunt na het printen niet meer veranderen waar een code naartoe leidt (waarom, lees je hieronder).
- **Geen scanstatistieken.** Niemand telt de scans — wij niet, en ook geen trackinglink.
- **Geen batchgeneratie** van honderden codes uit een spreadsheet. Eén code tegelijk.

### Statisch vs. dynamisch: waarom deze nooit verlopen

Er zijn twee soorten QR-codes. Een **statische** code bevat de inhoud zelf: de link, het wifi-wachtwoord of de contactkaart staat in het zwart-witte patroon. Een **dynamische** code bevat een korte link naar een dienst, en die dienst stuurt door naar je echte adres. Dankzij die doorverwijzing kun je de bestemming later aanpassen en scans tellen — en daardoor werkt de code ook niet meer als de dienst stopt, of als een gratis proefperiode afloopt en de doorverwijzing wordt uitgezet.

Elke code hier is statisch. Er zit niets tussen de code en de inhoud, dus hij werkt zolang de inhoud werkt: een link werkt zolang de pagina online staat, een wifi-code werkt tot je het wachtwoord verandert. De keerzijde is dat een typfout blijvend is. Scan de preview met je telefoon voordat je een hele oplage print.

### Wat er echt in elke soort zit

De formaten zijn de standaarden die telefooncamera's begrijpen, dus je kunt controleren wat een code bevat:

| Soort | Gecodeerd als |
|---|---|
| Wifi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Contact | `BEGIN:VCARD` … `END:VCARD`, versie 3.0 |
| E-mail | `mailto:<address>?subject=…&body=…` |
| Sms | `sms:<number>?body=…` |

Een paar details waardoor codes goed scannen:

- In wifi-codes krijgen de tekens `\ ; , : "` in een netwerknaam of wachtwoord een backslash ervoor. Zonder die backslash zou een wachtwoord als `cafe;2024` bij de puntkomma worden afgekapt, en zou de telefoon het verkeerde wachtwoord proberen.
- **Verborgen netwerk** voegt `H:true` toe, zodat telefoons zoeken naar een netwerk dat zijn naam niet uitzendt.
- Een open netwerk (beveiliging 'Geen') krijgt helemaal geen wachtwoord.
- Lege contactvelden worden weggelaten, zodat de code kleiner blijft. Spaties, streepjes en haakjes worden uit telefoonnummers gehaald.

### Hoe groot de code wordt

Hoe meer je codeert, hoe meer vierkantjes (modules) de code nodig heeft. Gemeten met deze generator:

| Inhoud | Grootte | L | M | Q | H |
|---|---|---|---|---|---|
| Korte link | 23 bytes | 25 | 25 | 29 | 29 |
| Link naar een pagina | 39 bytes | 29 | 29 | 33 | 37 |
| Link met trackingparameters | 108 bytes | 41 | 45 | 49 | 57 |
| Wifi-netwerk | 44 bytes | 29 | 33 | 33 | 37 |
| Contact met naam, bedrijf, telefoon, e-mail, website | 157 bytes | 49 | 53 | 61 | 69 |

De getallen zijn modules per zijde, zonder de marge. Eén code kan maximaal 2953 bytes bevatten bij L en 1273 bij H. Daarboven meldt de generator dat de gegevens te lang zijn.

Letters buiten het Latijnse alfabet nemen meer ruimte in: één Thais of Japans teken is 3 bytes, dus een Thaise zin levert een dichtere code op dan een Engelse van dezelfde lengte.

### Printen: formaat, marge, contrast

**De vuistregel 10:1.** Een telefoon kan scannen vanaf ongeveer tien keer de breedte van de code. Een code die je leest vanaf 30 cm (een visitekaartje, een menukaart) moet ongeveer 3 cm zijn; vanaf 1 m (een poster) ongeveer 10 cm; vanaf 3 m (een etalage) ongeveer 30 cm. Dat is het minimum. Bij weinig licht of met oudere telefoons maak je hem groter.

**De grootte van de modules telt meer dan die van de code.** Bij 3 cm breed heeft een linkcode van 29 modules modules van ongeveer 1 mm, en dat is heel veilig. Een contactkaart van 69 modules op niveau H krijgt modules van ongeveer 0,43 mm, en dat is op goedkope printers op het randje. Wordt een contactcode erg dicht, laat dan velden weg die je niet nodig hebt, verlaag de foutcorrectie of print hem groter.

**PNG of SVG.** De PNG is 1024 px breed: genoeg voor schermen en voor afdrukken tot ongeveer 8,7 cm bij 300 dpi. Voor alles wat groter is, of als een drukkerij om vectorbestanden vraagt, gebruik je de SVG.

**Laat de marge staan.** De standaard vraagt om een lege rand van vier modules rond de code, en dat is hier de standaardinstelling. Scanners vinden daarmee de randen van de code. Die rand wegknippen, of tekst of een kader direct tegen de code zetten, is een veelvoorkomende reden dat een geprinte code niet scant. Zet hem alleen op 0 als je de witruimte zelf in je ontwerp toevoegt.

**Donker op licht.** Scanners vergelijken helderheid, geen kleurtint. De generator waarschuwt je als de code lichter is dan de achtergrond (een omgekeerde code die veel scanners niet kunnen lezen) of als het contrast lager is dan 3:1. Een marineblauwe code op wit is prima. Een middenblauwe code op middengrijs niet, ook al lijkt hij voor jou goed leesbaar.

### Foutcorrectie en logo's

Foutcorrectie is extra, overbodige data waarmee een scanner een beschadigd of bedekt deel van de code kan herstellen: ongeveer **7% bij L, 15% bij M, 25% bij Q en 30% bij H**. Meer correctie betekent een dichtere code. M is de standaard, omdat die normale slijtage aankan zonder de code vol te proppen.

Als je een logo toevoegt, neemt dat 20% van de breedte van de code in en staat het op een vlak in de achtergrondkleur. De foutcorrectie springt dan naar **H** en blijft daar tot je het logo verwijdert. Het logo wordt vanuit het midden vierkant bijgesneden. Een logo met een eigen achtergrond ziet er meestal beter uit als je eerst [de achtergrond verwijdert](/remove-background) of er een [ronde versie](/circle-crop) van maakt.

Een logo gebruikt een deel van het foutcorrectiebudget, waardoor er minder ruimte overblijft voor vuil, vouwen en schittering. Test altijd de geprinte code met een scan, niet alleen die op het scherm.

### Privacy

Alles gebeurt in je browser. Wifi-wachtwoorden, telefoonnummers en links worden nergens heen gestuurd: er is geen server die de code maakt en geen account.

Wil je meerdere codes op één printbaar vel, download ze dan als PNG en voeg ze samen met [afbeelding naar PDF](/image-to-pdf).
