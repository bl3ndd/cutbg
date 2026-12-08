---
title: Come aggiungere i numeri di pagina a un PDF
updated: 2026-11-13
---

### Cosa puoi impostare

Trascina un PDF nel riquadro qui sopra e viene numerato subito con le impostazioni predefinite: in basso al centro, a partire da 1. Se cambi un'opzione, lo strumento rifà la numerazione partendo dal file originale, così non ti ritrovi mai con due numeri sovrapposti sulla stessa pagina. Il risultato si scarica come `numbered.pdf`.

| Opzione | Scelte |
|---|---|
| **Posizione** | In basso al centro, in basso a destra, in basso a sinistra, in alto al centro, in alto a destra, in alto a sinistra |
| **Inizia da** | Qualsiasi numero intero da 0 in su. Se lo lasci vuoto, parte da 1 |
| **Mostra il totale (1 / N)** | Disattivato: `1`, `2`, `3`. Attivato: `1 / 12`, `2 / 12`, `3 / 12` |

Cosa non puoi cambiare: il numero è sempre in Helvetica 11 pt grigio scuro, a circa 1 cm (28 pt) dai bordi. Non c'è il prefisso "Pagina", né la dicitura "Pagina X di Y" (il totale compare come `X / Y`), e non puoi scegliere font o colore. Se un cliente vuole per forza le parole esatte "Pagina 3 di 12", questo strumento non fa al caso tuo.

### Come vengono posizionati i numeri

- **Ogni pagina riceve un numero**, compresa la prima. Più sotto trovi come lasciare la copertina senza numero.
- **Ogni pagina viene misurata a sé.** In un file che mescola pagine A4, Letter e orizzontali, "in basso a destra" finisce nell'angolo in basso a destra di ciascuna pagina, non in un punto fisso ricavato dalla prima.
- **Le pagine ruotate e ritagliate vengono gestite.** Lo strumento calcola come appare davvero la pagina in un lettore PDF (dopo eventuali rotazioni e ritagli salvati) e mette il numero dritto sul bordo che hai scelto. Se una scansione orizzontale è salvata come pagina verticale girata, il numero compare comunque in basso, così come la leggi.
- **Il numero è testo vero**, disegnato sopra la pagina. Si può cercare e selezionare, e viene stampato sopra qualunque cosa ci sia già. Dietro non c'è nessun riquadro bianco.

Quest'ultimo punto conta se la pagina ha già un piè di pagina. Scegli una posizione che sia libera sulla maggior parte delle pagine (spesso un angolo in alto è vuoto), altrimenti il nuovo numero si sovrapporrà al testo del vecchio piè di pagina. Sulle pagine scure, come le slide con sfondo nero, il numero grigio si leggerà a fatica.

### Partire da un numero diverso

**Inizia da** imposta il numero della prima pagina. Non salta pagine. Alcuni casi comuni:

- **Il file è la seconda parte di un documento più lungo.** La prima parte finiva a pagina 40, quindi inizia da 41. Con *Mostra il totale* attivo, il secondo numero è il numero dell'ultima pagina, non il conteggio delle pagine: un file di 20 pagine che parte da 41 mostra `41 / 60`, `42 / 60` … `60 / 60`.
- **La copertina deve contare ma senza numero visibile.** Lo strumento non può saltare una pagina, quindi separa la copertina, numera il resto partendo da 2 e poi riuniscili. I passaggi sono qui sotto.
- **Vuoi che la copertina sia la pagina 0.** Inizia da 0. La copertina mostra `0` e la pagina successiva `1`. È l'unico modo per avere "la prima pagina di contenuto è la 1" senza dividere il file, ma sulla copertina comparirà uno 0.

### Lasciare la prima pagina senza numero

1. Apri [Dividi PDF](/split-pdf) e usa *Estrai pagine* due volte: una per `1` (la copertina), una per `2-N` (tutto il resto).
2. Numera qui il secondo file. Inizia da 1 se la copertina non deve contare, oppure da 2 se deve contare.
3. Unisci la copertina e il file numerato con [Unisci PDF](/merge-pdf). Prima di scaricare, controlla che la copertina sia la prima della lista.

Stessa logica per saltare un indice o un'appendice: separa la parte che non va numerata, numera il resto e riuniscili.

### Prima unisci, poi numera

Se stai mettendo insieme più file in un unico documento, uniscili **prima** di numerarli. Numerando ogni file separatamente ottieni più sequenze che ripartono tutte da 1. Numerando il file unito ottieni un'unica sequenza continua. Se in seguito aggiungi o togli pagine, i numeri stampati non si aggiornano. Elimina le pagine con [Elimina pagine dal PDF](/delete-pdf-pages) sulla versione senza numeri, poi numera di nuovo.

### Numeri stampati e etichette di pagina

Un PDF può contenere anche delle **etichette di pagina**: un'impostazione invisibile che dice al lettore cosa mostrare nella casella del numero di pagina, per esempio `i, ii, iii` per le pagine iniziali e `1, 2, 3` dopo. Questo strumento non le tocca. Disegna numeri visibili sulle pagine e lascia le etichette esistenti come sono. Quindi è normale che la casella del tuo lettore dica `iv` mentre sulla pagina c'è scritto `4`. Sulle copie stampate, e per chi legge su carta, conta solo il numero stampato.

### E la numerazione Bates?

La numerazione Bates è la versione legale della numerazione di pagina. Ogni pagina di un insieme di documenti (per esempio una produzione documentale in una causa) riceve un identificativo univoco, di solito un prefisso della causa o della parte più un numero con zeri iniziali, come `SMITH000123`. I numeri proseguono su tutti i documenti dell'insieme, non file per file.

Questo strumento non può aggiungere prefissi né zeri iniziali, quindi non produce veri numeri Bates. Quello che *può* fare è portare avanti una sequenza semplice tra più file: numera il primo file partendo da 1, annota l'ultimo numero e fai partire il file successivo dal numero dopo. Oppure unisci tutto prima e numera una volta sola. Per una vera produzione legale usa uno strumento con una funzione Bates vera e propria, dato che il formato di solito lo stabilisce il tribunale o la controparte.

### Prima di inviarlo

- Scorri `numbered.pdf` una volta. Cerca le pagine in cui il numero finisce sopra del testo già presente.
- Se devi anche ruotare delle pagine, ruotale prima con [Ruota PDF](/rotate-pdf), poi numera. I numeri stampati prima della rotazione girano con la pagina e finiscono sul lato.
- Segnalibri, campi dei moduli, etichette di pagina e titolo restano nel file numerato. Una firma digitale no: qualsiasi modifica a un file firmato la invalida, quindi numera prima di firmare.
- I PDF crittografati vengono rifiutati, anche quelli che si aprono senza password ma bloccano le modifiche. Stampa il file in un nuovo PDF e numera quella copia.
