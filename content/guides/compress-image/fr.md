---
title: "Compresser une image : comment ça marche, jusqu'où aller"
updated: 2026-10-07
---

### Deux façons de compresser

L'outil propose deux modes, adaptés à des besoins différents :

- **Qualité** : vous choisissez un niveau de qualité (70 % par défaut) et chaque image est réencodée avec ce réglage. Idéal quand vous voulez simplement des fichiers plus légers pour un site, une messagerie ou un archivage, sans chiffre précis.
- **Taille cible** : vous saisissez une limite et l'outil cherche la qualité la plus élevée qui tient encore dessous. À utiliser quand un formulaire, un portail ou une boîte mail impose un plafond.

Les deux modes acceptent un lot entier. Avec plusieurs fichiers, vous obtenez la liste des tailles avant/après et un seul ZIP à télécharger.

### Ce que devient chaque format

| Vous déposez | Mode qualité | Mode taille cible |
|---|---|---|
| JPG | Reste en JPG | Reste en JPG |
| WebP | Reste en WebP (si votre navigateur sait l'encoder) | Reste en WebP (même condition) |
| PNG avec transparence | Reste en PNG | Reste en PNG ; seules les dimensions peuvent baisser |
| PNG sans transparence | Reste en PNG | Devient un JPG, bien plus léger pour une photo |
| Autres formats lisibles par le navigateur | Deviennent JPG | Deviennent JPG (PNG s'ils ont de la transparence) |

Le PNG est sans perte : un curseur de qualité n'y change presque rien. C'est pourquoi un PNG qui se réduit à peine en mode qualité peut fondre en mode taille cible : s'il n'a aucun pixel transparent, il est enregistré en JPG. Pour garder la transparence dans un fichier plus léger, passez plutôt par [PNG vers WebP](/convert-image).

### Comment la taille cible est atteinte

Les tailles sont comptées en kilo-octets décimaux : une cible de 200 Ko correspond à 200 000 octets. Le fichier respecte donc la limite, que le site compte 1 Ko comme 1 000 ou comme 1 024 octets. (Le panneau de résultat affiche des unités de 1 024 octets : un fichier pile à la limite y apparaît un peu plus petit, 200 000 octets s'affichant comme 195 KB.)

La recherche se fait en deux temps :

1. L'outil essaie des qualités entre 92 % et 40 % et garde la plus haute qui passe.
2. Si même 40 % est trop lourd, il réduit la largeur et la hauteur puis recommence, au lieu de descendre sous 40 %, là où le JPG se couvre de blocs visibles.

Une petite cible appliquée à une grande photo donne donc une image plus petite, pas une image massacrée. Si un fichier ne peut vraiment pas atteindre la cible (rare, surtout pour des limites minuscules sur des PNG transparents), un avertissement s'affiche à côté du résultat.

### Jusqu'où une photo peut-elle descendre ?

Ordres de grandeur pour une photo de smartphone ordinaire, en qualité correcte ; les scènes chargées (feuillage, gravier, foule) demandent plus d'octets, les fonds unis moins.

- **50 Ko** : environ 700 à 900 px sur le grand côté
- **100 Ko** : environ 1 000 à 1 300 px
- **250 Ko** : environ 1 600 à 2 000 px
- **1 Mo** : 3 000 px ou plus
- **2 Mo et au-delà** : en général l'original complet de 12 mégapixels

Pour les limites les plus courantes, il existe des pages toutes prêtes : [50 Ko](/compress-image), [100 Ko](/compress-image-to-100kb), [200 Ko](/compress-image), [500 Ko](/compress-image), [1 Mo](/compress-image-to-1mb) et [2 Mo](/compress-image-to-2mb).

### Redimensionner d'abord pour un résultat plus net

Le poids dépend bien plus du nombre de pixels que du réglage de qualité. Une photo de 4 000 × 3 000 compte douze fois plus de pixels qu'une photo de 1 200 × 900. Si l'image ne sera vue qu'à l'écran, renseignez le **côté maximal** (par exemple 1 600 ou 2 000 px) avant de compresser : vous obtiendrez un fichier plus léger, avec une qualité plus élevée qu'en écrasant la photo en pleine taille. Pour des dimensions exactes, passez d'abord par [Redimensionner une image](/resize-image).

Recadrer aide aussi : chaque pixel de mur ou de ciel que vous [rognez](/crop-image) est un pixel de moins à stocker.

### Questions fréquentes

- **« Le fichier a à peine diminué. »** Il était sans doute déjà bien compressé, ou c'est un PNG transparent. Baissez la qualité, fixez un côté maximal ou passez en mode taille cible.
- **« Peut-on agrandir une image ? »** Non, la compression ne fait que réduire. Pour augmenter les dimensions, utilisez [Redimensionner une image](/resize-image).
- **« La photo de mon iPhone ne s'ouvre pas. »** Convertissez-la d'abord avec [HEIC vers JPG](/heic-to-jpg), puis compressez-la.
- **« La géolocalisation est-elle conservée ? »** Le réencodage écrit un nouveau fichier sans le bloc EXIF d'origine. Pour vérifier ou supprimer ces données séparément, utilisez la [visionneuse EXIF](/exif-viewer) ou [Supprimer les métadonnées](/remove-metadata).

Tout se passe dans votre navigateur : les images ne sont jamais envoyées sur un serveur, et même un gros lot n'est limité que par la mémoire de votre appareil.
