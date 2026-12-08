---
title: "Prendere un colore da un'immagine: HEX, RGB e perché i valori cambiano"
updated: 2026-11-13
---

### Cosa fa esattamente il selettore

Trascina una foto, uno screenshot o un logo e fai clic sull'immagine. Lo strumento legge **un solo pixel**, quello sotto il clic, e lo mostra in HEX (`#1e88e5`) e in RGB (`rgb(30, 136, 229)`). **Copia** mette il codice HEX negli appunti. Appena l'immagine si carica viene letto il pixel centrale, così vedi subito un valore.

Ogni nuovo colore finisce in una fila di massimo otto campioni recenti. Facendo clic su un campione tornano il suo HEX e il suo RGB, così puoi campionare un pulsante, il suo bordo e lo sfondo della pagina, e poi tornare a quello che ti serve.

Cosa non fa, così non perdi tempo a cercarlo:

- **Nessuna media.** È sempre un singolo pixel, non una media 3×3 o 5×5.
- **Niente HSL, CMYK o Pantone**: solo HEX e RGB.
- **Niente campionamento fuori dall'immagine.** Vede solo il file che hai trascinato, non il resto dello schermo.

Più sotto trovi come aggirare ciascun limite. Un altro dettaglio: le immagini oltre i 16,7 megapixel circa (per esempio una foto da 48 MP del telefono) vengono ridotte al caricamento, e una nota te lo dice. Su quelle, ogni pixel su cui fai clic è già un mix di alcuni pixel originali.

### Singolo pixel o campione mediato

Un singolo pixel è perfetto per la grafica piatta: loghi, screenshot di interfacce, illustrazioni. Nelle foto può trarre in inganno, perché i pixel vicini differiscono per il rumore del sensore, la texture e la compressione JPEG. Due clic a pochi pixel di distanza su una parete uniforme spesso restituiscono codici HEX che differiscono di diverse unità in ogni canale.

Se ti serve il colore tipico di una zona e non quello di un pixel:

1. Fai clic in tre o quattro punti della zona e confronta i campioni; scegli quello che sta a metà dell'intervallo.
2. Oppure riduci prima l'immagine con [Ridimensiona immagine](/resize-image): ridurre mescola i pixel vicini, quindi ogni pixel di una copia piccola è in pratica la media di un blocco dell'originale. Poi campiona dalla copia piccola.

Evita i bordi. Testi e forme hanno l'antialiasing: i pixel lungo un bordo sono un mix tra primo piano e sfondo, quindi facendo clic sul contorno di una lettera ottieni una sfumatura intermedia che nel design non esiste da nessuna parte.

### HEX, RGB e HSL

Tutti e tre descrivono lo stesso colore sRGB; sono solo scritti in modo diverso.

| Formato | Esempio | Dove si usa |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, guide di brand, impostazioni dei temi |
| RGB | `rgb(30, 136, 229)` | CSS, finestre dei colori di Office, cursori dei programmi di grafica |
| HSL | `hsl(208, 79%, 51%)` | CSS; comodo per creare varianti più chiare o più scure |

Il selettore dà HEX e RGB. Per ottenere l'HSL, incolla l'HEX nel campo colore di Figma, Photoshop o dei DevTools del browser e cambia lì il formato. Il passaggio in più vale la pena quando ti servono tinte di un colore del brand: tieni tonalità e saturazione e cambi solo la luminosità.

### Perché il colore preso può essere diverso da quello che vedi

**Profili colore.** L'immagine viene disegnata su un canvas nello spazio colore sRGB, quello predefinito del browser e quello in cui vivono i codici HEX del CSS. Se il file ha un profilo diverso, il browser converte ogni pixel in sRGB prima che lo strumento lo legga. Le foto di iPhone sono etichettate **Display P3**, e gli screenshot del Mac hanno il profilo del display su cui sono stati fatti (Display P3 sui MacBook recenti, oppure il profilo del tuo monitor esterno).

L'abbiamo verificato in Chrome: un PNG riempito con il valore `200, 60, 60` ed etichettato Display P3 viene letto come `#d92a34` (`217, 42, 52`), non come `#c83c3c`. Gli stessi valori in un file senza profilo vengono letti come `#c83c3c`. È corretto: `#d92a34` è il codice sRGB di come appare davvero quel colore P3. Ma significa che l'HEX non corrisponderà ai numeri grezzi dentro il file, né a quello che mostra un'app che gestisce il P3, come Photoshop quando lavora in P3.

**I colori fuori dall'sRGB vengono tagliati.** Il Display P3 contiene rossi e verdi più saturi di quanti l'sRGB possa descriverne. Nello stesso test, il rosso puro P3 e il rosso puro sRGB sono usciti entrambi come `#ff0000`, anche se su uno schermo P3 quello P3 appare visibilmente più intenso. Se un colore vivace in una foto sembra più forte del suo campione, il motivo è questo: nessun codice HEX sRGB può riprodurlo.

**Pixel trasparenti.** Un pixel completamente trasparente viene letto come `#000000`. Un pixel semitrasparente dà il proprio colore senza lo sfondo su cui si troverebbe: un blu trasparente al 50% viene letto come quel blu, non come il mix più chiaro che vedi su una pagina bianca. Campiona dalla parte visibile e piena di un logo.

### Copiare colori da un sito, un'app o un gioco

Fai uno screenshot (Windows: **Win + Maiusc + S**; Mac: **Cmd + Maiusc + 4**; iPhone: tasto laterale + volume su; la maggior parte dei telefoni Android: accensione + volume giù) e trascinalo qui.

- Night Shift, Luce notturna e True Tone colorano quello che *vedi*, quindi un campione può sembrare diverso dall'originale sullo schermo. Confronta i colori con queste funzioni disattivate.
- La modalità scura di un sito è un insieme di colori completamente diverso: fai lo screenshot del tema che ti interessa davvero.
- Nei giochi, campiona da un elemento piatto dell'interfaccia (una barra della salute, un pannello del menu), non dalla scena 3D: luci, nebbia e post-processing cambiano il colore da un fotogramma all'altro.
- Per un sito web, il valore vero sta nel CSS. Fai clic destro sull'elemento → **Ispeziona** e leggi lì `color` o `background-color`: è esatto, mentre uno screenshot ne è solo una resa.

### Prendere colori fuori dall'immagine

Chrome ed Edge su desktop (versione 95+) supportano l'**API EyeDropper**, che permette a una pagina web di prendere qualsiasi pixel dello schermo. Firefox, Safari e i browser per dispositivi mobili non la supportano, e questo strumento non la usa. Puoi usare invece:

- **DevTools di Chrome/Edge:** apri un campione di colore qualsiasi nel pannello Stili e usa l'icona del contagocce.
- **Windows:** **Color Picker** di PowerToys, scorciatoia predefinita **Win + Maiusc + C**. Copia l'HEX di default e tiene una cronologia di 20 colori.
- **Mac:** **Colorimetro digitale** (Applicazioni → Utility). Imposta il menu a comparsa su sRGB così i valori corrispondono al CSS, e copia con **Maiusc + Cmd + C**.

### Controllare il contrasto per l'accessibilità

Se stai scegliendo un colore per il testo e il suo sfondo, verifica la coppia rispetto alle WCAG prima di usarla:

| Livello | Testo normale | Testo grande (18 pt+, o 14 pt+ in grassetto) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Icone, bordi dei campi e altre parti dell'interfaccia richiedono 3:1 rispetto a ciò che hanno accanto. Le soglie non si arrotondano, quindi 4,49:1 non passa l'AA. Prendi entrambi i colori qui, incolla i due codici HEX in un verificatore di contrasto e, se il rapporto è troppo basso, scurisci il testo abbassando di qualche punto la luminosità HSL. Prendi il colore del testo dal centro del tratto di una lettera, non dal bordo, altrimenti l'antialiasing farà sembrare il contrasto più basso di quello che è.

### Strumenti correlati

- Scontorna il soggetto, poi campionalo senza lo sfondo: [Rimuovi sfondo dall'immagine](/remove-background).
- Isola un piccolo dettaglio per cliccarlo più facilmente: [Ritaglia immagine](/crop-image).
- Usa un colore preso qui come sfondo dell'Apple touch icon nel [Generatore di favicon](/favicon-generator).
