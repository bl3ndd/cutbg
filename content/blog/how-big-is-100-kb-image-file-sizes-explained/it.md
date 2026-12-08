---
title: Quanto è Grande 100 KB? Dimensioni dei File Immagine Spiegate
description: >-
  Cosa significa realmente 100 KB come foto, perché la dimensione del file e la
  dimensione dei pixel sono cose diverse, e come raggiungere qualsiasi limite di
  KB gratuitamente nel tuo browser.
date: '2026-08-24'
keyword: how big is 100 kb
tool: compress-image
---

I moduli di caricamento adorano dire cose come "max 100 KB" o "il file deve essere inferiore a 1 MB" — e poi non dicono nulla su cosa significhi per una foto vera. Se ti sei mai chiesto se 100 KB è grande o piccolo, perché la foto del tuo telefono è 4 MB, o perché il ridimensionamento di un'immagine a volte cambia appena la sua dimensione di file, questa guida lo chiarisce.

## Cosa significa realmente 100 KB

Un kilobyte (KB) è approssimativamente mille byte. Un megabyte (MB) è approssimativamente mille kilobyte. Quindi:

- 100 KB è un decimo di 1 MB
- Una foto tipica dello smartphone moderno è 2–6 MB, che è **da 20 a 60 volte più grande** di 100 KB
- Un'email in testo semplice è pochi KB; una canzone è 3–8 MB; un video breve è centinaia di MB

In termini di immagine, 100 KB è piccolo ma perfettamente utilizzabile. Un JPEG ben compresso a 100 KB può essere comodamente 800×800 pixel e sembrare comunque nitido sullo schermo. È una dimensione scadente per una foto di qualità da stampa, ed è una dimensione completamente normale per una foto del profilo, una scansione di documento o un caricamento di documento d'identità.

## La dimensione del file e la dimensione dei pixel sono due cose diverse

Questa è la parte che confonde quasi tutti. "1024 × 1024" descrive le **dimensioni** — quanti pixel di larghezza e altezza ha l'immagine. "250 KB" descrive la **dimensione del file** — quanto spazio su disco occupano i dati compressi.

Sono correlati ma non uguali. Tre cose decidono la dimensione del file:

1. **Dimensioni.** Una foto di 4000 × 3000 ha 12 milioni di pixel. Dimezzando ogni lato a 2000 × 1500 rimangono 3 milioni di pixel — un quarto dei dati.
2. **Qualità della compressione.** JPEG scarta i dettagli per risparmiare spazio. La qualità 90 potrebbe essere 900 KB; la qualità 60 della stessa foto potrebbe essere 180 KB e sembrare quasi identica su uno schermo.
3. **Contenuto.** Una foto di una foresta fitta ha molti più dettagli da archiviare rispetto a un logo di colore piatto. Due immagini con dimensioni identiche possono differire di dieci volte nella dimensione del file.

Ecco perché il ridimensionamento da solo a volte non ti porta al di sotto di un limite, e perché il salvataggio di una schermata come PNG può renderla *più grande* del JPEG da cui hai iniziato.

## Come controllare la dimensione del file di un'immagine

- **Windows:** fai clic destro sul file → Proprietà → Dimensione
- **Mac:** seleziona il file → premi Command + I → Dimensione
- **iPhone:** apri la foto, tocca il pulsante info (i)
- **Android:** apri in Galleria/Foto → dettagli o il menu con tre punti

Ignora "dimensione su disco" se la vedi — i moduli di caricamento si preoccupano della dimensione del file semplice.

## Come raggiungere un limite di KB specifico

Procedi in questo ordine e quasi sempre atterrerai al di sotto del limite senza rovinare l'immagine:

### 1. Taglia le dimensioni per primo

Se un modulo visualizza solo la tua immagine a 500 pixel di larghezza, un caricamento di 4000 pixel di larghezza è puro spreco. Usa lo [strumento di ridimensionamento](/resize-image) per portarlo a qualcosa di ragionevole — 1000–1500 pixel sul lato lungo è più che sufficiente per la maggior parte dei caricamenti web. Questo di solito è il singolo risparmio più grande, e non ti costa nulla di visibile.

### 2. Quindi comprimi

Esegui il risultato attraverso il [compressore di immagini](/compress-image) e imposta una dimensione target. Ridurre la qualità JPEG dal massimo a circa il 70% generalmente taglia la dimensione del file della metà o più senza differenze che noteresti su uno schermo.

### 3. Verifica il formato

Le foto appartengono a JPEG. I loghi, le schermate e qualsiasi cosa con colore piatto o trasparenza appartengono a PNG. Mettere una foto in PNG può facilmente renderla cinque volte più grande di quanto dovrebbe essere — scambiala con il [convertitore di formato](/convert-image) se sei nel formato sbagliato.

### 4. Rimuovi gli extra

Le foto della fotocamera contengono dati EXIF, miniature e talvolta coordinate GPS. È raramente più di pochi decine di KB, ma quando stai combattendo per gli ultimi 10 KB conta — e [rimuovere i metadati](/remove-metadata) ti impedisce anche di pubblicare accidentalmente il tuo indirizzo di casa.

## Dimensioni approssimative che ci si aspetta

- **10–20 KB:** avatar piccolo o icona, artefatti di compressione visibili nelle foto
- **50–100 KB:** buono per foto di documento d'identità, scansioni di documenti, avatar di forum
- **200–500 KB:** immagini full-width web, intestazioni di blog, la maggior parte dei post sui social
- **1–3 MB:** foto ad alta definizione, uso da stampa, file della fotocamera originale

## Tutto accade sul tuo dispositivo

Tutti gli strumenti di cutbg vengono eseguiti interamente nel tuo browser. La tua foto non viene mai caricata su un server, non c'è registrazione e nulla viene archiviato da nessuna parte — il che importa quando la cosa che stai stringendo sotto 100 KB è una scansione del passaporto o una carta d'identità. Chiudi la scheda ed è sparita.
