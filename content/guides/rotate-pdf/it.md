---
title: Come ruotare un PDF e salvarlo in modo permanente
updated: 2026-11-13
---

### Perché la rotazione continua a tornare indietro

Ci sono due cose diverse che un'app PDF può chiamare "ruota":

- **Ruotare la visualizzazione.** L'app gira solo la pagina sul tuo schermo. Nel file non cambia nulla, quindi la prossima volta che lo apri (tu o qualcun altro), la pagina è di nuovo storta.
- **Ruotare la pagina.** Ogni pagina di un PDF ha una voce `/Rotate`, un numero che è sempre un multiplo di 90. Dice a ogni lettore come girare la pagina prima di mostrarla. Cambi quel numero, salvi, e il nuovo orientamento va ovunque vada il file.

Quando qualcuno dice "l'ho ruotato ma non si è salvato", quasi sempre l'app ha fatto la prima cosa. Questo strumento fa la seconda. Imposta `/Rotate` sulle pagine e scrive un nuovo file, `rotated.pdf`.

### Come funziona lo strumento

1. Trascina un PDF nel riquadro qui sopra. Compare il numero di pagine e il file viene elaborato subito con l'impostazione predefinita, **90° a destra**.
2. Se serve, scegli un'altra direzione dal menu: **90° a destra**, **180°** o **90° a sinistra**. Ogni scelta riparte dal file originale, quindi passando da 90° a 180° ottieni 180° in totale, non 270°.
3. Scarica `rotated.pdf`.

Alcuni dettagli importanti:

- **Tutte le pagine girano allo stesso modo.** Per ora lo strumento non permette di scegliere singole pagine (più sotto trovi come correggerne una sola).
- **La rotazione si somma a quella già presente.** Se una pagina era già salvata a 90° e scegli 90° a destra, finisce a 180°. È proprio quello che ti serve quando un visualizzatore mostra la pagina di lato: girala nel verso in cui sembra sbagliata.
- **Niente viene rirenderizzato.** Cambia solo il numero della rotazione. Il testo resta selezionabile, le scansioni mantengono la loro risoluzione e non perdi un briciolo di qualità.

### Cosa resta nel file ruotato

Lo strumento modifica il tuo PDF così com'è invece di ricostruirlo, quindi si salva più roba rispetto alla maggior parte delle modifiche ai PDF:

| Parte del PDF | Dopo la rotazione |
|---|---|
| Testo, immagini, grafica vettoriale | Invariati |
| Segnalibri (struttura) | Mantenuti |
| Campi compilabili dei moduli | Mantenuti |
| Etichette di pagina (i, ii, iii…) | Mantenute |
| Titolo e autore | Mantenuti |
| Campo "Producer" | Diventa pdf-lib, la libreria che salva il file |
| Firme digitali | **Non più valide.** L'intero file viene riscritto, quindi i byte firmati cambiano |

Se un documento deve avere una firma valida, prima ruotalo e poi firmalo. Puoi firmarlo dopo con [Firma PDF](/sign-pdf), se ti basta una firma disegnata.

I PDF crittografati vengono rifiutati con un messaggio chiaro. Questo include i file che si aprono senza password ma hanno restrizioni "nessuna modifica", dato che anche quelli sono crittografati. Stampa prima il file in un nuovo PDF, ma occhio: la stampa elimina link, segnalibri e campi dei moduli.

### Cosa fanno davvero le altre app

| App | Cosa fa il suo pulsante di rotazione |
|---|---|
| **Adobe Acrobat Reader (gratuito)** | Ruota solo la visualizzazione. Le risposte sul forum di Adobe stesso dicono che per una rotazione permanente serve Acrobat a pagamento (Organizza pagine). |
| **Anteprima su Mac** | Ruota le pagine vere e proprie. Fai clic su Ruota (Opzione-clic per ruotare a destra). Per più pagine, selezionale prima in Vista → Miniature. Anteprima salva le modifiche in automatico. |
| **App File su iPhone/iPad** | Apri il PDF, scorri dal bordo sinistro per mostrare le miniature, tieni premuta una pagina e scegli Ruota a sinistra o Ruota a destra. Agisce su quella pagina. |
| **Visualizzatori PDF dei browser (Chrome, Edge, Firefox)** | Il comportamento dipende dal browser e dalla versione. Consideralo solo una rotazione della visualizzazione, finché il test di riapertura qui sotto non dimostra il contrario. |

Su Mac o iPhone potresti non aver bisogno di questo strumento, e quelle app sanno ruotare una singola pagina, cosa che questo non fa.

### Verifica che la rotazione sia rimasta davvero

Non fidarti dello schermo subito dopo la rotazione. Fai questi tre controlli sul file scaricato:

1. **Chiudilo e riaprilo** nella stessa app. Una rotazione solo della visualizzazione a questo punto è già sparita.
2. **Aprilo in un'altra app**, per esempio nel browser se hai usato un lettore desktop, o viceversa. Tutte le app leggono `/Rotate` allo stesso modo.
3. **Mandatelo da solo** e aprilo sul telefono. Se lì è dritto, sarà dritto per chiunque lo riceva.

Se il file è giusto in tutti e tre i casi, hai finito.

### Solo alcune pagine sono girate

Gli scanner spesso fanno pasticci: quasi tutte le pagine dritte, un paio di tabelle orizzontali girate di lato. Dato che questo strumento ruota tutto, ecco come aggirare il problema:

1. In [Dividi PDF](/split-pdf), estrai le pagine girate in un file a parte (e il resto in un altro, oppure come intervalli).
2. Ruota qui solo quel file.
3. Rimetti insieme i pezzi con [Unisci PDF](/merge-pdf). Controlla l'ordine dei file nell'elenco prima di scaricare.

Su Mac o iPhone si fa prima a sistemare quelle pagine in Anteprima o in File, come descritto sopra.

### Risoluzione dei problemi

- **È uscito capovolto.** Passa di nuovo `rotated.pdf` con 180°, oppure riparti dall'originale con la direzione opposta.
- **Qui sembra a posto ma in un'altra app è di lato.** Probabilmente stai guardando l'originale, non `rotated.pdf`. Controlla il nome del file nei tuoi Download.
- **I numeri di pagina sono finiti sul lato.** Prima ruota, poi usa [Aggiungi numeri di pagina al PDF](/add-page-numbers). Posiziona i numeri in base a come appare la pagina dopo la rotazione, quindi finiscono in fondo alla pagina così come la vedi.
