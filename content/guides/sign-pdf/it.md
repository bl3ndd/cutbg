---
title: Come firmare un PDF, e cos'è davvero una firma disegnata
updated: 2026-11-13
---

### Come funziona la firma qui

1. **Trascina il PDF.** Lo strumento conta le pagine e preseleziona l'**ultima pagina**, dove di solito si trovano gli spazi per la firma.
2. **Disegna la tua firma** nel riquadro bianco con mouse, trackpad, dito o pennino. **Cancella** la elimina, così puoi riprovare.
3. **Scegli la pagina**, poi **dove metterla**: in basso a destra (predefinito), in basso a sinistra, in alto a destra o in alto a sinistra.
4. **Imposta la dimensione** con il cursore.
5. Fai clic su **Inserisci la firma** e scarica `signed.pdf`.

La firma viene disegnata con inchiostro scuro su **sfondo trasparente**, quindi si appoggia sopra righe, timbri o un nome stampato senza un riquadro bianco attorno.

### Il posizionamento in numeri precisi

- **Solo negli angoli**, a 24 punti (circa 8,5 mm, ⅓ di pollice) dai bordi. Non puoi trascinare la firma su una riga specifica. Se lo spazio per la firma è a metà pagina, questo strumento non ci arriverà.
- **La dimensione** va dal 12% al 50% della larghezza della pagina, 28% di default. Su una pagina US Letter il 28% corrisponde a circa 2,4 pollici di larghezza, su un A4 a circa 5,9 cm.
- **L'altezza è un terzo della larghezza**, perché viene inserito l'intero riquadro di disegno, spazio vuoto compreso. Se firmi in piccolo in un angolo del riquadro, la firma esce piccola e decentrata. Riempi il riquadro.
- **Le pagine ruotate e ritagliate vengono gestite.** Il posizionamento segue la pagina come la vedi in un lettore PDF, quindi su una scansione orizzontale o ruotata la firma finisce comunque dritta nell'angolo che hai scelto.

### Firmare più pagine o far firmare più persone

Ogni passaggio inserisce una firma su una pagina. Per siglare ogni pagina o aggiungere un secondo firmatario, firma una volta, ricarica `signed.pdf` e ripeti. Ogni passaggio aggiunge una firma sopra quelle precedenti.

Non ci sono firma digitata, campo data o casella di testo. Se ti serve la data accanto al nome, l'unica soluzione onesta è scriverla nel riquadro di disegno insieme alla firma.

### Cosa è, e cosa non è, legalmente una firma disegnata

Questa è una spiegazione semplice, non una consulenza legale.

**Cosa è: una firma elettronica nel senso giuridico comune.** Negli Stati Uniti, l'ESIGN Act stabilisce che a una firma o a un contratto "non possono essere negati gli effetti giuridici … solo perché in forma elettronica" nelle transazioni del commercio interstatale o estero. Definisce la firma elettronica in modo ampio: un suono, un simbolo o un processo associato a un documento e "eseguito o adottato da una persona con l'intenzione di firmare". L'immagine disegnata della tua firma inserita in un PDF rientra in questa definizione. Nell'UE, il regolamento eIDAS (articolo 25) dice che una firma elettronica non può essere rifiutata come prova solo perché è elettronica, o perché non è del livello più alto, quello "qualificato".

**Cosa non è:**

- **Non è una firma digitale.** Nessun certificato, nessun sigillo antimanomissione, nessuna traccia di chi ha firmato e quando. Chiunque abbia un editor PDF potrebbe modificare il documento in seguito, o copiare l'immagine della firma, e nel file non resterebbe alcun segno.
- **Nell'UE non equivale automaticamente all'inchiostro su carta.** Solo una firma elettronica *qualificata*, creata con un dispositivo o un fornitore certificato, ha per legge questo valore. Una firma semplice come questa è ammissibile, ma è il giudice a decidere quanto peso abbia.
- **Non è accettata per tutto.** Lo stesso ESIGN esclude, tra gli altri, testamenti e trust testamentari, adozioni, divorzi e altre questioni di diritto di famiglia, atti giudiziari e alcuni avvisi come pignoramento, sfratto o interruzione delle utenze. Anche banche, enti pubblici e notai spesso hanno regole proprie.

In pratica, una firma disegnata va bene per quello che la maggior parte delle persone firma: contratti d'affitto, NDA, contratti da freelance, moduli scolastici e delle risorse umane, conferme di consegna. Quando l'altra parte chiede una "firma digitale", una "firma qualificata" o la firma tramite una piattaforma specifica, usa quello che ti chiede.

### PDF già firmati

Lo strumento ricostruisce il file quando lo salva. Se il PDF ha già una firma **basata su certificato** (quella che in Acrobat mostra la barra "firmato e tutte le firme sono valide"), aggiungere una firma disegnata di solito farà risultare quella firma non valida o modificata. Chiedi al mittente come vuole che controfirmi. I PDF protetti da password vengono rifiutati subito, con una nota su come crearne una copia sbloccata.

### Usare invece la tua vera firma a penna

Alcuni preferiscono usare la firma che fanno su carta piuttosto che una disegnata col mouse. Puoi trasformarne una foto in un'immagine pulita:

1. Firma su un foglio bianco con una penna scura e fotografalo con una luce uniforme, da vicino, senza l'ombra del telefono.
2. Passa la foto in [Rimuovi sfondo dall'immagine](/remove-background). Ottieni un PNG senza la carta (salvato con il suffisso `-nobg`). Ingrandisci e controlla i tratti sottili e le estremità delle lettere prima di affidartici. La rimozione dello sfondo è pensata per le foto, e le linee sottili di una penna sono il caso più difficile.
3. Rifinisci i bordi con [Ritaglia immagine](/crop-image).

Lo strumento Firma PDF di questo sito **per ora non accetta un'immagine della firma caricata**, solo una disegnata. Il PNG trasparente funziona comunque ovunque tu possa inserire un'immagine: Word, Google Docs, firme email o app PDF che accettano l'immagine di una firma. Su Mac, Anteprima può anche acquisire direttamente una firma a penna: apri la barra degli strumenti di annotazione, fai clic su **Firma**, scegli **Fotocamera** e mostra il foglio firmato alla fotocamera.

### Strumenti correlati

- Numera le pagine di un contratto prima di firmarlo: [Aggiungi numeri di pagina al PDF](/add-page-numbers)
- Togli le pagine che non devono partire insieme al documento: [Elimina pagine dal PDF](/delete-pdf-pages)
- Unisci le pagine firmate agli allegati: [Unisci PDF](/merge-pdf)
