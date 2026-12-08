---
title: Seiten aus einem PDF löschen — ohne Acrobat
updated: 2026-11-13
---

### So funktioniert's

1. Zieh ein PDF in das Feld oben. Du siehst, wie viele Seiten es hat.
2. Gib unter **Seiten löschen** die Seiten ein, die weg sollen, zum Beispiel `2,5-7`.
3. Klick auf **Seiten löschen**. Das Tool baut ein neues PDF aus allen Seiten, die du nicht aufgeführt hast, und zeigt dir, wie viele übrig sind.
4. Lade `edited.pdf` herunter. Dein Original bleibt unverändert.

Die Seitenzahlen beginnen bei 1, so wie das Seitenfeld deines PDF-Readers zählt. Das ist nicht immer die Zahl, die in der Fußzeile steht.

### Die zu löschenden Seiten eingeben

| Ziel | Eingabe (bei einer 20-seitigen Datei) |
|---|---|
| Deckblatt entfernen | `1` |
| Letzte Seite entfernen | `20` |
| Die ersten drei und die letzte entfernen | `1-3,20` |
| Eine leere Seite nach jedem Kapitel entfernen | `6,11,17` |
| Einen Block in der Mitte entfernen | `8-12` |

Wie das Feld deine Eingabe liest:

- Leerzeichen spielen keine Rolle, die Reihenfolge auch nicht (`7,2` funktioniert genauso wie `2,7`). Ein rückwärts eingegebener Bereich wie `7-5` bedeutet trotzdem die Seiten 5 bis 7.
- Eine Seite doppelt aufzuführen ist kein Problem. Sie wird nur einmal entfernt.
- Eine Seitenzahl jenseits des Endes führt zu einer Fehlermeldung mit dem gültigen Bereich — du landest also nie bei einer halb bearbeiteten Datei.
- Du kannst nicht alle Seiten löschen. Mindestens eine muss bleiben.

### Leere Seiten entfernen

Das Tool erkennt leere Seiten nicht von selbst. Du sagst ihm, welche weg sollen. Am schnellsten findest du sie über die Miniaturansicht deines Readers: In Vorschau wählst du Darstellung → Miniaturen. In Acrobat Reader oder einem Browser-Viewer öffnest du die Seitenleiste. Notier dir die Nummern der leeren Seiten und gib sie dann als Liste ein.

Scanner, die beidseitig scannen, fügen oft nach jedem Blatt eine leere Rückseite ein. Bei einem Scan von 10 Blättern landen die auf den geraden Seiten, die Liste lautet also `2,4,6,8,10,12,14,16,18,20`. Prüf aber vorher die Miniaturen. Eine Rückseite mit einer einzigen Textzeile sieht in Miniaturgröße nicht leer aus.

### Was mit Lesezeichen, Links und Formularen passiert

Die neue Datei wird nur aus den Seiten aufgebaut, die du behältst — es werden nicht Seiten aus der alten Datei herausgeschnitten. Das ergibt ein sauberes Ergebnis, aber alles, was zum Dokument als Ganzem gehört, kommt nicht mit:

| Teil des PDFs | In `edited.pdf` |
|---|---|
| Seiteninhalt: Text, Bilder, Scans | Unverändert, Text bleibt markierbar |
| Seitengrößen und Ausrichtung | Unverändert, Seite für Seite |
| Lesezeichen (Gliederung) | Entfernt, auch solche, die auf behaltene Seiten zeigten |
| Klickbare Links zu anderen Seiten | Funktionieren nicht mehr, selbst wenn die Zielseite noch da ist |
| Links zu Websites | Funktionieren weiter |
| Ausfüllbare Formularfelder | Kein funktionierendes Formular mehr. Die Felder zeigen eventuell noch, was eingetragen war |
| Seitenbeschriftungen (i, ii, iii…) | Entfernt. Der Viewer zählt einfach 1, 2, 3 |
| Titel und Autor | Entfernt |
| Digitale Signaturen | Weg. Signiere das gekürzte Dokument bei Bedarf neu |

Wenn ein funktionierendes Formular oder die Lesezeichen erhalten bleiben müssen, lösch die Seiten lieber in Vorschau oder Acrobat. Diese Apps bearbeiten das bestehende Dokument.

### Löschen ist kein Schwärzen

Gelöschte Seiten tauchen im Ergebnis nicht auf. Das Tool kopiert aber alles, worauf deine behaltenen Seiten verweisen, und das hat einen Haken. Hat eine behaltene Seite einen **klickbaren Link zu einer gelöschten Seite**, etwa einen Eintrag im Inhaltsverzeichnis, können die Daten dieser gelöschten Seite als versteckter Rest in die Datei kopiert werden. In keinem Reader ist das sichtbar, aber wer im Rohinhalt der Datei herumstöbert, könnte es finden.

Wenn du Seiten also *gerade deshalb* entfernst, weil sie vertraulich sind, und das Dokument interne Links hat (Inhaltsverzeichnisse, „siehe Seite 12“-Links), lösch sie nicht einfach hier. Erstelle zuerst über Drucken → Als PDF sichern eine flache Kopie und lösch die Seiten aus dieser Kopie. Für vertraulichen Text *auf* einer Seite, die du behältst, brauchst du echtes Schwärzen, kein Löschen von Seiten.

### Mit Bordmitteln deines Geräts

- **Mac (Vorschau):** Darstellung → Miniaturen, Seiten auswählen (mit Befehlstaste-Klick mehrere), Löschtaste drücken. Vorschau speichert Änderungen automatisch, also dupliziere die Datei vorher, wenn du das Original behalten willst.
- **iPhone/iPad (Dateien):** PDF öffnen, vom linken Rand nach innen wischen, um die Miniaturen einzublenden, lange auf eine Seite drücken und auf Löschen tippen.
- **Windows:** Einen eingebauten Seiteneditor gibt es nicht. Der übliche Trick ist **Drucken → Microsoft Print to PDF**, wobei du im Seitenbereich nur die gewünschten Seiten angibst. Das klappt bei einfachen Dokumenten, aber die gedruckte Kopie verliert Links, Lesezeichen und ausfüllbare Felder — genau wie bei diesem Tool.

### Löschen, teilen oder extrahieren?

- Ein paar Seiten entfernen und eine Datei behalten: dieses Tool.
- Nur wenige von vielen Seiten behalten: Es ist einfacher, in [PDF teilen](/split-pdf) (Seiten extrahieren) einzugeben, was du *behältst*, als alles aufzulisten, was weg soll.
- Eine Datei in mehrere kleinere Dateien aufteilen: ebenfalls [PDF teilen](/split-pdf).
- Seitwärts liegende Seiten korrigieren statt löschen: [PDF drehen](/rotate-pdf).

### Gesperrte Dateien

Ist das PDF verschlüsselt, sagt dir das Tool das sofort nach der Auswahl, bevor du etwas eingibst. Das gilt auch für Dateien, die sich ohne Passwort öffnen lassen, aber das Bearbeiten sperren. Öffne die Datei in einem Reader, der sie anzeigen kann, druck sie in ein neues PDF und lösch die Seiten aus dieser Kopie.

### Wird die Datei kleiner?

Meistens ja, weil nur die Schriften und Bilder kopiert werden, die die verbleibenden Seiten nutzen. Es hängt aber davon ab, wie das Original aufgebaut ist, also prüf die Größe, bevor du dich darauf verlässt. Ist die Datei immer noch zu groß für eine E-Mail, schick sie danach durch [PDF komprimieren](/compress-pdf).
