---
title: Comment signer un PDF, et ce qu'est vraiment une signature dessinée
updated: 2026-11-13
---

### Comment fonctionne la signature ici

1. **Déposez le PDF.** L'outil compte les pages et présélectionne la **dernière page**, là où se trouvent généralement les lignes de signature.
2. **Dessinez votre signature** dans le cadre blanc avec une souris, un pavé tactile, le doigt ou un stylet. **Effacer** la supprime pour que vous puissiez recommencer.
3. **Choisissez la page**, puis **où** la placer : en bas à droite (par défaut), en bas à gauche, en haut à droite ou en haut à gauche.
4. **Réglez la taille** avec le curseur.
5. Cliquez sur **Placer la signature** et téléchargez `signed.pdf`.

La signature est tracée à l'encre foncée sur un **fond transparent** : elle se pose sur les lignes, les tampons ou un nom imprimé sans cadre blanc autour.

### Le placement en chiffres exacts

- **Uniquement dans les coins**, à 24 points (environ 8,5 mm ou ⅓ de pouce) des bords. Vous ne pouvez pas faire glisser la signature sur une ligne précise. Si la ligne de signature est au milieu de la page, cet outil ne tombera pas dessus.
- **La taille** va de 12 % à 50 % de la largeur de la page, 28 % par défaut. Sur une page US Letter, 28 % font environ 2,4 pouces de large, et sur une page A4 environ 5,9 cm.
- **La hauteur vaut un tiers de la largeur**, car c'est tout le cadre de dessin qui est placé, espace vide compris. Si vous signez en petit dans un coin du cadre, la signature sortira petite et décentrée. Remplissez le cadre.
- **Les pages pivotées et rognées sont prises en charge.** Le placement suit la page telle que vous la voyez dans un lecteur : sur un scan en paysage ou pivoté, la signature arrive quand même à l'endroit, dans le coin choisi.

### Signer plusieurs pages ou à plusieurs

Chaque passage place une signature sur une page. Pour parapher chaque page ou ajouter un second signataire, signez une fois, rechargez `signed.pdf` et recommencez. Chaque passage ajoute une signature par-dessus les précédentes.

Il n'y a ni signature tapée, ni champ de date, ni zone de texte. Si vous avez besoin de la date à côté de votre nom, la solution honnête est de l'écrire dans le cadre de dessin avec votre signature.

### Ce qu'est légalement une signature dessinée, et ce qu'elle n'est pas

Ceci est une explication simple, pas un conseil juridique.

**Ce qu'elle est : une signature électronique au sens juridique courant.** Aux États-Unis, l'ESIGN Act dispose qu'une signature ou un contrat « ne peut se voir refuser un effet juridique […] au seul motif qu'il se présente sous forme électronique » pour les transactions du commerce entre États ou international. Il définit largement la signature électronique : un son, un symbole ou un procédé attaché à un enregistrement et « exécuté ou adopté par une personne avec l'intention de signer ». L'image dessinée de votre signature placée sur un PDF correspond à cette définition. Dans l'UE, le règlement eIDAS (article 25) dispose qu'une signature électronique ne peut pas être écartée comme preuve au seul motif qu'elle est électronique, ou qu'elle n'atteint pas le niveau le plus élevé, dit « qualifié ».

**Ce qu'elle n'est pas :**

- **Ce n'est pas une signature numérique.** Pas de certificat, pas de scellé contre les modifications, pas de piste d'audit indiquant qui a signé et quand. N'importe qui disposant d'un éditeur PDF pourrait ensuite modifier le document ou copier l'image de la signature, et rien dans le fichier ne le montrerait.
- **Elle n'équivaut pas automatiquement à une signature manuscrite sur papier dans l'UE.** Seule une signature électronique *qualifiée*, réalisée avec un dispositif ou un prestataire certifié, obtient ce statut de par la loi. Une signature simple comme celle-ci est recevable, mais c'est le juge qui décide du poids qu'elle a.
- **Elle n'est pas acceptée pour tout.** L'ESIGN lui-même exclut notamment les testaments et fiducies testamentaires, l'adoption, le divorce et les autres affaires de droit de la famille, les actes de procédure, ainsi que certains avis comme ceux de saisie immobilière, d'expulsion ou de coupure de services publics. Les banques, les administrations et les notaires fixent aussi souvent leurs propres règles.

En pratique, une signature dessinée convient à ce que la plupart des gens signent : baux, accords de confidentialité (NDA), contrats de freelance, formulaires scolaires et RH, confirmations de livraison. Quand l'autre partie demande une « signature numérique », une « signature qualifiée » ou une signature via une plateforme précise, utilisez ce qui est demandé.

### PDF déjà signés

L'outil reconstruit le fichier lors de l'enregistrement. Si le PDF porte déjà une signature **par certificat** (celle qui affiche dans Acrobat une barre du type « signé et toutes les signatures sont valides »), ajouter une signature dessinée fera généralement apparaître cette signature comme non valide ou modifiée. Demandez à l'expéditeur comment il souhaite que vous contresigniez. Les PDF protégés par mot de passe sont refusés immédiatement, avec une indication pour créer une copie déverrouillée.

### Utiliser plutôt votre vraie signature à l'encre

Certaines personnes préfèrent utiliser la signature qu'elles font sur papier plutôt qu'une signature dessinée à la souris. Vous pouvez transformer une photo de celle-ci en image propre :

1. Signez sur une feuille blanche unie avec un stylo foncé, et photographiez-la sous une lumière uniforme, de près, sans l'ombre du téléphone.
2. Passez la photo dans [Supprimer le fond d'une image](/remove-background). Vous obtenez un PNG sans le papier (enregistré avec le suffixe `-nobg`). Zoomez et vérifiez les traits fins et les extrémités des lettres avant de vous y fier. La suppression d'arrière-plan est optimisée pour les photos, et les fines lignes de stylo sont le cas le plus difficile.
3. Nettoyez les bords avec [Recadrer une image](/crop-image).

L'outil Signer un PDF de ce site **n'accepte pas encore d'image de signature importée**, seulement une signature dessinée. Le PNG transparent reste utilisable partout où l'on peut insérer une image : Word, Google Docs, signatures d'e-mail ou applications PDF qui acceptent une image de signature. Sur Mac, Aperçu peut aussi capturer directement une signature à l'encre : ouvrez la barre d'outils d'annotation, cliquez sur **Signer**, choisissez **Caméra** et présentez la feuille signée devant la caméra.

### Outils associés

- Numéroter les pages d'un contrat avant de le signer : [Ajouter des numéros de page à un PDF](/add-page-numbers)
- Retirer les pages qui ne doivent pas partir avec : [Supprimer des pages d'un PDF](/delete-pdf-pages)
- Réunir les pages signées et les pièces jointes : [Fusionner des PDF](/merge-pdf)
