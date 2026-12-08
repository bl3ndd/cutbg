---
title: "Immagine per post LinkedIn 1200×627: anteprime dei link, post con foto e sfocatura"
updated: 2026-11-13
---

### Cosa crea questo preset

Un'immagine di esattamente **1200 × 627 pixel**: il formato orizzontale 1,91:1 che LinkedIn usa per le anteprime dei link e i post con link.

- **Riempi (ritaglia)**: l'opzione predefinita. L'immagine viene scalata fino a coprire tutto il riquadro, e l'eccedenza viene tagliata in parti uguali dai due lati (sopra e sotto, per la maggior parte delle foto).
- **Adatta (senza ritaglio)**: l'intera immagine viene scalata per stare dentro il riquadro e lo spazio restante viene riempito: **bianco** per i risultati JPG, **trasparente** per PNG e WebP.
- **Il formato segue il tuo file:** il JPG resta JPG con qualità 92%, il PNG resta PNG, l'HEIC di iPhone diventa JPG. In Safari il WebP esce come JPG (o PNG se ha trasparenza), perché Safari non sa salvare in WebP.
- **I metadati vengono rimossi** (EXIF, GPS) e il file prende un nome come `slide-linkedin-post.jpg`.

### Quale dimensione LinkedIn ti serve davvero?

LinkedIn ha regole diverse per i diversi tipi di immagine. Ecco cosa dicono le sue pagine di assistenza (verificate a novembre 2026):

| Uso | Specifica di LinkedIn | Limite del file |
|---|---|---|
| Anteprima del link (`og:image` sul tuo sito) | minimo 1200 × 627, rapporto consigliato 1,91:1 | 5 MB |
| Immagine in un post di una Pagina aziendale con URL | 1,91:1 (1200 × 627), più di 200 px di larghezza | 3 MB, PNG o JPEG |
| Foto caricata in un post personale | almeno 552 × 276; consigliati 1080 px di larghezza; rapporto da 3:1 a 4:5 | 5 MB |
| Annuncio sponsorizzato con immagine singola | 1200 × 628 orizzontale, 1200 × 1200 quadrato, 720 × 900 verticale (4:5) | 5 MB, JPG/PNG/GIF |

Cosa significa in pratica:

- **Condividi un link, o imposti l'immagine di anteprima per il tuo sito o blog?** 1200 × 627 è la dimensione giusta: è il minimo indicato da LinkedIn per `og:image`. Questo preset è fatto apposta.
- **Carichi una foto direttamente in un post?** 1200 × 627 è consentito (1,91:1 rientra nell'intervallo 3:1–4:5), ma è il formato più basso nel feed. Le immagini quadrate e verticali occupano più altezza sullo schermo, soprattutto sui telefoni. Per immagini quadrate o verticali 4:5 larghe 1080 px, i preset [1080 × 1080](/resize-image-instagram-post) e [1080 × 1350](/resize-image) producono esattamente quelle dimensioni: il nome dice Instagram, ma quello che conta sono i pixel.
- **Banner del profilo?** È un formato diverso: [Banner LinkedIn, 1584 × 396](/resize-image).

Le immagini fuori dall'intervallo 3:1–4:5 vengono centrate e ritagliate da LinkedIn per adattarle. Nota anche che, una volta pubblicate, le foto non si possono modificare né ridimensionare: sistema l'immagine prima di pubblicare.

### Anteprime dei link e immagini caricate

Si comportano in modo diverso, e confonderle è la causa della maggior parte dei reclami del tipo "l'immagine è sbagliata".

**Anteprima del link.** Quando incolli un URL, LinkedIn scarica la pagina e legge i suoi tag Open Graph. L'immagine arriva dall'`og:image` del sito, non dal tuo computer. Per cambiarla, il proprietario del sito sostituisce quell'immagine (idealmente 1200 × 627, sotto i 5 MB), poi aggiorni la copia di LinkedIn con **Post Inspector**: inserisci l'URL e controlla l'anteprima. L'aggiornamento vale solo per i nuovi post; quelli esistenti mantengono la vecchia anteprima. Se un'immagine corretta continua a non comparire, LinkedIn dice che il sito potrebbe impedirgli di scaricarla, oppure che l'immagine si trova in una directory protetta.

**Immagine caricata.** Quando alleghi una foto, viene mostrato quel file, con la dimensione e il formato che hai caricato (entro i limiti di rapporto di LinkedIn). Questo preset funziona in entrambi i casi, ma solo l'immagine caricata è sotto il tuo controllo diretto.

### Cosa taglia Riempi dalla tua immagine

1,91:1 è un formato largo, quindi la maggior parte delle immagini perde qualcosa:

| Originale | Riempi (ritaglia) | Adatta (senza ritaglio) |
|---|---|---|
| Slide o screenshot 1920 × 1080 (16:9) | tagliato circa il 7% dell'altezza | 1115 × 627, bande di circa 43 px per lato |
| Foto del telefono 4032 × 3024 (4:3) | tagliato il 30% dell'altezza | 836 × 627, bande di 182 px per lato |
| Foto verticale 3024 × 4032 | tagliato il 61% dell'altezza | 470 × 627, bande di 365 px per lato |
| Quadrato 1080 × 1080 | tagliato il 48% dell'altezza | 627 × 627, bande di 287 px per lato |

Per slide e screenshot 16:9, Riempi non costa quasi nulla. Per le foto verticali, Riempi tiene solo una fascia centrale, e Adatta lascia bande grandi. Meglio ritagliare prima la parte che ti interessa in [Ritaglia immagine](/crop-image) (lì il rapporto predefinito più vicino è 16:9; Riempi taglia il piccolo resto), oppure pubblicare la foto in verticale.

Le bande di Adatta sono bianche in un JPG. Su una card bianca del feed sembrano volute; in modalità scura no. Se ti dà fastidio, parti da un PNG (le bande restano trasparenti) oppure ritaglia.

### Perché le immagini su LinkedIn sembrano sfocate

- **L'originale era troppo piccolo.** La stessa assistenza di LinkedIn avverte che le foto piccole e a bassa risoluzione possono apparire di bassa qualità. Questo preset ingrandisce un'immagine piccola a 1200 × 627, ma ingrandire stira solo i pixel: non può aggiungere dettagli. Parti da almeno 1200 px di larghezza.
- **Testo piccolo.** Slide e infografiche con testo minuscolo diventano illeggibili sul telefono, dove l'immagine viene mostrata a una frazione dei 1200 px. Meno parole, caratteri più grandi.
- **Salvataggi ripetuti.** Uno screenshot di uno screenshot, o un JPG risalvato da più app, accumula artefatti di compressione. Esporta la slide o il design originale direttamente in PNG o JPG, poi ridimensiona una sola volta.
- **Formato sbagliato.** Se l'immagine non corrisponde al formato in cui viene mostrata, LinkedIn la ritaglia o la ridimensiona di nuovo. Caricare la dimensione esatta evita un secondo ridimensionamento.

Un JPG 1200 × 627 al 92% sta ben sotto tutti i limiti della tabella qui sopra. Nemmeno un PNG di quella dimensione può superare i 5 MB (non compresso, un 1200 × 627 RGBA pesa circa 3 MB), anche se una foto con molto rumore salvata in PNG potrebbe avvicinarsi al limite di 3 MB delle Pagine: per le foto usa il JPG. Se devi scendere ancora, [Comprimi immagine](/compress-image) riduce il peso del file senza cambiarne le dimensioni.

L'immagine viene elaborata nel tuo browser e non viene mai caricata.
