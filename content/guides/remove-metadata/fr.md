---
title: Métadonnées photo — ce qui est caché et comment le supprimer
updated: 2026-11-13
---

### Ce que contient une vraie photo de téléphone

Voici un vrai JPG d'une rue pris avec un iPhone 13 Pro, lu avec ExifTool :

- **14 balises GPS** : latitude et longitude, plus l'altitude (27,8 m), la direction de la boussole vers laquelle pointait l'appareil et l'estimation de précision du téléphone lui-même (8,4 m). De quoi retrouver l'immeuble et le côté de la rue.
- **Appareil et heure** : modèle, objectif (« back triple camera 5.7mm f/1.5 »), version d'iOS et heure de prise de vue avec le décalage horaire.
- **25 balises Apple de type maker note** : des champs privés que seul Apple documente.
- **Une miniature de 160 × 120** : une minuscule copie de l'image stockée dans le bloc EXIF.
- **Une gain map HDR de 2016 × 1512** : une seconde image que l'iPhone utilise pour éclaircir les hautes lumières sur les écrans HDR.
- **Un profil colorimétrique Display P3.**

D'autres fichiers peuvent aussi contenir des données **IPTC/XMP** (auteur, copyright, légendes, historique de retouche de Lightroom ou Photoshop) et des **blocs de texte PNG** (nom du logiciel, commentaires, parfois les prompts d'un générateur d'images IA).

### Le piège de la miniature

La miniature intégrée est un petit JPG à part. Certains éditeurs recadrent ou floutent l'image principale et laissent l'ancienne miniature intacte. Le suivi de bugs de GIMP et le forum de XnView contiennent tous deux des signalements exactement de ce type, et c'est même répertorié comme une catégorie de vulnérabilité : un JPEG retouché dont la miniature montre encore ce qui a été coupé. N'importe qui peut l'extraire avec une seule commande :

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Cet outil n'essaie pas de corriger ni de reconstruire la miniature. Il la supprime, avec tout le reste.

### Comment fonctionne le nettoyage

1. Déposez une photo. L'outil lit chaque bloc de métadonnées et liste ce qu'il a trouvé : coordonnées GPS, appareil, objectif, date de prise de vue, logiciel, exposition, orientation et auteur/copyright, chacun marqué comme supprimé.
2. Il redessine les pixels sur un canvas vierge et enregistre un nouveau fichier. Un canvas ne contient que des pixels : EXIF, GPS, maker notes, miniature, XMP et IPTC ne peuvent donc pas suivre.
3. Le nouveau fichier est analysé à nouveau. S'il ne reste rien, une ligne verte confirme que le fichier téléchargé contient **0** balise de métadonnées lisible. C'est une vérification sur le fichier réellement produit.
4. Téléchargez le fichier. Il est enregistré avec le suffixe `-clean`.

Le nettoyage se fait sur votre appareil. Pour le vérifier, chargez la page, activez le mode avion et déposez une photo.

### Ce qui change en plus des métadonnées

| Vous importez | Vous obtenez | Remarque |
|---|---|---|
| JPG | JPG | Réenregistré en qualité 95 % |
| PNG | PNG | Sans perte, transparence conservée |
| WebP | WebP | PNG ou JPG dans les navigateurs qui ne savent pas écrire le WebP (Safari) |
| HEIC (iPhone) | JPG | Les balises sont d'abord lues dans le HEIC d'origine, puis l'image est décodée sur votre appareil |
| GIF | PNG | Première image uniquement |

Quelques effets secondaires à connaître :

- **Le fichier peut grossir.** Le JPG d'iPhone de 3,76 Mo est ressorti à 4,05 Mo. Les iPhone enregistrent à une qualité inférieure à 95 %, et un réencodage ne ramène pas le fichier à sa taille initiale. Si vous le voulez plus léger, compressez la copie nettoyée ensuite.
- **Le HDR disparaît.** La gain map est supprimée, la photo ressemble donc à une image standard (SDR) sur les écrans HDR.
- **Les couleurs sont converties en sRGB.** Dans Chrome, le fichier produit porte un profil sRGB générique, et non Display P3. La plupart des photos ont le même rendu. Les rouges et verts très saturés peuvent paraître un peu plus ternes.
- **L'orientation est intégrée à l'image.** La photo est enregistrée telle qu'elle s'affiche, elle n'a donc pas besoin de balise d'orientation.
- **Les grandes images sont réduites.** Tout ce qui dépasse environ 16,7 mégapixels est d'abord réduit, car les navigateurs (surtout Safari sur iPhone) ne peuvent pas dessiner de canvas plus grands. L'outil vous prévient quand cela arrive.

### Puis-je supprimer uniquement le GPS ?

Pas ici. C'est tout ou rien : toutes les balises partent, y compris le copyright et les informations sur l'appareil. Si vous voulez garder le reste :

- **iPhone, au moment du partage** : dans Photos, sélectionnez les photos, touchez Partager, puis **Options**, et désactivez **Position**. « Position non incluse » s'affiche au-dessus du bouton Options. Apple précise que d'autres métadonnées, comme la date et l'appareil, peuvent quand même partir.
- **iPhone, définitivement** : ouvrez la photo, touchez le bouton **(i)**, puis **Ajuster** à côté des infos → **Ajuster la position → Aucune position**.
- **Photos sur Mac** : sélectionnez les photos, puis **Image → Position → Masquer la position**.
- **Aperçu sur Mac** : **Outils → Afficher l'inspecteur**, puis l'onglet **(i)**, puis **GPS**, puis **Supprimer les informations de localisation**, et enregistrez. Cela n'efface que le GPS. L'onglet EXIF reste tel quel.
- **Windows** : clic droit sur le fichier, **Propriétés → Détails → Supprimer les propriétés et les informations personnelles**. Vous pouvez cocher des champs un par un, ou créer une copie dont « toutes les propriétés possibles » sont supprimées. Ça marche avec le JPG, mais tous les formats ne le permettent pas : vérifiez le résultat.
- **ExifTool** (tout système) : `exiftool -gps:all= photo.jpg` supprime uniquement le bloc GPS.

Passez le résultat dans la [Visionneuse EXIF](/exif-viewer) pour confirmer que le GPS a bien disparu.

### Les applications le suppriment-elles pour vous ?

En partie seulement. Vérifié en novembre 2026, à partir de sources datées :

| Canal | Ce qui arrive | Source |
|---|---|---|
| Feuille de partage iPhone (Messages, Mail, AirDrop) | La position est incluse sauf si vous la désactivez dans Options | Guide Apple de sécurité personnelle, sept. 2026 |
| WhatsApp, envoi normal d'une photo | Bloc EXIF supprimé. L'image est recompressée | Mémoire de criminalistique numérique, Univ. of Colorado Denver, 2020 |
| WhatsApp « Document » | Le fichier choisi est envoyé comme fichier, sans recompression. Partez du principe que toutes les métadonnées l'accompagnent | — |
| Import sur Facebook | La plupart des données EXIF et toutes les XMP supprimées. Quelques champs de droits (créateur, copyright) conservés | Test de l'IPTC, printemps 2019 |
| Pièce jointe d'e-mail, lien de stockage cloud | Le fichier exactement tel que vous l'avez joint | — |

Pour Telegram (« envoyer comme fichier » ou comme photo), Discord et Instagram, nous n'avons pas trouvé de test daté et reproductible, nous ne faisons donc pas de suppositions. Les applications changent de comportement d'une version à l'autre, et tout ce qui est envoyé comme *fichier* ou *document* part sous sa forme originale. Nettoyez d'abord la photo et vous n'aurez pas besoin de le savoir.

### Ce que la suppression des métadonnées ne peut pas faire

Elle ne change pas ce qui est **visible** sur l'image. Une plaque de rue, un numéro de maison, une plaque d'immatriculation, un reflet ou une lettre posée sur la table peuvent en révéler autant que le GPS. Masquez ces zones avec [Flouter et pixeliser une image](/pixelate-image) avant de partager.

Elle ne peut rien annuler non plus. Si l'original est déjà publié quelque part qui conserve les métadonnées, le supprimer à cet endroit est la seule solution.

### D'autres outils qui les suppriment aussi

[Redimensionner une image](/resize-image), [Recadrer une image](/crop-image) et le [Convertisseur HEIC en JPG](/heic-to-jpg) produisent aussi des fichiers sans métadonnées, car ils redessinent l'image de la même façon. [Compresser à 100 Ko](/compress-image-to-100kb) les supprime également, même quand la photo est déjà sous la limite.

Pour que les nouvelles photos ne soient plus géolocalisées : sur iPhone, allez dans **Réglages → Confidentialité et sécurité → Service de localisation → Appareil photo → Jamais**. Sur Android, désactivez la balise de localisation dans les réglages de l'application Appareil photo (le nom varie selon le fabricant).
