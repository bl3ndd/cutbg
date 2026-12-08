---
title: Recadrer une image — formats, tailles et pièges
updated: 2026-10-07
---

### Recadrer ou redimensionner ?

On confond les deux en permanence. **Recadrer**, c'est couper une partie de l'image : on garde un rectangle des pixels d'origine et on jette le reste. **Redimensionner**, c'est garder toute l'image mais changer son nombre de pixels. Si un formulaire exige « 1080 × 1080 », il faut en général les deux : recadrer à la bonne forme (1:1), puis redimensionner au nombre exact de pixels.

Cet outil s'occupe de la première étape, sans rééchantillonnage : les pixels à l'intérieur du cadre sont copiés un pour un, la zone recadrée reste donc exactement aussi nette que dans l'original.

### Comment recadrer ici

1. Déposez une photo JPG, PNG, WebP ou HEIC d'iPhone.
2. Choisissez un format : **Libre**, **1:1**, **4:3**, **3:2** ou **16:9**.
3. Faites glisser l'intérieur du cadre pour le déplacer ; tirez la poignée ronde en bas à droite pour l'agrandir ou le réduire. Avec un format choisi, le cadre garde ses proportions.
4. Surveillez l'indication sous l'image : elle donne la sélection en pixels réels de l'original, par exemple `2400×1800 px`.
5. Cliquez sur **Recadrer**, vérifiez l'aperçu et téléchargez. Le fichier prend le suffixe `-cropped`.

Le cadre ne peut pas faire moins de 5 % de la largeur de l'image : un minuscule recadrage d'une immense photo serait de toute façon flou à taille normale.

### Quel format pour quel usage

| Format | Usage courant |
|---|---|
| 1:1 | Avatars, photos de profil, publications carrées, vignettes produit |
| 4:3 | La plupart des photos de smartphone sont déjà en 4:3 ; vieux vidéoprojecteurs |
| 3:2 | Tirages 10×15 cm, photos de reflex |
| 16:9 | Miniatures vidéo, diapositives panoramiques, fonds d'écran, bannières de site |
| Libre | Supprimer une bordure, isoler une fenêtre sur une capture, documents |

Les préréglages sont en paysage (plus larges que hauts). Pour un format portrait comme 4:5 ou 9:16, utilisez **Libre** et réglez le cadre grâce à l'indication en pixels — pour du 4:5, la hauteur doit faire 1,25 fois la largeur. Si la taille exacte en pixels compte, les préréglages de redimensionnement recadrent pour vous : [Instagram portrait](/resize-image) (1080 × 1350) et [Story Instagram](/resize-image-instagram-story) (1080 × 1920) remplissent le cadre depuis le centre.

### Format et qualité

- **Le JPG reste JPG**, réenregistré à 92 % de qualité. Un seul enregistrement à ce niveau ne se voit pas ; évitez de recadrer dix fois de suite le même JPG.
- **Le PNG reste PNG**, sans perte, et les zones transparentes restent transparentes.
- **Le WebP reste WebP** dans les navigateurs qui savent l'écrire ; Safari enregistre en PNG (s'il y a de la transparence) ou en JPG.
- **Le HEIC** est décodé dans le navigateur et enregistré en JPG.

Comme l'image est redessinée sur un canevas, le fichier recadré ne contient plus de données EXIF ni de position GPS. Les très grandes images (au-delà de 16,7 mégapixels environ) sont réduites à l'ouverture, car les navigateurs ne savent pas dessiner de canevas plus grands ; un message s'affiche dans ce cas.

### Conseils pour un meilleur cadrage

- **Règle des tiers.** Placez les yeux, l'horizon ou l'objet principal à un tiers d'un bord plutôt qu'en plein centre — le rendu est souvent plus naturel.
- **Laissez de la marge pour les avatars.** Beaucoup de sites affichent les photos de profil en cercle, ce qui coupe les coins. Gardez le visage au milieu avec de l'espace autour.
- **Recadrez avant de compresser.** Moins de pixels, c'est un fichier plus léger : recadrer d'abord aide à atteindre des cibles comme [50 Ko](/compress-image) sans artefacts visibles.
- **Redressez d'abord.** Si la photo est de travers, corrigez-la avec [Faire pivoter une image](/rotate-image) avant de recadrer.

### Outils associés

- [Redimensionner une image](/resize-image) — fixer une largeur et une hauteur exactes après le recadrage.
- [Recadrage circulaire](/circle-crop) — avatar rond aux coins transparents ; recadrez d'abord ici en 1:1 pour choisir ce qui tombe dans le cercle.
- [Supprimer l'arrière-plan](/remove-background) — détourer le sujet plutôt que recadrer autour.
- [Flouter et pixeliser une image](/pixelate-image) — masquer un détail impossible à exclure du cadre.
- [Grille Instagram](/instagram-grid) — découper une photo large en carreaux pour votre profil.
