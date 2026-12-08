---
title: So funktioniert dieser PDF-Kompressor — und wann er nicht hilft
updated: 2026-11-13
---

### Was mit deiner Datei tatsächlich passiert

Die meisten PDF-Kompressoren versuchen, die Bilder im PDF zu verkleinern, und lassen den Rest in Ruhe. Dieser arbeitet anders, und das solltest du wissen, bevor du das Ergebnis an jemanden schickst:

1. Jede Seite wird als Bild gezeichnet („gerendert“), in einer Auflösung, die von der gewählten Stufe abhängt.
2. Dieses Bild wird als JPEG gespeichert.
3. Daraus entsteht ein neues PDF mit einem JPEG pro Seite, in exakt der Seitengröße des Originals.

Das Ergebnis ist also ein PDF aus **Seitenbildern**. Bei einem gescannten Dokument ist das überhaupt kein Verlust, denn die Seiten waren ja schon Bilder. Bei einem Dokument, das in Word geschrieben oder aus Google Docs exportiert wurde, ändert sich dadurch, was die Datei ist: Der Text wird zu Pixeln.

### Die vier Stufen in Zahlen

PDF-Seiten werden in Punkt gemessen (72 pro Zoll), daher entspricht ein Render-Maßstab direkt einem DPI-Wert.

| Stufe | Render-Auflösung | JPEG-Qualität | Geeignet für |
|---|---|---|---|
| Weniger (bessere Qualität) | 144 DPI | 82 | Scans, die du evtl. wieder druckst, Kleingedrucktes, Zeichnungen |
| **Empfohlen** (Standard) | 108 DPI | 65 | Lesen am Bildschirm, E-Mail, Upload-Portale |
| Stärker | 86 DPI | 50 | Unter ein strenges Größenlimit kommen |
| Extrem | 72 DPI | 40 | Letzter Ausweg. Kleiner Text wird schwer lesbar |

Änderst du die Stufe, wird die Datei sofort neu komprimiert. Du kannst also alle ausprobieren und die kleinste behalten, die noch gut lesbar ist. Zoom auf 100 % und prüf den kleinsten Text auf der Seite, etwa Fußnoten, Stempel und Zahlen in Tabellen. Dort zeigen niedrige Stufen zuerst Schwächen.

### Mit welchen Größen du rechnen kannst

Wir haben es an einer Testdatei gemessen, die wie ein typischer Büroscan aufgebaut ist: 5 Seiten US Letter, mit 300 DPI auf gebrochen weißem Papier gescannt, als JPEG gespeichert, insgesamt **10,0 MB**. Wir haben sie in Chromium durch denselben Code geschickt, den diese Seite verwendet:

| Stufe | Ergebnis | Gespart |
|---|---|---|
| Weniger | 1,81 MB | −82 % |
| Empfohlen | 0,87 MB | −91 % |
| Stärker | 0,53 MB | −95 % |
| Extrem | 0,29 MB | −97 % |

Je nach Stufe kommen also etwa 60 bis 380 KB pro Seite heraus. Seiten mit Fotos oder starkem Rauschen landen am oberen Ende des jeweiligen Bereichs, saubere Seiten mit Schwarz auf Weiß am unteren. Deine eigenen Werte werden abweichen, aber Scans schrumpfen meist um ein Mehrfaches.

Derselbe Test mit einem 5-seitigen **reinen Text-PDF** (6 KB) brachte das Gegenteil. Die Ausgabe hatte 0,46 bis 2,1 MB, war also hundertmal *größer*, weil ein Bild einer Seite viel mehr wiegt als die paar Zeichen, die sie beschreiben.

### „Dieses PDF ist bereits kompakt“

Ist die komprimierte Datei genauso groß oder größer als das Original, bekommst du statt eines Downloads diese Meldung. Das heißt fast immer, dass das PDF textbasiert ist oder schon gut komprimiert war. Was nicht hilft:

- **Eine stärkere Stufe.** Wenn Extrem das Original nicht unterboten hat, schafft es hier nichts.
- **Zweimal durchlaufen lassen.** Ein zweiter Durchgang rendert ein Bild von einem Bild neu. Er kostet Qualität und spart kaum etwas.

Was bei einem textlastigen PDF hilft, das trotzdem zu groß ist:

- **Neu aus der App exportieren, die es erstellt hat.** Word, Pages und Google Docs exportieren alle PDFs. Ein großes Text-PDF enthält meist riesige eingebettete Fotos — verkleinere die zuerst mit [Bild komprimieren](/compress-image) und exportiere dann neu.
- **Auf dem Mac der Filter in Vorschau:** Ablage → Exportieren → Quartz-Filter → *Dateigröße reduzieren*. Apple weist darauf hin, dass das Ergebnis eine geringere Qualität als das Original haben kann, also prüf die Bilder.
- **Teilen.** Wenn das Problem ein Anhangslimit ist (privates Gmail erlaubt 25 MB), ist es oft einfacher, zwei Hälften zu verschicken, die du mit [PDF teilen](/split-pdf) erstellst.

### Was in der komprimierten Datei verloren geht

Beim Download erscheint ein Hinweis dazu, und hier ist die vollständige Liste:

- **Text lässt sich nicht markieren, durchsuchen oder kopieren.** Strg+F findet nichts, und Screenreader haben nichts zum Vorlesen.
- **Links funktionieren nicht mehr**, weder Weblinks noch „Gehe zu Seite“-Links im Inhaltsverzeichnis.
- **Formularfelder werden reduziert.** Was eingetragen war, bleibt sichtbar, lässt sich aber nicht mehr bearbeiten.
- **Lesezeichen, Anhänge und Dokumentinfos** (Titel, Autor) werden nicht übernommen, weil die neue Datei von Grund auf neu aufgebaut wird.
- **Digitale Signaturen sind weg.** Eine Zertifikatssignatur übersteht eine neu aufgebaute Datei nicht. Komprimiere also nie ein PDF, dessen Signatur gültig bleiben muss.

Was bleibt: Anzahl und Reihenfolge der Seiten, Größe und Ausrichtung jeder Seite und wie alles *aussieht*, einschließlich Markierungen und Kommentaren, die auf der Seite sichtbar waren.

### Wann du dieses Tool nicht nutzen solltest

- **Lebensläufe für Online-Bewerbungen.** Bewerbermanagementsysteme lesen die Textebene, und ein gerasterter Lebenslauf hat keine.
- **Verträge und Handbücher, die durchsuchbar sein müssen**, oder Formulare, die noch jemand ausfüllen soll.
- **Alles für den professionellen Druck.** 108 DPI reichen am Bildschirm, wirken auf Papier aber weich. Wenn es sein muss, nimm *Weniger* (144 DPI).

Für Scans, mit der Handykamera fotografierte Dokumente, bildlastige Broschüren und Fotoalben als PDF ist es genau das richtige Tool.

### Fehlermeldungen, die auftauchen können

- **Passwortgeschütztes PDF.** Das Tool kann verschlüsselte Dateien nicht öffnen. Öffne die Datei mit ihrem Passwort in deinem PDF-Reader, erstelle über Drucken → Als PDF sichern eine entsperrte Kopie und komprimiere diese.
- **„Seite N konnte nicht gerendert werden.“** Browser begrenzen, wie groß ein Canvas werden darf (auf dem iPhone etwa 16,7 Megapixel). Sehr große Seiten wie Poster und technische Zeichnungen werden passend in niedrigerer Auflösung gerendert, und auf einem Handy mit wenig Speicher kann eine Seite trotzdem scheitern. Versuch es an einem Computer.

Die Datei wird als `compressed.pdf` heruntergeladen. Die ganze Arbeit passiert in deinem Browser-Tab, es wird also nichts hochgeladen.

### Passende Tools

- Fotos verkleinern, *bevor* sie ins PDF kommen: [Bild komprimieren](/compress-image)
- Ein PDF aus Fotos oder Scans erstellen: [JPG zu PDF](/jpg-to-pdf)
- Vorher nicht benötigte Seiten entfernen: [PDF-Seiten löschen](/delete-pdf-pages)
