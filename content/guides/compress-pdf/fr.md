---
title: Comment fonctionne ce compresseur de PDF, et quand il ne sert à rien
updated: 2026-11-13
---

### Ce qui arrive réellement à votre fichier

La plupart des compresseurs de PDF essaient de réduire les images contenues dans le PDF et laissent le reste intact. Celui-ci fonctionne autrement, et mieux vaut le savoir avant d'envoyer le résultat à qui que ce soit :

1. Chaque page est dessinée (on parle de « rendu ») sous forme d'image, à une résolution qui dépend du niveau choisi.
2. Cette image est enregistrée en JPEG.
3. Un nouveau PDF est créé avec un JPEG par page, exactement au format de page de l'original.

Le résultat est donc un PDF composé d'**images de pages**. Pour un document scanné, on ne perd rien, puisque les pages étaient déjà des images. Pour un document tapé dans Word ou exporté depuis Google Docs, cela change la nature du fichier : le texte devient des pixels.

### Les quatre niveaux en chiffres

Les pages PDF se mesurent en points (72 par pouce), donc une échelle de rendu correspond directement à une valeur en DPI.

| Niveau | Résolution de rendu | Qualité JPEG | Idéal pour |
|---|---|---|---|
| Faible (meilleure qualité) | 144 DPI | 82 | Scans que vous réimprimerez peut-être, petits caractères, dessins |
| **Recommandée** (par défaut) | 108 DPI | 65 | Lecture à l'écran, e-mail, portails de dépôt |
| Forte | 86 DPI | 50 | Passer sous une limite de taille stricte |
| Extrême | 72 DPI | 40 | En dernier recours. Les petits caractères deviennent difficiles à lire |

Quand vous changez de niveau, le fichier est recompressé aussitôt : vous pouvez donc tous les essayer et garder le plus léger qui reste lisible. Zoomez à 100 % et vérifiez le plus petit texte de la page, comme les notes de bas de page, les tampons et les chiffres des tableaux. C'est là que les niveaux les plus bas lâchent en premier.

### Quelles tailles attendre

Nous l'avons mesuré sur un fichier de test conçu pour ressembler à un scan de bureau typique : 5 pages US Letter scannées à 300 DPI sur du papier blanc cassé, enregistrées en JPEG, **10,0 Mo** au total. Nous l'avons passé dans le même code que celui de cette page, sous Chromium :

| Niveau | Résultat | Gain |
|---|---|---|
| Faible | 1,81 Mo | −82 % |
| Recommandée | 0,87 Mo | −91 % |
| Forte | 0,53 Mo | −95 % |
| Extrême | 0,29 Mo | −97 % |

Le résultat représente donc environ 60 à 380 Ko par page selon le niveau. Les pages avec des photos ou beaucoup de grain se situent en haut de chaque fourchette, les pages propres en noir sur blanc en bas. Vos propres chiffres seront différents, mais les scans deviennent généralement plusieurs fois plus légers.

Le même test sur un PDF de 5 pages **uniquement textuel** (6 Ko) a donné l'inverse : 0,46 à 2,1 Mo en sortie, soit cent fois *plus lourd*, car l'image d'une page pèse bien plus que les quelques caractères qui la décrivent.

### « Ce PDF est déjà compact »

Si le fichier compressé est aussi lourd ou plus lourd que l'original, ce message s'affiche à la place du téléchargement. Cela signifie presque toujours que le PDF est basé sur du texte, ou qu'il était déjà bien compressé. Ce qui n'aidera pas :

- **Un niveau plus fort.** Si Extrême n'a pas fait mieux que l'original, rien ici n'y arrivera.
- **Le passer deux fois.** Un second passage refait le rendu d'une image d'image. On perd en qualité pour un gain minime.

Ce qui fonctionne pour un PDF riche en texte qui reste trop lourd :

- **Le réexporter depuis l'application qui l'a créé.** Word, Pages et Google Docs exportent tous en PDF. Un gros PDF textuel contient généralement d'énormes photos : réduisez-les d'abord avec [Compresser une image](/compress-image), puis exportez à nouveau.
- **Sur Mac, le filtre d'Aperçu :** Fichier → Exporter → Filtre Quartz → *Reduce File Size* (Réduire la taille du fichier). Apple prévient que le résultat peut être de moins bonne qualité que l'original, vérifiez donc les images.
- **Le diviser.** Si le problème est une limite de pièce jointe (Gmail personnel autorise 25 Mo), envoyer deux moitiés créées avec [Diviser un PDF](/split-pdf) est souvent plus simple.

### Ce que vous perdez dans le fichier compressé

Le téléchargement affiche un avertissement à ce sujet, et voici la liste complète :

- **Le texte ne peut plus être sélectionné, recherché ni copié.** Ctrl+F ne trouve rien, et les lecteurs d'écran n'ont rien à lire.
- **Les liens ne fonctionnent plus**, ni les liens web ni les liens « aller à la page » de la table des matières.
- **Les champs de formulaire sont aplatis.** Ce qui y était saisi reste visible, mais vous ne pouvez plus le modifier.
- **Les signets, pièces jointes et informations du document** (titre, auteur) ne sont pas repris, car le nouveau fichier est créé de zéro.
- **Les signatures numériques disparaissent.** Une signature par certificat ne survit pas à un fichier reconstruit : ne compressez donc jamais un PDF dont la signature doit rester valide.

Ce qui est conservé : le nombre et l'ordre des pages, la taille et l'orientation de chaque page, et l'*apparence* de tout le contenu, y compris les surlignages et commentaires visibles sur la page.

### Quand ne pas utiliser cet outil

- **Les CV pour des candidatures en ligne.** Les logiciels de recrutement (ATS) lisent la couche texte, et un CV rastérisé n'en a pas.
- **Les contrats et manuels dans lesquels il faut pouvoir chercher**, ou les formulaires que quelqu'un doit encore remplir.
- **Tout ce qui part chez un imprimeur.** 108 DPI suffit à l'écran mais donne un rendu flou sur papier. Si vous n'avez pas le choix, utilisez *Faible* (144 DPI).

Pour les scans, les documents photographiés au téléphone, les brochures riches en images et les albums photo transformés en PDF, c'est exactement l'outil qu'il faut.

### Erreurs possibles

- **PDF protégé par mot de passe.** L'outil ne peut pas ouvrir les fichiers chiffrés. Ouvrez le fichier avec son mot de passe dans votre lecteur PDF, utilisez Imprimer → Enregistrer au format PDF pour créer une copie déverrouillée, et compressez celle-ci.
- **« Impossible d'afficher la page N ».** Les navigateurs limitent la taille d'un canvas (environ 16,7 mégapixels sur iPhone). Les très grandes pages, comme les affiches et les plans techniques, sont rendues à une résolution plus basse pour tenir dans cette limite, et sur un téléphone avec peu de mémoire une page peut quand même échouer. Essayez sur un ordinateur.

Le fichier se télécharge sous le nom `compressed.pdf`. Tout le travail se fait dans l'onglet de votre navigateur, rien n'est donc envoyé.

### Outils associés

- Réduire les photos *avant* de les mettre dans un PDF : [Compresser une image](/compress-image)
- Créer un PDF à partir de photos ou de scans : [JPG en PDF](/jpg-to-pdf)
- Retirer d'abord les pages inutiles : [Supprimer des pages d'un PDF](/delete-pdf-pages)
