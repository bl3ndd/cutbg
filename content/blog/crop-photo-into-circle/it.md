---
title: 'Come ritagliare una foto in cerchio (Gratuito, senza upload)'
description: >-
  Hai bisogno di una foto profilo rotonda o di un logo? Ecco come ritagliare una
  foto in cerchio nel tuo browser, gratuitamente, senza upload e senza
  registrazione.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Le foto profilo rotonde sono ovunque — Slack, Zoom, Teams, account Google, WhatsApp, avatar di autori WordPress, la maggior parte delle pagine team dei siti web. Quindi quando qualcuno chiede come ritagliare una foto in cerchio, la risposta onesta di solito li sorprende: **non hai quasi mai bisogno di un file circolare.** Hai bisogno di un quadrato perfetto con il soggetto centrato, e l'app disegna il cerchio per te.

Ecco come ottenere quel quadrato corretto, e cosa fare nel raro caso in cui hai davvero bisogno di un'immagine rotonda con angoli trasparenti.

## Perché un ritaglio quadrato è la risposta nel 90% dei casi

Le app che visualizzano avatar circolari non archiviano immagini rotonde. Archiviano il tuo caricamento quadrato (o rettangolare) e applicano una maschera circolare CSS sopra. Un cerchio inscritto in un quadrato tocca il centro di ogni bordo, quindi l'area visibile è il quadrato meno i quattro angoli — circa il 21% dell'immagine viene nascosto.

Questa è la parte che le persone sbagliano. Se carichi una foto dove la tua testa riempie il frame da bordo a bordo, la maschera circolare taglierà la parte superiore dei tuoi capelli e entrambi gli orecchi. Ritaglia per il cerchio, non per il quadrato.

## Passo dopo passo: un ritaglio quadrato centrato

1. Apri lo [strumento di ritaglio](/crop-image) nel tuo browser. Niente viene caricato — l'immagine viene elaborata sul tuo dispositivo, quindi una foto del tuo volto non lascia mai il tuo laptop.
2. Trascinare una selezione **quadrata 1:1**. Blocca le proporzioni se lo strumento lo permette, in modo da non finire 4 pixel fuori e ottenere un avatar appiattito.
3. Posiziona la selezione in modo che il contenuto importante stia nel terzo centrale. Per uno scatto di testa: occhi all'incirca a un terzo verso il basso, e uno spazio di sfondo visibile sopra la testa e su entrambi i lati.
4. Esporta, quindi controlla il risultato immaginando un cerchio disegnato dentro di esso. Qualsiasi cosa che tocca un angolo andrà a scomparire.
5. Se il file è più grande di quello di cui hai bisogno, eseguilo attraverso [ridimensiona](/resize-image) — 400×400 o 512×512 è più che sufficiente per quasi qualsiasi slot di avatar — e quindi [comprimi](/compress-image) se c'è un limite di dimensione del caricamento.

Un rapido test di controllo: tieni il pollice su ogni angolo dell'immagine esportata. Se niente di importante è sotto il tuo pollice, il ritaglio circolare avrà un buon aspetto.

### Logo e foto di prodotto

I logo sono il caso più complicato, perché un wordmark è largo e un cerchio non lo è. Non ridimensionare l'intero logo finché non si adatta al cerchio — sembrerà minuscolo. Ritaglia invece la parte dell'icona o del monogramma, centrata, con spazio di respiro. Se il logo si trova su uno sfondo che non desideri, [rimuovi lo sfondo](/remove-background) prima e salva come PNG in modo che l'area trasparente si fonda nel colore utilizzato dalla piattaforma.

## Quando hai davvero bisogno di un'immagine rotonda

Ci sono alcuni casi in cui un quadrato non è sufficiente: posizionare uno scatto di testa rotondo su una diapositiva colorata, un volantino stampato o una firma e-mail dove non esiste alcuna maschera CSS. Opzioni, dalla più facile:

- **PowerPoint / Google Slides / Canva:** inserisci la tua immagine quadrata, quindi utilizza il ritaglio della forma ("Ritaglia a forma → Ovale"). Poiché la tua immagine è già quadrata, l'ovale diventa un cerchio perfetto.
- **Pagine web:** mantieni il file quadrato e aggiungi `border-radius: 50%` in CSS. Una riga, nessuna modifica di immagine, e il file rimane più piccolo.
- **Word o firma e-mail:** inserisci l'immagine, quindi Formato immagine → Ritaglia a forma → Ovale.

In ognuno di questi casi, partire da un ritaglio quadrato opportunamente centrato è quello che fa sembrare il risultato intenzionale invece di accidentalmente decapitato.

## Salva come PNG se c'è trasparenza

Se la tua immagine rotonda avrà angoli trasparenti, deve essere un PNG — JPG non ha canale alfa e riempirà gli angoli di bianco. Se hai bisogno di cambiare formato, il [convertitore di immagini](/convert-image) gestisce PNG, JPG e WebP nel browser.

Una nota finale sulla privacy: le foto profilo sono personali, e la maggior parte dei siti "gratuiti di ritaglio di cerchio" caricano il tuo file su un server per elaborarlo. Ogni strumento cutbg viene eseguito interamente nel tuo browser — niente upload, nessun account, nessuna copia del tuo volto che giace nel bucket di archiviazione di qualcuno. Chiudi la scheda e se ne andrà.
