---
title: PDF zu JPG — mit der Auflösung hinter jeder Qualitätsstufe
updated: 2026-11-13
---

### Was du bekommst

Jede Seite des PDFs wird als Bild gerendert, entweder als JPG oder als PNG. Eine einzelne Seite wird als ein Bild heruntergeladen. Ab zwei Seiten bekommst du `pages.zip`, mit Dateinamen nach deinem PDF: `report-page-1.jpg`, `report-page-2.jpg` und so weiter. Das Ergebnisfeld zeigt eine Vorschau der ersten sechs Seiten, damit du vor dem Herunterladen prüfen kannst.

Dabei werden **ganze Seiten** zu Bildern, mit Text, Bildern und allem. Die im PDF eingebetteten Fotos werden nicht in ihrer Originalauflösung herausgelöst.

### Was „Standard“, „Hoch“ und „Maximal“ bedeuten

PDF-Seiten werden in Punkt gemessen, 72 pro Zoll. Die Qualitätsstufe multipliziert diesen Wert, jede Stufe entspricht also einem festen DPI-Wert:

| Stufe | DPI | Seite US Letter | Seite A4 |
|---|---|---|---|
| Standard | 72 | 612 × 792 px | 595 × 841 px |
| **Hoch** (Standard) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Maximal | 216 | 1836 × 2376 px | 1785 × 2525 px |

Welche du nehmen solltest:

- **Standard (72 DPI):** Miniaturen, eine Vorschau im Chat oder auf einer Folie, ein schneller Blick auf eine Seite am Handy. Kleiner Text wird unscharf.
- **Hoch (144 DPI):** die Wahl für den Alltag. Fließtext ist im Vollbild sauber lesbar, und es passt für Upload-Formulare, die „ein Foto des Dokuments“ wollen, und zum Einfügen einer Seite in eine Präsentation.
- **Maximal (216 DPI):** zum Heranzoomen an Kleingedrucktes, Tabellen und Zeichnungen, zum Ausschneiden nur eines Teils der Seite oder zum Drucken zu Hause in vernünftiger Größe.

Eine Option mit 300 DPI gibt es nicht. Für den professionellen Druck schick das PDF selbst. Es druckt schärfer als jedes daraus erstellte Bild.

Änderst du Format oder Qualität, wird das ganze Dokument sofort neu gerendert.

### JPG oder PNG?

JPGs werden mit Qualität 92 gespeichert, einer hohen Stufe, bei der Kompressionsartefakte kaum auffallen. PNG ist verlustfrei. Keins von beiden behält Transparenz: Beide bekommen den weißen Seitenhintergrund, den ein PDF-Reader anzeigt.

Wir haben beide Formate an zwei Arten von Seiten gemessen, in Chromium mit demselben Rendering-Code wie diese Seite. Die eine war eine dicht beschriebene Textseite, die andere ein Büroscan mit 300 DPI, beide im Format US Letter:

| Stufe | Textseite: JPG | Textseite: PNG | Scanseite: JPG | Scanseite: PNG |
|---|---|---|---|---|
| Standard | 196 KB | 209 KB | 163 KB | 835 KB |
| Hoch | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Maximal | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

Das Fazit:

- Bei **Scans und Fotoseiten** ist JPG 4- bis 6-mal kleiner, ohne sichtbaren Nachteil. Nimm JPG.
- Bei **Text, Diagrammen und Screenshots von Folien** liegen die Größen nah beieinander, und PNG hält die Buchstabenkanten perfekt scharf. Nimm PNG, wenn du das Bild bearbeiten oder heranzoomen willst. [PDF zu PNG](/pdf-to-png) ist derselbe Konverter mit PNG-Ausgabe.
- Die meisten Upload-Formulare, die „nur JPG“ verlangen, akzeptieren ein JPG in der Stufe Hoch. Wenn deins die Dateigröße begrenzt, vergleich mit der Tabelle oben. Ein einseitiges JPG eines normalen Dokuments in der Stufe Hoch liegt meist deutlich unter 1 MB.

### Nur einige Seiten umwandeln

Das Tool wandelt immer alle Seiten um. Für eine Seite aus einem langen Dokument schneidest du sie zuerst mit [PDF teilen](/split-pdf) heraus (*Seiten extrahieren* wählen, Seitenzahl eingeben) und wandelst dann diese kleine Datei um. Das geht auch schneller, denn ein 200-seitiges Dokument in der Stufe Maximal kann im Browser eine Weile dauern, besonders auf dem Handy.

### So wird das Ergebnis sauber

- **Unscharfer Text im Bild?** Wechsle zu Maximal, oder prüf, ob das PDF von Anfang an ein Scan mit niedriger Auflösung war. Rendern kann keine Details hinzufügen, die nicht da sind.
- **Bild liegt quer?** Die Seite hat dieselbe Drehung, die sie in deinem PDF-Reader zeigt. Korrigiere das PDF zuerst mit [PDF drehen](/rotate-pdf) oder dreh das Bild danach mit [Bild drehen & spiegeln](/rotate-image).
- **„Seite N konnte nicht gerendert werden.“** Browser begrenzen die Bildgröße (auf dem iPhone etwa 16,7 Megapixel). Übergroße Seiten wie Poster, Karten und CAD-Zeichnungen werden automatisch passend verkleinert. Scheitert eine trotzdem, ist dem Gerät der Speicher ausgegangen. Versuch eine niedrigere Stufe oder einen Computer.
- **Passwortgeschütztes PDF?** Das lässt sich hier nicht öffnen. Öffne es mit dem Passwort in deinem Reader, speichere über Drucken → Als PDF sichern eine entsperrte Kopie und wandle diese um.
- **Fehlende Schriften oder seltsame Zeichen?** Der Renderer bringt Standardschriften und asiatische Zeichentabellen mit, sodass Dokumente auf Chinesisch, Japanisch oder Koreanisch korrekt dargestellt werden, auch wenn die Schriften nicht eingebettet sind.

### Auf dem Handy

Auf dem iPhone landen Downloads unter Dateien → Downloads. Tipp dort auf eine ZIP-Datei, um sie zu entpacken, und teile die Bilder dann in Fotos, wenn du sie in deiner Mediathek haben willst. Unter Android landet alles in Downloads.

### Der umgekehrte Weg

Du hast die Bilder geändert und brauchst wieder ein PDF? [JPG zu PDF](/jpg-to-pdf) setzt sie wieder zusammen, ein Bild pro Seite. Um ein scanlastiges PDF ohne Umwandlung zu verkleinern, nimm [PDF komprimieren](/compress-pdf).
