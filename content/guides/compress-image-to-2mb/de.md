---
title: Foto auf 2 MB komprimieren und volle Auflösung behalten
updated: 2026-10-07
---

### 2 MB reichen meist für das ganze Foto

Anders als kleine Limits wie 100 KB kostet eine Grenze von 2 MB selten Pixel. Ein typisches 12-Megapixel-Handyfoto (4.000 × 3.000) als hochwertiges JPG wiegt etwa 2,5–5 MB; es unter 2 MB zu bringen, bedeutet meist nur eine etwas niedrigere JPG-Qualitätsstufe, die man ohne 100-%-Zoom kaum bemerkt.

Was Sie ungefähr erwarten können:

- **12-MP-Handyfoto** – passt in den meisten Fällen in voller Auflösung, mit einer Qualität von etwa 70–85 %
- **24-MP-Kamerafoto** (6.000 × 4.000) – passt oft in voller Größe mit niedrigerer Qualität; sehr detailreiche Aufnahmen werden etwas verkleinert
- **48- bis 200-MP-Modi von Smartphones** – alles über etwa 16,7 Megapixel wird zuerst auf das Canvas-Limit des Browsers skaliert (bei 4:3 rund 4.700 × 3.500) und dann komprimiert
- **Gescannte Seiten und Screenshots** – als JPG bequem unter 2 MB, auch in hoher Auflösung

Alles Näherungswerte: Ein Foto von dichtem Wald braucht mehr Bytes als ein Porträt vor einer Wand.

### Wo 2-MB-Limits vorkommen

Es ist ein sehr verbreiteter Standardwert in Upload-Formularen: Dokumentenportale, Anträge mit gescanntem Ausweis oder Zeugnis, Support-Tickets, Schul- und Arbeitsplattformen, Anhänge in Foren und Chats sowie manche Profilbildfelder. Diese Systeme speichern meist das Original – ein sauber komprimiertes Foto in voller Auflösung ist besser als ein stark verkleinertes.

### So komprimiert diese Seite auf 2 MB

- Das Ziel sind **2.000.000 Byte**, also 2 MB in dezimalen Einheiten. Die Datei passt damit auch auf Seiten, die 1 MB als genau 1.000.000 Byte rechnen, und erst recht auf solche mit 1.048.576. Die Ergebnisanzeige rechnet in 1.024-Byte-Einheiten und zeigt eine solche Datei daher als etwa **1,91 MB** – das ist so gewollt.
- Das Tool probiert Qualitätsstufen von 92 % bis 40 % und behält die höchste, die passt. Die Maße werden nur verringert, wenn 40 % noch zu groß ist – bei 2 MB kommt das selten vor.
- Ein JPG, PNG oder WebP, das schon unter dem Limit liegt, kommt unverändert zurück.

### Das richtige Format

- **JPG** ist die richtige Wahl für Fotos und Scans. Überall akzeptiert, passt problemlos in 2 MB.
- **PNG** ist das Problemformat. Ein Full-HD-Screenshot oder ein großer Scan als PNG überschreitet 2 MB leicht. Ohne Transparenz speichert diese Seite ihn automatisch als JPG. Mit Transparenz bleibt er PNG und wird ggf. verkleinert – [PNG zu WebP](/convert-image) behält die Transparenz in einer kleineren Datei, sofern die Seite WebP annimmt.
- **HEIC** vom iPhone: zuerst mit [HEIC zu JPG](/heic-to-jpg) umwandeln; viele Formulare nehmen HEIC ohnehin nicht an.

### Sie brauchen ein PDF unter 2 MB?

Dokumentenportale verlangen oft ein PDF statt eines Bildes. Komprimieren Sie Scans oder Fotos zuerst hier und fügen Sie sie dann mit [JPG zu PDF](/jpg-to-pdf) zusammen. JPGs werden unverändert, ohne erneute Komprimierung, ins PDF übernommen – komprimierte Seiten ergeben also ein kleines PDF. Haben Sie bereits ein schweres PDF, nutzen Sie [PDF komprimieren](/compress-pdf).

### Kann das Tool eine Datei auf 2 MB bringen?

Nein. Suchen wie „2 MB Bild" stammen manchmal von Formularen mit einer *Mindestgröße*, aber Komprimieren macht Dateien nur kleiner. Eine Datei unter 2 MB kommt unverändert zurück. Um eine Datei größer zu machen, erhöhen Sie die Pixelmaße mit [Bildgröße ändern](/resize-image) oder speichern sie mit [JPG zu PNG](/convert-image) als PNG, das immer größer ist als das JPG.

### Benachbarte Limits

Erlaubt das Formular weniger, hält [1 MB](/compress-image-to-1mb) die meisten Fotos in Bildschirmgröße noch scharf. Erlaubt es mehr, behalten Sie mit [3 MB](/compress-image) oder [5 MB](/compress-image-to-5mb) die höchste Qualität. Stapel funktionieren auf jeder Seite gleich, mit einem ZIP am Ende, und nichts wird hochgeladen – komprimiert wird auf Ihrem Gerät.
