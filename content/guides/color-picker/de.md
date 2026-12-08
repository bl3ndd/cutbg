---
title: "Farbe aus einem Bild auslesen: HEX, RGB und warum Werte abweichen"
updated: 2026-11-13
---

### Was die Pipette genau macht

Leg ein Foto, einen Screenshot oder ein Logo ab und klick darauf. Das Tool liest **ein Pixel** — das unter deinem Klick — und zeigt es als HEX (`#1e88e5`) und RGB (`rgb(30, 136, 229)`) an. **Kopieren** legt den HEX-Code in deine Zwischenablage. Direkt nach dem Laden wird das mittlere Pixel ausgewählt, damit du sofort einen Wert siehst.

Jede neue Farbe landet in einer Reihe mit bis zu acht zuletzt genutzten Farbfeldern. Ein Klick auf ein Farbfeld holt dessen HEX- und RGB-Wert zurück. So kannst du einen Button, seinen Rahmen und den Seitenhintergrund abgreifen und dann zu dem zurückgehen, den du brauchst.

Was sie nicht kann, damit du nicht danach suchst:

- **Kein Mitteln.** Es ist immer ein einzelnes Pixel, kein Durchschnitt aus 3×3 oder 5×5.
- **Keine Ausgabe in HSL, CMYK oder Pantone** — nur HEX und RGB.
- **Kein Auslesen außerhalb des Bildes.** Sie sieht nur die Datei, die du abgelegt hast, nicht den Rest deines Bildschirms.

Workarounds für all das stehen weiter unten. Noch ein Detail: Bilder über etwa 16,7 Megapixel (zum Beispiel ein 48-MP-Handyfoto) werden beim Laden verkleinert, und ein Hinweis sagt dir das. Dort ist jedes Pixel, auf das du klickst, schon eine Mischung aus ein paar Originalpixeln.

### Einzelnes Pixel vs. gemittelte Probe

Ein einzelnes Pixel ist genau richtig für flache Grafiken: Logos, UI-Screenshots, Illustrationen. Bei Fotos kann es täuschen, weil benachbarte Pixel sich durch Sensorrauschen, Textur und JPEG-Komprimierung unterscheiden. Zwei Klicks ein paar Pixel auseinander auf einer schlichten Wand liefern oft HEX-Codes, die in jedem Kanal um mehrere Einheiten abweichen.

Willst du die typische Farbe einer Fläche statt eines einzelnen Pixels:

1. Klick auf drei oder vier Stellen der Fläche und vergleich die Farbfelder; nimm das, das in der Mitte der Spanne liegt.
2. Oder verkleinere das Bild vorher mit [Bildgröße ändern](/resize-image) — beim Herunterskalieren werden benachbarte Pixel gemischt, sodass jedes Pixel einer kleinen Kopie praktisch ein Durchschnitt eines Blocks aus dem Original ist. Dann liest du die Farbe aus der kleinen Kopie aus.

Meide Kanten. Text und Formen sind geglättet (Antialiasing): Pixel entlang einer Kante sind eine Mischung aus Vorder- und Hintergrund. Ein Klick auf den Rand eines Buchstabens liefert also einen Zwischenton, den es im Design nirgends gibt.

### HEX, RGB und HSL

Alle drei beschreiben dieselbe sRGB-Farbe; sie werden nur unterschiedlich geschrieben.

| Format | Beispiel | Wo es verwendet wird |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, Brand Guides, Theme-Einstellungen |
| RGB | `rgb(30, 136, 229)` | CSS, Farbdialoge in Office, Schieberegler in Design-Tools |
| HSL | `hsl(208, 79%, 51%)` | CSS; praktisch für hellere/dunklere Varianten |

Die Pipette liefert HEX und RGB. Für HSL füg den HEX-Code in das Farbfeld von Figma, Photoshop oder den DevTools deines Browsers ein und stell dort das Format um. HSL lohnt den Extraschritt, wenn du Abstufungen einer Markenfarbe brauchst: Farbton und Sättigung behalten, nur die Helligkeit ändern.

### Warum die ausgelesene Farbe von dem abweichen kann, was du siehst

**Farbprofile.** Das Bild wird auf ein Canvas im sRGB-Farbraum gezeichnet — dem Browser-Standard und dem Farbraum, in dem CSS-HEX-Codes zu Hause sind. Trägt die Datei ein anderes Profil, wandelt der Browser jedes Pixel in sRGB um, bevor das Tool es liest. iPhone-Fotos sind als **Display P3** markiert, und Mac-Screenshots tragen das Profil des Displays, auf dem sie aufgenommen wurden (Display P3 bei aktuellen MacBooks oder das eigene Profil deines externen Monitors).

Wir haben das in Chrome geprüft: Ein PNG, gefüllt mit dem Wert `200, 60, 60` und als Display P3 markiert, wird als `#d92a34` (`217, 42, 52`) gelesen, nicht als `#c83c3c`. Dieselben Werte in einer Datei ohne Profil werden als `#c83c3c` gelesen. Das ist korrekt: `#d92a34` ist der sRGB-Code dafür, wie diese P3-Farbe tatsächlich aussieht. Es bedeutet aber, dass der HEX-Wert nicht zu den Rohzahlen in der Datei passt und auch nicht zu dem, was eine P3-fähige App wie Photoshop anzeigt, wenn sie in P3 arbeitet.

**Farben außerhalb von sRGB werden abgeschnitten.** Display P3 umfasst sattere Rot- und Grüntöne, als sRGB beschreiben kann. Im selben Test kamen reines P3-Rot und reines sRGB-Rot beide als `#ff0000` heraus, obwohl das P3-Rot auf einem P3-Bildschirm sichtbar intensiver aussieht. Wirkt eine kräftige Farbe in einem Foto stärker als ihr Farbfeld, liegt es daran — kein sRGB-HEX-Code kann sie wiedergeben.

**Transparente Pixel.** Ein vollständig transparentes Pixel wird als `#000000` gelesen. Ein halbtransparentes Pixel liefert seine eigene Farbe ohne den Hintergrund, auf dem es liegen würde — ein zu 50 % transparentes Blau wird als dieses Blau gelesen, nicht als die hellere Mischung, die du auf einer weißen Seite siehst. Lies die Farbe aus dem sichtbaren, deckenden Teil eines Logos aus.

### Farben von einer Website, App oder einem Spiel übernehmen

Mach einen Screenshot (Windows: **Win + Umschalt + S**; Mac: **Cmd + Umschalt + 4**; iPhone: Seitentaste + Lauter; die meisten Android-Handys: Ein/Aus + Leiser) und leg ihn hier ab.

- Night Shift, Nachtmodus und True Tone tönen das, was du *siehst*. Ein Farbfeld kann neben dem Original auf dem Bildschirm also daneben wirken. Vergleiche Farben mit ausgeschalteten Funktionen.
- Der Dark Mode einer Website ist ein komplett anderer Farbsatz — mach den Screenshot vom Theme, das du wirklich willst.
- In Spielen liest du die Farbe aus einem flachen UI-Element aus (einem Lebensbalken, einem Menü-Panel), nicht aus der 3D-Szene: Licht, Nebel und Post-Processing ändern die Farbe von Frame zu Frame.
- Bei einer Website steht der echte Wert im CSS. Rechtsklick auf das Element → **Untersuchen** und dort `color` oder `background-color` ablesen — das ist exakt, während ein Screenshot nur eine Darstellung davon ist.

### Farben außerhalb des Bildes auslesen

Chrome und Edge am Desktop (ab Version 95) unterstützen die **EyeDropper API**, mit der eine Webseite jedes Pixel auf deinem Bildschirm auslesen kann. Firefox, Safari und mobile Browser unterstützen sie nicht, und dieses Tool nutzt sie nicht. Stattdessen kannst du Folgendes verwenden:

- **DevTools in Chrome/Edge:** Öffne ein beliebiges Farbfeld im Bereich Styles und nutz das Pipetten-Symbol.
- **Windows:** PowerToys **Farbwähler** (Color Picker), Standard-Tastenkürzel **Win + Umschalt + C**. Er kopiert standardmäßig HEX und speichert einen Verlauf von 20 Farben.
- **Mac:** **Digital Color Meter** (Programme → Dienstprogramme). Stell das Einblendmenü auf sRGB, damit die Werte zu CSS passen, und kopiere mit **Umschalt + Cmd + C**.

### Kontrast für Barrierefreiheit prüfen

Wählst du eine Textfarbe und ihren Hintergrund aus, prüf das Paar vor der Verwendung gegen die WCAG:

| Stufe | Normaler Text | Großer Text (ab 18 pt oder ab 14 pt fett) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Icons, Rahmen von Eingabefeldern und andere UI-Elemente brauchen 3:1 gegenüber dem, was daneben liegt. Die Schwellenwerte werden nicht gerundet, 4,49:1 fällt bei AA also durch. Lies beide Farben hier aus, füg die zwei HEX-Codes in einen Kontrastprüfer ein, und wenn das Verhältnis nicht reicht, dunkle den Text ab, indem du die HSL-Helligkeit um ein paar Punkte senkst. Lies Textfarben aus der Mitte eines Buchstabenstrichs aus, nicht vom Rand, sonst lässt das Antialiasing den Kontrast niedriger wirken, als er ist.

### Passende Tools

- Das Motiv freistellen und dann ohne Hintergrund auslesen: [Bildhintergrund entfernen](/remove-background).
- Ein kleines Detail isolieren, damit es sich leichter anklicken lässt: [Bild zuschneiden](/crop-image).
- Eine ausgelesene Farbe als Hintergrund des Apple-Touch-Icons im [Favicon-Generator](/favicon-generator) verwenden.
