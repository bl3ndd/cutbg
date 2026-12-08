---
title: Come eliminare pagine da un PDF senza Acrobat
updated: 2026-11-13
---

### Come funziona

1. Trascina un PDF nel riquadro qui sopra. Vedrai quante pagine ha.
2. In **Pagine da eliminare**, scrivi le pagine che vuoi togliere, per esempio `2,5-7`.
3. Fai clic su **Elimina pagine**. Lo strumento crea un nuovo PDF con tutte le pagine che non hai indicato e ti dice quante ne restano.
4. Scarica `edited.pdf`. L'originale resta intatto.

Le pagine si contano da 1, come nella casella del numero di pagina del tuo lettore PDF. Non sempre coincide con il numero stampato nel piè di pagina.

### Come scrivere le pagine da togliere

| Obiettivo | Scrivi (in un file di 20 pagine) |
|---|---|
| Togliere la copertina | `1` |
| Togliere l'ultima pagina | `20` |
| Togliere le prime tre e l'ultima | `1-3,20` |
| Togliere la pagina bianca dopo ogni capitolo | `6,11,17` |
| Togliere un blocco in mezzo | `8-12` |

Come viene letto quello che scrivi:

- Gli spazi non contano, e nemmeno l'ordine (`7,2` funziona come `2,7`). Un intervallo scritto al contrario, come `7-5`, significa comunque le pagine da 5 a 7.
- Indicare una pagina due volte va bene. Viene tolta una volta sola.
- Un numero di pagina oltre la fine dà un errore che mostra l'intervallo valido, così non ti ritrovi mai con un file modificato a metà.
- Non puoi eliminare tutte le pagine. Tienine almeno una.

### Togliere le pagine bianche

Lo strumento non riconosce da solo le pagine bianche. Sei tu a dirgli quali togliere. Il modo più rapido per trovarle è la striscia delle miniature del tuo lettore: in Anteprima scegli Vista → Miniature. In Acrobat Reader o nel visualizzatore del browser, apri la barra laterale. Annota i numeri delle pagine vuote, poi scrivili come elenco.

Gli scanner fronte-retro spesso aggiungono un retro bianco dopo ogni foglio. In una scansione di 10 fogli finiscono sulle pagine pari, quindi l'elenco è `2,4,6,8,10,12,14,16,18,20`. Controlla comunque prima le miniature: un retro con una sola riga di testo, in formato miniatura, sembra bianco.

### Cosa succede a segnalibri, link e moduli

Il nuovo file viene costruito solo con le pagine che tieni, non tagliando pagine dal vecchio file. Il risultato è pulito, ma tutto ciò che appartiene al documento nel suo insieme non viene portato con sé:

| Parte del PDF | In `edited.pdf` |
|---|---|
| Contenuto delle pagine: testo, immagini, scansioni | Invariato, il testo resta selezionabile |
| Dimensioni e orientamento delle pagine | Invariati, pagina per pagina |
| Segnalibri (struttura) | Rimossi, compresi quelli che puntavano a pagine che hai tenuto |
| Link cliccabili ad altre pagine | Smettono di funzionare, anche se la pagina di destinazione c'è ancora |
| Link a siti web | Continuano a funzionare |
| Campi compilabili dei moduli | Il modulo non funziona più. I riquadri possono ancora mostrare quello che c'era scritto |
| Etichette di pagina (i, ii, iii…) | Rimosse. Il visualizzatore conta semplicemente 1, 2, 3 |
| Titolo e autore | Rimossi |
| Firme digitali | Sparite. Se serve, firma di nuovo il documento ridotto |

Se devi mantenere un modulo funzionante o i segnalibri, elimina le pagine con Anteprima o Acrobat. Quelle app modificano il documento esistente.

### Eliminare non è oscurare

Le pagine che elimini non compaiono nel risultato. Però lo strumento copia tutto ciò a cui fanno riferimento le pagine che tieni, e qui c'è un tranello. Se una pagina che tieni ha un **link cliccabile a una pagina che hai eliminato**, come una voce dell'indice, i dati di quella pagina eliminata possono finire nel file come residuo nascosto. Non compare in nessun lettore, ma chi frugasse nei contenuti grezzi del file potrebbe trovarlo.

Quindi, se stai togliendo delle pagine *proprio perché* sono riservate e il documento ha link interni (indici, link tipo "vedi pagina 12"), non limitarti a eliminarle qui. Crea prima una copia "piatta" con Stampa → Salva come PDF, poi elimina le pagine da quella copia. Per un testo riservato *su* una pagina che tieni serve un vero oscuramento (redazione), non l'eliminazione della pagina.

### Farlo con quello che hai già sul dispositivo

- **Mac (Anteprima):** Vista → Miniature, seleziona le pagine (Comando-clic per selezionarne più di una), premi Elimina. Anteprima salva le modifiche in automatico, quindi duplica prima il file se vuoi conservare l'originale.
- **iPhone/iPad (File):** apri il PDF, scorri dal bordo sinistro per mostrare le miniature, tieni premuta una pagina e tocca Elimina.
- **Windows:** non c'è un editor di pagine integrato. Il trucco classico è **Stampa → Microsoft Print to PDF**, indicando nell'intervallo di stampa solo le pagine che vuoi. Funziona per documenti semplici, ma la copia stampata perde link, segnalibri e campi compilabili, proprio come con questo strumento.

### Eliminare, dividere o estrarre?

- Togliere qualche pagina e tenere un unico file: questo strumento.
- Tenere solo poche pagine su tante: è più facile scrivere quelle da *tenere* in [Dividi PDF](/split-pdf) (Estrai pagine) che elencare tutto quello che butti.
- Spezzare un file in più file più piccoli: sempre [Dividi PDF](/split-pdf).
- Raddrizzare pagine girate invece di eliminarle: [Ruota PDF](/rotate-pdf).

### File bloccati

Se il PDF è crittografato, lo strumento te lo dice appena lo scegli, prima che tu scriva qualcosa. Vale anche per i file che si aprono senza password ma bloccano le modifiche. Apri il file in un lettore che riesce a visualizzarlo, stampalo in un nuovo PDF ed elimina le pagine da quella copia.

### Il file diventa più leggero?

Di solito sì, perché vengono copiati solo i font e le immagini usati dalle pagine rimaste. Dipende però da come è stato costruito l'originale, quindi controlla la dimensione prima di contarci. Se il file è ancora troppo grande da mandare via email, passalo poi in [Comprimi PDF](/compress-pdf).
