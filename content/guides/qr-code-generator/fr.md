---
title: "Des QR codes qui n'expirent jamais : types, taille d'impression et contenu"
updated: 2026-11-30
---

### Ce que crée le générateur

Choisissez un type, remplissez les champs, et l'aperçu se redessine pendant la saisie. Il y a six types :

- **Lien** : une adresse web. Si vous tapez `example.com` sans `https://`, il est ajouté pour vous ; sinon, beaucoup d'appareils photo de téléphone affichent le code comme du texte brut au lieu de proposer de l'ouvrir.
- **Texte** : tout le reste, encodé exactement tel que saisi : une note, un numéro de série, un court message.
- **Wi-Fi** : nom du réseau, mot de passe et type de sécurité. Le téléphone propose de rejoindre le réseau sans que personne ne tape le mot de passe.
- **Contact** : une fiche contact (vCard 3.0) : nom, téléphone, e-mail, entreprise, poste, site web, adresse. Le téléphone propose de l'enregistrer comme nouveau contact.
- **E-mail** : ouvre un nouvel e-mail avec l'adresse et, si vous le souhaitez, l'objet et le texte déjà remplis.
- **SMS** : ouvre un SMS vers un numéro, avec éventuellement le message déjà rédigé.

Vous pouvez télécharger un **PNG** (1024 × 1024 px) ou un **SVG**, qui reste net à n'importe quelle taille. Vous pouvez changer la couleur du code et du fond, la marge et la correction d'erreurs, et ajouter un logo au centre.

Ce qu'il ne fait pas, pour que vous ne le cherchiez pas :

- **Pas de codes dynamiques.** Impossible de changer la destination d'un code une fois imprimé (on explique pourquoi plus bas).
- **Pas de statistiques de scans.** Personne ne compte les scans : ni nous, ni un lien de suivi.
- **Pas de génération en masse** de centaines de codes depuis un tableur. Un code à la fois.

### Statique ou dynamique : pourquoi ceux-ci n'expirent jamais

Il existe deux sortes de QR codes. Un code **statique** contient le contenu lui-même : le lien, le mot de passe Wi-Fi ou la fiche contact est inscrit dans le motif noir et blanc. Un code **dynamique** contient un lien court vers un service, qui redirige ensuite vers votre vraie adresse. C'est cette redirection qui permet de modifier la destination plus tard et de compter les scans, et c'est aussi pour ça que le code cesse de fonctionner si le service ferme, ou si un essai gratuit se termine et que la redirection est coupée.

Tous les codes ici sont statiques. Rien ne s'intercale entre le code et son contenu, donc il fonctionne tant que le contenu fonctionne : un lien marche tant que la page est en ligne, un code Wi-Fi marche jusqu'à ce que vous changiez le mot de passe. Le revers, c'est qu'une faute de frappe est définitive. Scannez l'aperçu avec votre téléphone avant d'imprimer une série.

### Ce que contient vraiment chaque type

Les formats sont les formats standard que comprennent les appareils photo des téléphones, vous pouvez donc vérifier ce que contient un code :

| Type | Encodé sous la forme |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Contact | `BEGIN:VCARD` … `END:VCARD`, version 3.0 |
| E-mail | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Quelques détails qui font que les codes se scannent correctement :

- Dans les codes Wi-Fi, les caractères `\ ; , : "` présents dans le nom du réseau ou le mot de passe sont échappés avec une barre oblique inverse. Sans ça, un mot de passe comme `cafe;2024` serait coupé au point-virgule, et le téléphone essaierait le mauvais mot de passe.
- **Réseau masqué** ajoute `H:true` pour que le téléphone cherche un réseau qui ne diffuse pas son nom.
- Un réseau ouvert (sécurité « Aucune ») n'a pas de mot de passe du tout.
- Les champs de contact vides sont omis, ce qui réduit la taille du code. Les espaces, tirets et parenthèses sont retirés des numéros de téléphone.

### Quelle taille prend le code

Plus vous encodez de données, plus le code a besoin de carrés (modules). Mesuré sur ce générateur :

| Contenu | Taille | L | M | Q | H |
|---|---|---|---|---|---|
| Lien court | 23 octets | 25 | 25 | 29 | 29 |
| Lien vers une page | 39 octets | 29 | 29 | 33 | 37 |
| Lien avec paramètres de suivi | 108 octets | 41 | 45 | 49 | 57 |
| Réseau Wi-Fi | 44 octets | 29 | 33 | 33 | 37 |
| Contact avec nom, entreprise, téléphone, e-mail, site web | 157 octets | 49 | 53 | 61 | 69 |

Les chiffres sont des modules par côté, sans la marge. Un seul code peut contenir au maximum 2 953 octets en L et 1 273 en H. Au-delà, le générateur vous indique que les données sont trop longues.

Les lettres hors de l'alphabet latin prennent plus de place : un caractère thaï ou japonais pèse 3 octets, donc une phrase en thaï donne un code plus dense qu'une phrase anglaise de même longueur.

### Impression : taille, marge, contraste

**La règle empirique du 10:1.** Un téléphone peut scanner à environ dix fois la largeur du code. Un code lu à 30 cm (carte de visite, menu) doit faire environ 3 cm ; à 1 m (affiche), environ 10 cm ; à 3 m (vitrine), environ 30 cm. C'est un minimum. Sous un faible éclairage ou avec des téléphones anciens, prévoyez plus grand.

**La taille des modules compte plus que celle du code.** À 3 cm de large, un code de lien à 29 modules a des modules d'environ 1 mm, ce qui est très sûr. Une fiche contact à 69 modules au niveau H descend à des modules d'environ 0,43 mm, à la limite pour une imprimante bon marché. Si un code de contact sort trop dense, retirez les champs inutiles, baissez la correction d'erreurs ou imprimez-le plus grand.

**PNG ou SVG.** Le PNG fait 1024 px de large, ce qui suffit pour les écrans et pour des impressions jusqu'à environ 8,7 cm à 300 dpi. Pour plus grand, ou quand un imprimeur demande un fichier vectoriel, prenez le SVG.

**Gardez la marge.** La norme demande une bordure vide de quatre modules autour du code, et c'est la valeur par défaut ici. Les lecteurs s'en servent pour repérer les bords du code. La rogner, ou coller du texte ou un cadre contre le code, est une raison fréquente pour laquelle un code imprimé ne se scanne pas. Ne la mettez à 0 que si vous ajoutez vous-même l'espace blanc dans votre mise en page.

**Foncé sur clair.** Les lecteurs comparent la luminosité, pas la teinte. Le générateur vous avertit quand le code est plus clair que le fond (un code inversé que beaucoup de lecteurs ne savent pas lire) ou quand le contraste est inférieur à 3:1. Un code bleu marine sur blanc, ça va. Un code bleu moyen sur gris moyen, non, même s'il vous paraît lisible.

### Correction d'erreurs et logos

La correction d'erreurs, ce sont des données redondantes qui permettent au lecteur de reconstituer une partie abîmée ou masquée du code : environ **7 % en L, 15 % en M, 25 % en Q et 30 % en H**. Plus de correction, c'est un code plus dense. M est la valeur par défaut parce qu'il encaisse l'usure normale sans surcharger le code.

Quand vous ajoutez un logo, il occupe 20 % de la largeur du code et repose sur une pastille de la couleur du fond. La correction d'erreurs passe alors sur **H** et y reste jusqu'à ce que vous retiriez le logo. Le logo est recadré en carré à partir du centre. Un logo avec son propre fond rend généralement mieux si vous [supprimez l'arrière-plan](/remove-background) d'abord ou en faites une [version ronde](/circle-crop).

Un logo consomme une partie de la marge de correction d'erreurs, qui a alors moins de place pour la saleté, les plis et les reflets. Testez toujours le scan du code imprimé, pas seulement à l'écran.

### Confidentialité

Tout se passe dans votre navigateur. Les mots de passe Wi-Fi, numéros de téléphone et liens ne sont envoyés nulle part : aucun serveur ne génère le code, et il n'y a pas de compte.

Pour mettre plusieurs codes sur une feuille à imprimer, téléchargez-les en PNG et assemblez-les avec [image en PDF](/image-to-pdf).
