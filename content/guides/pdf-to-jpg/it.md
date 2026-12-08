---
title: Da PDF a JPG, con la risoluzione dietro ogni livello di qualità
updated: 2026-11-13
---

### Cosa ottieni

Ogni pagina del PDF viene renderizzata come immagine, JPG o PNG. Una sola pagina si scarica come singola immagine. Due o più arrivano come `pages.zip`, con file che prendono il nome del tuo PDF: `report-page-1.jpg`, `report-page-2.jpg` e così via. Il pannello del risultato mostra l'anteprima delle prime sei pagine, così puoi controllare prima di scaricare.

Questo trasforma **pagine intere** in immagini, con testo, figure e tutto il resto. Non estrae le foto contenute nel PDF alla loro risoluzione originale.

### Cosa significano "Standard", "Alta" e "Massima"

Le pagine PDF si misurano in punti, 72 per pollice. Il livello di qualità moltiplica quel valore, quindi ogni livello corrisponde a un DPI fisso:

| Livello | DPI | Pagina US Letter | Pagina A4 |
|---|---|---|---|
| Standard | 72 | 612 × 792 px | 595 × 841 px |
| **Alta** (predefinito) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Massima | 216 | 1836 × 2376 px | 1785 × 2525 px |

Quale scegliere:

- **Standard (72 DPI):** miniature, un'anteprima in una chat o in una slide, o un'occhiata veloce a una pagina dal telefono. Il testo piccolo diventa sfocato.
- **Alta (144 DPI):** la scelta di tutti i giorni. Il testo si legge bene a schermo intero, ed è adatta ai moduli di caricamento che chiedono "una foto del documento" e per incollare una pagina in una presentazione.
- **Massima (216 DPI):** per ingrandire caratteri minuti, tabelle e disegni, ritagliare solo una parte della pagina o stampare a casa in un formato ragionevole.

Non c'è un'opzione da 300 DPI. Per la stampa professionale manda direttamente il PDF: si stampa più nitido di qualsiasi immagine ricavata da lui.

Cambiando formato o qualità, l'intero documento viene renderizzato di nuovo all'istante.

### JPG o PNG?

I JPG vengono salvati con qualità 92, un valore alto in cui gli artefatti di compressione si notano a fatica. Il PNG è senza perdita. Nessuno dei due mantiene la trasparenza: entrambi hanno lo sfondo bianco della pagina che mostra un lettore PDF.

Abbiamo misurato entrambi i formati su due tipi di pagina, in Chromium, con lo stesso codice di rendering di questa pagina. Una era una pagina fitta di testo scritto al computer, l'altra una scansione da ufficio a 300 DPI, entrambe US Letter:

| Livello | Pagina di testo: JPG | Pagina di testo: PNG | Pagina scansionata: JPG | Pagina scansionata: PNG |
|---|---|---|---|---|
| Standard | 196 KB | 209 KB | 163 KB | 835 KB |
| Alta | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Massima | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

In sintesi:

- Per **scansioni e pagine con foto**, il JPG è da 4 a 6 volte più leggero senza differenze visibili. Usa il JPG.
- Per **testo, grafici e screenshot di slide**, le dimensioni sono simili, e il PNG mantiene i contorni delle lettere perfettamente nitidi. Scegli il PNG se devi modificare l'immagine o ingrandirla. [Da PDF a PNG](/pdf-to-png) è lo stesso convertitore con uscita in PNG.
- La maggior parte dei moduli di caricamento che chiedono "solo JPG" accetta un JPG in qualità Alta. Se il tuo ha un limite di dimensione, confrontalo con la tabella qui sopra. Un JPG Alta di una sola pagina di un documento normale di solito sta ben sotto 1 MB.

### Convertire solo alcune pagine

Lo strumento converte sempre tutte le pagine. Per una pagina sola di un documento lungo, ritagliala prima con [Dividi PDF](/split-pdf) (usa *Estrai pagine* e scrivi il numero della pagina), poi converti quel file piccolo. È anche più veloce, perché un documento di 200 pagine in Massima può richiedere un po' di tempo nel browser, soprattutto sul telefono.

### Ottenere un risultato pulito

- **Testo sfocato nell'immagine?** Passa a Massima, oppure controlla se il PDF era già in partenza una scansione a bassa risoluzione. Il rendering non può aggiungere dettagli che non ci sono.
- **Immagine girata di lato?** La pagina ha la stessa rotazione che mostra nel tuo lettore PDF. Sistema prima il PDF con [Ruota PDF](/rotate-pdf), oppure ruota l'immagine dopo con [Ruota e capovolgi immagine](/rotate-image).
- **"Impossibile elaborare la pagina N."** I browser limitano la dimensione delle immagini (circa 16,7 megapixel su iPhone). Le pagine fuori misura come poster, mappe e disegni CAD vengono ridotte in automatico per starci dentro. Se una fallisce comunque, il dispositivo ha esaurito la memoria. Prova un livello più basso o un computer.
- **PDF protetto da password?** Qui non si può aprire. Aprilo con la password nel tuo lettore, salva una copia sbloccata con Stampa → Salva come PDF e converti quella.
- **Font mancanti o caratteri strani?** Il motore di rendering include i font standard e le mappe dei caratteri asiatici, quindi i documenti in cinese, giapponese o coreano vengono resi correttamente anche quando i font non sono incorporati.

### Dal telefono

Su iPhone i download finiscono in File → Download. Tocca lì uno ZIP per estrarlo, poi condividi le immagini su Foto se le vuoi nella tua libreria. Su Android finisce tutto in Download.

### Il percorso inverso

Hai modificato le immagini e ti serve di nuovo un PDF? [Da JPG a PDF](/jpg-to-pdf) le rimette insieme, un'immagine per pagina. Per alleggerire un PDF pieno di scansioni senza convertirlo, usa [Comprimi PDF](/compress-pdf).
