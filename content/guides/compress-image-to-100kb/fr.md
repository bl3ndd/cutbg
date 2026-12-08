---
title: Faire passer une photo sous 100 Ko sans la massacrer
updated: 2026-11-13
---

### Combien de pixels tiennent dans 100 Ko : mesures à l'appui

Nous avons pris deux vraies photos d'iPhone 13 Pro de 12 mégapixels (4032 × 3024). L'une est une scène de rue chargée, l'autre un panneau sur un mur uni. Nous avons réduit chacune d'elles et l'avons enregistrée en JPG avec l'encodeur canvas de Chromium, le même que celui qu'utilise cette page dans Chrome et Edge. Les tailles sont en Ko de 1 000 octets. Le **gras** signifie que le fichier passe sous 100 Ko.

**Scène de rue chargée**

| Grand côté | Qualité 92 % | 80 % | 60 % | 40 % |
|---|---|---|---|---|
| 4032 px (original) | 3 398 | 1 864 | 1 152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Panneau sur un mur uni**

| Grand côté | Qualité 92 % | 80 % | 60 % | 40 % |
|---|---|---|---|---|
| 4032 px (original) | 3 116 | 1 468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

La réponse à « combien de pixels font 100 Ko » est donc à peu près **800 à 1 000 px sur le grand côté en bonne qualité** pour une photo ordinaire. Les détails chargés comme le feuillage, le gravier, la foule ou l'eau vous poussent vers le bas de la fourchette. Les zones unies comme les murs, le ciel ou un fond uni permettent d'aller plus grand. Safari et Firefox utilisent d'autres encodeurs JPEG, leurs tailles seront donc un peu différentes.

### Ce que fait cette page avec une photo de 12 MP

La cible est de **100 000 octets**. L'outil essaie d'abord la qualité 92 %. Si c'est trop lourd, il cherche la qualité la plus haute entre 92 % et 40 % qui tient dans la limite. Si même 40 % ne suffit pas, il réduit la largeur et la hauteur et recommence la recherche. Il ne descend jamais sous 40 %, car à ce niveau le JPEG se décompose en blocs.

Sur les deux photos ci-dessus, les réglages par défaut ont donné :

| Photo | Résultat | Taille |
|---|---|---|
| Scène de rue | 1111 × 833 px en qualité d'environ 48 % | 99,3 Ko |
| Panneau sur un mur | 1416 × 1062 px en qualité d'environ 48 % | 99,9 Ko |

C'est le maximum de pixels possible, avec une qualité assez basse. Si le formulaire affiche de toute façon votre photo en petit, limitez vous-même la taille et la qualité remonte. Avec *Côté max. (px)* réglé sur 1 000 px dans [Compresser une image](/compress-image) (cible de 100 Ko), les mêmes photos sont sorties en qualité **61 %** et **80 %**.

### Obtenir un fichier de 100 Ko plus propre

1. **Recadrez** sur l'essentiel, par exemple uniquement le visage ou uniquement le document. Utilisez [Recadrer une image](/crop-image).
2. **Redimensionnez** à environ 1 000 px sur le grand côté avec [Redimensionner une image](/resize-image), ou réglez *Côté max. (px)* dans [Compresser une image](/compress-image).
3. **Compressez ensuite** ici.

Restez au JPG pour les photos. Le PNG est sans perte et fait rarement passer une photo sous 100 Ko à une taille exploitable.

### 100 Ko ou 100 Kio ?

Un kilo-octet peut désigner 1 000 octets ou 1 024 octets, et les formulaires d'envoi ne précisent presque jamais lequel. Cette page vise 100 000 octets, la plus petite des deux valeurs, pour que le fichier passe dans les deux cas.

C'est aussi pour cela que le résultat indique **98 Ko**. L'outil affiche les tailles en unités de 1 024 octets, et 100 000 octets ÷ 1 024 = 97,7. L'Explorateur de fichiers de Windows compte de la même façon et affiche lui aussi 98 Ko. Le Finder de macOS utilise des unités de 1 000 octets et affiche donc le même fichier à 100 Ko. Le fichier n'a aucun problème.

### Où l'on rencontre des limites de 100 Ko

Un exemple que nous avons vérifié : les avis récents des concours bancaires IBPS en Inde (2025–26) demandent une **déclaration manuscrite** sous forme de JPG de 50 à 100 Ko, d'environ 800 × 400 px à 200 DPI. Les mêmes avis demandent la photo entre 20 et 50 Ko et la signature entre 10 et 20 Ko. Pour celles-ci, utilisez [50 Ko](/compress-image) et [20 Ko](/compress-image-to-20kb).

Les limites changent d'un avis à l'autre : fiez-vous toujours à celui de votre concours ou de votre portail.

### « Entre 50 Ko et 100 Ko »

Ce genre de fourchette est courant. Cette page vise juste sous la valeur haute, une grande photo arrive donc en général un peu sous 100 Ko, dans la fourchette. Attention à ces cas :

- **Votre fichier est déjà sous la limite.** S'il ne contient ni EXIF, ni GPS, ni XMP, il vous est rendu tel quel. Sinon, il est réenregistré sans les métadonnées, sans dépasser sa taille d'origine. Dans les deux cas, un fichier de 30 Ko reste autour de 30 Ko. Si c'est en dessous du minimum, ajoutez des pixels avec [Redimensionner une image](/resize-image) (plus de pixels, plus d'octets) et vérifiez à nouveau.
- **Le formulaire exige aussi des dimensions exactes**, comme 800 × 400 px. Redimensionnez d'abord exactement à cette taille. À petite taille, la photo passe souvent sous 100 Ko en pleine qualité.

### Quand ça ne marche toujours pas

- **Le résultat reste en PNG.** Votre image contient des pixels transparents (fréquent pour les signatures et les logos) : elle est donc gardée en PNG et seulement réduite en pixels. Si le formulaire n'a pas besoin de transparence, convertissez-la d'abord avec [Convertir PNG en JPG](/convert-image).
- **Le formulaire refuse le WebP.** Un WebP reste en WebP ici. Convertissez-le avec [Convertir WebP en JPG](/convert-image).
- **Les photos HEIC d'iPhone** peuvent être déposées directement. Elles sont décodées sur votre appareil et ressortent en JPG.
- **Il vous faut une autre limite.** Essayez [50 Ko](/compress-image) ou [20 Ko](/compress-image-to-20kb) pour des plafonds plus stricts. [150 Ko](/compress-image) ou [200 Ko](/compress-image) conservent nettement plus de détails.

Vous pouvez déposer plusieurs fichiers à la fois. Chacun est traité séparément et vous recevez un ZIP. Le GPS et les données de l'appareil sont supprimés de chaque fichier produit.
