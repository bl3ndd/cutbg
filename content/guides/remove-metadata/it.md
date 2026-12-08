---
title: Metadati delle foto — cosa c'è di nascosto e come eliminarlo
updated: 2026-11-13
---

### Cosa contiene una vera foto del telefono

Ecco un vero JPG scattato con un iPhone 13 Pro in una strada, letto con ExifTool:

- **14 tag GPS**: latitudine e longitudine, più altitudine (27,8 m), la direzione della bussola verso cui puntava la fotocamera e la stima di precisione del telefono stesso (8,4 m). Basta per trovare l'edificio e il lato della strada.
- **Fotocamera e ora**: modello, obiettivo ("back triple camera 5.7mm f/1.5"), versione di iOS e ora dello scatto con il fuso orario.
- **25 tag maker note di Apple**: campi privati documentati solo da Apple.
- **Una miniatura da 160 × 120**: una minuscola copia dell'immagine salvata dentro il blocco EXIF.
- **Una gain map HDR da 2016 × 1512**: una seconda immagine che l'iPhone usa per schiarire le alte luci sugli schermi HDR.
- **Un profilo colore Display P3.**

Altri file possono contenere anche **IPTC/XMP** (autore, copyright, didascalie, cronologia delle modifiche di Lightroom o Photoshop) e **blocchi di testo PNG** (nome del software, commenti, a volte i prompt dei generatori di immagini AI).

### La trappola della miniatura

La miniatura incorporata è un piccolo JPG a parte. Alcuni editor ritagliano o sfocano l'immagine principale e lasciano intatta la vecchia miniatura. Sia nel bug tracker di GIMP sia nel forum di XnView ci sono segnalazioni proprio di questo, ed è perfino catalogato come classe di vulnerabilità: un JPEG modificato la cui miniatura mostra ancora quello che era stato tagliato. Chiunque può estrarla con un solo comando:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Questo strumento non prova a correggere o ricostruire la miniatura. La elimina, insieme a tutto il resto.

### Come funziona la pulizia

1. Trascina una foto. Lo strumento legge ogni blocco di metadati ed elenca cosa ha trovato: coordinate GPS, fotocamera, obiettivo, data di scatto, software, esposizione, orientamento e autore/copyright, ciascuno segnato come rimosso.
2. Ridisegna i pixel su un canvas vuoto e salva un nuovo file. Un canvas contiene solo pixel, quindi EXIF, GPS, maker note, miniatura, XMP e IPTC non possono passare.
3. Il nuovo file viene analizzato di nuovo. Se non è rimasto nulla, una riga verde conferma che il download contiene **0** tag di metadati leggibili. È un controllo sul file effettivamente prodotto.
4. Scarica il file. Viene salvato con il suffisso `-clean`.

La pulizia avviene sul tuo dispositivo. Per verificarlo, carica la pagina, attiva la modalità aereo e trascina una foto.

### Cosa cambia oltre ai metadati

| Carichi | Ottieni | Nota |
|---|---|---|
| JPG | JPG | Risalvato con qualità 95% |
| PNG | PNG | Senza perdita, trasparenza mantenuta |
| WebP | WebP | PNG o JPG nei browser che non sanno scrivere WebP (Safari) |
| HEIC (iPhone) | JPG | I tag vengono letti prima dall'HEIC originale, poi l'immagine viene decodificata sul tuo dispositivo |
| GIF | PNG | Solo il primo fotogramma |

Alcuni effetti collaterali da conoscere:

- **Il file può diventare più pesante.** Quel JPG da 3,76 MB dell'iPhone è uscito da 4,05 MB. Gli iPhone salvano con una qualità inferiore al 95%, e una ricodifica non riporta il file alla dimensione di prima. Se ti serve più leggero, comprimi la copia pulita dopo.
- **L'HDR sparisce.** La gain map viene eliminata, quindi sugli schermi HDR la foto appare come una normale immagine standard (SDR).
- **I colori vengono convertiti in sRGB.** In Chrome il risultato ha un profilo sRGB generico, non Display P3. La maggior parte delle foto sembra identica. Rossi e verdi molto saturi possono apparire un po' più spenti.
- **L'orientamento viene applicato all'immagine.** La foto viene salvata come viene mostrata, quindi non le serve un tag di orientamento.
- **Le immagini grandi vengono ridotte.** Tutto ciò che supera circa 16,7 megapixel viene prima ridotto, perché i browser (soprattutto Safari su iPhone) non riescono a disegnare canvas più grandi. Lo strumento ti avvisa quando succede.

### Posso togliere solo il GPS?

Qui no. È tutto o niente: se ne vanno tutti i tag, compresi copyright e dati della fotocamera. Se vuoi tenere il resto:

- **iPhone, al momento della condivisione**: in Foto seleziona le foto, tocca Condividi, poi **Opzioni**, e disattiva **Posizione**. Sopra il pulsante Opzioni compare "Posizione non inclusa". Apple fa notare che altri metadati, come data e dispositivo, possono comunque essere inviati.
- **iPhone, in modo permanente**: apri la foto, tocca il pulsante **(i)**, poi **Modifica info → Modifica posizione → Nessuna posizione**.
- **Foto su Mac**: seleziona le foto, poi **Immagine → Posizione → Nascondi posizione**.
- **Anteprima su Mac**: **Strumenti → Mostra Inspector**, poi la scheda **(i)**, poi **GPS**, poi **Rimuovi informazioni sulla posizione**, e salva. Questo cancella solo il GPS. La scheda EXIF resta com'è.
- **Windows**: fai clic destro sul file, scegli **Proprietà → Dettagli → Rimuovi proprietà e informazioni personali**. Puoi spuntare singoli campi, oppure creare una copia "con tutte le proprietà possibili rimosse". Funziona con i JPG, ma non tutti i formati lo supportano, quindi controlla il risultato.
- **ExifTool** (qualsiasi sistema operativo): `exiftool -gps:all= photo.jpg` rimuove solo il blocco GPS.

Passa il risultato nel [Visualizzatore EXIF](/exif-viewer) per verificare che il GPS sia davvero sparito.

### Le app lo tolgono per te?

Solo in parte. Verificato a novembre 2026, usando fonti con una data:

| Canale | Cosa arriva | Fonte |
|---|---|---|
| Foglio di condivisione dell'iPhone (Messaggi, Mail, AirDrop) | La posizione è inclusa, a meno che tu non la disattivi in Opzioni | Guida Apple alla sicurezza personale, settembre 2026 |
| WhatsApp, invio normale di una foto | Blocco EXIF rimosso. L'immagine viene ricompressa | Tesi di informatica forense, Univ. of Colorado Denver, 2020 |
| WhatsApp "Documento" | Il file scelto viene inviato come file, senza ricompressione. Considera che tutti i metadati partano con lui | — |
| Caricamento su Facebook | Rimossa la maggior parte dei dati EXIF e tutti gli XMP. Mantenuti alcuni campi sui diritti (autore, copyright) | Test IPTC, primavera 2019 |
| Allegato email, link a un cloud | Il file esattamente come l'hai allegato | — |

Per Telegram ("invia come file" o come foto), Discord e Instagram non abbiamo trovato un test datato e riproducibile, quindi non tiriamo a indovinare. Le app cambiano comportamento da una versione all'altra, e qualsiasi cosa inviata come *file* o *documento* parte come originale. Pulisci prima la foto e non devi saperlo.

### Cosa non può fare la rimozione dei metadati

Non cambia ciò che è **visibile** nell'immagine. Un cartello stradale, un numero civico, una targa, un riflesso o una lettera sul tavolo possono rivelare quanto il GPS. Copri quelle zone con [Sfoca e pixela immagine](/pixelate-image) prima di condividere.

Non può nemmeno annullare nulla. Se l'originale è già pubblicato da qualche parte che conserva i metadati, l'unico rimedio è cancellarlo lì.

### Altri strumenti che li eliminano

Anche [Ridimensiona immagine](/resize-image), [Ritaglia immagine](/crop-image) e [Convertitore da HEIC a JPG](/heic-to-jpg) producono file senza metadati, perché ridisegnano l'immagine allo stesso modo. Anche [Comprimi immagine a 100 KB](/compress-image-to-100kb) li elimina, persino quando la foto è già sotto il limite.

Per evitare che le nuove foto vengano geolocalizzate: su iPhone vai in **Impostazioni → Privacy e sicurezza → Localizzazione → Fotocamera → Mai**. Su Android disattiva il tag di posizione nelle impostazioni dell'app Fotocamera (il nome cambia a seconda del produttore).
