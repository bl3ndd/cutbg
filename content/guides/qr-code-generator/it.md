---
title: "Codici QR che non scadono mai: tipi, dimensioni di stampa e cosa contengono"
updated: 2026-11-30
---

### Cosa crea il generatore

Scegli un tipo, compila i campi e l'anteprima si aggiorna mentre scrivi. I tipi sono sei:

- **Link**: un indirizzo web. Se scrivi `example.com` senza `https://`, viene aggiunto per te; altrimenti molte fotocamere dei telefoni mostrano il codice come semplice testo invece di proporre di aprirlo.
- **Testo**: qualsiasi altra cosa, codificata esattamente come la scrivi: una nota, un numero di serie, un breve messaggio.
- **Wi-Fi**: nome della rete, password e tipo di sicurezza. Il telefono propone di connettersi alla rete senza che nessuno debba digitare la password.
- **Contatto**: un biglietto da visita (vCard 3.0): nome, telefono, email, azienda, ruolo, sito web, indirizzo. Il telefono propone di salvarlo come nuovo contatto.
- **Email**: apre una nuova email con l'indirizzo, ed eventualmente l'oggetto e il testo, già compilati.
- **SMS**: apre un messaggio verso un numero, eventualmente con il testo già scritto.

Puoi scaricare un **PNG** (1024 × 1024 px) o un **SVG**, che resta nitido a qualsiasi dimensione. Puoi cambiare il colore del codice e dello sfondo, il margine e la correzione degli errori, e aggiungere un logo al centro.

Cosa non fa, così non perdi tempo a cercarlo:

- **Niente codici dinamici.** Non puoi cambiare la destinazione di un codice dopo averlo stampato (più sotto spieghiamo perché).
- **Niente statistiche di scansione.** Nessuno conta le scansioni: né noi, né un link di tracciamento.
- **Niente generazione in blocco** di centinaia di codici da un foglio di calcolo. Un codice alla volta.

### Statico o dinamico: perché questi non scadono mai

Esistono due tipi di codice QR. Un codice **statico** contiene il contenuto stesso: il link, la password del Wi-Fi o il biglietto da visita sono scritti nel motivo in bianco e nero. Un codice **dinamico** contiene un link breve verso un servizio, e il servizio reindirizza al tuo indirizzo vero. È proprio quel reindirizzamento che permette di modificare la destinazione in seguito e di contare le scansioni, ed è anche il motivo per cui il codice smette di funzionare se il servizio chiude, o se finisce una prova gratuita e il reindirizzamento viene disattivato.

Qui ogni codice è statico. Tra il codice e il suo contenuto non c'è niente, quindi funziona finché funziona il contenuto: un link funziona finché la pagina è online, un codice Wi-Fi funziona finché non cambi la password. Il rovescio della medaglia è che un errore di battitura è permanente. Scansiona l'anteprima con il telefono prima di stamparne una serie.

### Cosa c'è davvero dentro ogni tipo

I formati sono quelli standard che le fotocamere dei telefoni capiscono, quindi puoi verificare cosa contiene un codice:

| Tipo | Codificato come |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Contatto | `BEGIN:VCARD` … `END:VCARD`, versione 3.0 |
| Email | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Alcuni dettagli che fanno sì che i codici vengano letti correttamente:

- Nei codici Wi-Fi, i caratteri `\ ; , : "` dentro il nome della rete o la password vengono preceduti da una barra rovesciata. Senza, una password come `cafe;2024` verrebbe tagliata al punto e virgola e il telefono proverebbe la password sbagliata.
- **Rete nascosta** aggiunge `H:true`, così il telefono cerca una rete che non trasmette il proprio nome.
- Una rete aperta (sicurezza "Nessuna") non riceve nessuna password.
- I campi vuoti del contatto vengono omessi, così il codice resta più piccolo. Spazi, trattini e parentesi vengono tolti dai numeri di telefono.

### Quanto diventa grande il codice

Più dati codifichi, più quadratini (moduli) servono al codice. Misurato su questo generatore:

| Contenuto | Dimensione | L | M | Q | H |
|---|---|---|---|---|---|
| Link breve | 23 byte | 25 | 25 | 29 | 29 |
| Link a una pagina | 39 byte | 29 | 29 | 33 | 37 |
| Link con parametri di tracciamento | 108 byte | 41 | 45 | 49 | 57 |
| Rete Wi-Fi | 44 byte | 29 | 33 | 33 | 37 |
| Contatto con nome, azienda, telefono, email, sito web | 157 byte | 49 | 53 | 61 | 69 |

I numeri sono moduli per lato, margine escluso. Il massimo che un singolo codice può contenere è 2.953 byte a livello L e 1.273 a livello H. Oltre, il generatore ti avvisa che i dati sono troppo lunghi.

Le lettere fuori dall'alfabeto latino occupano più spazio: un carattere thailandese o giapponese vale 3 byte, quindi una frase in thailandese crea un codice più fitto di una frase inglese della stessa lunghezza.

### Stampa: dimensioni, margine, contrasto

**La regola pratica del 10:1.** Un telefono riesce a leggere un codice da circa dieci volte la sua larghezza. Un codice letto da 30 cm (un biglietto da visita, un menu) deve essere di circa 3 cm; da 1 m (un poster), di circa 10 cm; da 3 m (una vetrina), di circa 30 cm. Questo è il minimo. Con poca luce o con telefoni vecchi, fallo più grande.

**Conta più la dimensione del modulo che quella del codice.** A 3 cm di larghezza, un codice link da 29 moduli ha moduli di circa 1 mm, molto sicuri. Un biglietto da visita da 69 moduli a livello H arriva a moduli di circa 0,43 mm, al limite per le stampanti economiche. Se un codice contatto viene troppo fitto, togli i campi che non ti servono, abbassa la correzione degli errori o stampalo più grande.

**PNG o SVG.** Il PNG è largo 1024 px, abbastanza per lo schermo e per stampe fino a circa 8,7 cm a 300 dpi. Per qualcosa di più grande, o quando una tipografia chiede un file vettoriale, usa l'SVG.

**Lascia il margine.** Lo standard richiede un bordo libero di quattro moduli intorno al codice, ed è il valore predefinito qui. I lettori lo usano per trovare i bordi del codice. Tagliarlo, o mettere testo o una cornice a ridosso del codice, è un motivo comune per cui un codice stampato non viene letto. Impostalo a 0 solo se aggiungerai tu lo spazio bianco nel tuo layout.

**Scuro su chiaro.** I lettori confrontano la luminosità, non la tonalità. Il generatore ti avvisa quando il codice è più chiaro dello sfondo (un codice invertito che molti lettori non riescono a leggere) o quando il contrasto è sotto 3:1. Un codice blu scuro su bianco va bene. Un codice blu medio su grigio medio no, anche se a te sembra leggibile.

### Correzione degli errori e loghi

La correzione degli errori è un insieme di dati ridondanti che permette al lettore di ricostruire una parte del codice danneggiata o coperta: circa **il 7% a L, il 15% a M, il 25% a Q e il 30% a H**. Più correzione significa un codice più fitto. M è il valore predefinito perché regge la normale usura senza affollare il codice.

Quando aggiungi un logo, occupa il 20% della larghezza del codice e sta su una base del colore dello sfondo. La correzione degli errori passa allora a **H** e ci resta finché non rimuovi il logo. Il logo viene ritagliato a quadrato partendo dal centro. Un logo con il suo sfondo di solito rende meglio se prima [rimuovi lo sfondo](/remove-background) o ne fai una [versione rotonda](/circle-crop).

Un logo consuma una parte del margine della correzione degli errori, che poi ha meno spazio per sporco, pieghe e riflessi. Prova sempre a scansionare il codice stampato, non solo quello sullo schermo.

### Privacy

Tutto avviene nel tuo browser. Password del Wi-Fi, numeri di telefono e link non vengono inviati da nessuna parte: non c'è un server che genera il codice e non c'è un account.

Per mettere più codici su un unico foglio da stampare, scaricali come PNG e uniscili con [immagine in PDF](/image-to-pdf).
