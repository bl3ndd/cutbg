---
title: Compresser une photo à 2 Mo en gardant toute sa définition
updated: 2026-10-07
---

### 2 Mo suffisent en général pour la photo entière

Contrairement aux petites limites comme 100 Ko, un plafond de 2 Mo coûte rarement des pixels. Une photo de smartphone classique de 12 mégapixels (4 000 × 3 000) enregistrée en JPG haute qualité pèse environ 2,5 à 5 Mo ; la faire passer sous 2 Mo revient le plus souvent à baisser légèrement la qualité JPG, ce qui se remarque à peine sans zoomer à 100 %.

À quoi s'attendre, en gros :

- **Photo de smartphone de 12 Mpx** : tient en pleine définition dans la plupart des cas, avec une qualité d'environ 70 à 85 %
- **Photo d'appareil de 24 Mpx** (6 000 × 4 000) : tient souvent en taille réelle avec une qualité plus basse ; les images très détaillées sont légèrement réduites
- **Modes 48 à 200 Mpx des smartphones** : au-delà d'environ 16,7 mégapixels, l'image est d'abord ramenée à la limite du canevas du navigateur (environ 4 700 × 3 500 pour une photo 4:3), puis compressée
- **Pages scannées et captures d'écran** : largement sous 2 Mo en JPG, même en haute résolution

Tout cela reste approximatif : une photo de forêt dense demande plus d'octets qu'un portrait devant un mur.

### Où l'on rencontre une limite de 2 Mo

C'est une valeur par défaut très courante dans les formulaires d'envoi : portails de documents, démarches qui demandent une pièce d'identité ou un justificatif scanné, tickets de support, plateformes scolaires et professionnelles, pièces jointes de forums et messageries, certains champs de photo de profil. Ces systèmes conservent généralement l'original : une photo pleine définition bien compressée vaut mieux qu'une image réduite à l'excès.

### Comment cette page compresse à 2 Mo

- La cible est de **2 000 000 octets** : 2 Mo comptés en unités décimales. Le fichier passe même sur les sites qui comptent 1 Mo comme exactement 1 000 000 octets, et avec de la marge sur ceux qui utilisent 1 048 576. Le panneau de résultat compte en unités de 1 024 octets et l'affiche donc comme **1,91 MB** environ — c'est normal.
- L'outil essaie des qualités de 92 % à 40 % et garde la plus élevée qui tient. Les dimensions ne sont réduites que si 40 % ne suffit pas — ce qui n'arrive presque jamais à 2 Mo.
- Un JPG, PNG ou WebP déjà sous la limite est rendu tel quel.

### Choisir le format

- **JPG** est la bonne réponse pour les photos et les scans : accepté partout, il tient sans peine dans 2 Mo.
- **PNG** est le format qui pose problème. Une capture Full HD ou un grand scan en PNG dépasse facilement 2 Mo. Sans transparence, cette page l'enregistre automatiquement en JPG. Avec transparence, il reste en PNG et peut être réduit ; [PNG vers WebP](/convert-image) garde la transparence dans un fichier plus léger, si le site accepte le WebP.
- **HEIC** d'iPhone : convertissez-le d'abord avec [HEIC vers JPG](/heic-to-jpg) ; beaucoup de formulaires refusent le HEIC de toute façon.

### Il vous faut plutôt un PDF de moins de 2 Mo ?

Les portails de documents demandent souvent un PDF plutôt qu'une image. Compressez d'abord vos scans ou photos ici, puis assemblez-les avec [JPG vers PDF](/jpg-to-pdf). Les JPG sont insérés dans le PDF tels quels, sans recompression : des pages compressées donnent un PDF léger. Si vous avez déjà un PDF trop lourd, utilisez [Compresser un PDF](/compress-pdf).

### Peut-on faire grossir un fichier jusqu'à 2 Mo ?

Non. Des recherches comme « image 2 Mo » viennent parfois de formulaires qui exigent une taille *minimale*, mais la compression ne fait que réduire. Un fichier de moins de 2 Mo est rendu tel quel. Pour l'alourdir, augmentez ses dimensions avec [Redimensionner une image](/resize-image), ou enregistrez-le en PNG avec [JPG vers PNG](/convert-image), toujours plus lourd que le JPG.

### Limites voisines

Si le formulaire autorise moins, [1 Mo](/compress-image-to-1mb) garde la plupart des photos nettes à l'écran. S'il autorise plus, [3 Mo](/compress-image) ou [5 Mo](/compress-image-to-5mb) permettent de conserver la meilleure qualité. Les lots fonctionnent de la même façon sur chaque page, avec un ZIP à la fin, et rien n'est envoyé : la compression se fait sur votre appareil.
