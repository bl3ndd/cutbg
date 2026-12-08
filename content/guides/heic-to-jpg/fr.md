---
title: HEIC en JPG — ce qu'il faut savoir
updated: 2026-10-07
---

### Le HEIC, et pourquoi vos photos sont dans ce format

Depuis iOS 11, l'iPhone enregistre les photos en **HEIC** (High Efficiency Image Container) par défaut. À image égale, le fichier pèse environ deux fois moins qu'un JPG, et il peut contenir ce que le JPG ne sait pas stocker : couleurs sur 10 bits, carte de profondeur du mode Portrait, images des Live Photos et, sur les iPhone récents, données HDR.

Le problème, c'est la compatibilité. Windows a besoin d'un codec supplémentaire pour ouvrir un HEIC, beaucoup de sites et de formulaires le refusent, les anciens Android ne l'affichent pas, et la plupart des démarches qui demandent « une photo de moins de 200 Ko » attendent un JPG. C'est là qu'il faut convertir.

### Comment se passe la conversion ici

1. Déposez un ou plusieurs fichiers `.heic` ou `.heif` dans la zone ci-dessus — un lot entier passe sans problème.
2. Choisissez JPG (plus léger, lisible partout) ou PNG (sans perte, plus lourd).
3. Téléchargez chaque fichier, ou tous d'un coup dans une seule archive ZIP.

Le décodage se fait **dans votre navigateur**, avec une version WebAssembly de libheif, le décodeur open source qu'utilisent aussi des logiciels de bureau. Vos photos ne sont jamais envoyées sur un serveur, ce qui compte particulièrement pour le HEIC : les photos d'iPhone contiennent souvent la position GPS de la prise de vue.

### Quelles photos d'iPhone se convertissent

| Photo | Conversion ? | Remarque |
|---|---|---|
| Photo classique (iOS 11–17) | Oui | Le cas le plus courant |
| Photo HDR d'iOS 18 ou plus récent | Oui | Convertie en JPG à plage dynamique standard |
| Mode Portrait | Oui | La carte de profondeur est abandonnée, le flou reste |
| Live Photo | Oui | Vous obtenez l'image fixe ; la courte vidéo ne fait pas partie du HEIC |
| Rafale | Oui | Chaque image est un fichier distinct |
| ProRAW (`.dng`) | Non | C'est un autre format, pas du HEIC |

### JPG ou PNG ?

Prenez **JPG** dans presque tous les cas : partage, e-mail, formulaires en ligne, impression. Une photo d'iPhone de 12 Mpx fait en général entre 2 et 4 Mo en JPG haute qualité. Prenez **PNG** seulement si vous comptez encore retoucher l'image sans le moindre artefact de compression — comptez des fichiers trois à cinq fois plus lourds.

Si le résultat reste trop lourd pour un formulaire, passez-le dans [Compresser une image](/compress-image) ou directement à une taille cible comme [100 Ko](/compress-image-to-100kb).

### Problèmes fréquents

- **« La photo est tournée après conversion. »** Le HEIC stocke l'orientation à part ; ce convertisseur l'applique, donc le JPG sort à l'endroit. Si un autre outil l'affichait de travers, c'est qu'il ignorait cette information.
- **« Les couleurs paraissent un peu plus ternes. »** Les photos HDR d'iOS 18 et suivants doivent être ramenées à la plage standard pour tenir dans un JPG. C'est normal : la photo ressemblera à ce qu'on voit sur un écran non HDR.
- **« Je veux retirer la localisation avant de partager. »** La conversion réencode déjà l'image sans les métadonnées d'origine. Pour vérifier ce qui reste, ouvrez le [lecteur EXIF](/exif-viewer), ou [supprimez les métadonnées](/remove-metadata) de n'importe quelle photo.

### Empêcher l'iPhone d'enregistrer en HEIC

Sur l'iPhone : **Réglages → Appareil photo → Formats → Le plus compatible**. Les nouvelles photos seront enregistrées en JPG. Celles déjà prises restent en HEIC — c'est à ça que sert ce convertisseur. Autre option : **Réglages → Photos → Transférer sur Mac ou PC → Automatique** : l'iPhone convertit en JPG quand vous copiez les photos par câble.
