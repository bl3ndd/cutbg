---
title: Cómo funciona la compresión de imágenes y hasta dónde llegar
updated: 2026-10-07
---

### Dos formas de comprimir

La herramienta tiene dos modos y cada uno sirve para algo distinto:

- **Calidad**: eliges un nivel de calidad (70 % por defecto) y cada imagen se vuelve a codificar con ese ajuste. Es lo ideal cuando solo quieres archivos más ligeros para una web, un chat o un archivo personal, sin una cifra exacta.
- **Tamaño objetivo**: escribes un límite en KB y la herramienta busca la calidad más alta que todavía cabe. Úsalo cuando un formulario, un portal o el correo te imponen un máximo.

Los dos modos aceptan lotes completos. Con varios archivos verás la lista de tamaños antes y después y un único ZIP para descargar.

### Qué pasa con cada formato

| Subes | Modo calidad | Modo tamaño objetivo |
|---|---|---|
| JPG | Sigue siendo JPG | Sigue siendo JPG |
| WebP | Sigue siendo WebP (si tu navegador puede codificarlo) | Sigue siendo WebP (misma condición) |
| PNG con transparencia | Sigue siendo PNG | Sigue siendo PNG; solo pueden reducirse sus píxeles |
| PNG sin transparencia | Sigue siendo PNG | Pasa a JPG, mucho más ligero para fotos |
| Otros formatos que abra tu navegador | Pasan a JPG | Pasan a JPG (PNG si tienen transparencia) |

El PNG no tiene pérdida, así que un control de calidad apenas lo afecta. Por eso un PNG que casi no baja en modo calidad suele reducirse muchísimo en modo tamaño objetivo: si no tiene píxeles transparentes, se guarda como JPG. Si necesitas conservar la transparencia con un archivo más pequeño, [PNG a WebP](/convert-image) suele ser mejor camino.

### Cómo llega al tamaño objetivo

Los tamaños se cuentan en kilobytes decimales: un objetivo de 200 KB son 200 000 bytes. Así el archivo cumple el límite tanto si la web cuenta 1 KB como 1000 bytes como si lo cuenta como 1024. (El panel de resultados usa unidades de 1024 bytes, por lo que un archivo justo en el límite aparece un poco por debajo: 200 000 bytes se muestran como 195 KB).

La búsqueda tiene dos pasos:

1. Prueba calidades entre el 92 % y el 40 % y se queda con la más alta que cabe.
2. Si ni siquiera al 40 % cabe, reduce el ancho y el alto y vuelve a intentarlo, en lugar de bajar del 40 %, donde el JPG se llena de bloques visibles.

Es decir, un objetivo pequeño sobre una foto grande te da una imagen más pequeña, no una imagen destrozada. Si un archivo no puede llegar al objetivo (es raro, sobre todo con límites mínimos en PNG con transparencia), verás un aviso junto al resultado.

### ¿Cuánto puede reducirse una foto de verdad?

Cifras aproximadas para una foto de móvil normal con calidad aceptable; las escenas con mucho detalle (hojas, grava, multitudes) necesitan más bytes y los fondos lisos, menos.

- **50 KB**: unos 700–900 px en el lado largo
- **100 KB**: unos 1000–1300 px
- **250 KB**: unos 1600–2000 px
- **1 MB**: 3000 px o más
- **2 MB o más**: normalmente el original completo de 12 megapíxeles

Para los límites más habituales hay páginas listas: [50 KB](/compress-image), [100 KB](/compress-image-to-100kb), [200 KB](/compress-image), [500 KB](/compress-image), [1 MB](/compress-image-to-1mb) y [2 MB](/compress-image-to-2mb).

### Primero redimensiona y el resultado será más limpio

El peso depende mucho más del número de píxeles que del nivel de calidad. Una foto de 4000 × 3000 tiene doce veces más píxeles que una de 1200 × 900. Si la imagen solo se va a ver en pantalla, rellena **Lado máximo** (por ejemplo 1600 o 2000 px) antes de comprimir: obtendrás un archivo más pequeño con una calidad más alta que si aprietas la foto a tamaño completo. Para medidas exactas, pasa antes por [Redimensionar imagen](/resize-image).

Recortar también ayuda: cada píxel de pared o de cielo que [recortas](/crop-image) es un píxel que no hay que guardar.

### Preguntas frecuentes

- **«El archivo apenas ha bajado».** Seguramente ya estaba bien comprimido o es un PNG con transparencia. Baja la calidad, fija un lado máximo o cambia al modo tamaño objetivo.
- **«¿Puede hacer una imagen más grande?»** No: comprimir solo reduce. Para aumentar los píxeles usa [Redimensionar imagen](/resize-image).
- **«No se abre la foto de mi iPhone».** Conviértela antes con [HEIC a JPG](/heic-to-jpg) y luego comprímela.
- **«¿Se conserva la ubicación?»** Al volver a codificar se escribe un archivo nuevo sin el bloque EXIF original. Para revisarlo o quitarlo por separado, usa el [visor EXIF](/exif-viewer) o [Eliminar metadatos](/remove-metadata).

Todo ocurre en tu navegador: las imágenes no se suben a ningún servidor, así que incluso un lote grande solo está limitado por la memoria de tu dispositivo.
