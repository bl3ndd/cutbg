---
title: Ritagliare un'immagine — proporzioni, misure e trucchi
updated: 2026-10-07
---

### Ritagliare non è ridimensionare

Si confondono di continuo. **Ritagliare** elimina una parte dell'immagine: tieni un rettangolo dei pixel originali e scarti il resto. **Ridimensionare** mantiene l'intera immagine ma cambia quanti pixel ha. Se un modulo chiede «1080 × 1080», di solito servono entrambe le cose: ritagliare nella forma giusta (1:1) e poi ridimensionare al numero esatto di pixel.

Questo strumento fa la prima parte, e senza ricampionare: i pixel dentro il riquadro vengono copiati uno a uno, quindi l'area ritagliata resta nitida esattamente come nell'originale.

### Come ritagliare qui

1. Trascina una foto JPG, PNG, WebP o HEIC dell'iPhone.
2. Scegli una proporzione: **Libero**, **1:1**, **4:3**, **3:2** o **16:9**.
3. Trascina dentro il riquadro per spostarlo; trascina la maniglia rotonda nell'angolo in basso a destra per ingrandirlo o rimpicciolirlo. Con una proporzione scelta, il riquadro mantiene la forma.
4. Tieni d'occhio l'indicazione sotto l'immagine: mostra la selezione in pixel reali dell'originale, per esempio `2400×1800 px`.
5. Premi **Ritaglia**, controlla l'anteprima e scarica. Il file prende il suffisso `-cropped`.

Il riquadro non può essere più piccolo del 5% della larghezza dell'immagine: un ritaglio minuscolo di una foto enorme sarebbe comunque sfocato a dimensione normale.

### Quale proporzione per cosa

| Proporzione | Uso tipico |
|---|---|
| 1:1 | Avatar, foto profilo, post quadrati, miniature prodotto |
| 4:3 | Quasi tutte le foto da smartphone sono già 4:3; vecchi proiettori |
| 3:2 | Stampe 10×15 cm, foto da reflex |
| 16:9 | Miniature video, slide widescreen, sfondi desktop, banner per siti |
| Libero | Togliere un bordo, isolare una finestra in uno screenshot, documenti |

I preset sono orizzontali (più larghi che alti). Per formati verticali come 4:5 o 9:16 usa **Libero** e regola il riquadro con l'indicazione in pixel: per il 4:5 l'altezza deve essere 1,25 volte la larghezza. Se conta la misura esatta in pixel, i preset di ridimensionamento ritagliano al posto tuo: [Instagram verticale](/resize-image) (1080 × 1350) e [Storia Instagram](/resize-image-instagram-story) (1080 × 1920) riempiono il riquadro partendo dal centro.

### Cosa succede a formato e qualità

- **Il JPG resta JPG**, risalvato al 92% di qualità. Un solo salvataggio a questo livello non si nota; evita però di ritagliare dieci volte di fila lo stesso JPG.
- **Il PNG resta PNG**, senza perdita, e le zone trasparenti restano trasparenti.
- **Il WebP resta WebP** nei browser che sanno scriverlo; Safari salva in PNG (se c'è trasparenza) o JPG.
- **L'HEIC** viene decodificato nel browser e salvato come JPG.

Poiché l'immagine viene ridisegnata su una tela, il file ritagliato non contiene più dati EXIF né la posizione GPS. Le immagini molto grandi (oltre circa 16,7 megapixel) vengono ridotte all'apertura, perché i browser non riescono a disegnare tele più grandi; in quel caso compare un avviso.

### Consigli per un ritaglio migliore

- **Regola dei terzi.** Metti occhi, orizzonte o soggetto principale a un terzo da un bordo invece che al centro esatto: di solito il risultato è più naturale.
- **Lascia spazio negli avatar.** Molti siti mostrano la foto profilo in un cerchio, che taglia gli angoli. Tieni il viso al centro con un po' di margine.
- **Ritaglia prima di comprimere.** Meno pixel vuol dire file più leggero: ritagliare prima aiuta a raggiungere obiettivi come [50 KB](/compress-image) senza artefatti visibili.
- **Raddrizza prima.** Se la foto è di lato, correggila con [Ruota immagine](/rotate-image) prima di ritagliare.

### Strumenti collegati

- [Ridimensiona immagine](/resize-image): imposta larghezza e altezza esatte dopo il ritaglio.
- [Ritaglio circolare](/circle-crop): avatar rotondo con angoli trasparenti; ritaglia prima qui in 1:1 per scegliere cosa finisce nel cerchio.
- [Rimuovi sfondo](/remove-background): scontorna il soggetto invece di ritagliarci intorno.
- [Sfoca e pixela immagine](/pixelate-image): nascondi un dettaglio che non puoi escludere dal ritaglio.
- [Griglia Instagram](/instagram-grid): dividi una foto larga in riquadri per il tuo profilo.
