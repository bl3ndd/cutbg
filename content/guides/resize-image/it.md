---
title: "Cambiare dimensione a un'immagine: pixel, proporzioni e peso"
updated: 2026-10-07
---

### Cosa cambia quando ridimensioni e cosa no

Ridimensionare cambia il numero di pixel di un'immagine. Una foto da smartphone di 4000 × 3000 ha 12 milioni di pixel; ridotta a 1600 × 1200 ne ha meno di 2 milioni. Su uno schermo normale sembra identica, ma si apre prima e pesa una frazione dell'originale.

L'inquadratura invece resta la stessa. Se ti serve una forma diversa — un quadrato da una foto orizzontale, per esempio — devi ritagliare. Questo strumento scala l'intera immagine; per formati precisi usa le dimensioni predefinite qui sotto oppure [Ritaglia immagine](/crop-image).

### Tre modi per impostare la dimensione

- **Larghezza o altezza con "blocca proporzioni" attivo.** Scrivi un valore e l'altro si adegua. È l'impostazione sicura: niente si deforma.
- **Scala in percentuale.** 50% dimezza entrambi i lati; il campo accetta da 1 a 400%.
- **Entrambi i valori con il blocco disattivato.** L'immagine viene stirata o schiacciata esattamente come indichi. Ha senso solo per differenze minime: un volto schiacciato del 10% si nota già.

### Pixel e peso del file

Il peso segue grosso modo il numero di pixel. Dimezzando larghezza e altezza resta un quarto dei pixel, quindi una foto da 3 MB di solito scende intorno a 0,6–1 MB. Non è mai preciso: dettagli, rumore e formato contano quanto le dimensioni.

Se un modulo chiede un limite in KB e non in pixel, ridimensionare è un tentativo alla cieca. Usa [Comprimi immagine](/compress-image) o un obiettivo fisso come [comprimi a 200 KB](/compress-image), che regolano la qualità finché il file rientra.

### Quale dimensione scegliere

| Dove va l'immagine | Lato lungo, di solito |
|---|---|
| Allegato email, chat | 1280–1600 px |
| Blog o sito web | 1200–2000 px |
| Slide o sfondo a schermo intero | 1920 px ([Full HD](/resize-image-1920x1080)) o 3840 px ([4K](/resize-image-4k)) |
| Foto profilo | 400–1024 px |
| Stampa A4 a 300 DPI | 3508 px ([A4](/resize-image)) |

Per i social sono più comode le dimensioni esatte: [post Instagram](/resize-image-instagram-post), [storia Instagram](/resize-image-instagram-story), [miniatura YouTube](/resize-image). A differenza della dimensione libera, ritagliano o aggiungono margini per ottenere la forma giusta.

### Ingrandire un'immagine

Puoi ingrandire fino al 400%, ma ingrandire non aggiunge dettagli. Il browser interpola tra i pixel esistenti e i contorni si ammorbidiscono. Fino a circa 1,5× a schermo va di solito bene; da 2× in su testi e trame sottili appaiono sfocati. Se ti serve un'immagine grande, parti dall'originale più grande che hai, non da una copia scaricata da una chat.

### Formato e qualità del risultato

Il risultato mantiene il formato del file: JPG resta JPG, PNG resta PNG con la sua trasparenza, WebP resta WebP se il browser sa codificarlo (altrimenti diventa JPG, o PNG se ha zone trasparenti). GIF e SVG escono come PNG e una GIF animata conserva solo il primo fotogramma. JPG e WebP vengono salvati con qualità 92%, indistinguibile dall'originale per le foto. Per cambiare formato di proposito c'è il [convertitore di immagini](/convert-image).

Salvando un nuovo file vengono eliminati anche i metadati EXIF, come modello della fotocamera e posizione GPS. Per vedere cosa contiene un file, aprilo nel [visualizzatore EXIF](/exif-viewer).

### Limite di dimensione

Il risultato può arrivare al massimo a circa 16,7 megapixel, per esempio 4096 × 4096 o 5000 × 3350. È il limite del canvas di Safari su iPhone, e lo strumento lo applica su tutti i dispositivi perché il risultato sia lo stesso su telefono e computer. Se inserisci valori più alti, la dimensione viene ridotta in proporzione e un avviso mostra le misure effettive.

Tutto avviene nel browser: l'immagine non viene mai caricata, quindi ridimensionare una foto da 20 MB dipende dal tuo dispositivo, non dalla connessione.
