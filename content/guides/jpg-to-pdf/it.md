---
title: Trasformare scansioni, scontrini e foto di documenti in un unico PDF
updated: 2026-11-13
---

### A cosa serve questo strumento

Il caso tipico: hai fotografato o scansionato qualche pagina, come un modulo firmato, gli scontrini per una nota spese o le pagine di un documento d'identità o di un certificato, e qualcuno vuole **un unico PDF**. Scegli i file JPG o PNG e ognuno diventa una pagina di un singolo PDF, che si scarica come `images.pdf`.

### Passaggi

1. Fai clic su **Scegli le immagini** e seleziona tutte le pagine in una volta (Ctrl/Cmd-clic o Maiusc-clic), oppure trascinale nel riquadro.
2. Controlla la riga sotto il pulsante: dice quante immagini hai scelto, una per pagina.
3. Scegli un formato di pagina (vedi sotto). Il PDF si ricrea ogni volta che lo cambi.
4. Scarica, poi apri il PDF e sfoglialo prima di inviarlo.

### Mettere le pagine nell'ordine giusto

Le pagine compaiono **nell'ordine in cui il browser passa i file**. Non c'è una schermata per riordinarle trascinando, quindi prepara l'ordine prima di scegliere i file:

- **Dai ai file nomi con zeri iniziali**, come `01.jpg`, `02.jpg` … `10.jpg`. Senza zeri, `10.jpg` può finire prima di `2.jpg`.
- **Selezionali in una cartella ordinata per nome**, poi selezionali tutti insieme.
- **Controlla il risultato.** Se una pagina è fuori posto, di solito si fa prima a correggere il nome e scegliere di nuovo i file che a modificare il PDF dopo.
- **Hai dimenticato una pagina?** Scegli di nuovo l'intero gruppo. Una nuova selezione sostituisce quella vecchia, non si aggiunge.

Per unire questo PDF a un altro PDF (per esempio una lettera di presentazione più degli allegati scansionati), crea prima questo, poi combina i due con [Unisci PDF](/merge-pdf).

### Formato della pagina: A4, Lettera USA o "Come l'immagine"

| Opzione | Pagina | Dove va l'immagine |
|---|---|---|
| **A4** (predefinito) | 210 × 297 mm | Adattata entro margini di 0,5″ (12,7 mm), centrata, proporzioni mantenute |
| **Lettera USA** | 8,5 × 11 pollici | Lo stesso, su carta Letter |
| **Come l'immagine** | Esattamente la forma dell'immagine | Riempie la pagina da bordo a bordo, senza margini |

Con A4 e Lettera USA, la pagina diventa **orizzontale da sola** quando l'immagine è più larga che alta, così uno scontrino girato o la foto di un foglio di calcolo largo non vengono rimpiccioliti su una pagina verticale.

Usa **A4/Lettera USA** quando il PDF potrebbe essere stampato o chi lo riceve si aspetta pagine normali. Tutte le pagine escono della stessa dimensione, comunque fossero le foto. Usa **Come l'immagine** per scansioni ritagliate con cura in cui non vuoi bordi bianchi. La pagina viene dimensionata come se l'immagine fosse mostrata a 96 DPI, quindi una scansione da 1240 × 1754 px diventa una pagina di 12,9 × 18,3 pollici. A schermo va bene, e in stampa ci pensa l'opzione "adatta alla pagina".

### Qualità e dimensione del file

I JPG vengono **inseriti nel PDF così come sono**, byte per byte, senza ricompressione. Ne seguono due cose:

- **Le pagine sono nitide esattamente quanto le tue foto.** Nessuna sfocatura in più né artefatti JPEG.
- **Il PDF pesa più o meno quanto tutte le tue immagini messe insieme.** Dieci foto da 3 MB fatte col telefono danno un PDF di circa 30 MB. È troppo per molti moduli di caricamento, e supera il limite di 25 MB per gli allegati di Gmail personale.

Per ottenere un PDF più leggero, riduci prima le foto con [Comprimi immagine](/compress-image) (la foto di un documento a 1600 px sul lato lungo di solito si legge ancora), oppure crea il PDF e poi passalo in [Comprimi PDF](/compress-pdf), che rirenderizza ogni pagina a una risoluzione più bassa.

I file PNG vengono reimpacchettati senza perdita, quindi possono risultare più grandi o più piccoli del PNG originale, ma non perdono mai qualità.

### Foto scattate di lato

I telefoni spesso salvano la foto girata di lato nel file, con un indicatore che dice ai visualizzatori di ruotarla. Lo strumento legge quell'indicatore (orientamento EXIF) nei JPG e gira la pagina di conseguenza, sempre senza ricodificare. Se una pagina esce comunque di lato, è la foto stessa a essere stata scattata di lato. Ruota l'immagine con [Ruota e capovolgi immagine](/rotate-image) e crea di nuovo il PDF, oppure ruota il file finito con [Ruota PDF](/rotate-pdf).

### Consigli per i documenti fotografati

- **Ritaglia fino al bordo del foglio.** Un tavolo, una mano o un'ombra attorno alla pagina sprecano spazio e in stampa fanno un effetto trasandato. Con [Ritaglia immagine](/crop-image) bastano pochi secondi a pagina.
- **Scatta dritto dall'alto**, con una luce uniforme. Lo strumento non raddrizza le pagine né corregge la prospettiva.
- **Il testo non sarà ricercabile.** Questo crea un PDF fatto solo di immagini, senza OCR. Se chi lo riceve deve copiarne il testo, serve un altro strumento.

### Non solo JPG?

La finestra di selezione mostra JPG e PNG. Per WebP, GIF, foto HEIC di iPhone o un mix di formati in un unico PDF, usa [Da immagine a PDF](/image-to-pdf). Funziona con lo stesso motore ma accetta qualsiasi immagine che il tuo browser sa aprire.
