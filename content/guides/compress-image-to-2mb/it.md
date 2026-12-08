---
title: Comprimere una foto a 2 MB mantenendo la risoluzione
updated: 2026-10-07
---

### 2 MB di solito bastano per la foto intera

A differenza dei limiti piccoli come 100 KB, un tetto di 2 MB raramente ti costa pixel. Una tipica foto da smartphone da 12 megapixel (4.000 × 3.000) salvata come JPG di alta qualità pesa circa 2,5–5 MB; portarla sotto i 2 MB di solito significa solo un livello di qualità JPG un po' più basso, difficile da notare senza zoomare al 100%.

Cosa aspettarsi, più o meno:

- **Foto da smartphone da 12 MP**: ci sta a piena risoluzione nella maggior parte dei casi, con qualità intorno al 70–85%
- **Foto da fotocamera da 24 MP** (6.000 × 4.000): spesso ci sta a grandezza piena con una qualità più bassa; gli scatti molto dettagliati vengono ridotti un po'
- **Modalità da 48–200 MP degli smartphone**: tutto ciò che supera circa 16,7 megapixel viene prima ridimensionato al limite del canvas del browser (circa 4.700 × 3.500 per una foto 4:3) e poi compresso
- **Pagine scansionate e screenshot**: ampiamente sotto i 2 MB come JPG, anche ad alta risoluzione

Tutto indicativo: la foto di un bosco fitto richiede più byte di un ritratto davanti a un muro.

### Dove compaiono i limiti da 2 MB

È un valore predefinito molto comune nei moduli di caricamento: portali documentali, domande che chiedono un documento d'identità o un certificato scansionato, ticket di assistenza, piattaforme scolastiche e di lavoro, allegati di forum e chat e alcuni campi della foto profilo. Questi sistemi di solito conservano l'originale, quindi una foto a piena risoluzione compressa bene è meglio di una rimpicciolita troppo.

### Come questa pagina comprime a 2 MB

- L'obiettivo è **2.000.000 byte**: 2 MB contati in unità decimali. Il file rientra anche nei siti che contano 1 MB come esattamente 1.000.000 byte, e con margine in quelli che usano 1.048.576. Il pannello del risultato conta in unità da 1.024 byte, quindi lo mostra come circa **1,91 MB**: è normale.
- Lo strumento prova qualità dal 92% al 40% e tiene la più alta che rientra. Le dimensioni vengono ridotte solo se il 40% non basta, cosa che con 2 MB succede di rado.
- Un JPG, PNG o WebP già sotto il limite viene restituito intatto.

### Scegliere il formato

- **JPG** è la risposta giusta per foto e scansioni: accettato ovunque, sta comodamente in 2 MB.
- **PNG** è il formato problematico. Uno screenshot Full HD o una grande scansione in PNG supera facilmente i 2 MB. Senza trasparenza, questa pagina lo salva automaticamente come JPG. Con trasparenza resta PNG e può essere ridotto; [PNG in WebP](/convert-image) mantiene la trasparenza in un file più piccolo, se il sito accetta il WebP.
- **HEIC** dell'iPhone: convertilo prima con [HEIC in JPG](/heic-to-jpg); molti moduli non accettano comunque l'HEIC.

### Ti serve un PDF sotto i 2 MB?

I portali documentali chiedono spesso un PDF invece di un'immagine. Comprimi prima qui scansioni o foto, poi uniscile con [JPG in PDF](/jpg-to-pdf). I JPG vengono inseriti nel PDF così come sono, senza ricompressione, quindi pagine compresse danno un PDF leggero. Se hai già un PDF pesante, usa [Comprimi PDF](/compress-pdf).

### Può far arrivare un file a 2 MB?

No. Ricerche come "immagine 2 MB" a volte nascono da moduli che chiedono una dimensione *minima*, ma comprimere rende i file solo più piccoli. Un file sotto i 2 MB torna così com'è. Per ingrandire un file aumenta le dimensioni in pixel con [Ridimensiona immagine](/resize-image), oppure salvalo in PNG con [JPG in PNG](/convert-image), che è sempre più pesante del JPG.

### Altri limiti vicini

Se il modulo consente meno, [1 MB](/compress-image-to-1mb) mantiene ancora nitide quasi tutte le foto a dimensione schermo. Se consente di più, [3 MB](/compress-image) o [5 MB](/compress-image-to-5mb) ti lasciano la massima qualità. I gruppi di file funzionano allo stesso modo su ogni pagina, con uno ZIP alla fine, e nulla viene caricato: la compressione avviene sul tuo dispositivo.
