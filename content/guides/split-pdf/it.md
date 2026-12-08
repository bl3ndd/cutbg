---
title: Dividere un PDF in pagine o intervalli
updated: 2026-10-07
---

### Due modi per dividere

Quando trascini un PDF nel riquadro qui sopra, lo strumento mostra quante pagine ha e offre due modalità:

- **Ogni pagina separatamente** — ogni pagina diventa un PDF di una sola pagina. Le ricevi tutte in un file ZIP, con il nome dell'originale: `relazione-page-1.pdf`, `relazione-page-2.pdf` e così via.
- **Estrai pagine** — scrivi quali pagine ti servono e vengono copiate in **un unico nuovo PDF**.

Tutto avviene nel browser. Il file viene letto sul tuo dispositivo e non viene mai caricato: conta, se il PDF è un contratto, un estratto conto o un referto medico.

### Come scrivere un intervallo di pagine

Il campo accetta numeri di pagina e intervalli separati da virgole. Gli spazi non contano.

| Scrivi | Ottieni |
|---|---|
| `3` | Solo la pagina 3 |
| `1-5` | Le pagine da 1 a 5 |
| `1-3,7` | Le pagine 1, 2, 3 e 7 |
| `2,4,6,8` | Solo quelle quattro pagine |
| `10-12, 15-20` | Due blocchi in un unico file |

Alcune regole che evitano un secondo tentativo:

- Le pagine si contano da **1**, come nella casella pagina del tuo lettore PDF — non secondo il numero stampato a piè di pagina, che può partire più avanti (copertina, indice).
- Le pagine escono sempre **nell'ordine originale**. Scrivere `5,1` dà la pagina 1 e poi la 5. Ripetere una pagina non la duplica.
- Un numero oltre l'ultima pagina dà un errore chiaro con l'intervallo valido, invece di un file rovinato.

### Quale modalità per quale lavoro

- **Inviare solo la parte che serve.** Estrai `4-6` da un contratto di 40 pagine e allega un file leggero invece dell'intero documento.
- **Moduli che vogliono un documento per file.** Molte domande online chiedono carta d'identità, certificato e busta paga in caricamenti separati. Se li hai scansionati in un unico PDF, usa *Ogni pagina separatamente* e scegli i file dallo ZIP.
- **Stampare solo una parte.** Estrarre un intervallo ti dà un file da mandare in copisteria o a un collega senza spiegare "stampa solo dalla 12 alla 18".
- **Restare sotto il limite dell'e-mail.** Dividi in due intervalli (`1-50` e `51-100`) e inviali separatamente. Se le pagine sono scansioni pesanti, può bastare [Comprimi PDF](/compress-pdf).

### Cosa resta nei file divisi

Le pagine vengono copiate così come sono: il testo resta selezionabile, le immagini mantengono la risoluzione, formato e orientamento non cambiano. Collegamenti ad altre pagine, segnalibri e campi modulo legati al resto del documento possono andare persi, perché le pagine a cui puntano non sono più nel file.

### PDF protetti da password

Se il PDF è cifrato, lo strumento te lo dice subito invece di generare pagine vuote. Aprilo nel tuo lettore con la password, usa **Stampa → Salva come PDF** (o "Microsoft Print to PDF" su Windows) per creare una copia non protetta e dividi quella.

### Dal telefono

Funziona nei browser mobili. Su iPhone lo ZIP delle pagine finisce nell'app File (Download): toccalo per estrarlo. Su Android va in Download, e la maggior parte dei file manager apre gli ZIP direttamente. Per una o due pagine, *Estrai pagine* è più comodo da telefono perché ottieni un solo PDF invece di uno ZIP.

### Altri strumenti PDF

- Rimettere insieme le pagine o unire file diversi: [Unisci PDF](/merge-pdf).
- Togliere poche pagine e tenere il resto in un file: [Elimina pagine PDF](/delete-pdf-pages).
- Raddrizzare scansioni storte prima di dividere: [Ruota PDF](/rotate-pdf).
- Ti servono le pagine come immagini? [PDF in JPG](/pdf-to-jpg).
