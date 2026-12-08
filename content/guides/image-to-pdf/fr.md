---
title: Formats mélangés et photos d'iPhone dans un seul PDF
updated: 2026-11-13
---

### Toute image que votre navigateur sait ouvrir

Cette page crée un PDF avec une image par page, comme [JPG en PDF](/jpg-to-pdf). La différence, c'est ce qu'elle accepte. Vous pouvez déposer **HEIC, WebP, GIF, BMP, AVIF, PNG et JPG ensemble** dans le même lot, et chaque fichier est converti dans un format qu'un PDF peut contenir, sans que vous ayez à convertir quoi que ce soit au préalable.

Voici comment chaque format est traité :

| Vous ajoutez | Ce qui entre dans le PDF | Qualité |
|---|---|---|
| JPG | Le fichier d'origine, tel quel | Identique à la source |
| PNG | Les mêmes pixels, réempaquetés sans perte | Identique, transparence conservée |
| HEIC / HEIF (iPhone) | Décodé sur votre appareil, puis JPG ou PNG (voir plus bas) | Visuellement identique |
| WebP, GIF, BMP, AVIF et autres | Converti d'abord en PNG | Sans perte par rapport à ce que décode le navigateur |

La conversion a quelques limites : les **GIF** n'apportent que leur première image. Les **WebP animés** se comportent de la même façon. Un fichier que votre navigateur ne sait pas du tout décoder (un fichier RAW d'appareil photo, un PSD, un TIFF dans la plupart des navigateurs) interrompt la création avec une erreur au lieu de laisser une page blanche. Retirez ce fichier, ou convertissez-le d'abord avec le [Convertisseur d'images](/convert-image).

### Les photos d'iPhone (HEIC) directement en PDF

Les iPhone enregistrent les photos en HEIC par défaut, et la plupart des outils PDF les refusent ou vous demandent de les convertir d'abord en JPG. Ici, vous pouvez les déposer telles quelles :

- **Dans Chrome, Edge et Firefox**, qui ne lisent pas le HEIC, la page décode chaque photo avec un décodeur intégré et la transforme en JPG de haute qualité (qualité 92) avant de créer le PDF. Elle lit aussi les fichiers HEIC plus récents de type HDR produits par iOS 18 et versions ultérieures.
- **Dans Safari**, qui lit le HEIC nativement, la photo est plutôt convertie en PNG sans perte. Les pages ont le même aspect, mais le PDF peut être nettement plus lourd que dans Chrome.
- **Les très grandes images sont réduites.** Les navigateurs limitent la taille du canvas, et sur iPhone la limite est d'environ 16,7 mégapixels. Une photo de 48 MP d'un iPhone récent est ramenée à environ 16,7 MP (à peu près 4 700 × 3 500 px). C'est encore bien plus de détails qu'il n'en faut pour une page A4.

Dans tous les cas, attendez-vous à un PDF plus lourd que les fichiers HEIC de départ. Le HEIC est un format très efficace, et le PDF ne peut pas le stocker directement. Si la taille compte, voyez la dernière section.

Convertir des dizaines de fichiers HEIC prend un moment, car chacun est décodé à son tour pour qu'un téléphone ne manque pas de mémoire. Les gros lots passent sans problème, ils ne sont simplement pas instantanés.

### Choisir le format de page

| Réglage | Résultat |
|---|---|
| **A4** (par défaut) | Toutes les pages sont en A4. L'image est ajustée à l'intérieur de marges de 0,5″ et centrée |
| **US Letter** | Pareil, sur des pages de 8,5 × 11 pouces |
| **Comme l'image** | Chaque page prend la forme de sa propre image, sans marges |

Quand vous mélangez les sources, ce choix compte plus que d'habitude. Un lot de photos de téléphone en hauteur, de captures d'écran larges et de PNG carrés en **A4 ou Letter** donne un document net où toutes les pages ont la même taille. Les images larges reçoivent automatiquement une page en paysage, elles ne sont donc pas rapetissées.

Avec **Comme l'image**, chaque page garde les proportions de son image : le PDF ressemble à un album photo, et les pages ont des tailles différentes si vos images en ont. La page est dimensionnée comme si l'image était affichée à 96 DPI. Une photo d'iPhone de 4032 × 3024 donne une page de 42 × 31,5 pouces. Pas de souci à l'écran, mais utilisez A4 ou Letter si quelqu'un doit l'imprimer.

La transparence des PNG et logos transparents est conservée : ils laissent voir le blanc de la page derrière eux dans n'importe quelle visionneuse.

### Ordre et rotation

Les pages suivent l'ordre de votre sélection, et une nouvelle sélection remplace la précédente au lieu de s'y ajouter. Il n'y a pas d'écran pour réordonner : nommez donc les fichiers `01`, `02`, `03`… et sélectionnez-les triés par nom.

Les photos de téléphone prises de travers sont redressées grâce à leur indicateur d'orientation. Si une page sort quand même de travers, corrigez-la dans le fichier final avec [Faire pivoter un PDF](/rotate-pdf).

### Sur un téléphone

La page fonctionne de la même façon dans Safari sur iOS et Chrome sur Android. Choisissez les photos directement dans Photos ou Fichiers, et le PDF terminé arrive dans Téléchargements. Si un très gros lot échoue sur un téléphone, créez-le en deux ou trois parties et réunissez-les avec [Fusionner des PDF](/merge-pdf).

### Garder le PDF léger

Le PDF pèse à peu près le poids des images qu'il contient, après conversion. Pour qu'il passe bien par e-mail :

1. **Réduisez d'abord les photos** avec [Compresser une image](/compress-image), par exemple à 2000 px sur le grand côté. C'est largement suffisant pour une page.
2. **Ou compressez le PDF terminé** avec [Compresser un PDF](/compress-pdf). Il refait le rendu de chaque page en JPEG, ce qui fonctionne bien pour les PDF composés uniquement de photos comme celui-ci.

Si vous avez seulement besoin des photos en JPG et pas d'un PDF, le [Convertisseur HEIC en JPG](/heic-to-jpg) est le chemin le plus rapide.
