---
title: Bildhintergrund entfernen — der Praxis-Leitfaden
updated: 2026-11-25
---

### Was das Tool tatsächlich macht

Der Hintergrund-Entferner führt ein Segmentierungsmodell (IS-Net) direkt in Ihrem Browser aus. Es bewertet jedes Pixel, wie wahrscheinlich es zum Hauptmotiv gehört — einer Person, einem Produkt, einem Haustier, einem Logo — und macht alles andere transparent. Pixel an der Kante werden teiltransparent; deshalb wirken Haare und weiche Konturen nicht wie mit der Schere ausgeschnitten.

Es wird nichts an einen Server geschickt. Heruntergeladen wird nur die Engine selbst: rund 56 MB (Modell plus Laufzeitumgebung), einmalig. Auf dem Handy erst, wenn Sie das Upload-Feld antippen, eine Datei darauf ziehen oder ein Beispiel ausprobieren. Am Computer kann der Download auch starten, wenn Sie mit der Maus auf das Upload-Feld zeigen oder ein paar Sekunden auf der Seite sind — so kommt das erste Ergebnis schneller; bei aktiviertem Datensparmodus oder langsamer Verbindung passiert das nicht. Spätere Durchläufe im selben Browser starten meist deutlich schneller.

### Schritt für Schritt

1. Tippen Sie auf **Bild auswählen** oder ziehen Sie eine Datei hinein. JPG, PNG und WebP gehen direkt an das Modell; HEIC vom iPhone, AVIF und andere Formate, die Ihr Browser lesen kann, werden vorher automatisch in PNG umgewandelt.
2. Warten Sie auf das Freistellen. Auf einem Laptop dauert es einige Sekunden, auf einem älteren Handy spürbar länger. Der Balken läuft weiter, solange das Modell rechnet.
3. Wählen Sie den Hintergrund: **transparent**, **weiß**, **schwarz** oder eine beliebige Farbe aus der Farbauswahl.
4. Herunterladen. Die Datei ist immer ein PNG namens `ihrfoto-nobg.png`.

Es wird immer ein Bild nach dem anderen bearbeitet: Das Modell ist rechenintensiv, und so geht dem Tab auf dem Handy nicht der Speicher aus.

### Welche Fotos sich am saubersten freistellen lassen

Am besten klappt es mit einem klaren Motiv, das sich deutlich von der Umgebung abhebt. Die Kanten werden am saubersten, wenn:

- das Motiv scharf ist und der Hintergrund unschärfer oder ruhiger;
- es Farb- oder Helligkeitskontrast zwischen Motiv und Hintergrund gibt (dunkler Mantel vor dunkler Wand ist schwierig);
- das Motiv nicht ungünstig am Bildrand abgeschnitten ist.

Schwächer wird es bei Glas, Rauch, feinem Fell vor unruhigem Hintergrund, dünnen Objekten wie Fahrradspeichen und Gruppenfotos, bei denen unklar ist, was „das Motiv“ ist. Schatten auf dem Boden verschwinden meist mit — Produktfotos wirken dann schwebend. Fügen Sie bei Bedarf später einen weichen Schatten hinzu.

### Transparent, weiß oder farbig?

| Verwendung | Auswahl | Warum |
|---|---|---|
| Logos, Sticker, Layouts | Transparent | Passt auf jeden Hintergrund |
| Online-Shop-Angebote, passbildartige Fotos | Weiß | Viele Shops und Formulare wollen einen schlichten, hellen Hintergrund |
| Markenfarbe, Profil-Banner | Eigene Farbe | Passt exakt zum Design |

Zeigt eine App Ihr transparentes PNG auf **schwarzem** Hintergrund, ist die Datei trotzdem in Ordnung — manche Messenger und Handy-Galerien stellen Transparenz einfach schwarz dar. Wählen Sie Weiß, wenn das Bild in solchen Apps angesehen wird.

### Große Bilder und Dateigröße

Sehr große Fotos werden vor der Verarbeitung verkleinert: alles über 4096 px an der langen Seite oder über etwa 16 Megapixel. Ein 48-MP-Handyfoto kommt also kleiner zurück als das Original — für Web, Social Media und Drucke in üblichen Größen reicht das trotzdem locker.

Transparente PNGs sind größer als JPGs. Wenn Sie einen einfarbigen Hintergrund gewählt haben und eine kleine Datei für ein Formular brauchen, wandeln Sie sie mit [PNG in JPG](/convert-image) um und verkleinern sie dann auf ein Ziel wie [200 KB](/compress-image). Transparente Logos sollten PNG bleiben — JPG kann keine Transparenz speichern und würde sie auffüllen.

### Wie es weitergeht

- Leere Fläche um das Motiv entfernen Sie mit [Bild zuschneiden](/crop-image).
- Für ein rundes Profilbild schicken Sie das Ergebnis durch [Kreis-Zuschnitt](/circle-crop).
- Eine exakte Größe stellen Sie mit [Bildgröße ändern](/resize-image) oder einer Vorlage wie [Profilbild](/resize-image) ein.
- Bevor Sie ein Foto von sich oder Ihrer Wohnung posten: Im [EXIF-Viewer](/exif-viewer) sehen Sie, was in der Originaldatei steckt. Das hier heruntergeladene PNG ist neu kodiert, Kameradaten und GPS des Originals werden nicht übernommen.

### Wenn etwas nicht klappt

- **„Die Engine konnte nicht geladen werden.“** Der 40-MB-Download wurde unterbrochen — meist schwaches Mobilnetz oder ein Inhaltsblocker. Tippen Sie bei stabiler Verbindung auf *Erneut versuchen*.
- **Der Tab lädt neu oder stürzt auf dem Handy ab.** Schließen Sie andere Tabs oder verkleinern Sie das Foto vorher mit [Bildgröße ändern](/resize-image); das Modell braucht viel Speicher.
- **Ein Teil des Motivs ist verschwunden.** Das Modell hat das falsche Motiv erkannt. Schneiden Sie das Foto enger um das zu, was bleiben soll, und versuchen Sie es noch einmal.
