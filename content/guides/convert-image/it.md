---
title: "JPG, PNG, WebP o AVIF: quale formato immagine scegliere"
updated: 2026-10-07
---

### Quale formato per cosa

- **JPG** — foto da condividere, stampare o caricare ovunque. File piccoli, si apre dappertutto, niente trasparenza.
- **PNG** — screenshot, loghi, grafiche con testo, tutto ciò che ha uno sfondo trasparente. Senza perdita, quindi pesante per le foto.
- **WebP** — immagini per siti web. Molto più leggero del JPG a qualità simile e supporta la trasparenza. Tutti i browser attuali lo mostrano, ma alcuni programmi datati e moduli di caricamento lo rifiutano ancora.
- **AVIF** — ancora più leggero, ma la codifica è poco supportata e molte app non lo aprono ancora.
- **GIF** — il vecchio formato per animazioni semplici, limitato a 256 colori.

| Formato | Trasparenza | Peso per una foto | Si apre in | Adatto a |
|---|---|---|---|---|
| JPG | No | Piccolo | Tutto | Foto |
| PNG | Sì | Grande (senza perdita) | Tutto | Grafiche, screenshot, loghi |
| WebP | Sì | Più piccolo del JPG | Browser moderni, quasi tutte le app | Siti web |
| AVIF | Sì | Il più piccolo | Browser moderni, meno app | Siti web, dove supportato |
| GIF | Solo sì/no | Grande, 256 colori | Tutto | Animazioni semplici |

### Cosa può produrre questo convertitore

Puoi convertire in JPG, PNG, WebP e AVIF. La codifica la fa il tuo browser, quindi le opzioni dipendono da lui:

- **JPG e PNG** funzionano in ogni browser.
- **WebP** funziona in Chrome, Edge e Firefox. In alcuni browser, Safari in particolare, l'opzione è disattivata perché il browser non sa scrivere WebP.
- **AVIF** la maggior parte dei browser lo visualizza ma non lo crea, quindi l'opzione di solito è disattivata e segnata come non supportata. Il convertitore non ti consegna mai un PNG rinominato in `.avif`: se il browser non può produrre il formato vero, te lo dice.

In ingresso va bene tutto ciò che il browser apre: JPG, PNG, WebP, GIF, BMP, SVG, ICO e AVIF. Una GIF animata viene convertita dal primo fotogramma. Un SVG viene renderizzato a 2048 px sul lato lungo. Per le foto iPhone in HEIC usa il convertitore dedicato [HEIC in JPG](/heic-to-jpg).

### Trasparenza

Il JPG non ha trasparenza. Convertendo in JPG un logo PNG o un soggetto scontornato, le aree trasparenti diventano **bianche** (non nere, come capita con alcuni convertitori). PNG, WebP e AVIF mantengono la trasparenza così com'è.

Se ti serve prima di tutto uno sfondo trasparente, crealo con [Rimuovi sfondo](/remove-background) e salva in PNG o WebP.

### Qualità e conversioni ripetute

JPG, WebP e AVIF sono formati con perdita; il convertitore li salva con qualità 92%, che mantiene le foto pulite alla vista. Ogni nuovo salvataggio con perdita scarta un po' di più, quindi converti dal miglior originale che hai, non dalla copia di una copia.

Passare da JPG a PNG non recupera la qualità persa: rende solo il file parecchie volte più grande. Fallo solo quando un programma o un modulo richiede espressamente PNG. Al contrario, una foto salvata in PNG di solito si riduce molto in JPG o WebP.

Qui non c'è un cursore di qualità. Se il file deve rientrare in un limite, converti prima e poi usa [Comprimi immagine](/compress-image).

### Conversione in blocco

Seleziona più file insieme: vengono convertiti tutti nello stesso formato e scaricati in un unico ZIP. I file con lo stesso nome ricevono un numero invece di sovrascriversi. Cambiare il formato di destinazione rielabora tutto il blocco.

### Limiti da conoscere

- Le immagini oltre circa 16,7 megapixel vengono ridotte a quella dimensione (il limite del canvas di Safari su iPhone, applicato ovunque); un avviso te lo segnala.
- I metadati EXIF — fotocamera, data, GPS — non vengono copiati. Per eliminarli di proposito senza convertire, usa [Rimuovi metadati](/remove-metadata).
- Tutto avviene nel browser; i file non vengono mai caricati.

Per una coppia specifica le pagine dirette sono più rapide: [PNG in JPG](/convert-image), [JPG in PNG](/convert-image), [WebP in JPG](/convert-image), [JPG in WebP](/convert-image), [AVIF in JPG](/convert-image).
