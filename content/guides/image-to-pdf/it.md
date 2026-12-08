---
title: Formati misti e foto di iPhone in un unico PDF
updated: 2026-11-13
---

### Qualsiasi immagine che il tuo browser sa aprire

Questa pagina crea un unico PDF con un'immagine per pagina, come [Da JPG a PDF](/jpg-to-pdf). La differenza sta in cosa accetta. Puoi trascinare **HEIC, WebP, GIF, BMP, AVIF, PNG e JPG insieme** nello stesso gruppo, e ogni file viene convertito in qualcosa che un PDF può contenere, senza che tu debba convertire nulla prima.

Ecco come viene gestito ciascun formato:

| Aggiungi | Cosa finisce nel PDF | Qualità |
|---|---|---|
| JPG | Il file originale, invariato | Identica all'originale |
| PNG | Gli stessi pixel, reimpacchettati senza perdita | Identica, trasparenza mantenuta |
| HEIC / HEIF (iPhone) | Decodificato sul tuo dispositivo, poi JPG o PNG (vedi sotto) | Visivamente la stessa |
| WebP, GIF, BMP, AVIF e altri | Convertiti prima in PNG | Senza perdita rispetto a ciò che decodifica il browser |

La conversione comporta qualche limite: delle **GIF** viene usato solo il primo fotogramma. Lo stesso vale per i **WebP animati**. Un file che il browser non riesce proprio a decodificare (un file RAW della fotocamera, un PSD, un TIFF nella maggior parte dei browser) blocca la creazione con un errore invece di lasciare una pagina vuota. Togli quel file, oppure convertilo prima con [Convertitore di immagini](/convert-image).

### Foto di iPhone (HEIC) direttamente in PDF

Gli iPhone salvano le foto in HEIC per impostazione predefinita, e la maggior parte degli strumenti PDF le rifiuta o ti chiede di convertirle prima in JPG. Qui puoi trascinarle così come sono:

- **In Chrome, Edge e Firefox**, che non leggono l'HEIC, la pagina decodifica ogni foto con un decoder integrato e la trasforma in un JPG di alta qualità (qualità 92) prima di creare il PDF. Legge anche i file HEIC più recenti in stile HDR prodotti da iOS 18 e versioni successive.
- **In Safari**, che legge l'HEIC in modo nativo, la foto viene invece convertita in un PNG senza perdita. Le pagine hanno lo stesso aspetto, ma il PDF può risultare decisamente più pesante che in Chrome.
- **I fotogrammi molto grandi vengono ridotti.** I browser limitano la dimensione del canvas, e su iPhone il limite è di circa 16,7 megapixel. Una foto da 48 MP di un iPhone recente viene ridotta a circa 16,7 MP (circa 4.700 × 3.500 px). Sono comunque molti più dettagli di quanti ne servano per una pagina A4.

In ogni caso, aspettati un PDF più pesante dei file HEIC di partenza. L'HEIC è un formato molto efficiente, e il PDF non può contenerlo direttamente. Se la dimensione conta, leggi l'ultima sezione.

Convertire decine di file HEIC richiede un momento, perché vengono decodificati uno alla volta per non far esaurire la memoria del telefono. Anche i gruppi grandi vanno a buon fine; solo, non è istantaneo.

### Scegliere il formato della pagina

| Impostazione | Risultato |
|---|---|
| **A4** (predefinito) | Tutte le pagine sono A4. L'immagine viene adattata entro margini di 0,5″ e centrata |
| **Lettera USA** | Lo stesso, su pagine da 8,5 × 11 pollici |
| **Come l'immagine** | Ogni pagina prende la forma della propria immagine, senza margini |

Quando mescoli fonti diverse, questa scelta conta più del solito. Un gruppo di foto verticali dal telefono, screenshot larghi e PNG quadrati su **A4 o Lettera USA** dà un documento ordinato, con tutte le pagine della stessa dimensione. Le immagini larghe ricevono in automatico una pagina orizzontale, così non vengono rimpicciolite.

Con **Come l'immagine**, ogni pagina mantiene le proporzioni della sua immagine, quindi il PDF si sfoglia come un album fotografico, e le pagine hanno dimensioni diverse se le hanno le immagini. La pagina viene dimensionata come se l'immagine fosse mostrata a 96 DPI. Una foto di iPhone da 4032 × 3024 crea una pagina di 42 × 31,5 pollici. A schermo va benissimo, ma usa A4 o Lettera USA se qualcuno dovrà stamparlo.

I PNG e i loghi trasparenti mantengono la trasparenza, quindi in qualsiasi visualizzatore lasciano vedere dietro il bianco della pagina.

### Ordine e rotazione

Le pagine seguono l'ordine della tua selezione, e una nuova selezione sostituisce quella precedente invece di aggiungersi. Non c'è una schermata per riordinare, quindi chiama i file `01`, `02`, `03`… e selezionali ordinati per nome.

Le foto del telefono girate di lato vengono raddrizzate usando il loro indicatore di orientamento. Se una pagina esce comunque storta, sistemala nel file finito con [Ruota PDF](/rotate-pdf).

### Dal telefono

La pagina funziona allo stesso modo in Safari su iOS e in Chrome su Android. Scegli le foto direttamente da Foto o da File, e il PDF finito va in Download. Se un gruppo molto grande non va a buon fine sul telefono, crealo in due o tre parti e uniscile con [Unisci PDF](/merge-pdf).

### Tenere il PDF leggero

Il PDF pesa più o meno quanto le immagini che contiene, dopo la conversione. Per renderlo adatto all'email:

1. **Riduci prima le foto** con [Comprimi immagine](/compress-image), per esempio a 2000 px sul lato lungo. Per una pagina è più che sufficiente.
2. **Oppure comprimi il PDF finito** con [Comprimi PDF](/compress-pdf). Rirenderizza ogni pagina come JPEG, il che funziona bene per PDF fatti solo di foto come questo.

Se ti servono solo le foto come file JPG e non come PDF, [Convertitore da HEIC a JPG](/heic-to-jpg) è la strada più rapida.
