---
title: Come unire file PDF — ordine, formati di pagina e cosa si perde
updated: 2026-11-13
---

### Come funziona

1. Seleziona **in una volta sola** tutti i PDF che vuoi combinare: Maiusc-clic o Comando/Ctrl-clic nella finestra di selezione, oppure trascinali tutti insieme nel riquadro.
2. Lo strumento li elenca con dei numeri (1., 2., 3.…) e li unisce subito in quell'ordine.
3. Controlla la riga sotto il pulsante di download: mostra quanti PDF sono entrati e quante pagine sono uscite. Scarica `merged.pdf`.

Due cose che sorprendono molti:

- **Ogni nuova selezione sostituisce quella vecchia.** Non puoi aggiungere un quarto file ai tre che hai già scelto. Scegli di nuovo tutti e quattro insieme. Se i file stanno in cartelle diverse, copiali prima in un'unica cartella.
- **I file che non sono PDF vengono saltati senza avvisi.** Se trascini tre PDF e un JPG, ottieni i tre PDF uniti. Per includere delle immagini, trasformale prima in PDF con [Da JPG a PDF](/jpg-to-pdf) o [Da immagine a PDF](/image-to-pdf), poi unisci.

### Mettere i file nell'ordine giusto

L'elenco numerato *è* l'ordine del file unito. Prima viene la pagina 1 del file 1, poi tutto il file 1, poi il file 2 e così via. L'ordine dipende dalla finestra di selezione o dal trascinamento. Per ora non si può riordinare l'elenco trascinando.

Se l'elenco esce nell'ordine sbagliato:

- Rinomina i file in modo che si ordinino come vuoi tu: `01 copertina.pdf`, `02 relazione.pdf`, `03 appendice.pdf`. Gli zeri iniziali evitano che `10` finisca prima di `2`.
- Selezionali di nuovo da una cartella ordinata per nome e controlla l'elenco.
- Oppure unisci a tappe: unisci i primi due, poi seleziona quel risultato insieme al file successivo.

Dai sempre un'occhiata all'elenco numerato prima di scaricare. È l'unico posto in cui si vede l'ordine.

### Formati di pagina misti

Lo strumento non ridimensiona niente. Ogni pagina mantiene la propria dimensione e il proprio orientamento, quindi una relazione A4, un modulo US Letter e la stampa orizzontale di un foglio di calcolo finiscono in un unico file con le loro dimensioni originali. I lettori PDF li mostrano così. Quando stampi, controlla l'opzione di ridimensionamento nella finestra di stampa, così le pagine di formato diverso entrano nel foglio.

Di solito è proprio quello che vuoi, perché niente viene schiacciato o tagliato. Se un file è uscito dallo scanner girato di lato, sistemalo con [Ruota PDF](/rotate-pdf) prima di unire. La rotazione gira tutte le pagine di un file, quindi falla finché le pagine girate stanno ancora in un file a parte.

### Cosa si perde quando si uniscono i PDF

Il file unito è un nuovo PDF assemblato con le pagine dei tuoi file. Le pagine arrivano intatte, ma le cose che appartengono a ciascun documento nel suo insieme restano fuori:

| Parte del PDF | In `merged.pdf` |
|---|---|
| Testo, immagini, scansioni | Invariati. Il testo resta selezionabile, niente viene ricompresso |
| Dimensione e orientamento delle pagine | Mantenuti pagina per pagina |
| Link a siti web | Continuano a funzionare |
| Link che rimandano a un'altra pagina | Smettono di funzionare |
| Segnalibri (struttura) | Non inclusi |
| Campi compilabili dei moduli | Non più compilabili. Quello che era già scritto può restare visibile sulla pagina |
| Etichette di pagina (i, ii, iii…) | Non incluse. Le pagine vengono contate da 1 a N |
| Titolo, autore e altre proprietà | Non inclusi |
| Firme digitali | Non incluse, e un file firmato smette di essere "firmato" una volta unito |

Quindi **compila i moduli e firma i documenti per ultimi**, dopo aver assemblato il file definitivo. Se devi conservare i segnalibri o un modulo funzionante durante l'unione, usa Anteprima su Mac o un editor PDF desktop in grado di unire strutture e campi dei moduli.

### File protetti da password

Ogni file viene controllato prima dell'unione. Se uno è crittografato, l'unione si ferma e l'errore indica il nome di quel file. Così sai quale sistemare, invece di ritrovarti un file unito con pagine bianche. Anche i file che si aprono senza password ma bloccano le modifiche contano come crittografati.

Per risolvere, apri il file bloccato nel tuo lettore (con la password, se la chiede), stampalo in un nuovo PDF (**Salva come PDF** su Mac, **Microsoft Print to PDF** su Windows) e unisci quella copia. La copia stampata perde i propri link e campi dei moduli, ma per un estratto conto o una lettera scansionata non importa.

### Limiti

Lo strumento non pone limiti al numero di file o di pagine. Tutto gira nella memoria del browser, quindi il vero limite è il tuo dispositivo. Un telefono può esaurire la memoria con scansioni molto grandi. Se si blocca, unisci a gruppi più piccoli e poi unisci i risultati, oppure riduci prima i file più pesanti con [Comprimi PDF](/compress-pdf).

Le pagine vengono copiate così come sono, senza ricompressione, quindi non aspettarti che il file unito pesi meno degli originali messi insieme.

### Unire su Mac senza un sito web

In Anteprima apri i PDF, scegli Vista → Miniature in ciascuno e trascina le miniature da una barra laterale all'altra. Per aggiungere un file intero, trascina la sua icona dal Finder nella barra laterale. Anteprima salva la modifica nel file in cui hai trascinato, quindi duplicalo prima se vuoi conservare l'originale.

### Dopo l'unione

- Aggiungi un'unica numerazione continua a tutto il file combinato: [Aggiungi numeri di pagina al PDF](/add-page-numbers). Prima unisci, poi numera.
- Togli le pagine che non ti servono nel file combinato: [Elimina pagine dal PDF](/delete-pdf-pages).
- Devi inviarne solo una parte? [Dividi PDF](/split-pdf).
