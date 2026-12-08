---
title: "Kreis-Zuschnitt: runde PNGs, Transparenz und Avatar-Größen"
updated: 2026-11-13
---

### Was das Tool erzeugt

Leg ein Bild ab, und du bekommst ein **rundes PNG mit transparenten Ecken**. Einstellungen gibt es keine: Das Tool nimmt das größte Quadrat aus der Bildmitte, schneidet daraus einen Kreis mit glatter (geglätteter) Kante und macht alles außerhalb des Kreises vollständig transparent.

- **Größe:** Der Durchmesser entspricht der kürzeren Seite deines Bildes. Ein Handyfoto mit 4032 × 3024 wird zu 3024 × 3024, ein Screenshot mit 1080 × 1920 zu 1080 × 1080. Nichts wird vergrößert oder verkleinert.
- **Format:** immer PNG, egal was du hochlädst (JPG, PNG, WebP, HEIC…), weil nur PNG die transparenten Ecken behält.
- **Name:** der Originalname plus `-circle`, z. B. `me-circle.png`.
- **Sehr große Bilder** (über etwa 16,7 Megapixel) werden zuerst verkleinert, weil Browser keine größeren Canvas zeichnen können. Ein Hinweis sagt dir, wenn das passiert.

### Wenn das Motiv nicht in der Mitte ist

Der Kreis ist immer zentriert, ein Gesicht am Rand eines Gruppenfotos wird also abgeschnitten. Die Lösung in zwei Schritten:

1. Öffne das Foto in [Bild zuschneiden](/crop-image), wähl **1:1** und zieh das Quadrat so, dass das Gesicht mit etwas Platz drumherum in der Mitte sitzt.
2. Leg dieses Quadrat hier ab. Da es schon quadratisch ist, berührt der Kreis alle vier Seiten deiner Auswahl — was du eingerahmt hast, bekommst du auch.

Alles in den Ecken des Quadrats verschwindet. Bei einer Kopf-und-Schultern-Aufnahme sollten Haaransatz und Kinn deutlich innerhalb des Rahmens liegen.

### Brauchst du überhaupt eine runde Datei?

Für Social-Media-Profile meist nicht. Die meisten Plattformen nehmen einen **quadratischen** Upload und legen beim Anzeigen ihre eigene Maske darüber (einen Kreis oder in manchen Apps ein abgerundetes Quadrat). Ein transparentes rundes PNG bringt dort nichts und kann das weiter unten beschriebene Hintergrundproblem verursachen.

Ein rundes PNG ist die richtige Wahl, wenn *du* das Layout bestimmst und nichts es für dich maskiert: E-Mail-Signaturen, Folien, Dokumente, „Unser Team“-Seiten, Sticker und Badges.

### Offizielle Avatar-Anforderungen (Stand November 2026)

Aus den Hilfeseiten der jeweiligen Plattform. Wo eine Plattform keine Pixelgröße veröffentlicht, raten wir keine.

| Plattform | Größenvorgabe | Dateilimit | Formate |
|---|---|---|---|
| LinkedIn (Profilfoto) | 400 × 400 bis 7680 × 4320 px | 8 MB | PNG, JPG (kein GIF) |
| LinkedIn (Logo der Unternehmensseite) | 400 × 400 empfohlen, mindestens 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 empfohlen | 2 MB | JPEG, GIF, PNG |
| YouTube | wird mit 98 × 98 px angezeigt | 15 MB | JPG, GIF, BMP, PNG (kein animiertes GIF) |
| Facebook-Seite | Upload 320 × 320; angezeigt mit 176 × 176 (Desktop), 196 × 196 (Handys) | — | — |
| Slack | mindestens 512 × 512, höchstens 1024 × 1024 | — | — |
| GitHub | etwa 500 × 500 empfohlen, unter 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Zwei praktische Punkte aus dieser Tabelle. Slack verlangt mindestens 512 × 512, ein runder Avatar aus einem 400-px-Bild ist dort also zu klein. Und GitHubs Limit von 1 MB ist mit einem runden PNG in voller Größe schnell überschritten: Ein Kreis in voller Auflösung aus einem Handyfoto, als PNG gespeichert, liegt fast sicher über 1 MB. Verkleinere es also vorher mit [Bildgröße ändern](/resize-image).

### Warum ein transparenter Avatar einen weißen oder schwarzen Hintergrund zeigt

Du hast ein perfektes rundes PNG erstellt, hochgeladen, und jetzt ist hinter dem Kreis ein weißes oder schwarzes Quadrat. Die üblichen Ursachen:

- **Die Plattform hat es in JPEG umgewandelt.** Dienste speichern hochgeladene Avatare oft neu, um Platz zu sparen, und JPEG kann keine Transparenz speichern. Die transparenten Ecken müssen mit *irgendetwas* gefüllt werden, und das Ergebnis hängt von der Software ab: Manche füllen weiß, manche schwarz. Wir haben den JPEG-Encoder eines Browsers getestet: Die transparenten Ecken kamen schwarz heraus (`#040000`).
- **Die Plattform zeigt ihren eigenen Hintergrund.** Ist der Avatar-Rahmen ein abgerundetes Quadrat oder zeichnet die App dein Bild auf eine farbige Kachel, scheint diese Farbe durch die transparenten Ecken.
- **Der Viewer, nicht die Datei.** Manche Galerien, Chat-Vorschauen und Dateimanager zeichnen transparente Bereiche auf Schwarz, Grau oder Weiß. Die Datei ist trotzdem transparent; leg sie auf eine Seite oder öffne sie im Browser, um das zu prüfen.

Die Lösung ist in jedem Fall dieselbe: Gib den Ecken eine echte Farbe. Schick das Foto durch [Bildhintergrund entfernen](/remove-background), wähl dort eine einfarbige Hintergrundfarbe und lade dieses Quadrat entweder direkt hoch oder schneide es danach rund zu. Dann bleibt für die Plattform nichts mehr zu füllen.

### PNG oder JPG für einen runden Avatar?

| | PNG (was dieses Tool ausgibt) | JPG |
|---|---|---|
| Transparente Ecken | Bleiben erhalten | Unmöglich — Ecken werden einfarbig gefüllt |
| Dateigröße bei einem Foto | Groß | Um ein Mehrfaches kleiner |
| Am besten für | Signaturen, Folien, Webseiten auf farbigem Hintergrund | Plattformen, die ohnehin kreisförmig maskieren |

Brauchst du ein JPG — etwa wegen eines strengen Upload-Limits —, wandle es mit [PNG zu JPG](/convert-image) um: Die Ecken werden weiß, was auf weißen Seiten unsichtbar ist, auf dunklem oder farbigem Hintergrund aber als weißes Quadrat auffällt. Auf einer dunklen Website ist PNG die bessere Wahl.

### So wird das Ergebnis scharf

Avatare erscheinen klein, aber Bildschirme mit hoher Pixeldichte zeigen sie mit dem Zwei- bis Dreifachen ihrer nominellen Pixelgröße. Starte mit mindestens 400–500 px echter Details rund ums Gesicht. Da dieses Tool nie vergrößert, bleibt eine unscharfe, winzige Quelle winzig — die Ausgabe kann nicht schärfer sein als die Mitte deines Originals.

Für quadratische Profilfotos in der passenden Größe für soziale Plattformen nimm statt eines Kreises das [Profilbild-Preset](/resize-image) (400 × 400); für kleine, rundliche Icons siehe [Discord-Emoji](/resize-image) (128 × 128) oder den [Favicon-Generator](/favicon-generator).
