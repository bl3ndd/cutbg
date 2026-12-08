---
title: "LinkedIn-postafbeelding 1200×627: linkvoorbeelden, fotoposts en onscherpte"
updated: 2026-11-13
---

### Wat deze preset maakt

Een afbeelding van precies **1200 × 627 pixels** — de liggende 1,91:1-vorm die LinkedIn gebruikt voor linkvoorbeelden en linkposts.

- **Vullen (bijsnijden)** — de standaard. Je afbeelding wordt geschaald tot hij het hele kader bedekt, en wat uitsteekt wordt aan beide kanten even ver weggesneden (boven en onder bij de meeste foto's).
- **Passen (niet bijsnijden)** — de hele afbeelding wordt geschaald tot hij in het kader past en de rest wordt opgevuld: **wit** bij JPG, **transparant** bij PNG en WebP.
- **Het formaat volgt je bestand:** JPG blijft JPG met 92% kwaliteit, PNG blijft PNG, iPhone-HEIC wordt JPG. In Safari wordt WebP een JPG (of PNG als er transparantie in zit), omdat Safari geen WebP kan opslaan.
- **Metadata wordt verwijderd** (EXIF, GPS) en het bestand krijgt een naam als `slide-linkedin-post.jpg`.

### Welk LinkedIn-formaat heb je echt nodig?

LinkedIn heeft verschillende regels voor verschillende soorten afbeeldingen. Dit staat op de helppagina's (gecontroleerd in november 2026):

| Gebruik | Specificatie van LinkedIn | Bestandslimiet |
|---|---|---|
| Linkvoorbeeld (`og:image` op je website) | minimaal 1200 × 627, aanbevolen verhouding 1,91:1 | 5 MB |
| Afbeelding bij een post met URL op een bedrijfspagina | 1,91:1 (1200 × 627), meer dan 200 px breed | 3 MB, PNG of JPEG |
| Foto geüpload in een persoonlijke post | minimaal 552 × 276; 1080 px breed aanbevolen; verhouding van 3:1 tot 4:5 | 5 MB |
| Gesponsorde advertentie met één afbeelding | 1200 × 628 liggend, 1200 × 1200 vierkant, 720 × 900 staand (4:5) | 5 MB, JPG/PNG/GIF |

Wat dat in de praktijk betekent:

- **Deel je een link, of stel je de voorbeeldafbeelding in voor je eigen site of blog?** 1200 × 627 is het juiste formaat — het is het minimum dat LinkedIn noemt voor `og:image`. Deze preset is daarvoor gemaakt.
- **Upload je een foto direct in een post?** 1200 × 627 mag (1,91:1 valt binnen het bereik van 3:1–4:5), maar het is de laagste vorm in de feed. Vierkante en staande afbeeldingen nemen meer schermhoogte in, vooral op telefoons. Voor vierkante of 4:5-staande afbeeldingen van 1080 px breed maken de presets [1080 × 1080](/resize-image-instagram-post) en [1080 × 1350](/resize-image) precies die formaten — de namen zeggen Instagram, maar het gaat om de pixels.
- **Profielbanner?** Dat is een andere vorm: [LinkedIn-banner, 1584 × 396](/resize-image).

Afbeeldingen buiten het bereik van 3:1–4:5 worden door LinkedIn gecentreerd en bijgesneden zodat ze passen. Let er ook op dat je foto's na het plaatsen niet meer kunt bewerken of van formaat kunt veranderen — maak de afbeelding in orde voordat je publiceert.

### Linkvoorbeelden vs. geüploade afbeeldingen

Die gedragen zich anders, en de meeste klachten over "de verkeerde afbeelding" komen doordat ze door elkaar worden gehaald.

**Linkvoorbeeld.** Plak je een URL, dan haalt LinkedIn de pagina op en leest de Open Graph-tags. De afbeelding komt uit de `og:image` van de website, niet van je computer. Om hem te veranderen vervangt de eigenaar van de site die afbeelding (liefst 1200 × 627, onder 5 MB) — daarna ververs je de kopie van LinkedIn met **Post Inspector**: voer de URL in en controleer het voorbeeld. Verversen geldt alleen voor nieuwe posts; bestaande posts houden hun oude voorbeeld. Verschijnt een correcte afbeelding toch niet, dan kan de site volgens LinkedIn het ophalen van de afbeelding blokkeren, of staat de afbeelding in een beveiligde map.

**Geüploade afbeelding.** Voeg je een afbeelding toe, dan wordt precies dat bestand getoond, in het formaat en de vorm die je hebt geüpload (binnen de verhoudingslimieten van LinkedIn). Deze preset werkt voor beide gevallen, maar alleen de geüploade afbeelding heb je zelf direct in de hand.

### Wat Vullen van je afbeelding afsnijdt

1,91:1 is breed, dus bij de meeste afbeeldingen gaat er iets af:

| Origineel | Vullen (bijsnijden) | Passen (niet bijsnijden) |
|---|---|---|
| Dia of screenshot van 1920 × 1080 (16:9) | ongeveer 7% van de hoogte weg | 1115 × 627, balken van ongeveer 43 px aan elke kant |
| Telefoonfoto van 4032 × 3024 (4:3) | 30% van de hoogte weg | 836 × 627, balken van 182 px aan elke kant |
| Staande foto van 3024 × 4032 | 61% van de hoogte weg | 470 × 627, balken van 365 px aan elke kant |
| Vierkant van 1080 × 1080 | 48% van de hoogte weg | 627 × 627, balken van 287 px aan elke kant |

Voor dia's en screenshots in 16:9 kost Vullen bijna niets. Bij staande foto's houdt Vullen alleen een strook uit het midden over, en Passen laat grote balken achter. Beter: snijd eerst het deel dat je wilt bij in [Afbeelding bijsnijden](/crop-image) (16:9 is daar de dichtstbijzijnde vaste verhouding; Vullen snijdt het kleine restje weg), of plaats de foto juist als staande afbeelding.

Balken van Passen zijn wit in een JPG. Op een witte kaart in de feed ziet dat er bewust uit; in de donkere modus niet. Stoort je dat, begin dan met een PNG — de balken blijven transparant — of snijd bij.

### Waarom LinkedIn-afbeeldingen wazig ogen

- **De bron was te klein.** LinkedIn zegt zelf dat kleine foto's met een lage resolutie in lage kwaliteit kunnen verschijnen. Deze preset vergroot een kleine afbeelding tot 1200 × 627, maar vergroten rekt alleen de pixels op — het kan geen detail toevoegen. Begin met minstens 1200 px breed.
- **Kleine tekst.** Dia's en infographics met piepkleine tekst worden onleesbaar op een telefoon, waar de afbeelding op een fractie van 1200 px wordt getoond. Minder woorden, grotere letters.
- **Herhaald opslaan.** Een screenshot van een screenshot, of een JPG die door meerdere apps opnieuw is opgeslagen, verzamelt compressie-artefacten. Exporteer de originele dia of het ontwerp direct naar PNG of JPG en wijzig het formaat daarna één keer.
- **Verkeerde vorm.** Past de afbeelding niet bij de vorm waarin hij wordt getoond, dan snijdt of schaalt LinkedIn hem opnieuw. Upload je precies het juiste formaat, dan voorkom je een tweede schaling.

Een JPG van 1200 × 627 op 92% blijft ruim onder elke limiet in de tabel hierboven. Een PNG van dat formaat kan ook niet boven 5 MB uitkomen (ongecomprimeerd is 1200 × 627 RGBA ongeveer 3 MB), al kan een foto met veel ruis die als PNG is opgeslagen dicht bij de limiet van 3 MB voor bedrijfspagina's komen — gebruik JPG voor foto's. Moet het kleiner, dan verkleint [Afbeelding comprimeren](/compress-image) de bestandsgrootte zonder de afmetingen te veranderen.

De afbeelding wordt in je browser verwerkt en nooit geüpload.
