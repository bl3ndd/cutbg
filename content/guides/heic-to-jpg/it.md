---
title: Da HEIC a JPG — cosa sapere
updated: 2026-10-07
---

### Cos'è l'HEIC e perché le tue foto sono in questo formato

Da iOS 11 l'iPhone salva le foto in **HEIC** (High Efficiency Image Container) come impostazione predefinita. A parità di immagine occupa circa la metà di un JPG e può contenere cose che il JPG non gestisce: colore a 10 bit, mappe di profondità della modalità Ritratto, i fotogrammi delle Live Photo e, sugli iPhone più recenti, dati HDR.

Il problema è la compatibilità. Windows ha bisogno di un codec aggiuntivo per aprire i file HEIC, molti siti e moduli di caricamento li rifiutano, i vecchi Android non li visualizzano e quasi ogni modulo che chiede «una foto sotto i 200 KB» si aspetta un JPG. È lì che serve convertire.

### Come funziona la conversione qui

1. Trascina uno o più file `.heic` o `.heif` nel riquadro qui sopra: va bene anche un intero gruppo.
2. Scegli JPG (più leggero, si apre ovunque) o PNG (senza perdita, più pesante).
3. Scarica i file uno alla volta oppure tutti insieme in un unico ZIP.

La decodifica avviene **nel tuo browser** grazie a una versione WebAssembly di libheif, lo stesso decoder open source usato da molte applicazioni desktop. Le foto non vengono mai caricate su un server, e per l'HEIC conta più che per altri formati: le foto dell'iPhone di solito contengono la posizione GPS in cui sono state scattate.

### Quali foto dell'iPhone si convertono

| Foto | Si converte? | Note |
|---|---|---|
| Foto normale (iOS 11–17) | Sì | Il caso più comune |
| Foto HDR da iOS 18 in poi | Sì | Diventa un JPG a gamma dinamica standard |
| Modalità Ritratto | Sì | La mappa di profondità si perde, la sfocatura resta |
| Live Photo | Sì | Ottieni il fotogramma fisso; il breve video non fa parte del file HEIC |
| Raffica | Sì | Ogni scatto è un file a sé |
| ProRAW (`.dng`) | No | È un formato diverso, non HEIC |

### JPG o PNG?

Scegli **JPG** per quasi tutto: condivisione, email, moduli online, stampa. Una foto da 12 MP dell'iPhone in JPG ad alta qualità pesa di solito tra 2 e 4 MB. Scegli **PNG** solo se devi continuare a modificare l'immagine e non vuoi alcun artefatto di compressione: aspettati file da tre a cinque volte più grandi.

Se il risultato è ancora troppo pesante per un modulo, passalo in [Comprimi immagine](/compress-image) o direttamente a una dimensione fissa come [100 KB](/compress-image-to-100kb).

### Problemi frequenti

- **«Dopo la conversione la foto è ruotata.»** L'HEIC memorizza l'orientamento a parte; questo convertitore lo applica, quindi il JPG esce dritto. Se un altro programma la mostrava di lato, ignorava l'informazione di orientamento.
- **«I colori sembrano un po' più spenti.»** Le foto HDR di iOS 18 e successivi vanno riportate alla gamma standard per stare in un JPG. È normale: la foto apparirà come su uno schermo non HDR.
- **«Voglio togliere la posizione prima di condividere.»** La conversione ricodifica già l'immagine senza i metadati originali. Per controllare cosa resta usa il [visualizzatore EXIF](/exif-viewer), oppure [rimuovi i metadati](/remove-metadata) da qualsiasi foto.

### Come evitare che l'iPhone salvi in HEIC

Sull'iPhone: **Impostazioni → Fotocamera → Formati → Più compatibile**. Le nuove foto verranno salvate in JPG. Quelle già scattate restano in HEIC, ed è per loro che esiste questo convertitore. In alternativa, **Impostazioni → Foto → Trasferisci su Mac o PC → Automatico** fa sì che l'iPhone converta in JPG quando copi le foto via cavo.
