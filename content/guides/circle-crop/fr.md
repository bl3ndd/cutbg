---
title: "Recadrage circulaire : PNG ronds, transparence et tailles d'avatar"
updated: 2026-11-13
---

### Ce que produit l'outil

Déposez une image et vous obtenez un **PNG rond aux coins transparents**. Aucun réglage : l'outil prend le plus grand carré au centre de l'image, y découpe un cercle au bord lissé (anticrénelé) et rend tout ce qui est hors du cercle entièrement transparent.

- **Taille :** le diamètre est égal au petit côté de votre image. Une photo de téléphone de 4032 × 3024 donne 3024 × 3024 ; une capture d'écran de 1080 × 1920 donne 1080 × 1080. Rien n'est agrandi ni réduit.
- **Format :** toujours PNG, quel que soit le fichier importé (JPG, PNG, WebP, HEIC…), car seul le PNG conserve les coins transparents.
- **Nom :** le nom d'origine suivi de `-circle`, par exemple `me-circle.png`.
- **Les très grandes images** (plus de 16,7 mégapixels environ) sont d'abord réduites, car les navigateurs ne peuvent pas dessiner de canvas plus grands. Une note vous prévient quand cela arrive.

### Quand le sujet n'est pas au milieu

Le cercle est toujours centré : un visage près du bord d'une photo de groupe sera coupé. La solution tient en deux étapes :

1. Ouvrez la photo dans [Recadrer une image](/crop-image), choisissez **1:1** et faites glisser le carré pour que le visage soit au milieu avec de l'espace autour.
2. Déposez ce carré ici. Comme il est déjà carré, le cercle touche les quatre bords de votre sélection : ce que vous avez cadré est exactement ce que vous obtenez.

Tout ce qui se trouve dans les coins du carré disparaît. Pour un portrait en buste, gardez le haut des cheveux et le menton bien à l'intérieur du cadre.

### Avez-vous vraiment besoin d'un fichier rond ?

En général non pour les profils sur les réseaux sociaux. La plupart des plateformes acceptent une image **carrée** et appliquent leur propre masque (un cercle, ou un carré aux coins arrondis dans certaines applis) à l'affichage. Y importer un PNG rond transparent n'apporte rien et peut provoquer le problème de fond décrit plus bas.

Un PNG rond est le bon choix quand c'est *vous* qui maîtrisez la mise en page et que rien ne le masquera à votre place : signatures d'e-mail, diapositives, documents, pages « notre équipe », stickers et badges.

### Exigences officielles pour les avatars (vérifiées en novembre 2026)

D'après les pages d'aide de chaque plateforme. Quand une plateforme ne publie aucune taille en pixels, nous n'en inventons pas.

| Plateforme | Exigence de taille | Limite de fichier | Formats |
|---|---|---|---|
| LinkedIn (photo de profil) | de 400 × 400 à 7680 × 4320 px | 8 Mo | PNG, JPG (pas de GIF) |
| LinkedIn (logo de Page entreprise) | 400 × 400 recommandé, 268 × 268 minimum | 3 Mo | PNG, JPEG |
| X (Twitter) | 400 × 400 recommandé | 2 Mo | JPEG, GIF, PNG |
| YouTube | affiché en 98 × 98 px | 15 Mo | JPG, GIF, BMP, PNG (pas de GIF animé) |
| Page Facebook | importer en 320 × 320 ; affiché en 176 × 176 (ordinateur), 196 × 196 (téléphone) | — | — |
| Slack | 512 × 512 minimum, 1024 × 1024 maximum | — | — |
| GitHub | environ 500 × 500 recommandé, moins de 3000 × 3000 | 1 Mo | PNG, JPG, GIF |

Deux points pratiques ressortent de ce tableau. Slack demande au moins 512 × 512 : un avatar rond découpé dans une image de 400 px y est donc trop petit. Et la limite de 1 Mo de GitHub est facile à dépasser avec un PNG rond en pleine taille : un cercle en pleine résolution tiré d'une photo de téléphone et enregistré en PNG dépassera presque à coup sûr 1 Mo, réduisez-le donc d'abord avec [Redimensionner une image](/resize-image).

### Pourquoi un avatar transparent affiche un fond blanc ou noir

Vous avez créé un PNG rond parfait, vous l'avez importé, et voilà qu'un carré blanc ou noir apparaît derrière le cercle. Les causes habituelles :

- **La plateforme l'a converti en JPEG.** Les services réenregistrent souvent les avatars importés pour gagner de la place, et le JPEG ne sait pas stocker la transparence. Les coins transparents doivent être remplis avec *quelque chose*, et le résultat dépend du logiciel : certains remplissent en blanc, d'autres en noir. Nous avons testé l'encodeur JPEG d'un navigateur : les coins transparents sont sortis en noir (`#040000`).
- **La plateforme affiche son propre fond.** Si le cadre de l'avatar est un carré aux coins arrondis ou si l'appli dessine votre photo sur une tuile colorée, les coins transparents laissent passer cette couleur.
- **La visionneuse, pas le fichier.** Certaines galeries, aperçus de messagerie et gestionnaires de fichiers affichent les zones transparentes sur du noir, du gris ou du blanc. Le fichier reste transparent ; placez-le sur une page ou ouvrez-le dans le navigateur pour vérifier.

La solution est la même dans tous les cas : donnez aux coins une vraie couleur. Passez la photo dans [Supprimer le fond d'une image](/remove-background), choisissez-y une couleur de fond unie, puis importez directement ce carré ou recadrez-le en cercle ensuite. La plateforme n'a alors plus rien à remplir.

### PNG ou JPG pour un avatar rond ?

| | PNG (ce que produit cet outil) | JPG |
|---|---|---|
| Coins transparents | Conservés | Impossible : coins remplis d'une couleur unie |
| Poids pour une photo | Élevé | Plusieurs fois plus léger |
| Idéal pour | Signatures, diapositives, pages web sur fond coloré | Plateformes qui masquent en cercle de toute façon |

Si vous avez besoin d'un JPG, pour une limite d'envoi stricte par exemple, convertissez avec [Convertir PNG en JPG](/convert-image) : les coins deviennent blancs, ce qui est invisible sur une page blanche mais apparaît comme un carré blanc sur un fond sombre ou coloré. Sur un site sombre, préférez le PNG.

### Obtenir un résultat net

Les avatars s'affichent en petit, mais les écrans haute densité les montrent à deux ou trois fois leur taille nominale en pixels. Partez d'au moins 400 à 500 px de vrais détails autour du visage. Comme cet outil n'agrandit jamais, une source minuscule et floue reste minuscule : le résultat ne peut pas être plus net que le centre de votre original.

Pour des photos de profil carrées dimensionnées pour les réseaux sociaux, utilisez le [préréglage Photo de profil](/resize-image) (400 × 400) plutôt qu'un cercle ; pour de petites icônes plutôt rondes, voyez [Emoji Discord](/resize-image) (128 × 128) ou le [Générateur de favicon](/favicon-generator).
