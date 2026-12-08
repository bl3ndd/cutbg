---
title: Détourer une image et enlever le fond — le guide
updated: 2026-11-25
---

### Ce que fait vraiment l'outil

L'outil de suppression d'arrière-plan exécute un modèle de segmentation (IS-Net) directement dans votre navigateur. Il examine chaque pixel, estime la probabilité qu'il fasse partie du sujet principal — une personne, un produit, un animal, un logo — et rend tout le reste transparent. Les pixels du contour deviennent semi-transparents : c'est pour ça que les cheveux et les bords flous ne donnent pas l'impression d'avoir été découpés aux ciseaux.

Rien n'est envoyé sur un serveur. Le seul téléchargement, c'est le moteur lui-même : environ 56 Mo (le modèle et son moteur d'exécution), une seule fois. Sur téléphone, seulement quand vous touchez la zone d'envoi, y glissez un fichier ou essayez un exemple. Sur ordinateur, le téléchargement peut aussi commencer quand vous survolez la zone d'envoi ou après quelques secondes sur la page, pour que le premier résultat arrive plus vite ; il n'a pas lieu si votre navigateur est en mode économie de données ou si la connexion est lente. Les fois suivantes, dans le même navigateur, il démarre en général beaucoup plus vite.

### Étape par étape

1. Touchez **Choisir une image** ou déposez un fichier. JPG, PNG et WebP partent directement au modèle ; le HEIC de l'iPhone, l'AVIF et les autres formats que votre navigateur sait lire sont d'abord convertis en PNG, automatiquement.
2. Patientez pendant le détourage : quelques secondes sur un ordinateur portable, nettement plus sur un vieux téléphone. La barre continue d'avancer tant que le modèle calcule.
3. Choisissez le fond : **transparent**, **blanc**, **noir** ou n'importe quelle couleur du sélecteur.
4. Téléchargez. Le fichier est toujours un PNG nommé `votrephoto-nobg.png`.

Une image à la fois : le modèle est lourd, et traiter les fichiers un par un évite que l'onglet manque de mémoire sur mobile.

### Les photos qui se détourent le mieux

Le modèle excelle avec un sujet unique et bien distinct de son environnement. Les contours sont les plus nets quand :

- le sujet est net et l'arrière-plan plus flou ou plus simple ;
- il y a un contraste de couleur ou de luminosité entre le sujet et le fond (un manteau sombre devant un mur sombre, c'est difficile) ;
- le sujet n'est pas coupé maladroitement au bord du cadre.

Attendez-vous à des résultats plus faibles avec le verre, la fumée, les poils fins sur un fond chargé, les objets très fins comme des rayons de vélo, et les photos de groupe où « le sujet » n'est pas évident. Les ombres au sol disparaissent généralement : un produit peut sembler flotter, ajoutez une ombre douce ensuite si besoin.

### Transparent, blanc ou en couleur ?

| Usage | Choix | Pourquoi |
|---|---|---|
| Logos, stickers, mises en page | Transparent | Se pose sur n'importe quel fond |
| Annonces en ligne, photos type identité | Blanc | Beaucoup de boutiques et de formulaires veulent un fond uni et clair |
| Couleur de marque, bannière de profil | Couleur personnalisée | Colle exactement à votre charte |

Si une appli affiche votre PNG transparent sur fond **noir**, le fichier n'a rien : certaines messageries et galeries de téléphone prévisualisent la transparence en noir. Choisissez Blanc si l'image sera vue dans ce genre d'applis.

### Grandes images et poids du fichier

Les photos très grandes sont réduites avant traitement : au-delà de 4096 px sur le grand côté ou d'environ 16 mégapixels. Une photo de smartphone de 48 Mpx revient donc plus petite que l'original — largement assez pour le web, les réseaux sociaux et l'impression aux formats courants.

Un PNG transparent pèse plus qu'un JPG. Si vous avez choisi un fond uni et qu'il vous faut un fichier léger pour un formulaire, convertissez-le avec [PNG en JPG](/convert-image) puis réduisez-le à une cible comme [200 Ko](/compress-image). Gardez les logos transparents en PNG : le JPG ne gère pas la transparence et remplirait le fond.

### Et ensuite ?

- Supprimez l'espace vide autour du sujet avec [Recadrer une image](/crop-image).
- Pour un avatar rond, passez le résultat dans [Recadrage circulaire](/circle-crop).
- Fixez une taille précise avec [Redimensionner une image](/resize-image) ou un préréglage comme [Photo de profil](/resize-image).
- Avant de publier une photo de vous ou de chez vous, regardez ce que cache le fichier d'origine avec le [lecteur EXIF](/exif-viewer). Le PNG téléchargé ici est une image entièrement réencodée : les données de l'appareil et le GPS de l'original ne suivent pas.

### En cas de souci

- **« Impossible de charger le moteur. »** Le téléchargement de 56 Mo a été interrompu — souvent une connexion mobile faible ou un bloqueur de contenu. Touchez *Réessayer* avec une connexion stable.
- **L'onglet se recharge ou plante sur mobile.** Fermez d'autres onglets, ou réduisez d'abord la photo avec [Redimensionner une image](/resize-image) : le modèle consomme beaucoup de mémoire.
- **Une partie du sujet a disparu.** Le modèle s'est trompé de sujet. Recadrez la photo plus serré autour de ce que vous voulez garder, puis relancez.
