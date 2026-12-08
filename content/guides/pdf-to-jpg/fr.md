---
title: PDF en JPG, et la résolution derrière chaque réglage de qualité
updated: 2026-11-13
---

### Ce que vous obtenez

Chaque page du PDF est rendue sous forme d'image, en JPG ou en PNG. Une seule page se télécharge comme une image unique. À partir de deux pages, vous recevez `pages.zip`, avec des fichiers nommés d'après votre PDF : `report-page-1.jpg`, `report-page-2.jpg`, etc. Le panneau de résultat affiche un aperçu des six premières pages pour que vous puissiez vérifier avant de télécharger.

L'outil transforme des **pages entières** en images, texte, illustrations et tout le reste. Il n'extrait pas les photos intégrées au PDF dans leur résolution d'origine.

### Ce que signifient « Standard », « Haute » et « Maximale »

Les pages PDF se mesurent en points, 72 par pouce. Le réglage de qualité multiplie cette valeur, chaque niveau correspond donc à une résolution fixe en DPI :

| Réglage | DPI | Page US Letter | Page A4 |
|---|---|---|---|
| Standard | 72 | 612 × 792 px | 595 × 841 px |
| **Haute** (par défaut) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Maximale | 216 | 1836 × 2376 px | 1785 × 2525 px |

Lequel choisir :

- **Standard (72 DPI) :** miniatures, aperçu dans une messagerie ou une diapositive, ou coup d'œil rapide à une page sur un téléphone. Les petits caractères deviennent flous.
- **Haute (144 DPI) :** le choix du quotidien. Le texte courant se lit nettement en plein écran, et ça convient aux formulaires de dépôt qui demandent « une photo du document » ou pour coller une page dans une présentation.
- **Maximale (216 DPI) :** zoomer sur les petits caractères, les tableaux et les dessins, recadrer une partie seulement d'une page, ou imprimer chez soi à une taille raisonnable.

Il n'y a pas d'option à 300 DPI. Pour une impression professionnelle, envoyez le PDF lui-même. Il s'imprime plus nettement que n'importe quelle image tirée de lui.

Changer le format ou la qualité relance aussitôt le rendu de tout le document.

### JPG ou PNG ?

Les JPG sont enregistrés en qualité 92, un réglage élevé où les artefacts de compression sont difficiles à repérer. Le PNG est sans perte. Aucun des deux ne conserve la transparence : tous deux reçoivent le fond de page blanc qu'affiche un lecteur PDF.

Nous avons mesuré les deux formats sur deux types de pages, sous Chromium, avec le même code de rendu que cette page. L'une était une page dense de texte tapé, l'autre un scan de type bureau à 300 DPI, toutes deux au format US Letter :

| Réglage | Page de texte : JPG | Page de texte : PNG | Page scannée : JPG | Page scannée : PNG |
|---|---|---|---|---|
| Standard | 196 Ko | 209 Ko | 163 Ko | 835 Ko |
| Haute | 532 Ko | 537 Ko | 561 Ko | 3,1 Mo |
| Maximale | 970 Ko | 932 Ko | 1,4 Mo | 6,9 Mo |

À retenir :

- Pour les **scans et pages photo**, le JPG est 4 à 6 fois plus léger sans différence visible. Choisissez le JPG.
- Pour le **texte, les graphiques et les captures de diapositives**, les tailles sont proches, et le PNG garde les contours des lettres parfaitement nets. Choisissez le PNG si vous allez modifier l'image ou zoomer dedans. [PDF en PNG](/pdf-to-png) est le même convertisseur avec une sortie PNG.
- La plupart des formulaires de dépôt qui demandent « JPG uniquement » acceptent un JPG en qualité Haute. Si le vôtre limite la taille du fichier, comparez avec le tableau ci-dessus. Un JPG d'une page en qualité Haute d'un document normal fait généralement bien moins de 1 Mo.

### Convertir seulement certaines pages

L'outil convertit toujours toutes les pages. Pour une seule page d'un long document, extrayez-la d'abord avec [Diviser un PDF](/split-pdf) (utilisez *Extraire des pages* et saisissez le numéro de la page), puis convertissez ce petit fichier. C'est aussi plus rapide, car un document de 200 pages en qualité Maximale peut prendre un moment dans un navigateur, surtout sur un téléphone.

### Obtenir un résultat propre

- **Texte flou dans l'image ?** Passez en Maximale, ou vérifiez si le PDF n'était pas un scan en basse résolution au départ. Le rendu ne peut pas ajouter des détails qui n'existent pas.
- **Image de travers ?** La page a la même rotation que dans votre lecteur PDF. Corrigez d'abord le PDF avec [Faire pivoter un PDF](/rotate-pdf), ou faites pivoter l'image ensuite avec [Pivoter et retourner une image](/rotate-image).
- **« Impossible d'afficher la page N ».** Les navigateurs limitent la taille des images (environ 16,7 mégapixels sur iPhone). Les pages surdimensionnées, comme les affiches, les cartes et les dessins CAO, sont automatiquement réduites pour tenir. Si l'une échoue quand même, l'appareil a manqué de mémoire. Essayez un réglage plus bas ou un ordinateur.
- **PDF protégé par mot de passe ?** Il ne peut pas être ouvert ici. Ouvrez-le avec le mot de passe dans votre lecteur, enregistrez une copie déverrouillée avec Imprimer → Enregistrer au format PDF, et convertissez celle-ci.
- **Polices manquantes ou caractères bizarres ?** Le moteur de rendu inclut les polices standard et les tables de caractères asiatiques : les documents en chinois, japonais ou coréen s'affichent correctement même quand les polices ne sont pas intégrées.

### Sur un téléphone

Sur iPhone, les téléchargements arrivent dans Fichiers → Téléchargements. Touchez un ZIP pour le décompresser, puis partagez les images vers Photos si vous les voulez dans votre photothèque. Sur Android, tout va dans Téléchargements.

### Dans l'autre sens

Vous avez modifié les images et avez de nouveau besoin d'un PDF ? [JPG en PDF](/jpg-to-pdf) les rassemble, une image par page. Pour alléger un PDF rempli de scans sans le convertir, utilisez [Compresser un PDF](/compress-pdf).
