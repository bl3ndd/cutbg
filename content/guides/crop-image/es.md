---
title: Recortar imágenes — proporciones, tamaños y trucos
updated: 2026-10-07
---

### Recortar no es lo mismo que redimensionar

Se confunden constantemente. **Recortar** elimina parte de la imagen: te quedas con un rectángulo de los píxeles originales y descartas el resto. **Redimensionar** conserva la imagen entera pero cambia cuántos píxeles tiene. Si un formulario pide «1080 × 1080», normalmente necesitas las dos cosas: recortar a la forma correcta (1:1) y después redimensionar al número exacto de píxeles.

Esta herramienta hace lo primero, y sin reescalar: los píxeles dentro del recuadro se copian uno a uno, así que la zona recortada queda exactamente igual de nítida que en el original.

### Cómo recortar aquí

1. Arrastra una foto JPG, PNG, WebP o HEIC del iPhone.
2. Elige una proporción: **Libre**, **1:1**, **4:3**, **3:2** o **16:9**.
3. Arrastra dentro del recuadro para moverlo; arrastra el tirador redondo de la esquina inferior derecha para agrandarlo o reducirlo. Con una proporción elegida, el recuadro mantiene su forma.
4. Fíjate en el indicador bajo la imagen: muestra la selección en píxeles reales del original, por ejemplo `2400×1800 px`.
5. Pulsa **Recortar**, revisa la vista previa y descarga. El archivo lleva el sufijo `-cropped`.

El recuadro no puede ser más pequeño que el 5 % del ancho de la imagen: un recorte diminuto de una foto enorme se vería borroso de todas formas a tamaño normal.

### Qué proporción para qué

| Proporción | Uso habitual |
|---|---|
| 1:1 | Avatares, fotos de perfil, publicaciones cuadradas, miniaturas de producto |
| 4:3 | La mayoría de fotos de móvil ya son 4:3; presentaciones en proyectores antiguos |
| 3:2 | Copias de 10×15 cm, fotos de cámara réflex |
| 16:9 | Miniaturas de vídeo, diapositivas panorámicas, fondos de pantalla, banners web |
| Libre | Quitar un borde, dejar una captura en una sola ventana, documentos |

Los presets son horizontales (más anchos que altos). Para formatos verticales como 4:5 o 9:16, usa **Libre** y ajusta el recuadro con el indicador de píxeles: para 4:5, el alto debe ser 1,25 veces el ancho. Si el tamaño exacto en píxeles importa, los presets de redimensionado recortan por ti: [Instagram vertical](/resize-image) (1080 × 1350) e [Historia de Instagram](/resize-image-instagram-story) (1080 × 1920) rellenan el marco desde el centro.

### Qué pasa con el formato y la calidad

- **JPG sigue siendo JPG**, guardado de nuevo al 92 % de calidad. Un único guardado a ese nivel no se nota; evita recortar el mismo JPG diez veces seguidas.
- **PNG sigue siendo PNG**, sin pérdida, y las zonas transparentes siguen transparentes.
- **WebP sigue siendo WebP** en los navegadores que pueden escribirlo; Safari guarda PNG (si hay transparencia) o JPG.
- **HEIC** se decodifica en el navegador y se guarda como JPG.

Como la imagen se redibuja en un lienzo, el archivo recortado ya no lleva datos EXIF ni ubicación GPS. Las imágenes muy grandes (más de unos 16,7 megapíxeles) se reducen al abrirlas, porque los navegadores no pueden dibujar lienzos más grandes; aparece un aviso si ocurre.

### Consejos para un recorte mejor

- **Regla de los tercios.** Coloca los ojos, el horizonte o el objeto principal a un tercio de un borde en lugar de en el centro exacto: suele verse más natural.
- **Deja aire en los avatares.** Muchas webs muestran la foto de perfil en círculo, lo que corta las esquinas. Mantén la cara en el centro con margen alrededor.
- **Recorta antes de comprimir.** Menos píxeles significa un archivo más pequeño, así que recortar primero facilita llegar a objetivos como [50 KB](/compress-image) sin artefactos visibles.
- **Endereza primero.** Si la foto está de lado, corrígela con [Rotar imagen](/rotate-image) antes de recortar.

### Herramientas relacionadas

- [Redimensionar imagen](/resize-image): fija ancho y alto exactos después de recortar.
- [Recorte circular](/circle-crop): avatar redondo con esquinas transparentes; recorta antes aquí a 1:1 para elegir qué parte queda dentro del círculo.
- [Quitar fondo](/remove-background): recorta el sujeto en vez de recortar a su alrededor.
- [Desenfocar y pixelar imagen](/pixelate-image): oculta un detalle que no puedes dejar fuera del recorte.
- [Cuadrícula de Instagram](/instagram-grid): divide una foto panorámica en mosaicos para tu perfil.
