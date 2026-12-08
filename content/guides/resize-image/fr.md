---
title: "Changer la taille d'une image : pixels, ratio et poids"
updated: 2026-10-07
---

### Ce que le redimensionnement change, et ce qu'il ne change pas

Redimensionner modifie le nombre de pixels d'une image. Une photo de smartphone en 4000 × 3000 compte 12 millions de pixels ; ramenée à 1600 × 1200, elle en a moins de 2 millions. Sur un écran classique, elle paraît identique, mais elle s'ouvre plus vite et pèse une fraction de l'original.

Le cadrage, lui, ne bouge pas. Pour obtenir une autre forme — un carré à partir d'une photo en paysage, par exemple —, il faut recadrer. Cet outil met à l'échelle l'image entière ; pour un format précis, utilisez les tailles prédéfinies ci-dessous ou [Recadrer une image](/crop-image).

### Trois façons de choisir la taille

- **Largeur ou hauteur avec « garder les proportions » coché.** Vous tapez une valeur, l'autre suit. C'est le réglage sûr : rien n'est déformé.
- **Échelle en pourcentage.** 50 % divise les deux côtés par deux ; le champ accepte de 1 à 400 %.
- **Les deux valeurs, proportions décochées.** L'image est étirée ou écrasée à la taille exacte saisie. À réserver aux écarts minimes : un visage écrasé de 10 % se remarque déjà.

### Pixels et poids du fichier

Le poids suit à peu près le nombre de pixels. Diviser largeur et hauteur par deux laisse un quart des pixels : une photo de 3 Mo descend généralement autour de 0,6 à 1 Mo. Ce n'est jamais exact, car le niveau de détail, le bruit et le format comptent autant que les dimensions.

Si un formulaire impose une limite en Ko plutôt qu'en pixels, redimensionner revient à tâtonner. Passez par [Compresser une image](/compress-image) ou une cible fixe comme [compresser à 200 Ko](/compress-image), qui ajustent la qualité jusqu'à ce que le fichier passe.

### Quelle taille choisir

| Usage | Grand côté, en général |
|---|---|
| Pièce jointe d'e-mail, messagerie | 1280–1600 px |
| Article de blog, page web | 1200–2000 px |
| Diapositive ou fond d'écran plein écran | 1920 px ([Full HD](/resize-image-1920x1080)) ou 3840 px ([4K](/resize-image-4k)) |
| Photo de profil | 400–1024 px |
| Impression A4 à 300 DPI | 3508 px ([A4](/resize-image)) |

Pour les réseaux sociaux, les formats exacts sont plus simples : [publication Instagram](/resize-image-instagram-post), [story Instagram](/resize-image-instagram-story), [miniature YouTube](/resize-image). Contrairement à la taille libre, ils recadrent ou complètent aussi l'image pour obtenir la bonne forme.

### Agrandir une image

On peut agrandir jusqu'à 400 %, mais agrandir n'ajoute aucun détail. Le navigateur interpole entre les pixels existants et les contours s'adoucissent. Jusqu'à environ 1,5×, le résultat reste correct à l'écran ; à partir de 2×, le texte et les textures fines deviennent flous. Si vous avez besoin d'une grande image, partez de l'original le plus grand possible, pas d'une copie récupérée dans une messagerie.

### Format et qualité du résultat

Le résultat garde le format de votre fichier : un JPG reste JPG, un PNG reste PNG avec sa transparence, un WebP reste WebP si le navigateur sait l'encoder (sinon il devient JPG, ou PNG s'il contient des zones transparentes). GIF et SVG ressortent en PNG, et un GIF animé ne garde que sa première image. JPG et WebP sont enregistrés à 92 % de qualité, sans différence visible sur une photo. Pour changer de format volontairement, utilisez le [convertisseur d'images](/convert-image).

L'enregistrement d'un nouveau fichier supprime aussi les métadonnées EXIF, comme le modèle d'appareil ou la position GPS. Pour savoir ce que contient un fichier, ouvrez-le dans la [visionneuse EXIF](/exif-viewer).

### Limite de taille

Le résultat peut atteindre environ 16,7 mégapixels au maximum, par exemple 4096 × 4096 ou 5000 × 3350. C'est la limite du canvas de Safari sur iPhone, et l'outil l'applique partout pour que le résultat soit le même sur téléphone et sur ordinateur. Au-delà, la taille est réduite proportionnellement et un message indique les dimensions réellement obtenues.

Tout se passe dans votre navigateur : l'image n'est jamais envoyée, donc redimensionner une photo de 20 Mo dépend de votre appareil, pas de votre connexion.
