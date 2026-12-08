---
title: Ein PDF unterschreiben — und was eine gezeichnete Unterschrift wirklich ist
updated: 2026-11-13
---

### So funktioniert das Unterschreiben hier

1. **Leg das PDF ab.** Das Tool zählt die Seiten und wählt vorab die **letzte Seite** aus, wo Unterschriftszeilen meist stehen.
2. **Zeichne deine Unterschrift** im weißen Feld mit Maus, Trackpad, Finger oder Stift. **Löschen** wischt sie weg, damit du es noch einmal versuchen kannst.
3. **Wähl die Seite** und dann, **wo** die Unterschrift hin soll: unten rechts (Standard), unten links, oben rechts oder oben links.
4. **Stell die Größe** mit dem Schieberegler ein.
5. Klick auf **Unterschrift einfügen** und lade `signed.pdf` herunter.

Die Unterschrift wird in dunkler Tinte auf **transparentem Hintergrund** gezeichnet. Sie liegt also über Linien, Stempeln oder einem gedruckten Namen, ohne weißen Kasten drumherum.

### Platzierung in genauen Zahlen

- **Nur Ecken**, mit 24 Punkt Abstand (etwa 8,5 mm oder ⅓ Zoll) vom Rand. Du kannst die Unterschrift nicht auf eine bestimmte Linie ziehen. Steht die Unterschriftszeile mitten auf der Seite, trifft dieses Tool sie nicht.
- **Größe** reicht von 12 % bis 50 % der Seitenbreite, standardmäßig 28 %. Auf einer Seite im Format US Letter sind 28 % etwa 2,4 Zoll breit, auf A4 etwa 5,9 cm.
- **Die Höhe ist ein Drittel der Breite**, weil das ganze Zeichenfeld eingefügt wird, inklusive leerem Platz. Unterschreibst du klein in einer Ecke des Feldes, wird die Unterschrift klein und sitzt nicht mittig. Füll das Feld aus.
- **Gedrehte und beschnittene Seiten werden berücksichtigt.** Die Platzierung richtet sich nach der Seite, wie du sie im Reader siehst. Auch bei einem Scan im Querformat oder einer gedrehten Seite landet die Unterschrift also aufrecht in der gewählten Ecke.

### Mehrere Seiten oder mehrere Personen

Jeder Durchgang setzt eine Unterschrift auf eine Seite. Um jede Seite abzuzeichnen oder eine zweite Person unterschreiben zu lassen, unterschreib einmal, lade `signed.pdf` wieder hinein und wiederhole das. Jeder Durchgang fügt eine Unterschrift zu den vorherigen hinzu.

Es gibt keine getippte Unterschrift, kein Datumsfeld und kein Textfeld. Brauchst du das Datum neben deinem Namen, ist der ehrliche Workaround, es zusammen mit deiner Unterschrift ins Zeichenfeld zu schreiben.

### Was eine gezeichnete Unterschrift rechtlich ist — und was nicht

Das ist eine einfache Erklärung, keine Rechtsberatung.

**Was sie ist: eine elektronische Signatur im alltäglichen rechtlichen Sinn.** In den USA besagt der ESIGN Act, dass einer Unterschrift oder einem Vertrag bei Geschäften im zwischenstaatlichen oder internationalen Handel die Rechtswirkung „nicht allein deshalb abgesprochen werden darf, weil sie in elektronischer Form vorliegt“. Er definiert eine elektronische Signatur weit: ein Ton, Symbol oder Vorgang, der mit einem Datensatz verbunden ist und „von einer Person mit der Absicht zu unterschreiben ausgeführt oder übernommen“ wird. Ein gezeichnetes Bild deiner Unterschrift auf einem PDF fällt unter diese Definition. In der EU legt die eIDAS-Verordnung (Artikel 25) fest, dass einer elektronischen Signatur die Zulässigkeit als Beweismittel nicht allein deshalb abgesprochen werden darf, weil sie elektronisch ist oder nicht die höchste, „qualifizierte“ Stufe erreicht.

**Was sie nicht ist:**

- **Sie ist keine digitale Signatur.** Kein Zertifikat, kein Manipulationsschutz, kein Prüfprotokoll, das festhält, wer wann unterschrieben hat. Jeder mit einem PDF-Editor könnte das Dokument später ändern oder das Unterschriftsbild kopieren, und in der Datei wäre davon nichts zu sehen.
- **Sie ist in der EU nicht automatisch einer handschriftlichen Unterschrift auf Papier gleichgestellt.** Diesen Status bekommt per Gesetz nur eine *qualifizierte* elektronische Signatur, erstellt mit einem zertifizierten Gerät oder Anbieter. Eine einfache Signatur wie diese ist als Beweis zulässig, aber welches Gewicht sie hat, entscheidet ein Gericht.
- **Sie wird nicht für alles akzeptiert.** Der ESIGN Act selbst nimmt unter anderem Testamente und testamentarische Trusts, Adoptionen, Scheidungen und andere familienrechtliche Angelegenheiten, Gerichtsdokumente sowie bestimmte Mitteilungen wie Zwangsvollstreckung, Räumung oder die Sperrung von Versorgungsleistungen aus. Banken, Behörden und Notare haben außerdem oft eigene Regeln.

In der Praxis funktioniert eine gezeichnete Unterschrift für das, was die meisten Leute unterschreiben: Mietverträge, NDAs, Freelancer-Verträge, Schul- und Personalformulare, Lieferbestätigungen. Verlangt die Gegenseite eine „digitale Signatur“, eine „qualifizierte Signatur“ oder das Unterschreiben über eine bestimmte Plattform, nimm das, was verlangt wird.

### Bereits signierte PDFs

Das Tool baut die Datei beim Speichern neu auf. Trägt das PDF schon eine **zertifikatsbasierte** Signatur (die Art, bei der Acrobat eine Leiste „Unterzeichnet, und alle Unterschriften sind gültig“ zeigt), wird diese Signatur nach dem Hinzufügen einer gezeichneten Unterschrift in der Regel als ungültig oder geändert angezeigt. Frag den Absender, wie du gegenzeichnen sollst. Passwortgeschützte PDFs werden sofort abgelehnt, mit einem Hinweis, wie du eine entsperrte Kopie erstellst.

### Stattdessen deine echte Unterschrift mit Tinte nutzen

Manche nehmen lieber die Unterschrift, die sie auf Papier schreiben, als eine mit der Maus gezeichnete. Ein Foto davon kannst du in ein sauberes Bild verwandeln:

1. Unterschreib mit einem dunklen Stift auf weißem Papier und fotografiere es bei gleichmäßigem Licht aus der Nähe, ohne Schatten vom Handy.
2. Schick das Foto durch [Bildhintergrund entfernen](/remove-background). Du bekommst ein PNG ohne Papier (gespeichert mit der Endung `-nobg`). Zoom heran und prüf die dünnen Striche und die Buchstabenenden, bevor du dich darauf verlässt. Die Hintergrundentfernung ist auf Fotos abgestimmt, und feine Stiftlinien sind der schwierigste Fall.
3. Schneide die Ränder mit [Bild zuschneiden](/crop-image) sauber zu.

Das Tool PDF signieren hier **akzeptiert noch kein hochgeladenes Unterschriftsbild**, nur eine gezeichnete Unterschrift. Das transparente PNG funktioniert trotzdem überall, wo du ein Bild einfügen kannst: Word, Google Docs, E-Mail-Signaturen oder PDF-Apps, die ein Unterschriftsbild annehmen. Auf dem Mac kann Vorschau eine Tintenunterschrift auch direkt erfassen: Öffne die Markierungssymbolleiste, klick auf **Signieren**, wähl **Kamera** und halt das unterschriebene Papier vor die Kamera.

### Passende Tools

- Die Seiten eines Vertrags vor dem Unterschreiben nummerieren: [Seitenzahlen zum PDF hinzufügen](/add-page-numbers)
- Seiten entfernen, die nicht mitgeschickt werden sollen: [PDF-Seiten löschen](/delete-pdf-pages)
- Die unterschriebenen Seiten mit Anlagen kombinieren: [PDF zusammenfügen](/merge-pdf)
