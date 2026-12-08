---
title: Gemischte Formate und iPhone-Fotos in einem PDF
updated: 2026-11-13
---

### Jedes Bild, das dein Browser öffnen kann

Diese Seite erstellt ein PDF mit einem Bild pro Seite, wie [JPG zu PDF](/jpg-to-pdf). Der Unterschied liegt darin, was sie annimmt. Du kannst **HEIC, WebP, GIF, BMP, AVIF, PNG und JPG gemeinsam** in einem Durchgang ablegen, und jede Datei wird in etwas umgewandelt, das ein PDF aufnehmen kann — ohne dass du vorher selbst etwas konvertieren musst.

So wird jedes Format behandelt:

| Du fügst hinzu | Was ins PDF kommt | Qualität |
|---|---|---|
| JPG | Die Originaldatei, unverändert | Identisch mit der Quelle |
| PNG | Dieselben Pixel, verlustfrei neu verpackt | Identisch, Transparenz bleibt |
| HEIC / HEIF (iPhone) | Auf deinem Gerät dekodiert, dann JPG oder PNG (siehe unten) | Optisch gleich |
| WebP, GIF, BMP, AVIF und andere | Zuerst in PNG umgewandelt | Verlustfrei gegenüber dem, was der Browser dekodiert |

Die Umwandlung hat ein paar Grenzen: Von **GIFs** wird nur das erste Bild übernommen. **Animiertes WebP** verhält sich genauso. Eine Datei, die dein Browser überhaupt nicht dekodieren kann (eine RAW-Kameradatei, eine PSD, in den meisten Browsern auch TIFF), bricht die Erstellung mit einer Fehlermeldung ab, statt eine leere Seite zu hinterlassen. Nimm diese Datei heraus oder wandle sie zuerst mit dem [Bildkonverter](/convert-image) um.

### iPhone-Fotos (HEIC) direkt ins PDF

iPhones speichern Fotos standardmäßig als HEIC, und die meisten PDF-Tools lehnen sie ab oder verlangen, dass du sie erst in JPG umwandelst. Hier kannst du sie einfach so ablegen:

- **In Chrome, Edge und Firefox**, die HEIC nicht lesen können, dekodiert die Seite jedes Foto mit einem eingebauten Decoder und macht daraus vor dem Erstellen des PDFs ein hochwertiges JPG (Qualität 92). Sie liest auch die neueren HEIC-Dateien im HDR-Stil, die iOS 18 und neuer erzeugen.
- **In Safari**, das HEIC nativ liest, wird das Foto stattdessen in ein verlustfreies PNG umgewandelt. Die Seiten sehen gleich aus, aber das PDF kann deutlich größer ausfallen als in Chrome.
- **Sehr große Bilder werden verkleinert.** Browser begrenzen die Canvas-Größe, auf dem iPhone liegt das Limit bei etwa 16,7 Megapixeln. Ein 48-MP-Foto von einem aktuellen iPhone wird auf rund 16,7 MP reduziert (etwa 4.700 × 3.500 px). Das sind immer noch weit mehr Details, als eine A4-Seite braucht.

So oder so: Rechne damit, dass das PDF größer wird als die HEIC-Dateien, mit denen du angefangen hast. HEIC ist ein sehr effizientes Format, und PDF kann es nicht direkt speichern. Wenn die Größe wichtig ist, lies den letzten Abschnitt.

Dutzende HEIC-Dateien umzuwandeln dauert einen Moment, weil sie nacheinander dekodiert werden, damit einem Handy nicht der Speicher ausgeht. Große Stapel klappen problemlos, nur eben nicht sofort.

### Seitengröße wählen

| Einstellung | Ergebnis |
|---|---|
| **A4** (Standard) | Jede Seite ist A4. Das Bild wird mit 0,5″ Rand eingepasst und zentriert |
| **US Letter** | Dasselbe auf Seiten mit 8,5 × 11 Zoll |
| **Wie das Bild** | Jede Seite übernimmt die Form ihres Bildes, ohne Rand |

Wenn du Quellen mischst, ist diese Wahl wichtiger als sonst. Ein Stapel aus hohen Handyfotos, breiten Screenshots und quadratischen PNGs ergibt auf **A4 oder Letter** ein ordentliches Dokument, in dem jede Seite gleich groß ist. Breite Bilder bekommen automatisch eine Seite im Querformat, damit sie nicht geschrumpft werden.

Mit **Wie das Bild** behält jede Seite die Proportionen ihres Bildes. Das PDF liest sich dann wie ein Fotoalbum, und die Seiten sind unterschiedlich groß, wenn deine Bilder es sind. Die Seite wird so bemessen, als würde das Bild mit 96 DPI angezeigt. Ein iPhone-Foto mit 4032 × 3024 ergibt eine Seite von 42 × 31,5 Zoll. Am Bildschirm ist das kein Problem, aber nimm A4 oder Letter, wenn jemand es ausdrucken wird.

Transparente PNGs und Logos behalten ihre Transparenz, sodass in jedem Viewer das Weiß der Seite dahinter zu sehen ist.

### Reihenfolge und Drehung

Die Seiten folgen der Reihenfolge deiner Auswahl, und eine neue Auswahl ersetzt die vorherige, statt sie zu ergänzen. Es gibt keinen Bildschirm zum Umsortieren, also benenne die Dateien `01`, `02`, `03`… und wähle sie nach Namen sortiert aus.

Seitwärts liegende Handyfotos werden anhand ihrer Ausrichtungsmarkierung aufgerichtet. Liegt eine Seite trotzdem quer, korrigiere sie in der fertigen Datei mit [PDF drehen](/rotate-pdf).

### Auf dem Handy

Die Seite funktioniert in iOS Safari und Android Chrome genauso. Wähl Fotos direkt aus Fotos oder Dateien aus, das fertige PDF landet unter Downloads. Scheitert ein sehr großer Stapel auf dem Handy, erstelle ihn in zwei oder drei Teilen und füge sie mit [PDF zusammenfügen](/merge-pdf) zusammen.

### Das PDF klein halten

Das PDF ist ungefähr so groß wie die darin enthaltenen Bilder nach der Umwandlung. So bleibt es E-Mail-tauglich:

1. **Verkleinere die Fotos vorher** mit [Bild komprimieren](/compress-image), zum Beispiel auf 2000 px an der langen Seite. Das reicht für eine Seite locker.
2. **Oder komprimiere das fertige PDF** mit [PDF komprimieren](/compress-pdf). Es rendert jede Seite neu als JPEG, was bei reinen Foto-PDFs wie diesem gut funktioniert.

Wenn du die Fotos nur als JPG-Dateien brauchst und nicht als PDF, ist [HEIC zu JPG](/heic-to-jpg) der schnellere Weg.
