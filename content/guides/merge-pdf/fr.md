---
title: "Fusionner des PDF : ordre, formats de page et ce qui se perd"
updated: 2026-11-13
---

### Comment ça marche

1. Sélectionnez **en une seule fois** tous les PDF à réunir : Maj-clic ou Cmd/Ctrl-clic dans le sélecteur de fichiers, ou faites-les tous glisser ensemble dans la zone.
2. L'outil les liste avec des numéros (1., 2., 3.…) et les fusionne aussitôt dans cet ordre.
3. Vérifiez la ligne sous le bouton de téléchargement : elle indique combien de PDF sont entrés et combien de pages en sont sorties. Téléchargez `merged.pdf`.

Deux choses qui surprennent souvent :

- **Chaque nouvelle sélection remplace l'ancienne.** Vous ne pouvez pas ajouter un quatrième fichier à trois déjà choisis. Choisissez à nouveau les quatre ensemble. Si vos fichiers sont dans des dossiers différents, copiez-les d'abord dans un même dossier.
- **Les fichiers qui ne sont pas des PDF sont ignorés sans avertissement.** Si vous déposez trois PDF et un JPG, vous obtenez les trois PDF fusionnés. Pour inclure des images, transformez-les d'abord en PDF avec [JPG en PDF](/jpg-to-pdf) ou [Image en PDF](/image-to-pdf), puis fusionnez.

### Obtenir le bon ordre

La liste numérotée *est* l'ordre du fichier fusionné. La page 1 du fichier 1 vient en premier, puis tout le fichier 1, puis le fichier 2, et ainsi de suite. L'ordre vient de votre sélecteur de fichiers ou du glisser-déposer. Il n'est pas encore possible de réordonner la liste par glisser-déposer.

Si la liste sort dans le mauvais ordre :

- Renommez les fichiers pour qu'ils se trient comme vous le voulez : `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Les zéros devant évitent que `10` passe avant `2`.
- Sélectionnez-les à nouveau depuis un dossier trié par nom et vérifiez la liste.
- Ou fusionnez par étapes : fusionnez les deux premiers, puis sélectionnez ce résultat avec le fichier suivant.

Jetez toujours un œil à la liste numérotée avant de télécharger. C'est le seul endroit où l'ordre est visible.

### Formats de page mélangés

L'outil ne redimensionne rien. Chaque page garde sa taille et son orientation : un rapport A4, un formulaire US Letter et l'impression d'un tableau en paysage se retrouvent dans un même fichier à leurs tailles d'origine. Les lecteurs les affichent ainsi. À l'impression, vérifiez l'option de mise à l'échelle de la boîte de dialogue pour que les pages de taille inhabituelle tiennent sur le papier.

C'est généralement ce que l'on veut, puisque rien n'est écrasé ni rogné. Si un fichier est sorti du scanner de travers, corrigez-le avec [Faire pivoter un PDF](/rotate-pdf) avant de fusionner. La rotation s'applique à toutes les pages d'un fichier, faites-la donc tant que les pages de travers sont encore dans leur propre fichier.

### Ce qui se perd lors de la fusion

Le fichier fusionné est un nouveau PDF assemblé à partir des pages de vos fichiers. Les pages passent intactes, mais ce qui appartient à chaque document dans son ensemble reste en route :

| Élément du PDF | Dans `merged.pdf` |
|---|---|
| Texte, images, scans | Inchangés. Le texte reste sélectionnable, rien n'est recompressé |
| Taille et orientation des pages | Conservées page par page |
| Liens vers des sites web | Fonctionnent toujours |
| Liens qui renvoient vers une autre page | Ne fonctionnent plus |
| Signets (plan) | Non inclus |
| Champs de formulaire à remplir | Ne se remplissent plus. Ce qui était déjà saisi peut rester visible sur la page |
| Étiquettes de page (i, ii, iii…) | Non incluses. Les pages sont comptées de 1 à N |
| Titre, auteur et autres propriétés | Non inclus |
| Signatures numériques | Non incluses, et un fichier signé n'est plus « signé » une fois fusionné |

Donc **remplissez les formulaires et signez les documents en dernier**, une fois le fichier final assemblé. Si vous devez conserver les signets ou un formulaire fonctionnel lors d'une fusion, utilisez Aperçu sur Mac ou un éditeur PDF de bureau capable de fusionner les plans et les champs de formulaire.

### Fichiers protégés par mot de passe

Chaque fichier est vérifié avant la fusion. Si l'un d'eux est chiffré, la fusion s'arrête et l'erreur indique le nom de ce fichier. Vous savez ainsi lequel corriger, au lieu d'obtenir un fichier fusionné avec des pages blanches. Les fichiers qui s'ouvrent sans mot de passe mais bloquent la modification comptent aussi comme chiffrés.

Pour régler le problème, ouvrez le fichier verrouillé dans votre lecteur (avec le mot de passe s'il le demande), imprimez-le dans un nouveau PDF (**Enregistrer au format PDF** sur Mac, **Microsoft Print to PDF** sous Windows) et fusionnez cette copie. La copie imprimée perd ses propres liens et champs de formulaire, mais pour un relevé ou une lettre scannée, cela n'a pas d'importance.

### Limites

L'outil ne limite ni le nombre de fichiers ni le nombre de pages. Tout se passe dans la mémoire de votre navigateur, la vraie limite est donc votre appareil. Un téléphone peut manquer de mémoire avec de très gros scans. Si ça bloque, fusionnez par petits groupes puis fusionnez les résultats, ou réduisez d'abord les fichiers les plus lourds avec [Compresser un PDF](/compress-pdf).

Les pages sont copiées telles quelles, sans recompression : ne vous attendez donc pas à ce que le fichier fusionné soit plus léger que la somme des originaux.

### Fusionner sur Mac sans site web

Dans Aperçu, ouvrez les PDF, choisissez Présentation → Vignettes dans chacun, puis faites glisser des vignettes d'un panneau latéral à l'autre. Pour ajouter un fichier entier, faites glisser son icône depuis le Finder dans le panneau latéral. Aperçu enregistre la modification dans le fichier sur lequel vous avez déposé, dupliquez-le donc d'abord si vous voulez garder l'original.

### Après la fusion

- Ajouter une numérotation continue sur l'ensemble du fichier : [Ajouter des numéros de page à un PDF](/add-page-numbers). Fusionnez d'abord, numérotez ensuite.
- Retirer les pages inutiles du fichier réuni : [Supprimer des pages d'un PDF](/delete-pdf-pages).
- Besoin d'en envoyer seulement une partie ? [Diviser un PDF](/split-pdf).
