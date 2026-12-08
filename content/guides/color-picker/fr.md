---
title: "Prélever une couleur sur une image : HEX, RGB et pourquoi les valeurs diffèrent"
updated: 2026-11-13
---

### Ce que fait exactement la pipette

Déposez une photo, une capture d'écran ou un logo et cliquez dessus. L'outil lit **un seul pixel**, celui sous votre clic, et l'affiche en HEX (`#1e88e5`) et en RGB (`rgb(30, 136, 229)`). **Copier** place le code HEX dans votre presse-papiers. Juste après le chargement, le pixel central est prélevé pour que vous voyiez tout de suite une valeur.

Chaque nouvelle couleur rejoint une rangée de huit échantillons récents au maximum. Cliquer sur un échantillon fait réapparaître son HEX et son RGB : vous pouvez ainsi prélever un bouton, sa bordure et le fond de la page, puis revenir à celui dont vous avez besoin.

Ce qu'elle ne fait pas, pour que vous ne le cherchiez pas :

- **Pas de moyenne.** C'est toujours un seul pixel, pas une moyenne sur 3×3 ou 5×5.
- **Pas de sortie HSL, CMJN ou Pantone** : uniquement HEX et RGB.
- **Pas de prélèvement hors de l'image.** Elle ne voit que le fichier que vous avez déposé, pas le reste de votre écran.

Des solutions de contournement pour chaque point sont données plus bas. Un détail encore : les images de plus de 16,7 mégapixels environ (une photo de téléphone de 48 MP, par exemple) sont réduites au chargement, et une note le signale. Sur ces images, chaque pixel cliqué est déjà un mélange de quelques pixels d'origine.

### Un pixel ou un échantillon moyenné

Un seul pixel convient parfaitement aux visuels en aplat : logos, captures d'interface, illustrations. Sur une photo, il peut induire en erreur, car les pixels voisins diffèrent à cause du bruit du capteur, de la texture et de la compression JPEG. Deux clics à quelques pixels d'écart sur un mur uni donnent souvent des codes HEX qui diffèrent de plusieurs unités sur chaque canal.

Si vous voulez la couleur typique d'une zone plutôt que celle d'un pixel :

1. Cliquez à trois ou quatre endroits de la zone et comparez les échantillons ; choisissez celui qui se situe au milieu de la fourchette.
2. Ou réduisez d'abord l'image avec [Redimensionner une image](/resize-image) : la réduction mélange les pixels voisins, chaque pixel d'une petite copie est donc en fait la moyenne d'un bloc de l'original. Prélevez ensuite sur la petite copie.

Évitez les bords. Le texte et les formes sont anticrénelés : les pixels le long d'un bord mélangent le premier plan et le fond, donc cliquer sur le contour d'une lettre donne une teinte intermédiaire qui n'existe nulle part dans le design.

### HEX, RGB et HSL

Les trois décrivent la même couleur sRGB ; seule l'écriture change.

| Format | Exemple | Où on l'utilise |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, chartes graphiques, réglages de thème |
| RGB | `rgb(30, 136, 229)` | CSS, boîtes de dialogue de couleur d'Office, curseurs des outils de design |
| HSL | `hsl(208, 79%, 51%)` | CSS ; pratique pour créer des variantes plus claires ou plus foncées |

La pipette donne le HEX et le RGB. Pour obtenir le HSL, collez le HEX dans le champ de couleur de Figma, de Photoshop ou des DevTools de votre navigateur et changez de format à cet endroit. Le HSL vaut l'étape supplémentaire quand vous avez besoin de déclinaisons d'une couleur de marque : gardez la teinte et la saturation, ne modifiez que la luminosité.

### Pourquoi la couleur prélevée peut différer de ce que vous voyez

**Profils colorimétriques.** L'image est dessinée sur un canvas dans l'espace colorimétrique sRGB, celui du navigateur par défaut et celui des codes HEX en CSS. Si le fichier porte un autre profil, le navigateur convertit chaque pixel en sRGB avant que l'outil le lise. Les photos d'iPhone sont marquées **Display P3**, et les captures d'écran sur Mac portent le profil de l'écran sur lequel elles ont été prises (Display P3 sur les MacBook récents, ou le profil propre à votre écran externe).

Nous l'avons vérifié dans Chrome : un PNG rempli avec la valeur `200, 60, 60` et marqué Display P3 se lit `#d92a34` (`217, 42, 52`), et non `#c83c3c`. Les mêmes valeurs dans un fichier sans profil se lisent `#c83c3c`. C'est correct : `#d92a34` est le code sRGB de l'apparence réelle de cette couleur P3. Mais cela signifie que le HEX ne correspondra ni aux valeurs brutes du fichier, ni à ce qu'affiche une application qui gère le P3, comme Photoshop quand il travaille en P3.

**Les couleurs hors sRGB sont écrêtées.** Le Display P3 contient des rouges et des verts plus saturés que ce que le sRGB peut décrire. Dans le même test, le rouge P3 pur et le rouge sRGB pur sont tous deux sortis en `#ff0000`, alors que le rouge P3 paraît nettement plus intense sur un écran P3. Si une couleur vive d'une photo semble plus forte que son échantillon, c'est pour cela : aucun code HEX sRGB ne peut la reproduire.

**Pixels transparents.** Un pixel entièrement transparent se lit `#000000`. Un pixel semi-transparent donne sa propre couleur sans le fond sur lequel il serait posé : un bleu transparent à 50 % se lit comme ce bleu, et non comme le mélange plus clair que vous voyez sur une page blanche. Prélevez dans la partie visible et pleine d'un logo.

### Copier les couleurs d'un site, d'une appli ou d'un jeu

Faites une capture d'écran (Windows : **Win + Maj + S** ; Mac : **Cmd + Maj + 4** ; iPhone : bouton latéral + volume haut ; la plupart des téléphones Android : marche/arrêt + volume bas) et déposez-la ici.

- Night Shift, l'éclairage nocturne et True Tone teintent ce que vous *voyez* : un échantillon peut donc paraître décalé à côté de l'original à l'écran. Comparez les couleurs avec ces fonctions désactivées.
- Le mode sombre d'un site est un tout autre jeu de couleurs : faites la capture du thème que vous voulez vraiment.
- Dans les jeux, prélevez sur un élément d'interface en aplat (une barre de vie, un panneau de menu), pas sur la scène 3D : l'éclairage, le brouillard et le post-traitement font varier la couleur d'une image à l'autre.
- Pour un site web, la vraie valeur se trouve dans le CSS. Clic droit sur l'élément → **Inspecter** et lisez-y la valeur `color` ou `background-color` : elle est exacte, alors qu'une capture d'écran n'en est qu'un rendu.

### Prélever des couleurs hors de l'image

Chrome et Edge sur ordinateur (version 95 et suivantes) prennent en charge l'**API EyeDropper**, qui permet à une page web de prélever n'importe quel pixel de votre écran. Firefox, Safari et les navigateurs mobiles ne la prennent pas en charge, et cet outil ne l'utilise pas. Vous pouvez utiliser à la place :

- **DevTools de Chrome/Edge :** ouvrez n'importe quel échantillon de couleur dans le panneau Styles et utilisez l'icône pipette.
- **Windows :** le **Color Picker** de PowerToys, raccourci par défaut **Win + Maj + C**. Il copie le HEX par défaut et garde un historique de 20 couleurs.
- **Mac :** le **Colorimètre numérique** (Applications → Utilitaires). Réglez le menu local sur sRGB pour que les valeurs correspondent au CSS, et copiez avec **Maj + Cmd + C**.

### Vérifier le contraste pour l'accessibilité

Si vous prélevez une couleur de texte et son fond, vérifiez la paire selon les WCAG avant de l'utiliser :

| Niveau | Texte normal | Grand texte (18 pt et plus, ou 14 pt et plus en gras) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Les icônes, les bordures de champs et les autres éléments d'interface doivent atteindre 3:1 par rapport à ce qui les entoure. Les seuils ne sont pas arrondis : 4,49:1 échoue au niveau AA. Prélevez les deux couleurs ici, collez les deux codes HEX dans un vérificateur de contraste et, si le ratio est insuffisant, foncez le texte en baissant de quelques points la luminosité HSL. Prélevez les couleurs de texte au milieu du trait d'une lettre, pas sur le bord, sinon l'anticrénelage fera paraître le contraste plus faible qu'il ne l'est.

### Outils associés

- Détourer le sujet, puis l'échantillonner sans le fond : [Supprimer le fond d'une image](/remove-background).
- Isoler un petit détail pour cliquer dessus plus facilement : [Recadrer une image](/crop-image).
- Utiliser une couleur prélevée comme fond de l'icône Apple touch dans le [Générateur de favicon](/favicon-generator).
