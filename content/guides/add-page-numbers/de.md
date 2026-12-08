---
title: Seitenzahlen in ein PDF einfügen — so geht's
updated: 2026-11-13
---

### Was du einstellen kannst

Zieh ein PDF in das Feld oben, und es wird sofort mit den Standardwerten nummeriert: unten mittig, beginnend bei 1. Änderst du eine Option, nummeriert das Tool noch einmal neu auf Basis deiner Originaldatei — du bekommst also nie zwei übereinanderliegende Zahlen auf einer Seite. Das Ergebnis lädst du als `numbered.pdf` herunter.

| Option | Auswahl |
|---|---|
| **Position** | unten mittig, unten rechts, unten links, oben mittig, oben rechts, oben links |
| **Beginnen bei** | Jede ganze Zahl ab 0. Lässt du das Feld leer, wird es 1 |
| **Gesamtzahl anzeigen** | Aus: `1`, `2`, `3`. An: `1 / 12`, `2 / 12`, `3 / 12` |

Was sich nicht ändern lässt: Die Zahl ist immer 11 pt Helvetica in Dunkelgrau, etwa 1 cm (28 pt) vom Rand entfernt. Es gibt kein Präfix „Seite“, keine Formulierung „Seite X von Y“ (die Gesamtzahl erscheint als `X / Y`) und keine Auswahl für Schrift oder Farbe. Besteht ein Kunde auf dem exakten Wortlaut „Seite 3 von 12“, kann dieses Tool das nicht liefern.

### Wie die Zahlen platziert werden

- **Jede Seite bekommt eine Zahl**, auch die erste. Wie du ein Deckblatt ohne Nummer lässt, steht weiter unten.
- **Jede Seite wird einzeln vermessen.** In einer Datei, die A4-, Letter- und Querformatseiten mischt, sitzt „unten rechts“ in der unteren rechten Ecke jeder einzelnen Seite — nicht an einer festen Stelle, die von Seite eins übernommen wird.
- **Gedrehte und beschnittene Seiten werden berücksichtigt.** Das Tool ermittelt, wie die Seite im Reader tatsächlich aussieht (nach gespeicherter Drehung und Beschnitt), und setzt die Zahl aufrecht an den gewählten Rand. Ist ein Scan im Querformat als gedrehte Hochformatseite gespeichert, erscheint die Zahl trotzdem unten, so wie du die Seite liest.
- **Die Zahl ist echter Text**, der über die Seite gelegt wird. Sie ist durchsuchbar und markierbar und wird über alles gedruckt, was schon da ist. Einen weißen Kasten dahinter gibt es nicht.

Der letzte Punkt ist wichtig, wenn die Seite schon eine Fußzeile hat. Wähle eine Position, die auf den meisten Seiten frei ist (eine obere Ecke ist oft leer), sonst überlappt die neue Zahl den alten Fußzeilentext. Auf dunklen Seiten, etwa Folien mit schwarzem Hintergrund, ist die graue Zahl schwer zu lesen.

### Mit einer anderen Zahl beginnen

**Beginnen bei** legt die Zahl auf der ersten Seite fest. Es überspringt keine Seiten. Ein paar typische Fälle:

- **Die Datei ist Teil 2 eines längeren Dokuments.** Teil 1 endete auf Seite 40, also beginnst du bei 41. Mit *Gesamtzahl anzeigen* ist die zweite Zahl die letzte Seitenzahl, nicht die Seitenanzahl: Eine 20-seitige Datei, die bei 41 beginnt, zeigt `41 / 60`, `42 / 60` … `60 / 60`.
- **Das Deckblatt soll mitzählen, aber keine Zahl zeigen.** Das Tool kann keine Seite überspringen. Trenn also das Deckblatt ab, nummeriere den Rest ab 2 und füge beides wieder zusammen. Die Schritte stehen unten.
- **Das Deckblatt soll Seite 0 sein.** Beginne bei 0. Das Deckblatt zeigt `0`, die nächste Seite `1`. Nur so bekommst du „die erste Inhaltsseite ist 1“ ohne Aufteilen — allerdings steht dann sichtbar eine 0 auf dem Deckblatt.

### Die erste Seite ohne Nummer lassen

1. Öffne [PDF teilen](/split-pdf) und nutze *Seiten extrahieren* zweimal: einmal für `1` (das Deckblatt), einmal für `2-N` (alles andere).
2. Nummeriere hier die zweite Datei. Beginne bei 1, wenn das Deckblatt nicht mitzählen soll, oder bei 2, wenn es mitzählt.
3. Füge Deckblatt und nummerierte Datei in [PDF zusammenfügen](/merge-pdf) zusammen. Prüf vor dem Herunterladen, dass das Deckblatt in der Liste an erster Stelle steht.

Genauso überspringst du ein Inhaltsverzeichnis oder einen Anhang: Trenn den Teil ab, der keine Nummern bekommen soll, nummeriere den Rest und füge alles wieder zusammen.

### Erst zusammenfügen, dann nummerieren

Wenn du mehrere Dateien zu einem Dokument zusammenstellst, füge sie **vor** dem Nummerieren zusammen. Nummerierst du jede Datei einzeln, bekommst du mehrere Folgen, die jeweils bei 1 beginnen. Nummerierst du die zusammengefügte Datei, entsteht eine durchgehende Folge. Fügst du später Seiten hinzu oder entfernst welche, aktualisieren sich die eingesetzten Zahlen nicht. Lösch Seiten mit [PDF-Seiten löschen](/delete-pdf-pages) in der nicht nummerierten Version und nummeriere dann neu.

### Eingesetzte Zahlen vs. Seitenbeschriftungen

Ein PDF kann auch **Seitenbeschriftungen** (Page Labels) enthalten: eine unsichtbare Einstellung, die dem Reader sagt, was er im Seitenfeld anzeigen soll, etwa `i, ii, iii` für den Vorspann und danach `1, 2, 3`. Dieses Tool fasst sie nicht an. Es zeichnet sichtbare Zahlen auf die Seiten und lässt vorhandene Beschriftungen, wie sie sind. Es ist also normal, dass das Seitenfeld deines Readers `iv` anzeigt, während auf der Seite selbst `4` steht. Auf Ausdrucken und für Leute, die auf Papier lesen, zählt nur die eingesetzte Zahl.

### Und Bates-Nummerierung?

Die Bates-Nummerierung ist die juristische Variante der Seitennummerierung. Jede Seite in einem Dokumentensatz (etwa bei einer Dokumentenvorlage im Discovery-Verfahren) bekommt eine eindeutige ID, meist ein Fall- oder Parteipräfix plus eine mit Nullen aufgefüllte Zahl wie `SMITH000123`. Die Nummern laufen über alle Dokumente des Satzes, nicht pro Datei.

Dieses Tool kann keine Präfixe oder führenden Nullen hinzufügen, liefert also keine echten Bates-Nummern. Was es *kann*: eine einfache Folge über mehrere Dateien weiterführen. Nummeriere die erste Datei ab 1, merk dir ihre letzte Zahl und lass die nächste Datei eine Zahl höher beginnen. Oder füge erst alles zusammen und nummeriere einmal. Für eine echte juristische Dokumentenvorlage nimm ein Tool mit richtiger Bates-Funktion, denn das Format wird meist vom Gericht oder der Gegenseite vorgegeben.

### Bevor du es verschickst

- Scroll einmal durch `numbered.pdf`. Achte auf Seiten, auf denen die Zahl über vorhandenem Text landet.
- Musst du auch Seiten drehen, dreh sie zuerst mit [PDF drehen](/rotate-pdf) und nummeriere danach. Zahlen, die vor dem Drehen eingesetzt wurden, drehen sich mit der Seite und landen an der Seite.
- Lesezeichen, Formularfelder, Seitenbeschriftungen und der Titel bleiben in der nummerierten Datei erhalten. Eine digitale Signatur nicht: Jede Änderung an einer signierten Datei macht sie ungültig, also nummeriere vor dem Signieren.
- Verschlüsselte PDFs werden abgelehnt, auch solche, die sich ohne Passwort öffnen lassen, aber das Bearbeiten sperren. Druck die Datei in ein neues PDF und nummeriere diese Kopie.
