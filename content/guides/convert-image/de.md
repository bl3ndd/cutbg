---
title: "JPG, PNG, WebP oder AVIF: das richtige Bildformat wählen"
updated: 2026-10-07
---

### Welches Format wofür

- **JPG** – Fotos zum Teilen, Drucken oder Hochladen überall. Kleine Dateien, öffnet sich überall, keine Transparenz.
- **PNG** – Screenshots, Logos, Grafiken mit Text, alles mit transparentem Hintergrund. Verlustfrei, daher bei Fotos groß.
- **WebP** – Bilder für Websites. Deutlich kleiner als JPG bei ähnlicher Qualität und mit Transparenz. Jeder aktuelle Browser zeigt es an, manche ältere Programme und Upload-Formulare lehnen es aber noch ab.
- **AVIF** – noch kleiner, aber Kodierung wird kaum unterstützt, und viele Apps öffnen es noch nicht.
- **GIF** – das alte Format für einfache Animationen, auf 256 Farben begrenzt.

| Format | Transparenz | Größe bei Fotos | Öffnet in | Gut für |
|---|---|---|---|---|
| JPG | Nein | Klein | Allem | Fotos |
| PNG | Ja | Groß (verlustfrei) | Allem | Grafiken, Screenshots, Logos |
| WebP | Ja | Kleiner als JPG | Modernen Browsern, den meisten Apps | Websites |
| AVIF | Ja | Am kleinsten | Modernen Browsern, weniger Apps | Websites, wo unterstützt |
| GIF | Nur an/aus | Groß, 256 Farben | Allem | Einfache Animation |

### Was dieser Konverter erzeugen kann

Sie können in JPG, PNG, WebP und AVIF umwandeln. Kodiert wird von Ihrem Browser, deshalb hängen die verfügbaren Optionen von ihm ab:

- **JPG und PNG** funktionieren in jedem Browser.
- **WebP** funktioniert in Chrome, Edge und Firefox. In manchen Browsern, vor allem Safari, ist die Option ausgegraut, weil der Browser kein WebP schreiben kann.
- **AVIF** können die meisten Browser anzeigen, aber nicht erzeugen; die Option ist daher meist deaktiviert und als nicht unterstützt markiert. Der Konverter gibt Ihnen nie ein in `.avif` umbenanntes PNG – kann der Browser das echte Format nicht erzeugen, sagt er es.

Als Eingabe geht alles, was Ihr Browser öffnen kann: JPG, PNG, WebP, GIF, BMP, SVG, ICO und AVIF. Ein animiertes GIF wird als erstes Einzelbild umgewandelt. SVG wird mit 2048 px an der längsten Seite gerendert. Für iPhone-Fotos im HEIC-Format nutzen Sie den eigenen [HEIC-in-JPG-Konverter](/heic-to-jpg).

### Transparenz

JPG kennt keine Transparenz. Wandeln Sie ein PNG-Logo oder ein freigestelltes Bild in JPG um, werden transparente Bereiche **weiß** (nicht schwarz, wie bei manchen Konvertern). PNG, WebP und AVIF behalten die Transparenz unverändert.

Brauchen Sie überhaupt erst einen transparenten Hintergrund, erstellen Sie ihn mit [Hintergrund entfernen](/remove-background) und speichern als PNG oder WebP.

### Qualität und wiederholtes Umwandeln

JPG, WebP und AVIF sind verlustbehaftet; der Konverter speichert sie mit 92 % Qualität, was Fotos optisch sauber hält. Jedes weitere verlustbehaftete Speichern verwirft etwas mehr – wandeln Sie also vom besten Original um, nicht von einer Kopie der Kopie.

JPG in PNG umzuwandeln bringt verlorene Qualität nicht zurück, es macht die Datei nur um ein Mehrfaches größer. Tun Sie das nur, wenn ein Programm oder Formular ausdrücklich PNG verlangt. Umgekehrt schrumpft ein als PNG gespeichertes Foto als JPG oder WebP meist deutlich.

Einen Qualitätsregler gibt es hier nicht. Muss die Datei unter ein Limit passen, erst umwandeln und dann [Bild komprimieren](/compress-image) nutzen.

### Stapelverarbeitung

Wählen Sie mehrere Dateien auf einmal: Alle werden in dasselbe Format umgewandelt und als eine ZIP-Datei heruntergeladen. Gleichnamige Dateien erhalten eine Nummer, statt sich zu überschreiben. Ein Wechsel des Zielformats verarbeitet den ganzen Stapel neu.

### Grenzen, die man kennen sollte

- Bilder über etwa 16,7 Megapixel werden auf diese Größe verkleinert (die Canvas-Grenze von Safari auf dem iPhone, überall angewendet); ein Hinweis zeigt das an.
- EXIF-Metadaten – Kamera, Datum, GPS – werden nicht übernommen. Um sie gezielt ohne Umwandlung zu entfernen, nutzen Sie [Metadaten entfernen](/remove-metadata).
- Alles passiert im Browser; Dateien werden nie hochgeladen.

Für ein bestimmtes Paar sind die Direktseiten schneller: [PNG in JPG](/convert-image), [JPG in PNG](/convert-image), [WebP in JPG](/convert-image), [JPG in WebP](/convert-image), [AVIF in JPG](/convert-image).
