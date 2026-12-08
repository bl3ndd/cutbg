---
title: Comment ajouter des numéros de page à un PDF
updated: 2026-11-13
---

### Ce que l'outil vous permet de régler

Déposez un PDF dans la zone ci-dessus : il est numéroté tout de suite avec les réglages par défaut, en bas au centre, à partir de 1. Si vous modifiez une option, l'outil refait la numérotation à partir de votre fichier d'origine, vous ne vous retrouvez donc jamais avec deux numéros superposés sur une page. Le résultat se télécharge sous le nom `numbered.pdf`.

| Option | Choix possibles |
|---|---|
| **Position** | En bas au centre, en bas à droite, en bas à gauche, en haut au centre, en haut à droite, en haut à gauche |
| **Commencer à** | N'importe quel nombre entier à partir de 0. Laissez vide pour commencer à 1 |
| **Afficher le total (1 / N)** | Désactivé : `1`, `2`, `3`. Activé : `1 / 12`, `2 / 12`, `3 / 12` |

Ce que vous ne pouvez pas modifier : le numéro est toujours en Helvetica 11 pt gris foncé, à environ 1 cm (28 pt) des bords. Pas de préfixe « Page », pas de formulation « Page X sur Y » (le total s'affiche sous la forme `X / Y`), ni de choix de police ou de couleur. Si un client exige mot pour mot « Page 3 sur 12 », cet outil ne pourra pas le faire.

### Comment les numéros sont placés

- **Chaque page reçoit un numéro**, y compris la première. Voir plus bas pour laisser une couverture sans numéro.
- **Chaque page est mesurée séparément.** Dans un fichier qui mélange des pages A4, Letter et en paysage, « en bas à droite » se place dans le coin inférieur droit de chaque page, et non à un endroit fixe repris de la première page.
- **Les pages pivotées et rognées sont prises en charge.** L'outil calcule l'apparence réelle de la page dans un lecteur (après la rotation et le rognage enregistrés) et place le numéro à l'endroit, sur le bord choisi. Si un scan en paysage est enregistré comme une page portrait tournée, le numéro apparaît quand même en bas dans le sens de lecture.
- **Le numéro est du vrai texte** dessiné par-dessus la page. On peut le rechercher et le sélectionner, et il s'imprime par-dessus ce qui s'y trouve déjà. Il n'y a pas de cadre blanc derrière.

Ce dernier point compte si la page a déjà un pied de page. Choisissez une position libre sur la plupart des pages (un coin du haut est souvent dégagé), sinon le nouveau numéro chevauchera le texte du pied de page existant. Sur des pages sombres, comme des diapositives à fond noir, le numéro gris sera difficile à lire.

### Commencer à un autre numéro

**Commencer à** définit le numéro de la première page. Cela ne saute aucune page. Quelques cas courants :

- **Le fichier est la partie 2 d'un document plus long.** La partie 1 se terminait page 40, commencez donc à 41. Avec *Afficher le total* activé, le second nombre est le numéro de la dernière page, et non le nombre de pages : un fichier de 20 pages commençant à 41 affiche `41 / 60`, `42 / 60` … `60 / 60`.
- **La couverture doit compter, mais sans afficher de numéro.** L'outil ne peut pas sauter une page : séparez la couverture, numérotez le reste à partir de 2, puis réassemblez le tout. Les étapes sont ci-dessous.
- **Vous voulez que la couverture soit la page 0.** Commencez à 0. La couverture affiche `0` et la page suivante `1`. C'est le seul moyen d'obtenir « la première page de contenu est la 1 » sans découper le fichier, mais la couverture portera un 0 visible.

### Laisser la première page sans numéro

1. Ouvrez [Diviser un PDF](/split-pdf) et utilisez *Extraire des pages* deux fois : une fois pour `1` (la couverture), une fois pour `2-N` (tout le reste).
2. Numérotez le second fichier ici. Commencez à 1 si la couverture ne doit pas compter, ou à 2 si elle compte.
3. Réunissez la couverture et le fichier numéroté avec [Fusionner des PDF](/merge-pdf). Vérifiez que la couverture est bien en premier dans la liste avant de télécharger.

Même principe pour ne pas numéroter une table des matières ou une annexe : séparez la partie qui ne doit pas être numérotée, numérotez le reste, puis fusionnez.

### Fusionner d'abord, numéroter ensuite

Si vous assemblez plusieurs fichiers en un seul document, fusionnez-les **avant** de numéroter. Numéroter chaque fichier séparément donne plusieurs séries qui recommencent toutes à 1. Numéroter le fichier fusionné donne une seule suite continue. Si vous ajoutez ou retirez des pages plus tard, les numéros apposés ne se mettent pas à jour. Supprimez les pages avec [Supprimer des pages d'un PDF](/delete-pdf-pages) sur la version non numérotée, puis numérotez à nouveau.

### Numéros apposés ou étiquettes de page

Un PDF peut aussi contenir des **étiquettes de page** (page labels) : un réglage invisible qui indique au lecteur quoi afficher dans sa case de numéro de page, par exemple `i, ii, iii` pour les pages liminaires puis `1, 2, 3`. Cet outil n'y touche pas. Il dessine des numéros visibles sur les pages et laisse les étiquettes existantes telles quelles. Il est donc normal que la case de votre lecteur indique `iv` alors que la page elle-même affiche `4`. Sur papier, les lecteurs ne voient que le numéro apposé.

### Et la numérotation Bates ?

La numérotation Bates est la version juridique de la numérotation des pages. Chaque page d'un ensemble de documents (une production de pièces lors d'une procédure de discovery, par exemple) reçoit un identifiant unique, généralement un préfixe d'affaire ou de partie suivi d'un numéro complété par des zéros, comme `SMITH000123`. La numérotation court sur tous les documents de l'ensemble, pas fichier par fichier.

Cet outil ne sait pas ajouter de préfixe ni de zéros, il ne produit donc pas de vrais numéros Bates. En revanche, il *peut* poursuivre une suite simple d'un fichier à l'autre : numérotez le premier fichier à partir de 1, notez son dernier numéro et commencez le suivant au numéro d'après. Ou fusionnez tout d'abord et numérotez une seule fois. Pour une véritable production de pièces, utilisez un outil doté d'une vraie fonction Bates, car le format est généralement imposé par le tribunal ou la partie adverse.

### Avant de l'envoyer

- Faites défiler `numbered.pdf` une fois. Repérez les pages où le numéro tombe sur du texte existant.
- Si vous devez aussi faire pivoter des pages, faites-le d'abord avec [Faire pivoter un PDF](/rotate-pdf), puis numérotez. Les numéros apposés avant la rotation tournent avec la page et se retrouvent sur le côté.
- Les signets, les champs de formulaire, les étiquettes de page et le titre sont conservés dans le fichier numéroté. Pas une signature numérique : toute modification d'un fichier signé l'invalide, donc numérotez avant de signer.
- Les PDF chiffrés sont refusés, même ceux qui s'ouvrent sans mot de passe mais bloquent la modification. Imprimez le fichier dans un nouveau PDF et numérotez cette copie.
