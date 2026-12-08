---
title: "Ritaglio circolare: PNG rotondi, trasparenza e dimensioni degli avatar"
updated: 2026-11-13
---

### Cosa produce lo strumento

Trascina un'immagine e ottieni un **PNG rotondo con gli angoli trasparenti**. Non ci sono impostazioni: lo strumento prende il quadrato più grande dal centro dell'immagine, ne ritaglia un cerchio con un bordo morbido (con antialiasing) e rende completamente trasparente tutto ciò che sta fuori dal cerchio.

- **Dimensione:** il diametro è uguale al lato più corto della tua immagine. Una foto del telefono da 4032 × 3024 diventa 3024 × 3024; uno screenshot da 1080 × 1920 diventa 1080 × 1080. Niente viene ingrandito o rimpicciolito.
- **Formato:** sempre PNG, qualunque cosa carichi (JPG, PNG, WebP, HEIC…), perché solo il PNG mantiene gli angoli trasparenti.
- **Nome:** il nome originale più `-circle`, per esempio `me-circle.png`.
- **Le immagini molto grandi** (oltre i 16,7 megapixel circa) vengono prima ridotte, perché i browser non riescono a disegnare canvas più grandi. Una nota ti avvisa quando succede.

### Quando il soggetto non è al centro

Il cerchio è sempre centrato, quindi un viso vicino al bordo di una foto di gruppo viene tagliato. Si risolve in due passaggi:

1. Apri la foto in [Ritaglia immagine](/crop-image), scegli **1:1** e trascina il quadrato in modo che il viso stia al centro con un po' di spazio attorno.
2. Trascina qui quel quadrato. Dato che è già quadrato, il cerchio tocca tutti e quattro i lati della tua selezione: quello che hai inquadrato è quello che ottieni.

Tutto ciò che sta negli angoli del quadrato sparisce. Per un ritratto a mezzo busto, tieni la sommità dei capelli e il mento ben dentro l'inquadratura.

### Ti serve davvero un file rotondo?

Per i profili social di solito no. La maggior parte delle piattaforme accetta un caricamento **quadrato** e applica la propria maschera (un cerchio, o in alcune app un quadrato con gli angoli arrotondati) quando lo mostra. Caricare lì un PNG rotondo trasparente non porta alcun vantaggio e può causare il problema dello sfondo descritto più sotto.

Un PNG rotondo è la scelta giusta quando sei *tu* a controllare l'impaginazione e niente lo maschererà al posto tuo: firme email, slide, documenti, pagine "il nostro team", sticker e badge.

### Requisiti ufficiali degli avatar (verificati a novembre 2026)

Dalle pagine di assistenza di ciascuna piattaforma. Dove una piattaforma non pubblica una dimensione in pixel, non tiriamo a indovinare.

| Piattaforma | Requisito di dimensione | Limite del file | Formati |
|---|---|---|---|
| LinkedIn (foto profilo) | da 400 × 400 a 7680 × 4320 px | 8 MB | PNG, JPG (niente GIF) |
| LinkedIn (logo della Pagina aziendale) | 400 × 400 consigliato, minimo 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 consigliato | 2 MB | JPEG, GIF, PNG |
| YouTube | mostrata a 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (niente GIF animate) |
| Pagina Facebook | caricamento 320 × 320; mostrata a 176 × 176 (desktop), 196 × 196 (telefoni) | — | — |
| Slack | minimo 512 × 512, massimo 1024 × 1024 | — | — |
| GitHub | circa 500 × 500 consigliato, sotto 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Due indicazioni pratiche da questa tabella. Slack chiede almeno 512 × 512, quindi un avatar rotondo ricavato da un'immagine da 400 px lì è troppo piccolo. E il limite di 1 MB di GitHub si supera facilmente con un PNG rotondo a piena dimensione: un cerchio a piena risoluzione da una foto del telefono, salvato in PNG, supererà quasi certamente 1 MB, quindi riducilo prima con [Ridimensiona immagine](/resize-image).

### Perché un avatar trasparente mostra uno sfondo bianco o nero

Hai creato un PNG rotondo perfetto, l'hai caricato, e ora dietro il cerchio c'è un quadrato bianco o nero. Le cause più comuni:

- **La piattaforma l'ha convertito in JPEG.** I servizi spesso risalvano gli avatar caricati per risparmiare spazio, e il JPEG non può memorizzare la trasparenza. Gli angoli trasparenti devono essere riempiti con *qualcosa*, e il risultato dipende dal software: alcuni riempiono di bianco, altri di nero. Abbiamo provato l'encoder JPEG di un browser: gli angoli trasparenti sono usciti neri (`#040000`).
- **La piattaforma mostra il proprio sfondo.** Se la cornice dell'avatar è un quadrato con gli angoli arrotondati o l'app disegna la tua immagine su un riquadro colorato, gli angoli trasparenti lasciano passare quel colore.
- **È il visualizzatore, non il file.** Alcune gallerie, anteprime delle chat e gestori di file disegnano le zone trasparenti su nero, grigio o bianco. Il file resta trasparente; per verificarlo, mettilo in una pagina o aprilo nel browser.

La soluzione è la stessa in tutti i casi: dai agli angoli un colore vero. Passa la foto in [Rimuovi sfondo dall'immagine](/remove-background), scegli lì un colore di sfondo pieno, e poi carica direttamente quel quadrato oppure ritaglialo a cerchio dopo. Così non resta niente che una piattaforma debba riempire.

### PNG o JPG per un avatar rotondo?

| | PNG (quello che produce questo strumento) | JPG |
|---|---|---|
| Angoli trasparenti | Mantenuti | Impossibile: gli angoli vengono riempiti con un colore pieno |
| Peso del file per una foto | Grande | Parecchie volte più piccolo |
| Ideale per | Firme, slide, pagine web su sfondi colorati | Piattaforme che comunque applicano la maschera a cerchio |

Se ti serve un JPG, per esempio per un limite di caricamento rigido, convertilo con [Da PNG a JPG](/convert-image): gli angoli diventano bianchi, il che è invisibile sulle pagine bianche ma si vede come un quadrato bianco su sfondi scuri o colorati. Su un sito scuro, preferisci il PNG.

### Ottenere un risultato nitido

Gli avatar appaiono piccoli, ma gli schermi ad alta densità li mostrano a due o tre volte la loro dimensione nominale in pixel. Parti da almeno 400–500 px di dettaglio reale attorno al viso. Dato che questo strumento non ingrandisce mai, una sorgente minuscola e sfocata resta minuscola: il risultato non può essere più nitido della parte centrale del tuo originale.

Per foto profilo quadrate dimensionate per i social, usa il [preset Foto profilo](/resize-image) (400 × 400) invece di un cerchio; per piccole icone tondeggianti, guarda [Emoji Discord](/resize-image) (128 × 128) o il [Generatore di favicon](/favicon-generator).
