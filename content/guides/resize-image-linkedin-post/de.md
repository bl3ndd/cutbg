---
title: "LinkedIn-Beitragsbild 1200×627: Linkvorschauen, Fotobeiträge und Unschärfe"
updated: 2026-11-13
---

### Was dieses Preset erzeugt

Ein Bild mit exakt **1200 × 627 Pixeln** — das Querformat 1,91:1, das LinkedIn für Linkvorschauen und Link-Beiträge verwendet.

- **Füllen (zuschneiden)** — die Standardeinstellung. Dein Bild wird so skaliert, dass es den ganzen Rahmen ausfüllt, und der Überstand wird auf beiden Seiten gleichmäßig abgeschnitten (bei den meisten Fotos oben und unten).
- **Einpassen (kein Zuschnitt)** — das ganze Bild wird so skaliert, dass es in den Rahmen passt, der Rest wird aufgefüllt: **weiß** bei JPG-Ergebnissen, **transparent** bei PNG und WebP.
- **Das Format richtet sich nach deiner Datei:** JPG bleibt JPG mit 92 % Qualität, PNG bleibt PNG, iPhone-HEIC wird zu JPG. In Safari wird WebP zu JPG (oder zu PNG, wenn es Transparenz hat), weil Safari kein WebP speichern kann.
- **Metadaten werden entfernt** (EXIF, GPS), und die Datei heißt dann etwa `slide-linkedin-post.jpg`.

### Welche LinkedIn-Größe brauchst du wirklich?

LinkedIn hat unterschiedliche Regeln für unterschiedliche Bildarten. Das steht in den Hilfeseiten (Stand: November 2026):

| Verwendung | Vorgabe von LinkedIn | Dateilimit |
|---|---|---|
| Linkvorschau (`og:image` auf deiner Website) | mindestens 1200 × 627, empfohlenes Verhältnis 1,91:1 | 5 MB |
| Bild in einem Unternehmensseiten-Beitrag mit URL | 1,91:1 (1200 × 627), mehr als 200 px breit | 3 MB, PNG oder JPEG |
| Foto, hochgeladen in einen persönlichen Beitrag | mindestens 552 × 276; empfohlen 1080 px Breite; Verhältnis von 3:1 bis 4:5 | 5 MB |
| Gesponserte Einzelbildanzeige | 1200 × 628 quer, 1200 × 1200 quadratisch, 720 × 900 hochkant (4:5) | 5 MB, JPG/PNG/GIF |

Was das in der Praxis bedeutet:

- **Du teilst einen Link oder legst das Vorschaubild für deine eigene Website oder deinen Blog fest?** 1200 × 627 ist die richtige Größe — das ist LinkedIns angegebenes Minimum für `og:image`. Genau dafür ist dieses Preset gemacht.
- **Du lädst ein Foto direkt in einen Beitrag hoch?** 1200 × 627 ist erlaubt (1,91:1 liegt im Bereich 3:1–4:5), ist aber das flachste Format im Feed. Quadratische und hochkant aufgenommene Bilder nehmen mehr Bildschirmhöhe ein, besonders auf dem Handy. Für quadratische oder 4:5-Hochformat-Bilder mit 1080 px Breite erzeugen die Presets [1080 × 1080](/resize-image-instagram-post) und [1080 × 1350](/resize-image) genau diese Größen — im Namen steht zwar Instagram, aber es kommt auf die Pixel an.
- **Profilbanner?** Das ist ein anderes Format: [LinkedIn-Banner, 1584 × 396](/resize-image).

Bilder außerhalb des Bereichs 3:1–4:5 werden von LinkedIn zentriert und passend zugeschnitten. Beachte außerdem, dass sich Fotos nach dem Posten nicht mehr bearbeiten oder in der Größe ändern lassen — korrigiere das Bild also vor dem Veröffentlichen.

### Linkvorschauen vs. hochgeladene Bilder

Die beiden verhalten sich unterschiedlich, und wer sie verwechselt, beschwert sich meist über „das falsche Bild“.

**Linkvorschau.** Wenn du eine URL einfügst, ruft LinkedIn die Seite ab und liest ihre Open-Graph-Tags. Das Bild kommt aus dem `og:image` der Website, nicht von deinem Computer. Um es zu ändern, ersetzt der Betreiber der Website dieses Bild (idealerweise 1200 × 627, unter 5 MB) — danach aktualisierst du LinkedIns Kopie mit dem **Post Inspector**: URL eingeben und die Vorschau prüfen. Eine Aktualisierung wirkt nur auf neue Beiträge, bestehende behalten ihre alte Vorschau. Erscheint ein korrektes Bild trotzdem nicht, kann die Website laut LinkedIn das Abrufen des Bildes blockieren, oder das Bild liegt in einem geschützten Verzeichnis.

**Hochgeladenes Bild.** Hängst du ein Bild an, wird genau diese Datei angezeigt, in der Größe und Form, die du hochgeladen hast (innerhalb von LinkedIns Seitenverhältnis-Grenzen). Dieses Preset funktioniert für beide Fälle, aber nur das hochgeladene Bild hast du direkt unter Kontrolle.

### Was Füllen von deinem Bild abschneidet

1,91:1 ist breit, die meisten Bilder verlieren also etwas:

| Original | Füllen (zuschneiden) | Einpassen (kein Zuschnitt) |
|---|---|---|
| Folie oder Screenshot 1920 × 1080 (16:9) | etwa 7 % der Höhe abgeschnitten | 1115 × 627, etwa 43 px Balken auf jeder Seite |
| Handyfoto 4032 × 3024 (4:3) | 30 % der Höhe abgeschnitten | 836 × 627, 182 px Balken auf jeder Seite |
| Hochformat-Foto 3024 × 4032 | 61 % der Höhe abgeschnitten | 470 × 627, 365 px Balken auf jeder Seite |
| Quadrat 1080 × 1080 | 48 % der Höhe abgeschnitten | 627 × 627, 287 px Balken auf jeder Seite |

Bei 16:9-Folien und Screenshots kostet Füllen fast nichts. Bei Hochformat-Fotos behält Füllen nur einen Streifen aus der Mitte, und Einpassen hinterlässt große Balken. Besser: Schneide den gewünschten Teil zuerst in [Bild zuschneiden](/crop-image) zu (16:9 ist dort das nächstliegende Preset-Verhältnis; Füllen schneidet den kleinen Rest ab), oder poste das Foto stattdessen im Hochformat.

Die Balken von Einpassen sind in einem JPG weiß. Auf einer weißen Feed-Karte wirkt das gewollt, im Dark Mode nicht. Stört dich das, starte mit einem PNG — dann bleiben die Balken transparent — oder schneide stattdessen zu.

### Warum LinkedIn-Bilder unscharf aussehen

- **Die Quelle war zu klein.** LinkedIns eigene Hilfe weist darauf hin, dass kleine Fotos mit niedriger Auflösung in schlechter Qualität erscheinen können. Dieses Preset vergrößert ein kleines Bild zwar auf 1200 × 627, aber Vergrößern streckt nur die Pixel — Details kann es nicht hinzufügen. Starte mit mindestens 1200 px Breite.
- **Kleiner Text.** Folien und Infografiken mit winzigem Text werden auf dem Handy unlesbar, wo das Bild nur mit einem Bruchteil von 1200 px angezeigt wird. Weniger Wörter, größere Schrift.
- **Wiederholtes Speichern.** Ein Screenshot von einem Screenshot oder ein JPG, das mehrere Apps neu gespeichert haben, sammelt Kompressionsartefakte. Exportiere die Originalfolie oder das Design direkt als PNG oder JPG und ändere die Größe dann einmal.
- **Falsches Format.** Passt das Bild nicht zur Form, in der es angezeigt wird, schneidet oder skaliert LinkedIn es erneut. Wenn du die exakte Größe hochlädst, vermeidest du eine zweite Größenänderung.

Ein JPG mit 1200 × 627 und 92 % liegt deutlich unter jedem Limit in der Tabelle oben. Ein PNG dieser Größe kann ebenfalls nicht über 5 MB kommen (unkomprimiert sind 1200 × 627 RGBA etwa 3 MB), allerdings könnte ein rauschiges Foto als PNG nah an das 3-MB-Limit für Unternehmensseiten kommen — nimm für Fotos JPG. Musst du kleiner werden, reduziert [Bild komprimieren](/compress-image) die Dateigröße, ohne die Abmessungen zu ändern.

Das Bild wird in deinem Browser verarbeitet und nie hochgeladen.
