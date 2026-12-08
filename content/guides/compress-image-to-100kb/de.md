---
title: Ein Foto unter 100 KB bringen, ohne es zu ruinieren
updated: 2026-11-13
---

### Wie viele Pixel in 100 KB passen: gemessen

Wir haben zwei echte 12-Megapixel-Fotos von einem iPhone 13 Pro genommen (4032 × 3024). Eins ist eine unruhige Straßenszene, das andere ein Schild an einer schlichten Wand. Wir haben beide verkleinert und mit dem Canvas-Encoder von Chromium als JPG gespeichert — demselben Encoder, den diese Seite in Chrome und Edge nutzt. Größen in KB zu je 1.000 Byte. **Fett** heißt: passt unter 100 KB.

**Unruhige Straßenszene**

| Lange Seite | Qualität 92 % | 80 % | 60 % | 40 % |
|---|---|---|---|---|
| 4032 px (Original) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Schild an einer schlichten Wand**

| Lange Seite | Qualität 92 % | 80 % | 60 % | 40 % |
|---|---|---|---|---|
| 4032 px (Original) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Die Antwort auf „Wie viele Pixel sind 100 KB?“ lautet also: bei einem normalen Foto etwa **800–1.000 px an der langen Seite bei guter Qualität**. Viele feine Details wie Laub, Kies, Menschenmengen oder Wasser drücken dich ans untere Ende. Flächen wie Wände, Himmel oder ein schlichter Hintergrund erlauben mehr. Safari und Firefox nutzen andere JPEG-Encoder, dort fallen die Größen also etwas anders aus.

### Was diese Seite mit einem 12-MP-Foto macht

Das Ziel sind **100.000 Byte**. Das Tool probiert zuerst 92 % Qualität. Ist das zu groß, sucht es die höchste Qualität zwischen 92 % und 40 %, die passt. Passt selbst 40 % nicht, verkleinert es Breite und Höhe und sucht erneut. Unter 40 % geht es nie, weil JPEG dort in Blöcke zerfällt.

Bei den beiden Fotos oben ergaben die Standardeinstellungen:

| Foto | Ergebnis | Größe |
|---|---|---|
| Straßenszene | 1111 × 833 px bei etwa 48 % Qualität | 99,3 KB |
| Schild an der Wand | 1416 × 1062 px bei etwa 48 % Qualität | 99,9 KB |

Das sind so viele Pixel wie möglich bei ziemlich niedriger Qualität. Zeigt das Formular dein Foto ohnehin klein an, begrenz die Größe selbst, dann steigt die Qualität. Mit *Max. Seite (px)* auf 1.000 px in [Bild komprimieren](/compress-image) (Ziel 100 KB) kamen dieselben Fotos auf **61 %** und **80 %** Qualität.

### So wird die 100-KB-Datei sauberer

1. **Zuschneiden** auf das Wesentliche, etwa nur das Gesicht oder nur das Dokument. Nimm [Bild zuschneiden](/crop-image).
2. **Skalieren** auf etwa 1.000 px an der langen Seite mit [Bildgröße ändern](/resize-image), oder stell *Max. Seite (px)* in [Bild komprimieren](/compress-image) ein.
3. **Dann komprimieren**, hier.

Bleib bei Fotos bei JPG. PNG ist verlustfrei und bringt ein Foto in brauchbarer Größe selten unter 100 KB.

### 100 KB oder 100 KiB?

Ein Kilobyte kann 1.000 Byte oder 1.024 Byte bedeuten, und Upload-Formulare sagen fast nie, welches gemeint ist. Diese Seite zielt auf 100.000 Byte, den kleineren der beiden Werte, damit die Datei in jedem Fall durchgeht.

Deshalb steht im Ergebnis auch **98 KB**. Das Tool zeigt Größen in Einheiten zu 1.024 Byte an, und 100.000 Byte ÷ 1.024 = 97,7. Der Windows-Explorer rechnet genauso und zeigt ebenfalls 98 KB. Der Finder unter macOS nutzt Einheiten zu 1.000 Byte und zeigt dieselbe Datei deshalb mit 100 KB an. Mit der Datei ist alles in Ordnung.

### Wo 100-KB-Limits vorkommen

Ein Beispiel, das wir geprüft haben: Aktuelle Ausschreibungen für die IBPS-Bankprüfungen in Indien (2025–26) verlangen eine **handschriftliche Erklärung** als JPG mit 50–100 KB, etwa 800 × 400 px bei 200 DPI. Dieselben Ausschreibungen verlangen das Foto mit 20–50 KB und die Unterschrift mit 10–20 KB. Dafür nimmst du [50 KB](/compress-image) und [20 KB](/compress-image-to-20kb).

Die Limits ändern sich von Ausschreibung zu Ausschreibung, richte dich also immer nach der für deine Prüfung oder dein Portal.

### „Zwischen 50 KB und 100 KB“

Solche Bereiche sind häufig. Diese Seite zielt knapp unter den Höchstwert, ein großes Foto landet also meist etwas unter 100 KB, innerhalb des Bereichs. Achte auf diese Fälle:

- **Deine Datei liegt schon unter dem Limit.** Hat sie kein EXIF, GPS oder XMP, bekommst du sie unverändert zurück. Hat sie welche, wird sie ohne die Metadaten neu gespeichert, höchstens in ihrer ursprünglichen Größe. So oder so bleibt eine 30-KB-Datei bei etwa 30 KB. Liegt das unter dem Minimum, füg mit [Bildgröße ändern](/resize-image) Pixel hinzu (mehr Pixel heißt mehr Bytes) und prüf erneut.
- **Das Formular verlangt außerdem exakte Abmessungen**, etwa 800 × 400 px. Skalier zuerst genau darauf. Bei kleinen Größen passt das Foto oft schon in voller Qualität unter 100 KB.

### Wenn es trotzdem nicht klappt

- **Das Ergebnis bleibt PNG.** Dein Bild hat transparente Pixel (typisch bei Unterschriften und Logos), deshalb bleibt es PNG und wird nur in der Pixelgröße verkleinert. Braucht das Formular keine Transparenz, wandle es zuerst mit [PNG zu JPG](/convert-image) um.
- **Das Formular lehnt WebP ab.** Ein WebP bleibt hier WebP. Wandle es mit [WebP zu JPG](/convert-image) um.
- **iPhone-Fotos im HEIC-Format** kannst du direkt ablegen. Sie werden auf deinem Gerät dekodiert und kommen als JPG heraus.
- **Du brauchst ein anderes Limit.** Probier [50 KB](/compress-image) oder [20 KB](/compress-image-to-20kb) für strengere Grenzen. [150 KB](/compress-image) oder [200 KB](/compress-image) behalten spürbar mehr Details.

Du kannst mehrere Dateien auf einmal ablegen. Jede wird einzeln verarbeitet, und du bekommst eine ZIP-Datei. GPS- und Kameradaten werden aus jeder Ausgabedatei entfernt.
