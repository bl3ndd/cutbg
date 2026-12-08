---
title: Ein PDF drehen und dauerhaft speichern
updated: 2026-11-13
---

### Warum deine Drehung immer wieder zurückspringt

Es gibt zwei verschiedene Dinge, die eine PDF-App „drehen“ nennen kann:

- **Die Ansicht drehen.** Die App dreht nur die Seite auf deinem Bildschirm. In der Datei ändert sich nichts, und beim nächsten Öffnen (durch dich oder jemand anderen) liegt die Seite wieder quer.
- **Die Seite drehen.** Jede Seite in einem PDF hat einen Eintrag `/Rotate`, eine Zahl, die immer ein Vielfaches von 90 ist. Sie sagt jedem Reader, wie er die Seite vor dem Anzeigen drehen soll. Änderst du diese Zahl und speicherst, geht die neue Ausrichtung überallhin mit, wohin die Datei geht.

Wenn jemand sagt „Ich hab's gedreht, aber es wurde nicht gespeichert“, hat die App fast immer das Erste gemacht. Dieses Tool macht das Zweite. Es setzt `/Rotate` auf den Seiten und schreibt eine neue Datei, `rotated.pdf`.

### So funktioniert das Tool

1. Zieh ein PDF in das Feld oben. Die Seitenzahl erscheint, und die Datei wird sofort mit der Standardeinstellung **90° nach rechts** verarbeitet.
2. Wähl bei Bedarf eine andere Richtung im Menü: **90° nach rechts**, **180°** oder **90° nach links**. Jede Auswahl beginnt wieder bei deiner Originaldatei — von 90° auf 180° zu wechseln ergibt also insgesamt 180°, nicht 270°.
3. Lade `rotated.pdf` herunter.

Ein paar wichtige Details:

- **Jede Seite wird gleich gedreht.** Einzelne Seiten kann das Tool noch nicht auswählen (für Korrekturen an einer Seite siehe unten).
- **Die Drehung kommt zur vorhandenen hinzu.** War eine Seite schon mit 90° gespeichert und du wählst 90° nach rechts, landet sie bei 180°. Genau das willst du, wenn ein Viewer die Seite quer anzeigt: Dreh sie in die Richtung, in der sie falsch aussieht.
- **Nichts wird neu gerendert.** Nur die Drehzahl ändert sich. Text bleibt markierbar, Scans behalten ihre Auflösung, und du verlierst null Qualität.

### Was in die gedrehte Datei übernommen wird

Das Tool bearbeitet dein PDF direkt, statt es neu aufzubauen. Deshalb bleibt mehr erhalten als bei den meisten PDF-Bearbeitungen:

| Teil des PDFs | Nach dem Drehen |
|---|---|
| Text, Bilder, Vektorgrafiken | Unverändert |
| Lesezeichen (Gliederung) | Erhalten |
| Ausfüllbare Formularfelder | Erhalten |
| Seitenbeschriftungen (i, ii, iii…) | Erhalten |
| Titel und Autor | Erhalten |
| Feld „Producer“ | Geändert zu pdf-lib, der Bibliothek, die die Datei speichert |
| Digitale Signaturen | **Nicht mehr gültig.** Die ganze Datei wird neu geschrieben, die signierten Bytes ändern sich also |

Braucht ein Dokument eine gültige Signatur, dreh es zuerst und signiere es danach. Wenn eine gezeichnete Unterschrift reicht, kannst du anschließend mit [PDF signieren](/sign-pdf) unterschreiben.

Verschlüsselte PDFs werden mit einer klaren Meldung abgelehnt. Das gilt auch für Dateien, die sich ohne Passwort öffnen lassen, aber Einschränkungen wie „Bearbeiten nicht erlaubt“ haben, denn auch die sind verschlüsselt. Druck die Datei vorher in ein neues PDF — aber Achtung: Beim Drucken gehen Links, Lesezeichen und Formularfelder verloren.

### Was andere Apps wirklich machen

| App | Was ihr Drehen-Button macht |
|---|---|
| **Adobe Acrobat Reader (kostenlos)** | Dreht nur die Ansicht. Laut Antworten in Adobes eigenem Forum braucht eine dauerhafte Drehung das kostenpflichtige Acrobat (Seiten organisieren). |
| **Vorschau auf dem Mac** | Dreht die Seiten selbst. Klick auf Drehen (mit Wahltaste-Klick nach rechts). Für mehrere Seiten markier sie zuerst unter Darstellung → Miniaturen. Vorschau speichert Änderungen automatisch. |
| **Dateien-App auf iPhone/iPad** | PDF öffnen, vom linken Rand nach innen wischen, um die Miniaturen einzublenden, lange auf eine Seite drücken und Links drehen oder Rechts drehen wählen. Das wirkt auf diese eine Seite. |
| **PDF-Viewer im Browser (Chrome, Edge, Firefox)** | Das Verhalten hängt von Browser und Version ab. Betrachte es als reine Ansichtsdrehung, bis der Test unten das Gegenteil beweist. |

Auf einem Mac oder iPhone brauchst du dieses Tool vielleicht gar nicht, und diese Apps können eine einzelne Seite drehen, was dieses hier nicht kann.

### Prüfen, ob die Drehung wirklich hält

Trau dem Bildschirm direkt nach dem Drehen nicht. Mach mit der heruntergeladenen Datei diese drei Checks:

1. **Schließ sie und öffne sie erneut** in derselben App. Eine reine Ansichtsdrehung ist spätestens jetzt weg.
2. **Öffne sie in einer anderen App**, etwa im Browser, wenn du einen Desktop-Reader benutzt hast, oder umgekehrt. Jede App liest `/Rotate` gleich.
3. **Schick sie dir selbst** und öffne sie auf dem Handy. Ist sie dort aufrecht, ist sie es auch für alle, denen du sie schickst.

Sieht die Datei in allen drei Fällen richtig aus, bist du fertig.

### Nur einige Seiten liegen quer

Scanner bringen das gern durcheinander: Die meisten Seiten stehen aufrecht, ein paar Tabellen im Querformat liegen seitwärts. Da dieses Tool alles dreht, hier der Umweg:

1. Extrahiere in [PDF teilen](/split-pdf) die quer liegenden Seiten in eine eigene Datei (und den Rest in eine andere oder als Bereiche).
2. Dreh hier nur diese Datei.
3. Füge die Teile mit [PDF zusammenfügen](/merge-pdf) wieder zusammen. Prüf vor dem Herunterladen die Reihenfolge der Dateien in der Liste.

Auf dem Mac oder iPhone geht es schneller, diese Seiten wie oben beschrieben in Vorschau oder Dateien zu korrigieren.

### Problemlösung

- **Es steht auf dem Kopf.** Schick `rotated.pdf` noch einmal mit 180° durch, oder fang mit dem Original und der entgegengesetzten Richtung neu an.
- **Hier sieht es gut aus, in einer anderen App aber quer.** Wahrscheinlich schaust du dir das Original an, nicht `rotated.pdf`. Prüf den Dateinamen in deinen Downloads.
- **Die Seitenzahlen sind an der Seite gelandet.** Erst drehen, dann [Seitenzahlen zum PDF hinzufügen](/add-page-numbers) nutzen. Es platziert die Zahlen danach, wie die Seite nach dem Drehen aussieht, sodass sie unten auf der Seite landen, so wie du sie siehst.
