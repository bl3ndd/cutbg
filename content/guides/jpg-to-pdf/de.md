---
title: Scans, Belege und Dokumentfotos in ein PDF umwandeln
updated: 2026-11-13
---

### Wofür dieses Tool gedacht ist

Der übliche Fall: Du hast ein paar Seiten fotografiert oder gescannt, etwa ein unterschriebenes Formular, Belege für eine Spesenabrechnung oder die Seiten eines Ausweises oder Zeugnisses, und jemand will **ein PDF**. Wähl die JPG- oder PNG-Dateien aus, und jede wird zu einer Seite in einem einzigen PDF, das als `images.pdf` heruntergeladen wird.

### Schritte

1. Klick auf **Bilder auswählen** und markiere alle Seiten auf einmal (Strg/Cmd-Klick oder Umschalt-Klick), oder zieh sie in das Feld.
2. Prüf die Zeile unter dem Button: Sie zeigt, wie viele Bilder ausgewählt wurden, eine Seite pro Bild.
3. Wähl eine Seitengröße (siehe unten). Das PDF wird bei jeder Änderung neu erstellt.
4. Herunterladen, dann das PDF öffnen und durchblättern, bevor du es verschickst.

### Die richtige Seitenreihenfolge

Die Seiten erscheinen **in der Reihenfolge, in der der Browser die Dateien übergibt**. Es gibt keinen Bildschirm zum Umsortieren per Ziehen, also leg die Reihenfolge fest, bevor du die Dateien auswählst:

- **Benenne die Dateien mit führenden Nullen**, etwa `01.jpg`, `02.jpg` … `10.jpg`. Ohne die Nullen kann `10.jpg` vor `2.jpg` einsortiert werden.
- **Wähl sie in einem nach Namen sortierten Ordner aus**, und zwar alle auf einmal.
- **Prüf das Ergebnis.** Ist eine Seite an der falschen Stelle, geht es meist schneller, den Namen zu korrigieren und die Dateien neu auszuwählen, als das PDF nachträglich zu bearbeiten.
- **Eine Seite vergessen?** Wähl den kompletten Satz noch einmal aus. Eine neue Auswahl ersetzt die alte, sie ergänzt sie nicht.

Um dieses PDF mit einem anderen PDF zu verbinden (zum Beispiel ein Anschreiben plus gescannte Anlagen), erstelle zuerst dieses und füge dann beide mit [PDF zusammenfügen](/merge-pdf) zusammen.

### Seitengröße: A4, Letter oder „Wie das Bild“

| Option | Seite | Wo das Bild landet |
|---|---|---|
| **A4** (Standard) | 210 × 297 mm | Mit 0,5″ (12,7 mm) Rand eingepasst, zentriert, Seitenverhältnis bleibt |
| **US Letter** | 8,5 × 11 Zoll | Dasselbe auf Letter-Papier |
| **Wie das Bild** | Exakt die Form des Bildes | Füllt die Seite randlos aus |

Bei A4 und Letter wechselt die Seite **von selbst ins Querformat**, wenn das Bild breiter als hoch ist. So wird ein quer liegender Beleg oder ein breites Tabellenfoto nicht auf eine hohe Seite geschrumpft.

Nimm **A4/Letter**, wenn das PDF ausgedruckt werden könnte oder der Empfänger normale Seiten erwartet. Jede Seite hat dann dieselbe Größe, egal wie die Fotos aussahen. Nimm **Wie das Bild** für sauber zugeschnittene Scans, bei denen du keine weißen Ränder willst. Die Seite wird so bemessen, als würde das Bild mit 96 DPI angezeigt, ein Scan mit 1240 × 1754 px ergibt also eine Seite von 12,9 × 18,3 Zoll. Am Bildschirm ist das in Ordnung, und beim Drucken regelt das „An Seite anpassen“.

### Qualität und Dateigröße

JPGs kommen **unverändert ins PDF**, Byte für Byte, ohne erneute Komprimierung. Daraus folgen zwei Dinge:

- **Die Seiten sind genauso scharf wie deine Fotos.** Keine zusätzliche Unschärfe, keine JPEG-Artefakte.
- **Das PDF wiegt etwa so viel wie alle Bilder zusammen.** Zehn Handyfotos mit je 3 MB ergeben ein PDF von rund 30 MB. Das ist für viele Upload-Formulare zu groß und liegt über dem Anhangslimit von 25 MB bei privatem Gmail.

Für ein kleineres PDF verkleinerst du entweder die Fotos vorher mit [Bild komprimieren](/compress-image) (ein Dokumentfoto mit 1600 px an der langen Seite ist meist noch gut lesbar), oder du erstellst das PDF und schickst es dann durch [PDF komprimieren](/compress-pdf), das jede Seite in niedrigerer Auflösung neu rendert.

PNG-Dateien werden verlustfrei neu verpackt. Sie können also größer oder kleiner als das Original-PNG ausfallen, verlieren aber nie an Qualität.

### Seitwärts aufgenommene Fotos

Handys speichern ein Foto oft seitwärts in der Datei, mit einer Markierung, die Viewern sagt, dass sie es drehen sollen. Das Tool liest diese Markierung (EXIF-Ausrichtung) bei JPGs und dreht die Seite passend — weiterhin ohne Neukodierung. Liegt eine Seite trotzdem quer, wurde das Foto selbst seitwärts aufgenommen. Dreh das Bild mit [Bild drehen & spiegeln](/rotate-image) und erstelle das PDF neu, oder dreh die fertige Datei mit [PDF drehen](/rotate-pdf).

### Tipps für fotografierte Dokumente

- **Auf das Papier zuschneiden.** Ein Tisch, eine Hand oder ein Schatten rund um die Seite verschwenden Platz und sehen gedruckt schlampig aus. Mit [Bild zuschneiden](/crop-image) dauert das ein paar Sekunden pro Seite.
- **Senkrecht von oben fotografieren**, bei gleichmäßigem Licht. Das Tool richtet keine Seiten gerade und korrigiert keine Perspektive.
- **Der Text wird nicht durchsuchbar sein.** So entsteht ein reines Bild-PDF ohne OCR. Wenn der Empfänger Text daraus kopieren muss, ist das ein Fall für ein anderes Tool.

### Nicht nur JPG?

Die Dateiauswahl zeigt JPG und PNG. Für WebP, GIF, iPhone-Fotos im HEIC-Format oder eine Mischung von Formaten in einem PDF nimm [Bild zu PDF](/image-to-pdf). Es läuft auf derselben Engine, akzeptiert aber jedes Bild, das dein Browser öffnen kann.
