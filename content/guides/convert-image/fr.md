---
title: "JPG, PNG, WebP ou AVIF : quel format d'image choisir"
updated: 2026-10-07
---

### Quel format pour quel usage

- **JPG** — les photos à partager, imprimer ou envoyer partout. Fichiers légers, lisibles partout, pas de transparence.
- **PNG** — captures d'écran, logos, visuels avec du texte, tout ce qui a un fond transparent. Sans perte, donc lourd pour une photo.
- **WebP** — les images de sites web. Nettement plus léger que le JPG à qualité comparable, avec transparence. Tous les navigateurs actuels l'affichent, mais certains logiciels anciens et formulaires d'envoi le refusent encore.
- **AVIF** — encore plus léger, mais l'encodage reste peu disponible et beaucoup d'applications ne l'ouvrent pas encore.
- **GIF** — l'ancien format des animations simples, limité à 256 couleurs.

| Format | Transparence | Poids d'une photo | S'ouvre dans | Idéal pour |
|---|---|---|---|---|
| JPG | Non | Léger | Tout | Photos |
| PNG | Oui | Lourd (sans perte) | Tout | Visuels, captures, logos |
| WebP | Oui | Plus léger que JPG | Navigateurs récents, la plupart des applis | Sites web |
| AVIF | Oui | Le plus léger | Navigateurs récents, moins d'applis | Sites web, si pris en charge |
| GIF | Tout ou rien | Lourd, 256 couleurs | Tout | Animation simple |

### Ce que ce convertisseur peut produire

Vous pouvez convertir en JPG, PNG, WebP et AVIF. L'encodage est fait par votre navigateur, donc les options disponibles en dépendent :

- **JPG et PNG** fonctionnent dans tous les navigateurs.
- **WebP** fonctionne dans Chrome, Edge et Firefox. Dans certains navigateurs, Safari en particulier, l'option est grisée car le navigateur ne sait pas écrire de WebP.
- **AVIF** : la plupart des navigateurs savent l'afficher mais pas le créer, l'option est donc généralement désactivée et signalée comme non prise en charge. Le convertisseur ne vous donne jamais un PNG renommé en `.avif` : si le navigateur ne peut pas produire le vrai format, il vous le dit.

En entrée, tout ce que votre navigateur sait ouvrir fonctionne : JPG, PNG, WebP, GIF, BMP, SVG, ICO et AVIF. Un GIF animé est converti à partir de sa première image. Un SVG est rendu à 2048 px sur son plus grand côté. Pour les photos d'iPhone en HEIC, utilisez le convertisseur dédié [HEIC en JPG](/heic-to-jpg).

### Transparence

Le JPG ne gère pas la transparence. En convertissant un logo PNG ou un détourage en JPG, les zones transparentes deviennent **blanches** (et non noires, comme avec certains convertisseurs). PNG, WebP et AVIF conservent la transparence telle quelle.

S'il vous faut d'abord un fond transparent, créez-le avec [Supprimer l'arrière-plan](/remove-background) et enregistrez en PNG ou WebP.

### Qualité et conversions successives

JPG, WebP et AVIF sont des formats avec perte ; le convertisseur les enregistre à 92 % de qualité, ce qui garde les photos visuellement nettes. Chaque nouvel enregistrement avec perte en retire un peu plus : convertissez à partir du meilleur original possible, pas d'une copie de copie.

Convertir un JPG en PNG ne rend pas la qualité perdue — le fichier devient seulement plusieurs fois plus lourd. Ne le faites que si un logiciel ou un formulaire exige du PNG. Dans l'autre sens, une photo enregistrée en PNG maigrit beaucoup en JPG ou en WebP.

Il n'y a pas de curseur de qualité ici. Si le fichier doit respecter une limite, convertissez d'abord, puis passez par [Compresser une image](/compress-image).

### Conversion par lot

Sélectionnez plusieurs fichiers à la fois : ils sont tous convertis dans le même format et téléchargés dans un seul ZIP. Les fichiers portant le même nom reçoivent un numéro au lieu de s'écraser. Changer le format cible relance la conversion de tout le lot.

### Limites à connaître

- Les images de plus de 16,7 mégapixels environ sont réduites à cette taille (la limite du canvas de Safari sur iPhone, appliquée partout) ; un message vous le signale.
- Les métadonnées EXIF — appareil, date, GPS — ne sont pas reprises. Pour les supprimer volontairement sans conversion, utilisez [Supprimer les métadonnées](/remove-metadata).
- Tout se passe dans votre navigateur ; les fichiers ne sont jamais envoyés.

Pour une paire précise, les pages dédiées vont plus vite : [PNG en JPG](/convert-image), [JPG en PNG](/convert-image), [WebP en JPG](/convert-image), [JPG en WebP](/convert-image), [AVIF en JPG](/convert-image).
