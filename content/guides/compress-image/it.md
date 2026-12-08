---
title: Come funziona la compressione delle immagini
updated: 2026-10-07
---

### Due modi per comprimere

Lo strumento ha due modalità, adatte a esigenze diverse:

- **Qualità**: scegli un livello di qualità (70% di default) e ogni immagine viene ricodificata con quell'impostazione. Va bene quando vuoi solo file più leggeri per un sito, una chat o un archivio, senza un numero preciso.
- **Dimensione obiettivo**: inserisci un limite in KB e lo strumento trova la qualità più alta che ci sta ancora dentro. Usala quando un modulo, un portale o la posta elettronica impongono un tetto.

Entrambe le modalità accettano interi gruppi di file. Con più immagini vedi l'elenco delle dimensioni prima e dopo e scarichi tutto in un unico ZIP.

### Cosa succede a ogni formato

| Carichi | Modalità qualità | Modalità dimensione obiettivo |
|---|---|---|
| JPG | Resta JPG | Resta JPG |
| WebP | Resta WebP (se il browser sa codificarlo) | Resta WebP (stessa condizione) |
| PNG con trasparenza | Resta PNG | Resta PNG: possono ridursi solo i pixel |
| PNG senza trasparenza | Resta PNG | Diventa JPG, molto più leggero per le foto |
| Altri formati che il browser apre | Diventano JPG | Diventano JPG (PNG se trasparenti) |

Il PNG è senza perdita: un cursore della qualità quasi non lo tocca. Per questo un PNG che si riduce poco in modalità qualità spesso cala moltissimo in modalità dimensione obiettivo: se non ha pixel trasparenti viene salvato come JPG. Se devi mantenere la trasparenza ma vuoi un file più piccolo, di solito conviene [PNG in WebP](/convert-image).

### Come si arriva alla dimensione obiettivo

Le dimensioni si contano in kilobyte decimali: un obiettivo di 200 KB significa 200.000 byte. Così il file rispetta il limite sia che il sito conti 1 KB come 1.000 byte, sia come 1.024. (Il pannello del risultato usa unità da 1.024 byte, quindi un file proprio al limite appare un po' più piccolo: 200.000 byte vengono mostrati come 195 KB.)

La ricerca avviene in due passaggi:

1. Prova livelli di qualità tra 92% e 40% e tiene il più alto che rientra.
2. Se nemmeno il 40% basta, riduce larghezza e altezza e riprova, invece di scendere sotto il 40%, dove il JPG si riempie di blocchi visibili.

Quindi un obiettivo piccolo su una foto grande ti dà un'immagine più piccola, non un'immagine rovinata. Se un file non riesce proprio a raggiungere l'obiettivo (raro, soprattutto con limiti minimi su PNG trasparenti), compare un avviso accanto al risultato.

### Quanto può scendere davvero una foto?

Valori indicativi per una normale foto da smartphone con qualità discreta; le scene piene di dettagli (foglie, ghiaia, folla) richiedono più byte, gli sfondi uniformi meno.

- **50 KB**: circa 700–900 px sul lato lungo
- **100 KB**: circa 1.000–1.300 px
- **250 KB**: circa 1.600–2.000 px
- **1 MB**: 3.000 px o più
- **2 MB e oltre**: di solito l'originale completo da 12 megapixel

Per i limiti più comuni ci sono pagine già pronte: [50 KB](/compress-image), [100 KB](/compress-image-to-100kb), [200 KB](/compress-image), [500 KB](/compress-image), [1 MB](/compress-image-to-1mb) e [2 MB](/compress-image-to-2mb).

### Prima ridimensiona, poi comprimi

Il peso dipende molto più dal numero di pixel che dalla qualità. Una foto da 4.000 × 3.000 ha dodici volte i pixel di una da 1.200 × 900. Se l'immagine verrà vista solo a schermo, imposta il **lato max** (per esempio 1.600 o 2.000 px) prima di comprimere: otterrai un file più piccolo con una qualità più alta rispetto a schiacciare la foto a piena risoluzione. Per misure esatte passa prima da [Ridimensiona immagine](/resize-image).

Anche ritagliare aiuta: ogni pixel di muro o di cielo che [ritagli](/crop-image) è un pixel in meno da salvare.

### Domande frequenti

- **"Il file è diminuito pochissimo."** Probabilmente era già ben compresso, oppure è un PNG con trasparenza. Abbassa la qualità, imposta un lato massimo o passa alla modalità dimensione obiettivo.
- **"Può ingrandire un'immagine?"** No, la compressione riduce soltanto. Per aumentare i pixel usa [Ridimensiona immagine](/resize-image).
- **"La foto dell'iPhone non si apre."** Convertila prima con [HEIC in JPG](/heic-to-jpg), poi comprimila.
- **"La posizione GPS resta nel file?"** La ricodifica scrive un file nuovo senza il blocco EXIF originale. Per controllarlo o eliminarlo a parte usa il [visualizzatore EXIF](/exif-viewer) o [Rimuovi metadati](/remove-metadata).

Tutto avviene nel browser: le immagini non vengono mai caricate su un server, quindi anche un gruppo numeroso è limitato solo dalla memoria del tuo dispositivo.
