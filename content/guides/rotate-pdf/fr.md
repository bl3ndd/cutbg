---
title: Comment faire pivoter un PDF et enregistrer la rotation pour de bon
updated: 2026-11-13
---

### Pourquoi votre rotation revient sans cesse en arrière

Une application PDF peut appeler « rotation » deux choses différentes :

- **Faire pivoter l'affichage.** L'application tourne simplement la page à l'écran. Rien ne change dans le fichier : la prochaine fois que vous l'ouvrez (ou que quelqu'un d'autre l'ouvre), la page est de nouveau de travers.
- **Faire pivoter la page.** Chaque page d'un PDF a une entrée `/Rotate`, un nombre toujours multiple de 90. Elle indique à chaque lecteur comment tourner la page avant de l'afficher. Modifiez ce nombre, enregistrez, et la nouvelle orientation suit le fichier partout.

Quand on dit « je l'ai fait pivoter mais ça ne s'est pas enregistré », l'application a presque toujours fait la première chose. Cet outil fait la seconde. Il définit `/Rotate` sur les pages et écrit un nouveau fichier, `rotated.pdf`.

### Comment fonctionne l'outil

1. Déposez un PDF dans la zone ci-dessus. Le nombre de pages s'affiche et le fichier est traité tout de suite avec le réglage par défaut, **90° à droite**.
2. Choisissez un autre sens dans le menu si besoin : **90° à droite**, **180°** ou **90° à gauche**. Chaque choix repart de votre fichier d'origine : passer de 90° à 180° donne donc 180° au total, et non 270°.
3. Téléchargez `rotated.pdf`.

Quelques détails qui comptent :

- **Toutes les pages tournent dans le même sens.** L'outil ne permet pas encore de choisir des pages précises (voir plus bas pour corriger une seule page).
- **La rotation s'ajoute à celle qui existe déjà.** Si une page était déjà enregistrée à 90° et que vous choisissez 90° à droite, elle se retrouve à 180°. C'est ce qu'il faut quand une visionneuse affiche la page de travers : tournez-la dans le sens où elle paraît fausse.
- **Rien n'est recalculé.** Seul le nombre de rotation change. Le texte reste sélectionnable, les scans gardent leur résolution, et vous ne perdez aucune qualité.

### Ce qui est conservé dans le fichier pivoté

L'outil modifie votre PDF sur place au lieu de le reconstruire, donc plus d'éléments survivent qu'avec la plupart des modifications de PDF :

| Élément du PDF | Après rotation |
|---|---|
| Texte, images, graphiques vectoriels | Inchangés |
| Signets (plan) | Conservés |
| Champs de formulaire à remplir | Conservés |
| Étiquettes de page (i, ii, iii…) | Conservées |
| Titre et auteur | Conservés |
| Champ « Producer » | Remplacé par pdf-lib, la bibliothèque qui enregistre le fichier |
| Signatures numériques | **Plus valides.** Tout le fichier est réécrit, donc les octets signés changent |

Si un document doit porter une signature valide, faites-le pivoter d'abord et signez-le ensuite. Vous pouvez signer après coup avec [Signer un PDF](/sign-pdf) si une signature dessinée suffit.

Les PDF chiffrés sont refusés avec un message clair. Cela inclut les fichiers qui s'ouvrent sans mot de passe mais portent des restrictions « pas de modification », car eux aussi sont chiffrés. Imprimez d'abord le fichier dans un nouveau PDF, mais attention : l'impression supprime les liens, les signets et les champs de formulaire.

### Ce que font vraiment les autres applications

| Application | Ce que fait son bouton de rotation |
|---|---|
| **Adobe Acrobat Reader (gratuit)** | Fait pivoter l'affichage uniquement. Selon les réponses du forum d'Adobe lui-même, une rotation permanente nécessite Acrobat payant (Organiser les pages). |
| **Aperçu sur Mac** | Fait pivoter les pages elles-mêmes. Cliquez sur Rotation (Option-clic pour la droite). Pour plusieurs pages, sélectionnez-les d'abord dans Présentation → Vignettes. Aperçu enregistre les modifications automatiquement. |
| **App Fichiers sur iPhone/iPad** | Ouvrez le PDF, balayez depuis le bord gauche pour afficher les vignettes, appuyez longuement sur une page et choisissez Faire pivoter à gauche ou à droite. L'action porte sur cette page. |
| **Visionneuses PDF des navigateurs (Chrome, Edge, Firefox)** | Le comportement dépend du navigateur et de la version. Considérez que seul l'affichage pivote, tant que le test de réouverture ci-dessous ne prouve pas le contraire. |

Sur Mac ou iPhone, vous n'aurez peut-être même pas besoin de cet outil, et ces applications savent faire pivoter une seule page, ce que celui-ci ne sait pas faire.

### Vérifier que la rotation a vraiment tenu

Ne vous fiez pas à l'écran juste après la rotation. Faites ces trois vérifications sur le fichier téléchargé :

1. **Fermez-le et rouvrez-le** dans la même application. Une rotation de l'affichage seule a disparu à ce stade.
2. **Ouvrez-le dans une autre application**, par exemple votre navigateur si vous avez utilisé un lecteur de bureau, ou l'inverse. Toutes les applications lisent `/Rotate` de la même façon.
3. **Envoyez-le-vous** et ouvrez-le sur votre téléphone. S'il est droit là-dessus, il le sera pour la personne à qui vous l'envoyez.

Si le fichier est correct dans les trois cas, c'est bon.

### Seules quelques pages sont de travers

Les scanners mélangent souvent : la plupart des pages droites, et quelques tableaux en paysage tournés de côté. Comme cet outil fait tout pivoter, voici la marche à suivre :

1. Dans [Diviser un PDF](/split-pdf), extrayez les pages de travers dans leur propre fichier (et le reste dans un autre, ou par plages).
2. Faites pivoter ce seul fichier ici.
3. Réassemblez les morceaux avec [Fusionner des PDF](/merge-pdf). Vérifiez l'ordre des fichiers dans la liste avant de télécharger.

Sur Mac ou iPhone, il est plus rapide de corriger ces pages dans Aperçu ou Fichiers, comme décrit plus haut.

### Dépannage

- **Le résultat est à l'envers.** Repassez `rotated.pdf` avec 180°, ou recommencez à partir de l'original dans le sens opposé.
- **Il s'affiche bien ici mais de travers dans une autre application.** Vous regardez probablement l'original, pas `rotated.pdf`. Vérifiez le nom du fichier dans vos téléchargements.
- **Les numéros de page se sont retrouvés sur le côté.** Faites pivoter d'abord, puis utilisez [Ajouter des numéros de page à un PDF](/add-page-numbers). L'outil place les numéros selon l'apparence de la page après rotation, ils arrivent donc en bas de la page telle que vous la voyez.
