---
title: Couper un PDF en pages ou par plages
updated: 2026-10-07
---

### Deux façons de couper un PDF

Quand vous déposez un PDF dans la zone ci-dessus, l'outil affiche son nombre de pages et propose deux modes :

- **Chaque page séparément** — chaque page devient un PDF d'une seule page. Vous les récupérez toutes dans un ZIP, nommées d'après l'original : `rapport-page-1.pdf`, `rapport-page-2.pdf`, etc.
- **Extraire des pages** — vous indiquez les pages voulues, et elles sont copiées dans **un seul nouveau PDF**.

Tout se passe dans votre navigateur. Le fichier est lu sur votre appareil et n'est jamais envoyé en ligne — appréciable quand il s'agit d'un contrat, d'un relevé bancaire ou d'un compte rendu médical.

### Écrire une plage de pages

Le champ accepte des numéros de page et des intervalles séparés par des virgules. Les espaces sont ignorés.

| Vous tapez | Vous obtenez |
|---|---|
| `3` | Seulement la page 3 |
| `1-5` | Les pages 1 à 5 |
| `1-3,7` | Les pages 1, 2, 3 et 7 |
| `2,4,6,8` | Uniquement ces quatre pages |
| `10-12, 15-20` | Deux blocs réunis dans un fichier |

Quelques règles qui évitent de recommencer :

- Les pages se comptent à partir de **1**, comme dans la case de page de votre lecteur PDF — pas selon le numéro imprimé en bas de page, qui peut commencer plus loin (couverture, sommaire).
- Les pages sortent toujours **dans leur ordre d'origine**. Taper `5,1` donne la page 1 puis la page 5. Répéter une page ne la duplique pas.
- Un numéro au-delà de la dernière page affiche une erreur claire avec la plage valide, au lieu d'un fichier cassé.

### Quel mode pour quel besoin

- **N'envoyer que la partie utile.** Extrayez `4-6` d'un contrat de 40 pages et joignez un petit fichier plutôt que le document entier.
- **Formulaires qui veulent un document par fichier.** Les dossiers en ligne demandent souvent la pièce d'identité, un justificatif de domicile et une fiche de paie séparément. S'ils ont été scannés dans un seul PDF, utilisez *Chaque page séparément* et piochez dans le ZIP.
- **Imprimer une partie du document.** Une plage extraite donne un fichier à envoyer à l'imprimeur ou à un collègue sans préciser « imprime seulement les pages 12 à 18 ».
- **Passer sous la limite d'un e-mail.** Coupez en deux plages (`1-50` et `51-100`) et envoyez-les séparément. Si les pages sont des scans lourds, [Compresser un PDF](/compress-pdf) peut suffire.

### Ce qui est conservé

Les pages sont copiées telles quelles : le texte reste sélectionnable, les images gardent leur résolution, le format et l'orientation ne changent pas. Les liens internes, les signets et les champs de formulaire liés au reste du document peuvent disparaître, puisque les pages qu'ils visent ne sont plus dans le fichier.

### PDF protégés par mot de passe

Si le PDF est chiffré, l'outil vous le dit tout de suite au lieu de produire des pages vides. Ouvrez-le dans votre lecteur avec le mot de passe, faites **Imprimer → Enregistrer au format PDF** (ou « Microsoft Print to PDF » sous Windows) pour créer une copie non protégée, puis coupez cette copie.

### Sur téléphone

L'outil fonctionne dans les navigateurs mobiles. Sur iPhone, le ZIP des pages arrive dans l'app Fichiers (Téléchargements) — touchez-le pour le décompresser. Sur Android, il va dans Téléchargements, et la plupart des gestionnaires de fichiers ouvrent les ZIP directement. Pour une ou deux pages, *Extraire des pages* est plus simple sur mobile : vous obtenez un seul PDF au lieu d'un ZIP.

### Autres outils PDF

- Rassembler des pages ou combiner plusieurs fichiers : [Fusionner des PDF](/merge-pdf).
- Retirer quelques pages et garder le reste dans un fichier : [Supprimer des pages PDF](/delete-pdf-pages).
- Redresser des scans de travers avant de couper : [Faire pivoter un PDF](/rotate-pdf).
- Besoin des pages en images ? [PDF en JPG](/pdf-to-jpg).
