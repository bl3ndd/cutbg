---
title: 'Wie man ein Foto in einen Kreis zuschneidet (kostenlos, kein Upload)'
description: >-
  Brauchst du ein rundes Profilbild oder Logo? Hier erfährst du, wie du ein Foto
  in deinem Browser kostenlos und ohne Upload und Registrierung in einen Kreis
  zuschneidest.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Runde Profilbilder sind überall verbreitet — Slack, Zoom, Teams, Google-Konten, WhatsApp, WordPress-Autorenprofile, die meisten Webseiten-Teamseiten. Wenn also jemand fragt, wie man ein Foto in einen Kreis zuschneidet, ist die ehrliche Antwort normalerweise überraschend: **Du brauchst fast nie eine kreisförmige Datei.** Du brauchst ein perfektes Quadrat mit zentriertem Motiv, und die App zeichnet den Kreis für dich.

Hier erfährst du, wie du dieses Quadrat richtig hinbekommst, und was du in dem seltenen Fall tun kannst, in dem du wirklich ein rundes Bild mit transparenten Ecken brauchst.

## Warum ein quadratischer Zuschnitt 90% der Zeit die Lösung ist

Apps, die kreisförmige Avatare anzeigen, speichern keine runden Bilder. Sie speichern deinen quadratischen (oder rechteckigen) Upload und wenden eine CSS-Kreismaske darüber an. Ein Kreis, der in einem Quadrat eingeschrieben ist, berührt die Mitte jeder Kante, sodass der sichtbare Bereich das Quadrat minus der vier Ecken ist — etwa 21% des Bildes werden ausgeblendet.

Das ist der Teil, den die Leute falsch machen. Wenn du ein Foto hochlädst, bei dem dein Kopf von Kante zu Kante den Rahmen ausfüllt, wird die Kreismaske die Oberseite deiner Haare und beide Ohren abschneiden. Schneide für den Kreis zu, nicht für das Quadrat.

## Schritt für Schritt: ein zentrierter quadratischer Zuschnitt

1. Öffne das [Zuschneidewerkzeug](/crop-image) in deinem Browser. Nichts wird hochgeladen — das Bild wird auf deinem eigenen Gerät verarbeitet, sodass ein Foto deines Gesichts deinen Laptop nie verlässt.
2. Ziehe eine **1:1 quadratische** Auswahl. Sperren Sie das Seitenverhältnis, falls das Werkzeug dies anbietet, um nicht um 4 Pixel daneben zu liegen und einen gequetschten Avatar zu bekommen.
3. Positioniere die Auswahl so, dass der wichtige Inhalt im mittleren Drittel sitzt. Bei einem Kopfschuss: Augen grob ein Drittel nach unten, und ein sichtbarer Hintergrundabstand über dem Kopf und auf beiden Seiten.
4. Exportiere und überprüfe das Ergebnis dann, indem du dir einen Kreis darin vorstellst. Alles, das eine Ecke berührt, wird verschwinden.
5. Falls die Datei größer ist als nötig, führe sie durch [Größenänderung](/resize-image) — 400×400 oder 512×512 reichen für fast jeden Avatar-Platz — und dann [Komprimierung](/compress-image), falls es ein Upload-Größenlimit gibt.

Ein schneller Sanity-Check: Halte deinen Daumen über jede Ecke des exportierten Bildes. Wenn sich nichts Wichtiges unter deinem Daumen befindet, sieht der kreisförmige Zuschnitt gut aus.

### Logos und Produktfotos

Logos sind der kniffligste Fall, weil ein Wortmarkenlogo breit und ein Kreis nicht ist. Schrumpfe das ganze Logo nicht, bis es in den Kreis passt — es wird winzig aussehen. Schneide stattdessen den Icon- oder Monogramm-Teil zu, zentriert, mit Luft zum Atmen. Falls das Logo auf einem Hintergrund sitzt, den du nicht möchtest, [entferne zuerst den Hintergrund](/remove-background) und speichere als PNG, damit der transparente Bereich in die Farbe passt, die die Plattform verwendet.

## Wenn du wirklich ein rundes Bild brauchst

Es gibt ein paar Fälle, in denen ein Quadrat nicht ausreicht: Ein rundes Kopfschuss auf einer farbigen Folie, ein gedrucktes Flugblatt oder eine E-Mail-Signatur, wo keine CSS-Maske existiert. Optionen, von einfachsten zu komplexeren:

- **PowerPoint / Google Slides / Canva:** Füge dein quadratisches Bild ein, verwende dann den Shape-Zuschnitt ("Zuschneiden auf Form → Oval"). Weil dein Bild bereits quadratisch ist, wird das Oval zu einem perfekten Kreis.
- **Webseiten:** Behalte die quadratische Datei und füge `border-radius: 50%` in CSS hinzu. Eine Zeile, keine Bildbearbeitung, und die Datei bleibt kleiner.
- **Word oder E-Mail-Signatur:** Füge das Bild ein, dann Bildformat → Zuschneiden auf Form → Oval.

In jedem dieser Fälle ist ein richtig zentrierter quadratischer Zuschnitt das, was das Ergebnis absichtlich aussehen lässt, anstatt versehentlich enthauptet.

## Als PNG speichern, wenn es Transparenz gibt

Wenn dein rundes Bild transparente Ecken hat, muss es eine PNG sein — JPG hat keinen Alphakanal und füllt die Ecken mit Weiß. Falls du Formate wechseln musst, der [Bildkonverter](/convert-image) handhabt PNG, JPG und WebP im Browser.

Ein letzter Hinweis zum Datenschutz: Profilfotos sind persönlich, und die meisten "kostenlosen Kreis-Zuschneid"-Seiten laden deine Datei auf einen Server hoch, um sie zu verarbeiten. Jedes cutbg-Werkzeug läuft vollständig in deinem Browser — kein Upload, kein Konto, keine Kopie deines Gesichts in jemandem Speichereimer. Schließe den Tab und es ist weg.
