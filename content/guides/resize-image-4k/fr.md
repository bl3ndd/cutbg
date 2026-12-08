---
title: "4K (3840×2160) : redimensionner une photo pour écran UHD"
updated: 2026-10-07
---

### Ce que « 4K » veut dire pour une image

Pour un écran, la 4K correspond à 3840 × 2160 pixels, aussi appelée UHD ou 2160p. C'est exactement le double du Full HD dans chaque direction et quatre fois plus de pixels : environ 8,3 millions. Le format est 16:9.

La « 4K DCI » du cinéma mesure 4096 × 2160, un peu plus large. Elle sert à la production de films, pas aux téléviseurs ni aux moniteurs ; cette page produit la version 3840 × 2160.

À quoi sert une image en 3840 × 2160 :

- fonds d'écran pour moniteurs 4K et portables à écran haute densité ;
- diaporamas et fonds affichés sur un téléviseur 4K ;
- images, cartons de titre et incrustations pour une vidéo 4K ;
- présentations sur grand écran, où une image Full HD paraît molle ;
- une copie maîtresse haute définition dont on tire des versions plus petites.

On cherche souvent « 2160 x 3840 », les chiffres inversés. Pour le fichier, ça compte : 2160 × 3840, c'est du portrait (9:16), comme une vidéo 4K verticale ou un fond d'écran de téléphone. Ce format produit du 3840 × 2160 en paysage.

### Votre photo a-t-elle assez de pixels ?

Une photo de smartphone typique de 12 Mpx mesure 4032 × 3024 : elle est déjà plus large que la 4K et couvre le cadre sans agrandissement. Une image Full HD, non : il faut la doubler.

| Original | Remplir (recadrer) | Ajuster (sans recadrage) |
|---|---|---|
| 4032 × 3024, paysage 4:3 | 3840 × 2880 ; 360 px coupés en haut et en bas | 2880 × 2160 ; bandes de 480 px à gauche et à droite |
| 3024 × 4032, portrait 3:4 | agrandie ×1,27 en 3840 × 5120 ; seuls les 2160 px centraux restent (58 % de la hauteur perdue) | 1620 × 2160 ; bandes de 1110 px de chaque côté |
| 1920 × 1080, Full HD | agrandie ×2, rien de coupé | agrandie ×2, pas de bandes |

Remplir donne une image plein écran mais coupe les bords ; Ajuster garde toute la photo avec des bandes. Pour une photo en portrait sur un écran 4K, Ajuster ou un [recadrage manuel](/crop-image) est presque toujours préférable : Remplir ne garde qu'une bande étroite au centre et l'agrandit en plus.

En mode Ajuster, les bandes sont blanches pour un JPG et transparentes pour un PNG ou un WebP.

### Agrandir en 4K : restez réaliste

Agrandir interpole entre les pixels existants ; aucun détail n'est récupéré. Une image Full HD passée en 4K contient la même information qu'avant, étalée sur quatre fois plus de pixels. Sur un téléviseur regardé depuis le canapé, ça peut passer ; sur un écran 27 pouces à longueur de bras, c'est mou.

À savoir : un écran 4K agrandit de lui-même un fond d'écran Full HD, avec un résultat très proche. Créer un fichier 4K vaut la peine quand l'original fait au moins environ 3000 px sur le grand côté. En dessous, le [format 1920 × 1080](/resize-image-1920x1080) donne un fichier plus léger pour un rendu presque identique.

### Poids du fichier

Une photo 4K détaillée enregistrée en JPG à 92 % pèse en général environ 1,5 à 5 Mo. En PNG, la même photo fait souvent 10 à 20 Mo : bien pour retoucher, peu pratique pour partager. Beaucoup de sites et de messageries recompressent ou refusent les gros fichiers ; en cas de limite, essayez [compresser à 2 Mo](/compress-image-to-2mb) ou [Compresser une image](/compress-image).

Le résultat garde le format de votre fichier : un JPG reste JPG, un PNG reste PNG.

### Limites et confidentialité

3840 × 2160 reste bien en dessous de la limite de canvas d'environ 16,7 mégapixels imposée par les navigateurs (Safari sur iPhone en premier), donc la 4K fonctionne aussi sur téléphone. Les originaux plus grands, par exemple d'un appareil de 50 Mpx, sont ramenés à cette limite au chargement — c'est encore bien plus que ce qu'il faut pour la 4K.

La photo est traitée dans votre navigateur et n'est jamais envoyée. Pour d'autres formes, il existe par exemple la [bannière YouTube, 2560 × 1440](/resize-image), ou des dimensions libres dans [Redimensionner une image](/resize-image).
