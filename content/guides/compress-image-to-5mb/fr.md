---
title: "Compresser une image à 5 Mo : quand et comment"
updated: 2026-10-07
---

### La plupart des photos de smartphone tiennent déjà

Commencez par regarder votre fichier. Une photo de smartphone ordinaire de 12 mégapixels pèse en général 2 à 5 Mo en JPG : elle est peut-être déjà sous 5 Mo. Dans ce cas, cette page vous la rend intacte au lieu de la recompresser pour rien.

La limite de 5 Mo devient gênante avec :

- **les photos d'appareil** : un JPG de 24 à 45 Mpx sorti d'un hybride ou d'un reflex pèse souvent 8 à 20 Mo
- **les modes haute résolution des smartphones** : les clichés de 48, 50 ou 200 Mpx peuvent peser 10 à 30 Mo
- **les gros PNG** : captures d'un écran 4K, exports de graphisme, affiches ou plans scannés
- **les images retouchées** enregistrées en qualité maximale depuis un logiciel photo

### Ce qui tient dans 5 Mo

5 Mo, c'est confortable. Un JPG de haute qualité (environ 85 à 90 %) contient à peu près **12 à 20 mégapixels** d'une photo courante — c'est à peu près le maximum qu'un navigateur peut traiter de toute façon. Compresser à 5 Mo revient donc en général à baisser un peu la qualité, pas à obtenir une image plus petite.

Une limite technique s'applique sur tous les appareils : les images de plus de **16,7 mégapixels** environ sont réduites pour tenir dans le canevas du navigateur avant compression. Une photo de 24 Mpx (6 000 × 4 000) ressort à environ 5 000 × 3 350 ; une photo 4:3 à environ 4 700 × 3 500. C'est encore largement suffisant pour une impression pleine page ou un écran 4K.

### Où l'on rencontre une limite de 5 Mo

C'est un plafond courant par fichier dans les formulaires d'envoi et les dépôts de portfolio ou de concours, un maximum fréquent pour les pièces jointes des messageries et communautés, et une taille pratique pour l'e-mail : beaucoup de services autorisent 20 à 25 Mo par message au total, si bien que des photos de 5 Mo permettent d'en envoyer environ quatre sans lien de téléchargement. Ce sont des tendances générales : vérifiez toujours la limite exacte indiquée par le site.

### Comment cette page compresse à 5 Mo

- La cible est de **5 000 000 octets** : 5 Mo comptés en unités décimales. Le fichier passe même sur les sites qui comptent 1 Mo comme exactement 1 000 000 octets, et avec de la marge sur ceux qui utilisent 1 048 576. Le panneau de résultat compte en unités de 1 024 octets et l'affiche donc comme **4,77 MB** environ — c'est normal.
- L'outil essaie des qualités de 92 % à 40 % et garde la plus haute qui tient. Largeur et hauteur ne sont réduites que si 40 % ne suffit pas — à 5 Mo, cela n'arrive presque jamais.
- Déposez tout un dossier de photos d'appareil : chacune est compressée séparément et vous téléchargez un ZIP.

### Les gros PNG : le seul cas délicat

Le PNG est sans perte : un réglage de qualité ne le réduit pas. Tout dépend de la transparence :

- **Sans transparence** (captures, scans, la plupart des exports) : le fichier est enregistré en JPG et passe souvent de plusieurs dizaines de Mo à quelques-uns. Pour une capture avec du petit texte, regardez le résultat : le JPG peut laisser de légers halos autour des lettres. Si c'est gênant, essayez [PNG vers WebP](/convert-image), si le site accepte le WebP.
- **Avec transparence** (logos, détourages, stickers) : il reste en PNG et seules ses dimensions sont réduites jusqu'à ce qu'il tienne. [PNG vers WebP](/convert-image) garde la transparence pour une fraction du poids.

### « Convertir ma photo en 5 Mo » : la faire grossir ?

Certains cherchent une « image de 5 Mo » parce qu'un formulaire exige un poids minimal ou un fichier haute résolution. La compression ne peut pas ajouter de données : un fichier de moins de 5 Mo reste tel quel. Si vous avez vraiment besoin d'un fichier plus lourd :

- Augmentez ses dimensions avec [Redimensionner une image](/resize-image) — plus de pixels, c'est un fichier plus lourd, mais pas davantage de détails.
- Enregistrez-le en PNG avec [JPG vers PNG](/convert-image) ; une photo en PNG pèse généralement plusieurs fois le JPG.

Si le formulaire veut vraiment de la haute résolution, utilisez la photo d'origine de l'appareil ou du téléphone, pas une copie récupérée dans une messagerie, qui a en général déjà été compressée.

### Tailles voisines

Pour des règles plus strictes, utilisez [3 Mo](/compress-image), [2 Mo](/compress-image-to-2mb) ou [1 Mo](/compress-image-to-1mb). Pour envoyer beaucoup de photos d'un coup, voyez aussi [Image vers PDF](/image-to-pdf) pour les réunir dans un seul document. Rien n'est envoyé à aucun moment : toute la compression se fait dans votre navigateur.
