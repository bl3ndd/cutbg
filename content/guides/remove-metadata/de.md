---
title: Foto-Metadaten — was darin steckt und wie du sie entfernst
updated: 2026-11-13
---

### Was ein echtes Handyfoto mit sich trägt

Hier ein echtes JPG einer Straße, aufgenommen mit einem iPhone 13 Pro und mit ExifTool ausgelesen:

- **14 GPS-Tags**: Breiten- und Längengrad, dazu die Höhe (27,8 m), die Himmelsrichtung, in die die Kamera zeigte, und die eigene Genauigkeitsschätzung des Handys (8,4 m). Das reicht, um das Gebäude und die Straßenseite zu finden.
- **Kamera und Zeit**: Modell, Objektiv („back triple camera 5.7mm f/1.5“), iOS-Version und der Aufnahmezeitpunkt mit Zeitzonenversatz.
- **25 Apple-Maker-Note-Tags**: private Felder, die nur Apple dokumentiert.
- **Eine Miniatur mit 160 × 120**: eine winzige Kopie des Bildes, gespeichert im EXIF-Block.
- **Eine HDR-Gain-Map mit 2016 × 1512**: ein zweites Bild, mit dem das iPhone auf HDR-Bildschirmen helle Bereiche aufhellt.
- **Ein Display-P3-Farbprofil.**

Andere Dateien können außerdem **IPTC/XMP** enthalten (Autor, Copyright, Bildunterschriften, Bearbeitungsverlauf aus Lightroom oder Photoshop) sowie **PNG-Text-Chunks** (Softwarename, Kommentare, manchmal Prompts von KI-Generatoren).

### Die Miniatur-Falle

Die eingebettete Miniatur ist ein separates kleines JPG. Manche Editoren beschneiden oder verwischen das Hauptbild und lassen die alte Miniatur unangetastet. Im Issue-Tracker von GIMP und im Forum von XnView gibt es genau dazu Berichte, und es ist sogar als Schwachstellenklasse geführt: ein bearbeitetes JPEG, dessen Miniatur noch zeigt, was herausgeschnitten wurde. Jeder kann sie mit einem einzigen Befehl herausziehen:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Dieses Tool versucht nicht, die Miniatur zu korrigieren oder neu aufzubauen. Es wirft sie weg, zusammen mit allem anderen.

### So funktioniert die Bereinigung

1. Leg ein Foto ab. Das Tool liest jeden Metadatenblock und listet auf, was es gefunden hat: GPS-Koordinaten, Kamera, Objektiv, Aufnahmedatum, Software, Belichtung, Ausrichtung und Autor/Copyright, jeweils als entfernt markiert.
2. Es zeichnet die Pixel auf ein leeres Canvas neu und speichert eine neue Datei. Ein Canvas enthält nur Pixel, also können EXIF, GPS, Maker Notes, die Miniatur, XMP und IPTC nicht mitkommen.
3. Die neue Datei wird erneut ausgelesen. Ist nichts übrig, bestätigt eine grüne Zeile, dass der Download **0** lesbare Metadaten-Tags enthält. Das ist eine Prüfung der tatsächlichen Ausgabe.
4. Lade die Datei herunter. Sie wird mit der Endung `-clean` gespeichert.

Die Bereinigung passiert auf deinem Gerät. Zum Prüfen: Seite laden, Flugmodus an, Foto ablegen.

### Was sich außer den Metadaten ändert

| Du lädst hoch | Du bekommst | Hinweis |
|---|---|---|
| JPG | JPG | Neu gespeichert mit 95 % Qualität |
| PNG | PNG | Verlustfrei, Transparenz bleibt |
| WebP | WebP | PNG oder JPG in Browsern, die kein WebP schreiben können (Safari) |
| HEIC (iPhone) | JPG | Die Tags werden zuerst aus dem Original-HEIC gelesen, dann wird das Bild auf deinem Gerät dekodiert |
| GIF | PNG | Nur das erste Bild |

Ein paar Nebenwirkungen, die du kennen solltest:

- **Die Dateigröße kann steigen.** Das iPhone-JPG mit 3,76 MB kam mit 4,05 MB heraus. iPhones speichern mit einer niedrigeren Qualität als 95 %, und eine Neukodierung schrumpft die Datei nicht zurück. Brauchst du sie kleiner, komprimiere die bereinigte Kopie danach.
- **HDR ist weg.** Die Gain-Map wird verworfen, das Foto sieht auf HDR-Bildschirmen also wie ein normales (SDR-)Bild aus.
- **Farben werden in sRGB umgewandelt.** Die Ausgabe in Chrome trägt ein allgemeines sRGB-Profil, nicht Display P3. Die meisten Fotos sehen gleich aus. Sehr satte Rot- und Grüntöne können etwas matter wirken.
- **Die Ausrichtung wird fest übernommen.** Das Bild wird so gespeichert, wie es angezeigt wird, und braucht deshalb kein Ausrichtungs-Tag.
- **Große Bilder werden verkleinert.** Alles über etwa 16,7 Megapixel wird zuerst verkleinert, weil Browser (vor allem Safari auf dem iPhone) keine größeren Canvas zeichnen können. Das Tool sagt dir, wenn das passiert.

### Kann ich nur das GPS entfernen?

Hier nicht. Es heißt alles oder nichts: Jedes Tag fliegt raus, auch Copyright und Kameradaten. Willst du den Rest behalten:

- **iPhone, beim Teilen**: In Fotos die Fotos auswählen, auf Teilen tippen, dann auf **Optionen** und **Standort** ausschalten. Über dem Button Optionen steht dann, dass der Standort nicht enthalten ist. Apple weist darauf hin, dass andere Metadaten wie Datum und Gerät trotzdem mitgehen können.
- **iPhone, dauerhaft**: Foto öffnen, auf **(i)** tippen, dann **Anpassen → Standort anpassen → Kein Standort**.
- **Fotos auf dem Mac**: Fotos auswählen, dann **Bild → Ort → Ort ausblenden**.
- **Vorschau auf dem Mac**: **Werkzeuge → Informationen einblenden**, dann den Tab **(i)**, dann **GPS**, dann **Ortsinformationen entfernen**, und speichern. Das löscht nur das GPS. Der EXIF-Tab bleibt, wie er ist.
- **Windows**: Rechtsklick auf die Datei, **Eigenschaften → Details → Eigenschaften und persönliche Informationen entfernen**. Du kannst einzelne Felder anhaken oder eine Kopie erstellen, bei der „alle möglichen Eigenschaften entfernt“ sind. Bei JPG klappt das, aber nicht jedes Format unterstützt es, also prüf das Ergebnis.
- **ExifTool** (jedes Betriebssystem): `exiftool -gps:all= photo.jpg` entfernt nur den GPS-Block.

Schick das Ergebnis durch den [EXIF-Viewer](/exif-viewer), um zu bestätigen, dass das GPS wirklich weg ist.

### Entfernen Apps das für dich?

Nur teilweise. Stand November 2026, anhand von Quellen mit Datum:

| Kanal | Was ankommt | Quelle |
|---|---|---|
| iPhone-Teilen-Menü (Nachrichten, Mail, AirDrop) | Der Standort ist enthalten, sofern du ihn nicht unter Optionen ausschaltest | Apple-Leitfaden zur persönlichen Sicherheit, Sept. 2026 |
| WhatsApp, normales Senden als Foto | EXIF-Block entfernt. Das Bild wird neu komprimiert | Forensik-Abschlussarbeit, University of Colorado Denver, 2020 |
| WhatsApp „Dokument“ | Die gewählte Datei wird als Datei gesendet, ohne Neukomprimierung. Geh davon aus, dass alle Metadaten mitgehen | — |
| Facebook-Upload | Der Großteil der EXIF-Daten und alle XMP-Daten entfernt. Einige Rechtefelder (Urheber, Copyright) bleiben | IPTC-Test, Frühjahr 2019 |
| E-Mail-Anhang, Cloud-Link | Die Datei genau so, wie du sie angehängt hast | — |

Für Telegram („als Datei senden“ vs. als Foto), Discord und Instagram haben wir keinen datierten, reproduzierbaren Test gefunden, also raten wir nicht. Apps ändern ihr Verhalten von Version zu Version, und alles, was als *Datei* oder *Dokument* gesendet wird, geht als Original raus. Bereinige das Foto vorher, dann musst du es nicht wissen.

### Was das Entfernen von Metadaten nicht kann

Es ändert nichts an dem, was im Bild **zu sehen** ist. Ein Straßenschild, eine Hausnummer, ein Nummernschild, eine Spiegelung oder ein Brief auf dem Tisch kann genauso viel verraten wie GPS. Deck diese Stellen vor dem Teilen mit [Bild verpixeln & weichzeichnen](/pixelate-image) ab.

Rückgängig machen kann es auch nichts. Ist das Original schon irgendwo veröffentlicht, wo die Metadaten erhalten bleiben, hilft nur, es dort zu löschen.

### Andere Tools, die sie ebenfalls entfernen

[Bildgröße ändern](/resize-image), [Bild zuschneiden](/crop-image) und [HEIC zu JPG](/heic-to-jpg) erzeugen ebenfalls Dateien ohne Metadaten, weil sie das Bild auf dieselbe Weise neu zeichnen. [Auf 100 KB komprimieren](/compress-image-to-100kb) entfernt sie auch, selbst wenn das Foto schon unter dem Limit liegt.

Damit neue Fotos gar nicht erst markiert werden: Auf dem iPhone unter **Einstellungen → Datenschutz & Sicherheit → Ortungsdienste → Kamera → Nie**. Unter Android schaltest du das Standort-Tag in den Einstellungen der Kamera-App aus (der Name unterscheidet sich je nach Hersteller).
