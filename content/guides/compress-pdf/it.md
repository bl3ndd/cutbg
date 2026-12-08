---
title: Come funziona questo compressore PDF, e quando non può aiutarti
updated: 2026-11-13
---

### Cosa succede davvero al tuo file

La maggior parte dei compressori PDF prova a schiacciare le immagini contenute nel PDF e lascia stare il resto. Questo funziona in modo diverso, ed è meglio saperlo prima di mandare il risultato a qualcuno:

1. Ogni pagina viene disegnata ("renderizzata") come immagine, a una risoluzione che dipende dal livello scelto.
2. Quell'immagine viene salvata come JPEG.
3. Viene creato un nuovo PDF con un JPEG per pagina, esattamente delle stesse dimensioni delle pagine originali.

Quindi il risultato è un PDF fatto di **immagini delle pagine**. Su un documento scansionato non si perde nulla, perché le pagine erano già immagini. Su un documento scritto in Word o esportato da Google Docs, invece, cambia la natura del file: il testo diventa pixel.

### I quattro livelli in numeri

Le pagine PDF si misurano in punti (72 per pollice), quindi la scala di rendering corrisponde direttamente ai DPI.

| Livello | Risoluzione di rendering | Qualità JPEG | Adatto per |
|---|---|---|---|
| Bassa (qualità migliore) | 144 DPI | 82 | Scansioni che potresti ristampare, caratteri piccoli, disegni |
| **Consigliata** (predefinita) | 108 DPI | 65 | Lettura a schermo, email, portali di caricamento |
| Alta | 86 DPI | 50 | Rientrare in un limite di dimensione rigido |
| Estrema | 72 DPI | 40 | Ultima spiaggia. Il testo piccolo diventa difficile da leggere |

Se cambi livello, il file viene ricompresso subito, quindi puoi provarli tutti e tenere il più piccolo che si legge ancora bene. Ingrandisci al 100% e controlla il testo più piccolo della pagina, come note a piè di pagina, timbri e cifre nelle tabelle. È lì che i livelli bassi cedono per primi.

### Che dimensioni aspettarsi

L'abbiamo misurato su un file di prova costruito per somigliare a una tipica scansione d'ufficio: 5 pagine US Letter scansionate a 300 DPI su carta non proprio bianca, salvate in JPEG, **10,0 MB** in totale. L'abbiamo passato nello stesso codice che usa questa pagina, in Chromium:

| Livello | Risultato | Risparmio |
|---|---|---|
| Bassa | 1,81 MB | −82% |
| Consigliata | 0,87 MB | −91% |
| Alta | 0,53 MB | −95% |
| Estrema | 0,29 MB | −97% |

Il risultato va quindi da circa 60 a 380 KB per pagina, a seconda del livello. Le pagine con foto o con molta grana finiscono nella parte alta di ogni intervallo, quelle pulite nero su bianco nella parte bassa. I tuoi numeri saranno diversi, ma di solito le scansioni si riducono di parecchie volte.

Lo stesso test su un PDF di 5 pagine **solo testo** (6 KB) ha dato il risultato opposto. Il file in uscita pesava da 0,46 a 2,1 MB, cento volte *di più*, perché l'immagine di una pagina pesa molto più dei pochi caratteri che la descrivono.

### "Questo PDF è già compatto"

Se il file compresso risulta uguale o più grande dell'originale, al posto del download compare questo messaggio. Quasi sempre significa che il PDF è basato su testo, oppure che era già compresso bene. Cose che non servono:

- **Un livello più forte.** Se Estrema non ha battuto l'originale, qui nient'altro ci riuscirà.
- **Passarlo due volte.** Un secondo passaggio renderizza l'immagine di un'immagine. Perde qualità e risparmia poco.

Cosa funziona invece per un PDF pieno di testo che è ancora troppo pesante:

- **Esportalo di nuovo dall'app con cui l'hai creato.** Word, Pages e Google Docs esportano tutti in PDF. Un PDF di testo pesante di solito contiene foto enormi, quindi riducile prima con [Comprimi immagine](/compress-image) ed esporta di nuovo.
- **Su Mac, il filtro di Anteprima:** File → Esporta → Filtro Quartz → *Reduce File Size*. Apple avvisa che il risultato può avere una qualità inferiore all'originale, quindi controlla le immagini.
- **Dividilo.** Se il problema è il limite degli allegati (Gmail personale permette 25 MB), spesso è più semplice mandare due metà create con [Dividi PDF](/split-pdf).

### Cosa perdi nel file compresso

Al momento del download compare un avviso su questo, ed ecco l'elenco completo:

- **Il testo non si può più selezionare, cercare o copiare.** Ctrl+F non trova nulla, e i lettori di schermo non hanno niente da leggere.
- **I link smettono di funzionare**, sia quelli a siti web sia i link "vai a pagina" dell'indice.
- **I campi dei moduli vengono appiattiti.** Quello che c'era scritto resta visibile, ma non puoi più modificarlo.
- **Segnalibri, allegati e informazioni del documento** (titolo, autore) non vengono riportati, perché il nuovo file viene costruito da zero.
- **Le firme digitali spariscono.** Una firma con certificato non sopravvive a un file ricostruito, quindi non comprimere mai un PDF la cui firma deve restare valida.

Cosa resta: il numero e l'ordine delle pagine, le dimensioni e l'orientamento di ogni pagina e l'*aspetto* di tutto, compresi evidenziazioni e commenti che erano visibili sulla pagina.

### Quando non usare questo strumento

- **CV per candidature online.** I sistemi di selezione automatica (ATS) leggono il livello di testo, e un CV rasterizzato non ce l'ha.
- **Contratti e manuali in cui bisogna fare ricerche**, o moduli che qualcuno deve ancora compilare.
- **Qualsiasi cosa destinata alla stampa professionale.** 108 DPI vanno bene a schermo ma su carta risultano morbidi. Se proprio devi, usa *Bassa* (144 DPI).

Per scansioni, documenti fotografati col telefono, brochure piene di immagini e album fotografici trasformati in PDF, invece, è esattamente lo strumento giusto.

### Errori che potresti vedere

- **PDF protetto da password.** Lo strumento non può aprire file crittografati. Apri il file con la sua password nel tuo lettore PDF, usa Stampa → Salva come PDF per creare una copia sbloccata e comprimi quella.
- **"Impossibile elaborare la pagina N."** I browser limitano la grandezza massima di un canvas (circa 16,7 megapixel su iPhone). Le pagine molto grandi, come poster e disegni tecnici, vengono renderizzate a una risoluzione più bassa per starci dentro, e su un telefono con poca memoria una pagina può comunque fallire. Prova da un computer.

Il file si scarica come `compressed.pdf`. Tutto il lavoro avviene nella scheda del tuo browser, quindi non viene caricato nulla.

### Strumenti correlati

- Riduci le foto *prima* di metterle in un PDF: [Comprimi immagine](/compress-image)
- Crea un PDF da foto o scansioni: [Da JPG a PDF](/jpg-to-pdf)
- Elimina prima le pagine che non ti servono: [Elimina pagine dal PDF](/delete-pdf-pages)
