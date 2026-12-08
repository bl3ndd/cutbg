---
title: Portare una foto sotto i 100 KB senza rovinarla
updated: 2026-11-13
---

### Quanti pixel stanno in 100 KB: le misure

Abbiamo preso due vere foto da 12 megapixel di un iPhone 13 Pro (4032 × 3024). Una è una scena di strada molto piena, l'altra un cartello su una parete liscia. Le abbiamo ridotte e salvate in JPG con l'encoder del canvas di Chromium, lo stesso che questa pagina usa in Chrome ed Edge. Le dimensioni sono in KB da 1.000 byte. Il **grassetto** indica che sta sotto i 100 KB.

**Scena di strada piena di dettagli**

| Lato lungo | Qualità 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (originale) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Cartello su una parete liscia**

| Lato lungo | Qualità 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (originale) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Quindi la risposta a "quanti pixel sono 100 KB" è più o meno **800–1.000 px sul lato lungo con una buona qualità** per una foto normale. I dettagli fitti come fogliame, ghiaia, folle o acqua ti spingono verso il valore più basso. Le zone uniformi come pareti, cielo o uno sfondo neutro ti permettono di andare più in alto. Safari e Firefox usano encoder JPEG diversi, quindi le loro dimensioni saranno un po' diverse.

### Cosa fa questa pagina con una foto da 12 MP

L'obiettivo è **100.000 byte**. Lo strumento prova prima con qualità 92%. Se il file è troppo grande, cerca la qualità più alta tra 92% e 40% che ci stia dentro. Se nemmeno il 40% basta, riduce larghezza e altezza e cerca di nuovo. Non scende mai sotto il 40%, perché lì il JPEG si sfalda in blocchi.

Sulle due foto qui sopra, le impostazioni predefinite hanno dato:

| Foto | Risultato | Dimensione |
|---|---|---|
| Scena di strada | 1111 × 833 px a circa 48% di qualità | 99,3 KB |
| Cartello sulla parete | 1416 × 1062 px a circa 48% di qualità | 99,9 KB |

Sono il massimo dei pixel possibile, con una qualità piuttosto bassa. Se il modulo mostra comunque la foto in piccolo, limita tu la dimensione e la qualità sale. Con *Lato max (px)* impostato a 1.000 px in [Comprimi immagine](/compress-image) (obiettivo 100 KB), le stesse foto sono uscite con qualità **61%** e **80%**.

### Ottenere un file da 100 KB più pulito

1. **Ritaglia** solo ciò che conta, per esempio solo il viso o solo il documento. Usa [Ritaglia immagine](/crop-image).
2. **Ridimensiona** a circa 1.000 px sul lato lungo con [Ridimensiona immagine](/resize-image), oppure imposta *Lato max (px)* in [Comprimi immagine](/compress-image).
3. **Poi comprimi** qui.

Per le foto resta sul JPG. Il PNG è senza perdita e raramente porta una foto sotto i 100 KB a una dimensione utilizzabile.

### 100 KB o 100 KiB?

Un kilobyte può significare 1.000 byte o 1.024 byte, e i moduli di caricamento non dicono quasi mai quale intendono. Questa pagina punta a 100.000 byte, il più piccolo dei due, così il file passa in ogni caso.

È anche il motivo per cui il risultato dice **98 KB**. Lo strumento mostra le dimensioni in unità da 1.024 byte, e 100.000 byte ÷ 1.024 = 97,7. Esplora file di Windows conta allo stesso modo e mostra anche lui 98 KB. Il Finder di macOS usa unità da 1.000 byte, quindi mostra lo stesso file come 100 KB. Il file non ha niente che non va.

### Dove si incontrano i limiti da 100 KB

Un esempio che abbiamo verificato: i bandi recenti degli esami bancari IBPS in India (2025–26) chiedono una **dichiarazione scritta a mano** come JPG da 50–100 KB, circa 800 × 400 px a 200 DPI. Gli stessi bandi chiedono la foto a 20–50 KB e la firma a 10–20 KB. Per quelle usa [50 KB](/compress-image) e [20 KB](/compress-image-to-20kb).

I limiti cambiano da un bando all'altro, quindi fai sempre riferimento a quello del tuo esame o portale.

### "Tra 50 KB e 100 KB"

Intervalli come questo sono comuni. Questa pagina punta appena sotto il valore massimo, quindi una foto grande di solito finisce poco sotto i 100 KB, dentro l'intervallo. Fai attenzione a questi casi:

- **Il tuo file è già sotto il limite.** Se non ha EXIF, GPS o XMP, ti viene restituito così com'è. Se li ha, viene risalvato senza i metadati, senza superare la dimensione originale. In entrambi i casi, un file da 30 KB resta sui 30 KB. Se è sotto il minimo, aggiungi pixel con [Ridimensiona immagine](/resize-image) (più pixel vuol dire più byte) e ricontrolla.
- **Il modulo vuole anche dimensioni esatte**, come 800 × 400 px. Ridimensiona prima esattamente a quelle. A dimensioni piccole la foto spesso sta sotto i 100 KB già a qualità piena.

### Quando ancora non funziona

- **Il risultato resta PNG.** La tua immagine ha pixel trasparenti (succede spesso con firme e loghi), quindi resta PNG e viene solo ridotta in pixel. Se il modulo non ha bisogno della trasparenza, convertila prima con [Da PNG a JPG](/convert-image).
- **Il modulo rifiuta il WebP.** Qui un WebP resta WebP. Convertilo con [Da WebP a JPG](/convert-image).
- **Le foto HEIC di iPhone** si possono caricare direttamente. Vengono decodificate sul tuo dispositivo ed escono come JPG.
- **Ti serve un limite diverso.** Prova [50 KB](/compress-image) o [20 KB](/compress-image-to-20kb) per limiti più stretti. [150 KB](/compress-image) o [200 KB](/compress-image) conservano molti più dettagli.

Puoi trascinare più file insieme. Ognuno viene elaborato separatamente e ricevi uno ZIP. GPS e dati della fotocamera vengono rimossi da ogni file in uscita.
