---
title: PDF teilen – einzelne Seiten oder Seitenbereiche
updated: 2026-10-07
---

### Zwei Arten, ein PDF zu teilen

Sobald Sie ein PDF in das Feld oben ziehen, zeigt das Werkzeug die Seitenzahl und bietet zwei Modi:

- **Jede Seite einzeln** – jede Seite wird zu einem eigenen einseitigen PDF. Sie erhalten alle in einer ZIP-Datei, benannt nach dem Original: `bericht-page-1.pdf`, `bericht-page-2.pdf` usw.
- **Seiten extrahieren** – Sie geben an, welche Seiten Sie brauchen, und diese landen in **einem einzigen neuen PDF**.

Alles läuft im Browser. Die Datei wird auf Ihrem Gerät gelesen und nie hochgeladen – wichtig, wenn es um einen Vertrag, Kontoauszug oder Arztbrief geht.

### Seitenbereiche richtig eingeben

Das Feld akzeptiert Seitenzahlen und Bereiche, getrennt durch Kommas. Leerzeichen spielen keine Rolle.

| Eingabe | Ergebnis |
|---|---|
| `3` | Nur Seite 3 |
| `1-5` | Seiten 1 bis 5 |
| `1-3,7` | Seiten 1, 2, 3 und 7 |
| `2,4,6,8` | Genau diese vier Seiten |
| `10-12, 15-20` | Zwei Blöcke in einer Datei |

Ein paar Regeln, die einen zweiten Versuch ersparen:

- Gezählt wird ab **1**, wie im Seitenfeld Ihres PDF-Readers – nicht nach der im Dokument gedruckten Seitenzahl, die oft später beginnt (Deckblatt, Inhaltsverzeichnis).
- Die Seiten kommen immer **in ihrer ursprünglichen Reihenfolge** heraus. `5,1` ergibt Seite 1, dann Seite 5. Eine doppelt angegebene Seite wird nicht verdoppelt.
- Eine Zahl jenseits der letzten Seite führt zu einer klaren Fehlermeldung mit dem gültigen Bereich statt zu einer kaputten Datei.

### Welcher Modus wofür

- **Nur den relevanten Teil versenden.** Extrahieren Sie `4-6` aus einem 40-seitigen Vertrag und hängen Sie eine kleine Datei an statt des ganzen Dokuments.
- **Upload-Formulare mit einem Dokument pro Datei.** Bewerbungs- und Behördenportale wollen Ausweis, Zeugnis und Gehaltsnachweis oft getrennt. Wurde alles in ein PDF gescannt, nehmen Sie *Jede Seite einzeln* und wählen die Dateien aus dem ZIP.
- **Nur einen Teil drucken.** Ein extrahierter Bereich ist eine Datei, die Sie an den Copyshop oder Kollegen schicken können, ohne „bitte nur Seite 12–18 drucken" erklären zu müssen.
- **Unter ein E-Mail-Limit kommen.** Teilen Sie in zwei Bereiche (`1-50` und `51-100`) und schicken Sie sie getrennt. Bei schweren Scans reicht vielleicht schon [PDF komprimieren](/compress-pdf).

### Was in den geteilten Dateien erhalten bleibt

Die Seiten werden unverändert kopiert: Text bleibt markierbar, Bilder behalten ihre Auflösung, Seitenformat und Ausrichtung ändern sich nicht. Verweise auf andere Seiten, Lesezeichen und Formularfelder, die vom restlichen Dokument abhängen, können verloren gehen, weil die Zielseiten nicht mehr in der Datei sind.

### Passwortgeschützte PDFs

Ist das PDF verschlüsselt, meldet das Werkzeug das sofort, statt leere Seiten zu erzeugen. Öffnen Sie es mit dem Passwort in Ihrem PDF-Reader, wählen Sie **Drucken → Als PDF speichern** (unter Windows „Microsoft Print to PDF"), um eine ungeschützte Kopie zu erstellen, und teilen Sie diese.

### Auf dem Smartphone

Das Werkzeug funktioniert im mobilen Browser. Auf dem iPhone landet das ZIP mit den Einzelseiten in der Dateien-App (Downloads) – antippen zum Entpacken. Unter Android geht es in den Download-Ordner; die meisten Dateimanager öffnen ZIPs direkt. Für ein oder zwei Seiten ist *Seiten extrahieren* am Handy einfacher, weil Sie ein einzelnes PDF statt eines ZIPs bekommen.

### Weitere PDF-Werkzeuge

- Seiten wieder zusammenfügen oder Dateien kombinieren: [PDF zusammenfügen](/merge-pdf).
- Ein paar Seiten entfernen und den Rest behalten: [PDF-Seiten löschen](/delete-pdf-pages).
- Quer gescannte Seiten vorher geraderücken: [PDF drehen](/rotate-pdf).
- Seiten als Bilder statt PDFs? [PDF in JPG](/pdf-to-jpg).
