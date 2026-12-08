---
title: PDF-Dateien zusammenfügen — Reihenfolge, Seitengrößen und was verloren geht
updated: 2026-11-13
---

### So funktioniert's

1. Wähl alle PDFs, die du kombinieren willst, **auf einmal** aus: mit Umschalt- oder Befehl/Strg-Klick in der Dateiauswahl, oder zieh alle gleichzeitig in das Feld.
2. Das Tool listet sie nummeriert auf (1., 2., 3.…) und fügt sie sofort in dieser Reihenfolge zusammen.
3. Prüf die Zeile unter dem Download-Button: Sie zeigt, wie viele PDFs hineingegangen und wie viele Seiten herausgekommen sind. Lade `merged.pdf` herunter.

Zwei Dinge überraschen viele:

- **Jede neue Auswahl ersetzt die alte.** Du kannst zu drei bereits gewählten Dateien keine vierte hinzufügen. Wähl alle vier zusammen noch einmal aus. Liegen deine Dateien in verschiedenen Ordnern, kopier sie vorher in einen Ordner.
- **Dateien, die keine PDFs sind, werden stillschweigend übersprungen.** Legst du drei PDFs und ein JPG ab, bekommst du die drei PDFs zusammengefügt. Um Bilder einzubinden, mach daraus zuerst ein PDF mit [JPG zu PDF](/jpg-to-pdf) oder [Bild zu PDF](/image-to-pdf) und füge dann zusammen.

### Die richtige Reihenfolge

Die nummerierte Liste *ist* die Reihenfolge der zusammengefügten Datei. Seite 1 von Datei 1 kommt zuerst, dann die ganze Datei 1, dann Datei 2 und so weiter. Die Reihenfolge stammt aus deiner Dateiauswahl oder vom Ziehen. Umsortieren per Ziehen gibt es in der Liste noch nicht.

Wenn die Liste in der falschen Reihenfolge erscheint:

- Benenne die Dateien so um, dass sie wie gewünscht sortiert werden: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Führende Nullen verhindern, dass `10` vor `2` einsortiert wird.
- Wähl sie erneut aus einem nach Namen sortierten Ordner aus und prüf die Liste.
- Oder füge in Etappen zusammen: erst die ersten beiden, dann dieses Ergebnis zusammen mit der nächsten Datei auswählen.

Wirf vor dem Herunterladen immer einen Blick auf die nummerierte Liste. Nur dort ist die Reihenfolge zu sehen.

### Gemischte Seitengrößen

Das Tool ändert keine Größen. Jede Seite behält ihre eigene Größe und Ausrichtung, sodass ein A4-Bericht, ein Formular im US-Letter-Format und ein Tabellenausdruck im Querformat in Originalgröße in einer Datei landen. Reader zeigen sie auch so an. Prüf beim Drucken die Skalierungsoption im Druckdialog, damit die abweichenden Seiten aufs Papier passen.

Meistens ist das genau richtig, denn nichts wird gestaucht oder abgeschnitten. Kam eine Datei seitwärts aus dem Scanner, korrigiere sie vor dem Zusammenfügen mit [PDF drehen](/rotate-pdf). Drehen wirkt auf alle Seiten einer Datei, also erledige das, solange die quer liegenden Seiten noch in ihrer eigenen Datei sind.

### Was beim Zusammenfügen verloren geht

Die zusammengefügte Datei ist ein neues PDF, das aus den Seiten deiner Dateien aufgebaut wird. Die Seiten kommen unversehrt an, aber was zum jeweiligen Dokument als Ganzem gehört, bleibt zurück:

| Teil des PDFs | In `merged.pdf` |
|---|---|
| Text, Bilder, Scans | Unverändert. Text bleibt markierbar, nichts wird neu komprimiert |
| Seitengröße und Ausrichtung | Pro Seite erhalten |
| Links zu Websites | Funktionieren weiter |
| Links, die zu einer anderen Seite springen | Funktionieren nicht mehr |
| Lesezeichen (Gliederung) | Nicht enthalten |
| Ausfüllbare Formularfelder | Nicht mehr ausfüllbar. Bereits Eingetragenes ist eventuell noch auf der Seite zu sehen |
| Seitenbeschriftungen (i, ii, iii…) | Nicht enthalten. Die Seiten werden von 1 bis N gezählt |
| Titel, Autor und andere Eigenschaften | Nicht enthalten |
| Digitale Signaturen | Nicht enthalten, und eine signierte Datei gilt nach dem Zusammenfügen nicht mehr als „signiert“ |

Deshalb gilt: **Formulare ausfüllen und Dokumente unterschreiben ganz zum Schluss**, wenn die endgültige Datei fertig ist. Musst du Lesezeichen oder ein funktionierendes Formular beim Zusammenfügen behalten, nimm Vorschau auf dem Mac oder einen Desktop-PDF-Editor, der Gliederungen und Formularfelder zusammenführen kann.

### Passwortgeschützte Dateien

Jede Datei wird vor dem Zusammenfügen geprüft. Ist eine davon verschlüsselt, bricht der Vorgang ab, und die Fehlermeldung nennt diese Datei. So weißt du, welche du korrigieren musst, statt eine zusammengefügte Datei mit leeren Seiten zu bekommen. Dateien, die sich ohne Passwort öffnen lassen, aber das Bearbeiten sperren, gelten ebenfalls als verschlüsselt.

Zur Lösung öffnest du die gesperrte Datei in deinem Reader (mit Passwort, falls er danach fragt), druckst sie in ein neues PDF (**Als PDF sichern** auf dem Mac, **Microsoft Print to PDF** unter Windows) und fügst diese Kopie zusammen. Die gedruckte Kopie verliert ihre eigenen Links und Formularfelder, aber bei einem Kontoauszug oder einem gescannten Brief spielt das keine Rolle.

### Grenzen

Das Tool begrenzt weder die Anzahl der Dateien noch der Seiten. Alles läuft im Arbeitsspeicher deines Browsers, das echte Limit ist also dein Gerät. Bei sehr großen Scans kann einem Handy der Speicher ausgehen. Hängt es, füge in kleineren Gruppen zusammen und dann die Ergebnisse, oder verkleinere die schwersten Dateien vorher mit [PDF komprimieren](/compress-pdf).

Seiten werden so kopiert, wie sie sind, nicht neu komprimiert. Erwarte also nicht, dass die zusammengefügte Datei kleiner ist als die Originale zusammen.

### Zusammenfügen auf dem Mac ohne Website

Öffne die PDFs in Vorschau, wähle in jedem Darstellung → Miniaturen und zieh Miniaturen von einer Seitenleiste in die andere. Um eine ganze Datei hinzuzufügen, zieh ihr Symbol aus dem Finder in die Seitenleiste. Vorschau speichert die Änderung in der Datei, in die du gezogen hast, also dupliziere sie vorher, wenn du das Original behalten willst.

### Nach dem Zusammenfügen

- Eine durchgehende Nummerierung über die ganze Datei: [Seitenzahlen zum PDF hinzufügen](/add-page-numbers). Erst zusammenfügen, dann nummerieren.
- Nicht benötigte Seiten aus der Gesamtdatei entfernen: [PDF-Seiten löschen](/delete-pdf-pages).
- Nur einen Teil verschicken? [PDF teilen](/split-pdf).
