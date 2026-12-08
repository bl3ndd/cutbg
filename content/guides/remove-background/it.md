---
title: Rimuovere lo sfondo da una foto — guida pratica
updated: 2026-11-25
---

### Cosa fa davvero lo strumento

Lo strumento per rimuovere lo sfondo esegue un modello di segmentazione (IS-Net) direttamente nel browser. Analizza ogni pixel, stima quanto è probabile che appartenga al soggetto principale — una persona, un prodotto, un animale, un logo — e rende trasparente tutto il resto. I pixel sul bordo diventano semitrasparenti: per questo capelli e contorni morbidi non sembrano tagliati con le forbici.

Non viene inviato nulla a nessun server. L'unica cosa che si scarica è il motore stesso: circa 56 MB (il modello e il suo runtime), una volta sola. Sul telefono succede solo quando tocchi il riquadro di caricamento, ci trascini sopra un file o provi un esempio. Sul computer il download può partire anche quando passi il puntatore sul riquadro o dopo qualche secondo sulla pagina, così il primo risultato arriva prima; non succede se il browser è in modalità risparmio dati o la connessione è lenta. Le volte successive, nello stesso browser, di solito parte molto più in fretta.

### Passo per passo

1. Tocca **Scegli un'immagine** o trascina un file. JPG, PNG e WebP vanno dritti al modello; l'HEIC dell'iPhone, l'AVIF e gli altri formati che il browser sa leggere vengono prima convertiti in PNG, in automatico.
2. Aspetta lo scontorno. Su un portatile bastano pochi secondi; su un telefono datato ci vuole parecchio di più. La barra continua a muoversi finché il modello lavora.
3. Scegli lo sfondo: **trasparente**, **bianco**, **nero** o qualsiasi colore dal selettore.
4. Scarica. Il file è sempre un PNG chiamato `tuafoto-nobg.png`.

Si elabora un'immagine alla volta: il modello è pesante e, uno per uno, la scheda non esaurisce la memoria sul telefono.

### Quali foto danno il risultato più pulito

Il modello rende al meglio con un solo soggetto chiaro che si stacca da ciò che lo circonda. I bordi vengono più netti quando:

- il soggetto è a fuoco e lo sfondo è più morbido o semplice;
- c'è contrasto di colore o di luce tra soggetto e sfondo (un cappotto scuro su un muro scuro è difficile);
- il soggetto non è tagliato in modo strano al bordo dell'inquadratura.

Aspettati risultati più deboli con vetro, fumo, pelo sottile su uno sfondo confuso, oggetti molto sottili come i raggi di una bici e foto di gruppo in cui non è chiaro quale sia «il soggetto». Le ombre a terra di solito spariscono, quindi una foto di prodotto può sembrare sospesa: aggiungi un'ombra morbida dopo, se serve.

### Trasparente, bianco o colorato?

| Ti serve per | Scegli | Perché |
|---|---|---|
| Loghi, sticker, impaginazioni | Trasparente | Si appoggia su qualsiasi sfondo |
| Annunci su marketplace, foto tipo documento | Bianco | Molti negozi e moduli vogliono uno sfondo chiaro e uniforme |
| Colore del brand, copertina del profilo | Colore personalizzato | Si abbina esattamente al design |

Se un'app mostra il tuo PNG trasparente su sfondo **nero**, il file va bene: alcune app di messaggistica e gallerie del telefono visualizzano la trasparenza come nero. Scegli Bianco se l'immagine verrà vista in app del genere.

### Immagini grandi e peso del file

Le foto molto grandi vengono ridotte prima dell'elaborazione: tutto ciò che supera 4096 px sul lato lungo o circa 16 megapixel. Una foto da 48 MP dello smartphone torna quindi più piccola dell'originale, ma resta più che sufficiente per web, social e stampa nei formati comuni.

Un PNG trasparente pesa più di un JPG. Se hai scelto uno sfondo pieno e ti serve un file leggero per un modulo, convertilo con [Da PNG a JPG](/convert-image) e poi riducilo a un obiettivo come [200 KB](/compress-image). I loghi trasparenti lasciali in PNG: il JPG non conserva la trasparenza e la riempirebbe.

### Cosa fare dopo con lo scontorno

- Elimina lo spazio vuoto intorno al soggetto con [Ritaglia immagine](/crop-image).
- Per un avatar rotondo, passa il risultato in [Ritaglio circolare](/circle-crop).
- Imposta una misura precisa con [Ridimensiona immagine](/resize-image) o un preset come [Foto profilo](/resize-image).
- Prima di pubblicare una foto tua o di casa tua, controlla cosa nasconde il file originale con il [Visualizzatore EXIF](/exif-viewer). Il PNG che scarichi qui è un'immagine ricodificata da zero: dati della fotocamera e GPS dell'originale non vengono riportati.

### Se qualcosa non va

- **«Impossibile caricare il motore.»** Il download da 56 MB si è interrotto, di solito per una connessione mobile debole o un blocco dei contenuti. Tocca *Riprova* con una connessione stabile.
- **La scheda si ricarica o si blocca sul telefono.** Chiudi le altre schede o riduci prima la foto con [Ridimensiona immagine](/resize-image): il modello richiede molta memoria.
- **È sparita una parte del soggetto.** Il modello ha scelto male cosa tenere. Ritaglia la foto più stretta attorno a ciò che vuoi conservare e riprova.
