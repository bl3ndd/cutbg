---
title: "QR-Codes, die nie ablaufen: Typen, Druckgröße und was drinsteckt"
updated: 2026-11-30
---

### Was der Generator erstellt

Wähl einen Typ, füll die Felder aus, und die Vorschau zeichnet sich beim Tippen neu. Es gibt sechs Typen:

- **Link** — eine Webadresse. Wenn du `example.com` ohne `https://` eintippst, wird es automatisch ergänzt; sonst zeigen viele Handykameras den Code als reinen Text an, statt anzubieten, ihn zu öffnen.
- **Text** — alles andere, genau so codiert, wie du es eingibst: eine Notiz, eine Seriennummer, eine kurze Nachricht.
- **WLAN** — Netzwerkname, Passwort und Sicherheitstyp. Das Handy bietet an, sich mit dem Netzwerk zu verbinden, ohne dass jemand das Passwort eintippt.
- **Kontakt** — eine Kontaktkarte (vCard 3.0): Name, Telefon, E-Mail, Firma, Position, Website, Adresse. Das Handy bietet an, sie als neuen Kontakt zu speichern.
- **E-Mail** — öffnet eine neue E-Mail mit der Adresse und auf Wunsch schon ausgefülltem Betreff und Text.
- **SMS** — öffnet eine SMS an eine Nummer, auf Wunsch mit vorformulierter Nachricht.

Du kannst ein **PNG** (1024 × 1024 px) oder ein **SVG** herunterladen, das in jeder Größe scharf bleibt. Du kannst Code- und Hintergrundfarbe, Rand und Fehlerkorrektur ändern und ein Logo in die Mitte setzen.

Was er nicht kann, damit du nicht danach suchst:

- **Keine dynamischen Codes.** Du kannst das Ziel eines Codes nach dem Drucken nicht ändern (warum, steht weiter unten).
- **Keine Scan-Statistik.** Niemand zählt die Scans — weder wir noch ein Tracking-Link.
- **Keine Massenerstellung** von Hunderten Codes aus einer Tabelle. Ein Code nach dem anderen.

### Statisch vs. dynamisch: warum diese Codes nie ablaufen

Es gibt zwei Arten von QR-Codes. Ein **statischer** Code enthält den Inhalt selbst: Der Link, das WLAN-Passwort oder die Kontaktkarte steckt im Schwarz-Weiß-Muster. Ein **dynamischer** Code enthält einen Kurzlink zu einem Dienst, und der Dienst leitet auf deine eigentliche Adresse weiter. Diese Weiterleitung macht es möglich, das Ziel später zu ändern und Scans zu zählen — und genau deshalb funktioniert der Code nicht mehr, wenn der Dienst eingestellt wird oder eine kostenlose Testphase endet und die Weiterleitung abgeschaltet wird.

Alle Codes hier sind statisch. Zwischen Code und Inhalt steht nichts, also funktioniert er, solange der Inhalt funktioniert: Ein Link funktioniert, solange die Seite online ist, ein WLAN-Code, bis du das Passwort änderst. Die Kehrseite: Ein Tippfehler bleibt für immer. Scann die Vorschau mit deinem Handy, bevor du eine Auflage druckst.

### Was in jedem Typ tatsächlich steckt

Die Formate sind die Standardformate, die Handykameras verstehen, also kannst du prüfen, was ein Code enthält:

| Typ | Codiert als |
|---|---|
| WLAN | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Kontakt | `BEGIN:VCARD` … `END:VCARD`, Version 3.0 |
| E-Mail | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Ein paar Details, damit Codes richtig gescannt werden:

- In WLAN-Codes werden die Zeichen `\ ; , : "` im Netzwerknamen oder Passwort mit einem Backslash maskiert. Ohne das würde ein Passwort wie `cafe;2024` am Semikolon abgeschnitten, und das Handy würde das falsche Passwort probieren.
- **Verstecktes Netzwerk** fügt `H:true` hinzu, damit das Handy nach einem Netzwerk sucht, das seinen Namen nicht sendet.
- Ein offenes Netzwerk (Sicherheit „Keine“) bekommt gar kein Passwort.
- Leere Kontaktfelder werden weggelassen, das hält den Code kleiner. Leerzeichen, Bindestriche und Klammern werden aus Telefonnummern entfernt.

### Wie groß der Code wird

Je mehr du codierst, desto mehr Quadrate (Module) braucht der Code. Gemessen mit diesem Generator:

| Inhalt | Größe | L | M | Q | H |
|---|---|---|---|---|---|
| Kurzer Link | 23 Bytes | 25 | 25 | 29 | 29 |
| Link auf eine Seite | 39 Bytes | 29 | 29 | 33 | 37 |
| Link mit Tracking-Parametern | 108 Bytes | 41 | 45 | 49 | 57 |
| WLAN-Netzwerk | 44 Bytes | 29 | 33 | 33 | 37 |
| Kontakt mit Name, Firma, Telefon, E-Mail, Website | 157 Bytes | 49 | 53 | 61 | 69 |

Die Zahlen sind Module pro Seite, ohne Rand. Ein einzelner Code fasst höchstens 2.953 Bytes bei L und 1.273 bei H. Darüber sagt dir der Generator, dass die Daten zu lang sind.

Buchstaben außerhalb des lateinischen Alphabets brauchen mehr Platz: Ein thailändisches oder japanisches Zeichen sind 3 Bytes, ein thailändischer Satz ergibt also einen dichteren Code als ein englischer gleicher Länge.

### Drucken: Größe, Rand, Kontrast

**Die Faustregel 10:1.** Ein Handy kann aus etwa der zehnfachen Breite des Codes scannen. Ein Code, der aus 30 cm gelesen wird (Visitenkarte, Speisekarte), braucht etwa 3 cm; aus 1 m (Poster) etwa 10 cm; aus 3 m (Schaufenster) etwa 30 cm. Das ist das Minimum. Bei schwachem Licht oder mit älteren Handys lieber größer.

**Die Modulgröße zählt mehr als die Codegröße.** Bei 3 cm Breite hat ein Link-Code mit 29 Modulen Module von etwa 1 mm, das ist sehr sicher. Eine Kontaktkarte mit 69 Modulen auf Stufe H kommt auf Module von etwa 0,43 mm, grenzwertig bei billigen Druckern. Wenn ein Kontakt-Code zu dicht wird, lass unnötige Felder weg, senk die Fehlerkorrektur oder druck ihn größer.

**PNG oder SVG.** Das PNG ist 1024 px breit, das reicht für Bildschirme und für Drucke bis etwa 8,7 cm bei 300 dpi. Für alles Größere, oder wenn eine Druckerei eine Vektorgrafik will, nimm das SVG.

**Lass den Rand.** Der Standard verlangt einen freien Rand von vier Modulen rund um den Code, und das ist hier die Voreinstellung. Scanner erkennen daran die Kanten des Codes. Ihn wegzuschneiden oder Text oder einen Rahmen direkt an den Code zu setzen, ist ein häufiger Grund, warum sich ein gedruckter Code nicht scannen lässt. Stell ihn nur auf 0, wenn du den Weißraum selbst in deinem Layout einplanst.

**Dunkel auf hell.** Scanner vergleichen Helligkeit, nicht Farbton. Der Generator warnt dich, wenn der Code heller als der Hintergrund ist (ein invertierter Code, den viele Scanner nicht lesen können) oder wenn der Kontrast unter 3:1 liegt. Ein marineblauer Code auf Weiß ist kein Problem. Ein mittelblauer Code auf mittelgrauem Grund schon, auch wenn er für dich lesbar aussieht.

### Fehlerkorrektur und Logos

Fehlerkorrektur sind redundante Daten, mit denen ein Scanner einen beschädigten oder verdeckten Teil des Codes wiederherstellen kann: etwa **7 % bei L, 15 % bei M, 25 % bei Q und 30 % bei H**. Mehr Korrektur bedeutet einen dichteren Code. M ist die Voreinstellung, weil es normale Abnutzung verkraftet, ohne den Code zu überladen.

Wenn du ein Logo hinzufügst, nimmt es 20 % der Codebreite ein und sitzt auf einer Fläche in der Hintergrundfarbe. Die Fehlerkorrektur springt dann auf **H** und bleibt dort, bis du das Logo entfernst. Das Logo wird von der Mitte aus quadratisch zugeschnitten. Ein Logo mit eigenem Hintergrund sieht meist besser aus, wenn du vorher [den Hintergrund entfernst](/remove-background) oder eine [runde Version](/circle-crop) machst.

Ein Logo verbraucht einen Teil des Fehlerkorrektur-Budgets, das dann weniger Spielraum für Schmutz, Knicke und Spiegelungen hat. Scann immer den gedruckten Code zur Probe, nicht nur den auf dem Bildschirm.

### Datenschutz

Alles passiert in deinem Browser. WLAN-Passwörter, Telefonnummern und Links werden nirgendwohin gesendet: Es gibt keinen Server, der den Code erzeugt, und kein Konto.

Um mehrere Codes auf ein druckbares Blatt zu bringen, lade sie als PNG herunter und füg sie mit [Bild zu PDF](/image-to-pdf) zusammen.
