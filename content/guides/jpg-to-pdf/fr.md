---
title: Réunir scans, reçus et photos de documents dans un seul PDF
updated: 2026-11-13
---

### À quoi sert cet outil

Le cas classique : vous avez photographié ou scanné quelques pages, comme un formulaire signé, des reçus pour une note de frais ou les pages d'une pièce d'identité ou d'un certificat, et on vous demande **un seul PDF**. Choisissez les fichiers JPG ou PNG : chacun devient une page d'un PDF unique, qui se télécharge sous le nom `images.pdf`.

### Étapes

1. Cliquez sur **Choisir des images** et sélectionnez toutes les pages d'un coup (Ctrl/Cmd-clic ou Maj-clic), ou faites-les glisser dans la zone.
2. Vérifiez la ligne sous le bouton : elle indique combien d'images ont été choisies, une page par image.
3. Choisissez un format de page (voir plus bas). Le PDF est recréé chaque fois que vous le changez.
4. Téléchargez, puis ouvrez le PDF et parcourez-le avant de l'envoyer.

### Obtenir le bon ordre des pages

Les pages apparaissent **dans l'ordre où le navigateur transmet les fichiers**. Il n'y a pas d'écran pour les réordonner par glisser-déposer, préparez donc l'ordre avant de choisir les fichiers :

- **Nommez les fichiers avec des zéros devant**, comme `01.jpg`, `02.jpg` … `10.jpg`. Sans les zéros, `10.jpg` peut se retrouver avant `2.jpg`.
- **Sélectionnez-les dans un dossier trié par nom**, puis sélectionnez-les tous en même temps.
- **Vérifiez le résultat.** Si une page n'est pas à sa place, il est généralement plus rapide de corriger le nom et de choisir à nouveau les fichiers que de modifier le PDF après coup.
- **Une page oubliée ?** Choisissez à nouveau l'ensemble complet. Une nouvelle sélection remplace l'ancienne, elle ne s'y ajoute pas.

Pour joindre ce PDF à un autre PDF (par exemple une lettre de motivation suivie de pièces jointes scannées), créez d'abord celui-ci, puis réunissez les deux avec [Fusionner des PDF](/merge-pdf).

### Format de page : A4, Letter ou « Comme l'image »

| Option | Page | Placement de l'image |
|---|---|---|
| **A4** (par défaut) | 210 × 297 mm | Ajustée à l'intérieur de marges de 0,5″ (12,7 mm), centrée, proportions conservées |
| **US Letter** | 8,5 × 11 pouces | Pareil, sur du papier Letter |
| **Comme l'image** | Exactement la forme de l'image | Remplit la page bord à bord, sans marges |

En A4 et Letter, la page passe **en paysage d'elle-même** quand l'image est plus large que haute : un reçu photographié de côté ou la photo d'un large tableau ne sont donc pas rapetissés sur une page en hauteur.

Utilisez **A4/Letter** quand le PDF risque d'être imprimé ou que le destinataire attend des pages normales. Toutes les pages ont la même taille, quelle que soit l'allure des photos. Utilisez **Comme l'image** pour des scans proprement recadrés quand vous ne voulez pas de bordures blanches. La page est dimensionnée comme si l'image était affichée à 96 DPI : un scan de 1240 × 1754 px devient une page de 12,9 × 18,3 pouces. Pas de souci à l'écran, et l'option « ajuster à la page » s'en charge à l'impression.

### Qualité et taille du fichier

Les JPG sont **insérés tels quels dans le PDF**, octet pour octet, sans recompression. Deux conséquences :

- **Les pages sont exactement aussi nettes que vos photos.** Pas de flou supplémentaire ni d'artefacts JPEG.
- **Le PDF pèse à peu près le poids de toutes vos images réunies.** Dix photos de téléphone de 3 Mo donnent un PDF d'environ 30 Mo. C'est trop lourd pour beaucoup de formulaires de dépôt, et cela dépasse la limite de 25 Mo des pièces jointes de Gmail personnel.

Pour obtenir un PDF plus léger, réduisez d'abord les photos avec [Compresser une image](/compress-image) (une photo de document à 1600 px sur le grand côté reste généralement lisible), ou créez le PDF puis passez-le dans [Compresser un PDF](/compress-pdf), qui refait le rendu de chaque page à une résolution plus basse.

Les fichiers PNG sont réempaquetés sans perte : ils peuvent donc être plus lourds ou plus légers que le PNG d'origine, mais ils ne perdent jamais en qualité.

### Photos prises de travers

Les téléphones enregistrent souvent une photo couchée dans le fichier, avec un indicateur qui dit aux visionneuses de la faire pivoter. L'outil lit cet indicateur (orientation EXIF) sur les JPG et tourne la page en conséquence, toujours sans réencodage. Si une page sort quand même de travers, c'est que la photo elle-même a été prise de travers. Faites pivoter l'image avec [Pivoter et retourner une image](/rotate-image) et recréez le PDF, ou faites pivoter le fichier final avec [Faire pivoter un PDF](/rotate-pdf).

### Conseils pour les documents photographiés

- **Recadrez au bord de la feuille.** Une table, une main ou une ombre autour de la page font perdre de la place et donnent un rendu peu soigné à l'impression. [Recadrer une image](/crop-image) prend quelques secondes par page.
- **Photographiez bien à la verticale** sous une lumière uniforme. L'outil ne redresse pas les pages et ne corrige pas la perspective.
- **Le texte ne sera pas recherchable.** L'outil crée un PDF composé uniquement d'images, sans OCR. Si le destinataire doit en copier du texte, il faut un autre outil.

### Pas seulement du JPG ?

Le sélecteur de fichiers affiche les JPG et PNG. Pour du WebP, du GIF, des photos HEIC d'iPhone ou un mélange de formats dans un même PDF, utilisez [Image en PDF](/image-to-pdf). Il repose sur le même moteur mais accepte toute image que votre navigateur sait ouvrir.
