---
title: "Imagen para publicación de LinkedIn 1200×627: vistas previas de enlaces, fotos y desenfoque"
updated: 2026-11-13
---

### Qué genera este preajuste

Una imagen de exactamente **1200 × 627 píxeles**, el formato horizontal 1,91:1 que usa LinkedIn para las vistas previas de enlaces y las publicaciones con enlace.

- **Rellenar (recortar)**, la opción por defecto. Tu imagen se escala hasta cubrir todo el marco, y lo que sobra se recorta por igual por ambos lados (arriba y abajo en la mayoría de las fotos).
- **Ajustar (sin recortar)**: la imagen entera se escala para caber dentro del marco y el resto se rellena: en **blanco** si el resultado es JPG, **transparente** si es PNG o WebP.
- **El formato sigue al de tu archivo:** un JPG sigue siendo JPG con calidad del 92 %, un PNG sigue siendo PNG y un HEIC de iPhone pasa a JPG. En Safari, un WebP sale como JPG (o PNG si tiene transparencia), porque Safari no puede guardar WebP.
- **Los metadatos se eliminan** (EXIF, GPS) y el archivo se llama, por ejemplo, `slide-linkedin-post.jpg`.

### ¿Qué tamaño de LinkedIn necesitas de verdad?

LinkedIn tiene reglas distintas para cada tipo de imagen. Esto es lo que dicen sus páginas de ayuda (consultadas en noviembre de 2026):

| Uso | Especificación de LinkedIn | Límite de archivo |
|---|---|---|
| Vista previa de enlace (`og:image` en tu web) | mínimo 1200 × 627, proporción recomendada 1,91:1 | 5 MB |
| Imagen en una publicación de página de empresa con URL | 1,91:1 (1200 × 627), más de 200 px de ancho | 3 MB, PNG o JPEG |
| Foto subida a una publicación personal | al menos 552 × 276; se recomiendan 1080 px de ancho; proporción de 3:1 a 4:5 | 5 MB |
| Anuncio patrocinado de una sola imagen | 1200 × 628 horizontal, 1200 × 1200 cuadrada, 720 × 900 vertical (4:5) | 5 MB, JPG/PNG/GIF |

Lo que significa en la práctica:

- **¿Compartes un enlace o configuras la imagen de vista previa de tu propia web o blog?** 1200 × 627 es el tamaño correcto: es el mínimo que indica LinkedIn para `og:image`. Este preajuste está hecho para eso.
- **¿Subes una foto directamente a una publicación?** 1200 × 627 está permitido (1,91:1 entra en el rango de 3:1 a 4:5), pero es el formato más bajo del feed. Las imágenes cuadradas y verticales ocupan más altura de pantalla, sobre todo en el móvil. Para imágenes cuadradas o verticales 4:5 de 1080 px de ancho, los preajustes [1080 × 1080](/resize-image-instagram-post) y [1080 × 1350](/resize-image) generan justo esos tamaños: el nombre dice Instagram, pero lo que importa son los píxeles.
- **¿Banner del perfil?** Es otro formato: [banner de LinkedIn, 1584 × 396](/resize-image).

LinkedIn centra y recorta para encajar las imágenes que quedan fuera del rango de 3:1 a 4:5. Ten en cuenta también que, una vez publicadas, las fotos no se pueden editar ni redimensionar: corrige la imagen antes de publicar.

### Vistas previas de enlaces vs. imágenes subidas

Se comportan de forma distinta, y confundirlas causa la mayoría de las quejas de «sale la imagen equivocada».

**Vista previa de enlace.** Cuando pegas una URL, LinkedIn descarga la página y lee sus etiquetas Open Graph. La imagen sale del `og:image` de la web, no de tu ordenador. Para cambiarla, el propietario del sitio sustituye esa imagen (idealmente 1200 × 627 y menos de 5 MB) y luego actualizas la copia de LinkedIn con **Post Inspector**: introduce la URL y revisa la vista previa. La actualización solo afecta a publicaciones nuevas; las existentes mantienen su vista previa antigua. Si una imagen correcta sigue sin aparecer, LinkedIn dice que puede que el sitio le esté impidiendo descargar la imagen, o que la imagen esté en un directorio protegido.

**Imagen subida.** Cuando adjuntas una imagen, se muestra ese archivo, con el tamaño y el formato que subiste (dentro de los límites de proporción de LinkedIn). Este preajuste sirve para los dos casos, pero solo el de la imagen subida depende directamente de ti.

### Qué recorta Rellenar de tu imagen

1,91:1 es un formato ancho, así que la mayoría de las imágenes pierden algo:

| Original | Rellenar (recortar) | Ajustar (sin recortar) |
|---|---|---|
| Diapositiva o captura de 1920 × 1080 (16:9) | se recorta cerca del 7 % de la altura | 1115 × 627, barras de unos 43 px a cada lado |
| Foto de móvil de 4032 × 3024 (4:3) | se recorta el 30 % de la altura | 836 × 627, barras de 182 px a cada lado |
| Foto vertical de 3024 × 4032 | se recorta el 61 % de la altura | 470 × 627, barras de 365 px a cada lado |
| Cuadrada de 1080 × 1080 | se recorta el 48 % de la altura | 627 × 627, barras de 287 px a cada lado |

Para diapositivas y capturas 16:9, Rellenar casi no cuesta nada. Para fotos verticales, Rellenar solo conserva una franja del medio, y Ajustar deja barras grandes. Mejor: recorta primero la parte que quieres en [Recortar imagen](/crop-image) (16:9 es la proporción predefinida más cercana ahí; Rellenar recorta el pequeño resto), o publica la foto en vertical.

Las barras de Ajustar son blancas en un JPG. Sobre una tarjeta blanca del feed parece intencionado; en modo oscuro, no. Si te molesta, parte de un PNG (las barras quedan transparentes) o recorta en su lugar.

### Por qué las imágenes de LinkedIn se ven borrosas

- **El original era demasiado pequeño.** La propia ayuda de LinkedIn señala que las fotos pequeñas y de baja resolución pueden verse con poca calidad. Este preajuste amplía una imagen pequeña a 1200 × 627, pero ampliar solo estira los píxeles: no puede añadir detalle. Parte de al menos 1200 px de ancho.
- **Texto pequeño.** Las diapositivas e infografías con texto diminuto se vuelven ilegibles en el móvil, donde la imagen se muestra a una fracción de 1200 px. Menos palabras, letra más grande.
- **Guardar una y otra vez.** Una captura de una captura, o un JPG que varias apps han vuelto a guardar, acumula artefactos de compresión. Exporta la diapositiva o el diseño original directamente a PNG o JPG y redimensiona una sola vez.
- **Formato equivocado.** Si la imagen no coincide con el formato en que se muestra, LinkedIn la vuelve a recortar o escalar. Subir el tamaño exacto evita un segundo redimensionado.

Un JPG de 1200 × 627 al 92 % queda muy por debajo de todos los límites de la tabla de arriba. Un PNG de ese tamaño tampoco puede superar 5 MB (sin comprimir, 1200 × 627 RGBA son unos 3 MB), aunque una foto con mucho ruido guardada como PNG podría acercarse al límite de 3 MB de las páginas: usa JPG para fotos. Si necesitas que pese menos, [Comprimir imagen](/compress-image) reduce el tamaño del archivo sin cambiar las dimensiones.

La imagen se procesa en tu navegador y nunca se sube.
