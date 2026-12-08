---
title: Comment supprimer des pages d'un PDF sans Acrobat
updated: 2026-11-13
---

### Comment ça marche

1. Déposez un PDF dans la zone ci-dessus. Le nombre de pages s'affiche.
2. Dans **Pages à supprimer**, saisissez les pages à retirer, par exemple `2,5-7`.
3. Cliquez sur **Supprimer les pages**. L'outil crée un nouveau PDF avec toutes les pages que vous n'avez pas indiquées et vous dit combien il en reste.
4. Téléchargez `edited.pdf`. Votre original reste intact.

Les pages sont numérotées à partir de 1, comme dans la case de numéro de page de votre lecteur PDF. Ce n'est pas toujours le numéro imprimé en pied de page.

### Saisir les pages à retirer

| Objectif | À saisir (dans un fichier de 20 pages) |
|---|---|
| Retirer la couverture | `1` |
| Retirer la dernière page | `20` |
| Retirer les trois premières et la dernière | `1-3,20` |
| Retirer une page blanche après chaque chapitre | `6,11,17` |
| Retirer un bloc au milieu | `8-12` |

Comment le champ interprète votre saisie :

- Les espaces ne comptent pas, l'ordre non plus (`7,2` revient au même que `2,7`). Une plage saisie à l'envers, comme `7-5`, désigne quand même les pages 5 à 7.
- Indiquer une page deux fois ne pose pas de problème. Elle n'est retirée qu'une fois.
- Un numéro de page au-delà de la fin provoque une erreur qui indique la plage valide : vous ne vous retrouvez jamais avec un fichier à moitié modifié.
- Vous ne pouvez pas supprimer toutes les pages. Gardez-en au moins une.

### Retirer les pages blanches

L'outil ne détecte pas tout seul les pages blanches. C'est vous qui lui indiquez lesquelles retirer. Le moyen le plus rapide de les repérer est la barre de vignettes de votre lecteur : dans Aperçu, choisissez Présentation → Vignettes. Dans Acrobat Reader ou la visionneuse d'un navigateur, ouvrez le panneau latéral. Notez les numéros des pages vides, puis saisissez-les sous forme de liste.

Les scanners recto verso ajoutent souvent un verso blanc après chaque feuille. Dans un scan de 10 feuilles, ils tombent sur les pages paires, la liste est donc `2,4,6,8,10,12,14,16,18,20`. Vérifiez quand même les vignettes d'abord : un verso avec une seule ligne de texte a l'air blanc en taille vignette.

### Ce que deviennent les signets, les liens et les formulaires

Le nouveau fichier est construit uniquement à partir des pages que vous gardez, et non en découpant des pages dans l'ancien fichier. Le résultat est propre, mais tout ce qui appartient au document dans son ensemble n'est pas repris :

| Élément du PDF | Dans `edited.pdf` |
|---|---|
| Contenu des pages : texte, images, scans | Inchangé, le texte reste sélectionnable |
| Taille et orientation des pages | Inchangées, page par page |
| Signets (plan) | Supprimés, y compris ceux qui pointaient vers des pages conservées |
| Liens cliquables vers d'autres pages | Ne fonctionnent plus, même si la page cible est toujours là |
| Liens vers des sites web | Fonctionnent toujours |
| Champs de formulaire à remplir | Le formulaire ne fonctionne plus. Les cases peuvent encore afficher ce qui y avait été saisi |
| Étiquettes de page (i, ii, iii…) | Supprimées. La visionneuse compte simplement 1, 2, 3 |
| Titre et auteur | Supprimés |
| Signatures numériques | Disparues. Signez à nouveau le document raccourci si nécessaire |

Si vous devez conserver un formulaire fonctionnel ou les signets, supprimez plutôt les pages dans Aperçu ou Acrobat. Ces applications modifient le document existant.

### Supprimer n'est pas caviarder

Les pages supprimées n'apparaissent pas dans le résultat. Mais l'outil copie tout ce à quoi vos pages conservées font référence, d'où une subtilité. Si une page conservée contient un **lien cliquable vers une page supprimée**, comme une entrée de table des matières, les données de cette page supprimée peuvent être copiées dans le fichier sous forme de reste caché. Elles n'apparaîtront dans aucun lecteur, mais quelqu'un qui fouille le contenu brut du fichier pourrait les retrouver.

Donc, si vous retirez des pages *parce qu'*elles sont confidentielles et que le document contient des liens internes (tables des matières, liens « voir page 12 »), ne vous contentez pas de les supprimer ici. Faites d'abord une copie aplatie avec Imprimer → Enregistrer au format PDF, puis supprimez les pages dans cette copie. Pour du texte confidentiel *sur* une page que vous gardez, il faut un vrai caviardage, pas une suppression de page.

### Le faire avec ce qui est déjà sur votre appareil

- **Mac (Aperçu) :** Présentation → Vignettes, sélectionnez les pages (Cmd-clic pour en choisir plusieurs), appuyez sur Supprimer. Aperçu enregistre les modifications automatiquement : dupliquez d'abord le fichier si vous voulez garder l'original.
- **iPhone/iPad (Fichiers) :** ouvrez le PDF, balayez depuis le bord gauche pour afficher les vignettes, appuyez longuement sur une page et touchez Supprimer.
- **Windows :** il n'y a pas d'éditeur de pages intégré. L'astuce habituelle est **Imprimer → Microsoft Print to PDF** en indiquant uniquement les pages voulues dans la plage d'impression. Ça marche pour les documents simples, mais la copie imprimée perd les liens, les signets et les champs à remplir, exactement comme avec cet outil.

### Supprimer, diviser ou extraire ?

- Retirer quelques pages et garder un seul fichier : cet outil.
- Ne garder que quelques pages parmi beaucoup : il est plus simple de saisir ce que vous *gardez* dans [Diviser un PDF](/split-pdf) (Extraire des pages) que d'énumérer tout ce que vous jetez.
- Découper un fichier en plusieurs fichiers plus petits : également [Diviser un PDF](/split-pdf).
- Redresser des pages de travers au lieu de les supprimer : [Faire pivoter un PDF](/rotate-pdf).

### Fichiers verrouillés

Si le PDF est chiffré, l'outil vous le signale dès que vous le choisissez, avant même que vous saisissiez quoi que ce soit. Cela vaut aussi pour les fichiers qui s'ouvrent sans mot de passe mais bloquent la modification. Ouvrez le fichier dans un lecteur capable de l'afficher, imprimez-le dans un nouveau PDF et supprimez les pages dans cette copie.

### Le fichier devient-il plus léger ?

En général oui, car seules les polices et images utilisées par les pages restantes sont copiées. Cela dépend toutefois de la façon dont l'original a été créé : vérifiez la taille avant de compter dessus. Si le fichier reste trop lourd pour un e-mail, passez-le ensuite dans [Compresser un PDF](/compress-pdf).
