---
title: HEIC in JPG umwandeln — das Wichtigste
updated: 2026-10-07
---

### Was HEIC ist und warum Ihre Fotos so gespeichert sind

Seit iOS 11 speichert das iPhone Fotos standardmäßig als **HEIC** (High Efficiency Image Container). Bei gleicher Bildqualität braucht eine HEIC-Datei etwa halb so viel Platz wie ein JPG, und sie kann Dinge enthalten, die JPG nicht kennt: 10-Bit-Farbe, Tiefenkarten aus dem Porträtmodus, die Einzelbilder von Live Photos und auf neueren iPhones HDR-Daten.

Der Haken ist die Kompatibilität. Windows braucht einen zusätzlichen Codec, um HEIC zu öffnen, viele Websites und Upload-Formulare lehnen das Format ab, ältere Android-Geräte zeigen es nicht an, und fast jedes Formular, das „ein Foto unter 200 KB“ verlangt, erwartet ein JPG. Dann hilft nur Umwandeln.

### So funktioniert die Umwandlung hier

1. Ziehen Sie eine oder mehrere `.heic`- oder `.heif`-Dateien in das Feld oben — auch ein ganzer Stapel ist kein Problem.
2. Wählen Sie JPG (kleiner, funktioniert überall) oder PNG (verlustfrei, größer).
3. Laden Sie jede Datei einzeln herunter oder alle zusammen als ZIP.

Das Dekodieren läuft **in Ihrem Browser** mit einer WebAssembly-Version von libheif, demselben Open-Source-Decoder, den auch Desktop-Programme nutzen. Ihre Fotos werden nicht hochgeladen — bei HEIC besonders wichtig, denn iPhone-Fotos enthalten meist den GPS-Standort der Aufnahme.

### Welche iPhone-Fotos sich umwandeln lassen

| Foto | Klappt? | Hinweis |
|---|---|---|
| Normales iPhone-Foto (iOS 11–17) | Ja | Der häufigste Fall |
| HDR-Foto ab iOS 18 | Ja | Wird in ein JPG mit Standard-Dynamikumfang umgerechnet |
| Porträtmodus | Ja | Die Tiefenkarte entfällt, die Unschärfe bleibt |
| Live Photo | Ja | Sie erhalten das Standbild; das kurze Video gehört nicht zur HEIC-Datei |
| Serienaufnahme | Ja | Jedes Bild ist eine eigene Datei |
| ProRAW (`.dng`) | Nein | Das ist ein anderes Format, kein HEIC |

### JPG oder PNG?

Nehmen Sie **JPG** für fast alles: Teilen, E-Mail, Upload-Formulare, Drucken. Ein 12-MP-Foto vom iPhone landet als hochwertiges JPG typischerweise bei 2 bis 4 MB. **PNG** lohnt sich nur, wenn Sie das Bild weiterbearbeiten wollen und keinerlei Kompressionsartefakte möchten — rechnen Sie mit drei- bis fünfmal größeren Dateien.

Ist das Ergebnis für ein Formular immer noch zu groß, schicken Sie es durch [Bild komprimieren](/compress-image) oder direkt auf eine feste Größe wie [100 KB](/compress-image-to-100kb).

### Häufige Probleme

- **„Das Foto ist nach dem Umwandeln gedreht.“** HEIC speichert die Ausrichtung separat; dieser Konverter wendet sie an, das JPG steht also richtig herum. Wenn ein anderes Programm das Bild seitlich zeigte, hat es die Ausrichtung ignoriert.
- **„Die Farben wirken etwas flacher.“** HDR-Fotos ab iOS 18 müssen für JPG auf den Standardumfang heruntergerechnet werden. Das ist normal — das Foto sieht dann so aus wie auf einem Bildschirm ohne HDR.
- **„Ich will den Standort vor dem Teilen entfernen.“** Beim Umwandeln wird das Bild ohnehin ohne die ursprünglichen Metadaten neu kodiert. Was übrig ist, prüfen Sie im [EXIF-Viewer](/exif-viewer), oder Sie [entfernen die Metadaten](/remove-metadata) aus jedem beliebigen Foto.

### Das iPhone gar nicht erst in HEIC speichern lassen

Auf dem iPhone: **Einstellungen → Kamera → Formate → Maximale Kompatibilität**. Neue Fotos werden dann als JPG gespeichert. Bereits aufgenommene Fotos bleiben HEIC — dafür ist dieser Konverter da. Alternativ sorgt **Einstellungen → Fotos → Auf Mac oder PC übertragen → Automatisch** dafür, dass das iPhone beim Kopieren per Kabel in JPG umwandelt.
