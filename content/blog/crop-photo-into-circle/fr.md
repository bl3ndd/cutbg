---
title: 'Comment recadrer une photo en cercle (Gratuit, sans téléchargement)'
description: >-
  Besoin d'une photo de profil ronde ou d'un logo ? Voici comment recadrer une
  photo en cercle dans votre navigateur, gratuitement, sans téléchargement et
  sans inscription.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Les photos de profil rondes sont partout — Slack, Zoom, Teams, les comptes Google, WhatsApp, les avatars d'auteurs WordPress, la plupart des pages d'équipe de sites web. Donc quand quelqu'un demande comment recadrer une photo en cercle, la réponse honnête les surprend généralement : **vous n'avez presque jamais besoin d'un fichier circulaire.** Vous avez besoin d'un carré parfait avec le sujet centré, et l'application dessine le cercle pour vous.

Voici comment obtenir ce carré correctement, et quoi faire dans le rare cas où vous avez vraiment besoin d'une image ronde avec des coins transparents.

## Pourquoi un recadrage carré est la réponse 90 % du temps

Les applications qui affichent des avatars circulaires ne stockent pas d'images rondes. Elles stockent votre téléchargement carré (ou rectangulaire) et appliquent un masque circulaire CSS par-dessus. Un cercle inscrit dans un carré touche le milieu de chaque bord, donc la zone visible est le carré moins les quatre coins — environ 21 % de l'image se retrouve cachée.

C'est la partie que les gens ratent. Si vous téléchargez une photo où votre tête remplit le cadre d'un bord à l'autre, le masque circulaire coupera le haut de vos cheveux et les deux oreilles. Recadrez pour le cercle, pas pour le carré.

## Étape par étape : un recadrage carré centré

1. Ouvrez l'[outil de recadrage](/crop-image) dans votre navigateur. Rien n'est téléchargé — l'image est traitée sur votre propre appareil, donc une photo de votre visage ne quitte jamais votre ordinateur portable.
2. Tracez une sélection carrée **1:1**. Verrouillez le rapport d'aspect si l'outil l'offre, pour que vous n'obteniez pas un résultat décalé de 4 pixels et un avatar compressé.
3. Positionnez la sélection pour que le contenu important soit assis au milieu du tiers. Pour un portrait : les yeux à peu près au tiers de la distance vers le bas, et un espace visible de fond au-dessus de la tête et des deux côtés.
4. Exportez, puis vérifiez le résultat en imaginant un cercle dessiné à l'intérieur. Tout ce qui touche un coin va disparaître.
5. Si le fichier est plus grand que nécessaire, lancez-le via [redimensionner](/resize-image) — 400×400 ou 512×512 est largement suffisant pour presque n'importe quel emplacement d'avatar — puis [compresser](/compress-image) s'il y a une limite de taille de téléchargement.

Un test rapide de bon sens : tenez votre pouce sur chaque coin de l'image exportée. Si rien d'important n'est sous votre pouce, le recadrage circulaire aura l'air bien.

### Logos et photos de produits

Les logos sont le cas le plus délicat, car un wordmark est large et un cercle ne l'est pas. Ne réduisez pas le logo entier jusqu'à ce qu'il rentre dans le cercle — il aura l'air minuscule. Recadrez plutôt la partie icône ou monogramme, centrée, avec de l'espace. Si le logo se trouve sur un arrière-plan que vous ne voulez pas, [supprimez d'abord l'arrière-plan](/remove-background) et enregistrez en PNG pour que la zone transparente se fonde dans la couleur que la plateforme utilise.

## Quand vous avez vraiment besoin d'une image ronde

Il y a quelques cas où un carré ne suffira pas : placer un portrait rond sur une diapositive colorée, un prospectus imprimé, ou une signature de courrier électronique où aucun masque CSS n'existe. Options, par ordre de facilité :

- **PowerPoint / Google Slides / Canva :** insérez votre image carrée, puis utilisez le recadrage de forme ("Recadrer à la forme → Ovale"). Comme votre image est déjà carrée, l'ovale devient un cercle parfait.
- **Pages web :** gardez le fichier carré et ajoutez `border-radius: 50%` en CSS. Une seule ligne, pas d'édition d'image, et le fichier reste plus petit.
- **Word ou signature de courrier électronique :** insérez l'image, puis Format de l'image → Recadrer à la forme → Ovale.

Dans chacun de ces cas, le fait de partir d'un recadrage carré correctement centré est ce qui rend le résultat intentionnel au lieu d'accidentellement décapité.

## Enregistrez en PNG s'il y a de la transparence

Si votre image ronde aura des coins transparents, ce doit être un PNG — JPG n'a pas de canal alpha et remplira les coins de blanc. Si vous devez changer de format, le [convertisseur d'images](/convert-image) gère PNG, JPG et WebP dans le navigateur.

Une dernière note sur la confidentialité : les photos de profil sont personnelles, et la plupart des sites de « recadrage de cercle gratuit » téléchargent votre fichier sur un serveur pour le traiter. Chaque outil cutbg s'exécute entièrement dans votre navigateur — pas de téléchargement, pas de compte, pas de copie de votre visage assis dans le seau de stockage de quelqu'un. Fermez l'onglet et il a disparu.
