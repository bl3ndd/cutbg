---
title: "Image de publication LinkedIn 1200×627 : aperçus de liens, photos et flou"
updated: 2026-11-13
---

### Ce que produit ce préréglage

Une image d'exactement **1200 × 627 pixels** : le format paysage 1,91:1 que LinkedIn utilise pour les aperçus de liens et les publications avec lien.

- **Remplir (recadrer)** : le réglage par défaut. Votre image est mise à l'échelle pour couvrir tout le cadre, et le surplus est rogné à parts égales des deux côtés (en haut et en bas pour la plupart des photos).
- **Ajuster (sans recadrage)** : toute l'image est mise à l'échelle pour tenir dans le cadre, et le reste est complété par des marges : **blanches** pour un résultat JPG, **transparentes** pour le PNG et le WebP.
- **Le format suit votre fichier :** un JPG reste un JPG en qualité 92 %, un PNG reste un PNG, un HEIC d'iPhone devient un JPG. Dans Safari, le WebP sort en JPG (ou en PNG s'il a de la transparence), car Safari ne sait pas enregistrer en WebP.
- **Les métadonnées sont supprimées** (EXIF, GPS) et le fichier est nommé par exemple `slide-linkedin-post.jpg`.

### De quelle taille LinkedIn avez-vous vraiment besoin ?

LinkedIn a des règles différentes selon le type d'image. Voici ce que disent ses pages d'aide (vérifié en novembre 2026) :

| Usage | Spécification de LinkedIn | Limite de fichier |
|---|---|---|
| Aperçu de lien (`og:image` de votre site) | minimum 1200 × 627, ratio recommandé 1,91:1 | 5 Mo |
| Image d'une publication de Page entreprise avec URL | 1,91:1 (1200 × 627), plus de 200 px de large | 3 Mo, PNG ou JPEG |
| Photo importée dans une publication personnelle | au moins 552 × 276 ; 1080 px de large recommandés ; ratio de 3:1 à 4:5 | 5 Mo |
| Publicité sponsorisée à image unique | 1200 × 628 en paysage, 1200 × 1200 en carré, 720 × 900 en vertical (4:5) | 5 Mo, JPG/PNG/GIF |

Concrètement :

- **Vous partagez un lien, ou vous définissez l'image d'aperçu de votre site ou blog ?** 1200 × 627 est la bonne taille : c'est le minimum indiqué par LinkedIn pour `og:image`. Ce préréglage est fait pour ça.
- **Vous importez une photo directement dans une publication ?** 1200 × 627 est autorisé (1,91:1 est dans la plage 3:1–4:5), mais c'est le format le moins haut du fil. Les images carrées et en portrait occupent plus de hauteur d'écran, surtout sur téléphone. Pour des images carrées ou en portrait 4:5 de 1080 px de large, les préréglages [1080 × 1080](/resize-image-instagram-post) et [1080 × 1350](/resize-image) produisent exactement ces tailles : leur nom parle d'Instagram, mais ce sont les pixels qui comptent.
- **Une bannière de profil ?** C'est un autre format : [Bannière LinkedIn, 1584 × 396](/resize-image).

Les images hors de la plage 3:1–4:5 sont centrées et recadrées par LinkedIn pour s'adapter. Notez aussi qu'une fois publiées, les photos ne peuvent être ni modifiées ni redimensionnées : corrigez l'image avant de publier.

### Aperçus de liens ou images importées

Les deux fonctionnent différemment, et les confondre est à l'origine de la plupart des plaintes du type « ce n'est pas la bonne image ».

**Aperçu de lien.** Quand vous collez une URL, LinkedIn récupère la page et lit ses balises Open Graph. L'image vient du `og:image` du site, pas de votre ordinateur. Pour la changer, le propriétaire du site remplace cette image (idéalement en 1200 × 627, moins de 5 Mo), puis vous actualisez la copie de LinkedIn avec **Post Inspector** : saisissez l'URL et vérifiez l'aperçu. L'actualisation ne concerne que les nouvelles publications ; celles qui existent gardent leur ancien aperçu. Si une image correcte n'apparaît toujours pas, LinkedIn indique que le site l'empêche peut-être de récupérer l'image, ou que l'image se trouve dans un répertoire protégé.

**Image importée.** Quand vous joignez une image, c'est ce fichier qui s'affiche, à la taille et au format importés (dans les limites de ratio de LinkedIn). Ce préréglage convient aux deux cas, mais seule l'image importée est sous votre contrôle direct.

### Ce que Remplir coupe de votre image

1,91:1 est un format large, la plupart des images perdent donc quelque chose :

| Original | Remplir (recadrer) | Ajuster (sans recadrage) |
|---|---|---|
| Diapositive ou capture d'écran 1920 × 1080 (16:9) | environ 7 % de la hauteur rognés | 1115 × 627, bandes d'environ 43 px de chaque côté |
| Photo de téléphone 4032 × 3024 (4:3) | 30 % de la hauteur rognés | 836 × 627, bandes de 182 px de chaque côté |
| Photo en portrait 3024 × 4032 | 61 % de la hauteur rognés | 470 × 627, bandes de 365 px de chaque côté |
| Carré 1080 × 1080 | 48 % de la hauteur rognés | 627 × 627, bandes de 287 px de chaque côté |

Pour les diapositives et captures d'écran en 16:9, Remplir ne coûte presque rien. Pour les photos en portrait, Remplir ne garde qu'une bande du milieu, et Ajuster laisse de grandes bandes. Mieux vaut d'abord recadrer la partie voulue dans [Recadrer une image](/crop-image) (16:9 est le ratio prédéfini le plus proche ; Remplir rogne le petit reste), ou publier la photo en portrait.

Les bandes d'Ajuster sont blanches dans un JPG. Sur une carte de fil blanche, ça a l'air voulu ; en mode sombre, non. Si ça vous gêne, partez d'un PNG (les bandes restent transparentes) ou recadrez plutôt.

### Pourquoi les images LinkedIn paraissent floues

- **La source était trop petite.** L'aide de LinkedIn indique elle-même que les photos petites et en basse résolution peuvent s'afficher en basse qualité. Ce préréglage agrandit une petite image à 1200 × 627, mais agrandir ne fait qu'étirer les pixels : cela n'ajoute aucun détail. Partez d'au moins 1200 px de large.
- **Texte trop petit.** Les diapositives et infographies avec un texte minuscule deviennent illisibles sur téléphone, où l'image est affichée à une fraction de 1200 px. Moins de mots, des caractères plus gros.
- **Enregistrements répétés.** Une capture d'écran d'une capture d'écran, ou un JPG réenregistré par plusieurs applications, accumule les artefacts de compression. Exportez la diapositive ou le visuel d'origine directement en PNG ou JPG, puis redimensionnez une seule fois.
- **Mauvais format.** Si l'image ne correspond pas au format dans lequel elle est affichée, LinkedIn la recadre ou la redimensionne à nouveau. Importer la taille exacte évite un second redimensionnement.

Un JPG de 1200 × 627 en qualité 92 % reste bien en dessous de toutes les limites du tableau ci-dessus. Un PNG de cette taille ne peut pas non plus dépasser 5 Mo (non compressé, un 1200 × 627 RVBA fait environ 3 Mo), mais une photo bruitée enregistrée en PNG pourrait approcher la limite de 3 Mo des Pages : utilisez le JPG pour les photos. Pour aller plus léger, [Compresser une image](/compress-image) réduit le poids du fichier sans changer les dimensions.

L'image est traitée dans votre navigateur et n'est jamais envoyée.
