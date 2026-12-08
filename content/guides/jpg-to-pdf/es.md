---
title: Convierte escaneos, tickets y fotos de documentos en un solo PDF
updated: 2026-11-13
---

### Para qué sirve esta herramienta

El caso típico: has fotografiado o escaneado unas cuantas páginas, como un formulario firmado, los tickets para una nota de gastos o las páginas de un documento de identidad o un certificado, y alguien quiere **un solo PDF**. Elige los archivos JPG o PNG, y cada uno se convierte en una página de un único PDF que se descarga como `images.pdf`.

### Pasos

1. Haz clic en **Elegir imágenes** y selecciona todas las páginas a la vez (Ctrl/Cmd-clic o Mayús-clic), o arrástralas al recuadro.
2. Mira la línea bajo el botón: indica cuántas imágenes se eligieron, una página cada una.
3. Elige un tamaño de página (ver abajo). El PDF se vuelve a crear cada vez que lo cambias.
4. Descárgalo, ábrelo y repásalo antes de enviarlo.

### Que las páginas salgan en orden

Las páginas aparecen **en el orden en que el navegador entrega los archivos**. No hay pantalla para reordenar arrastrando, así que prepara el orden antes de elegir los archivos:

- **Nombra los archivos con ceros a la izquierda**, como `01.jpg`, `02.jpg` … `10.jpg`. Sin los ceros, `10.jpg` puede quedar antes que `2.jpg`.
- **Selecciónalos en una carpeta ordenada por nombre**, y luego selecciónalos todos a la vez.
- **Revisa el resultado.** Si una página está fuera de sitio, normalmente es más rápido corregir el nombre y volver a elegir los archivos que editar el PDF después.
- **¿Se te olvidó una página?** Vuelve a elegir el conjunto completo. Una selección nueva sustituye a la anterior, no se suma a ella.

Para juntar este PDF con otro PDF (por ejemplo, una carta de presentación más unos anexos escaneados), crea primero este y luego combina los dos con [Unir PDF](/merge-pdf).

### Tamaño de página: A4, Carta o «Igual que la imagen»

| Opción | Página | Dónde va la imagen |
|---|---|---|
| **A4** (por defecto) | 210 × 297 mm | Ajustada dentro de márgenes de 0,5″ (12,7 mm), centrada, sin deformar |
| **Carta (EE. UU.)** | 8,5 × 11 in | Igual, en papel Carta |
| **Igual que la imagen** | Exactamente la forma de la imagen | Ocupa la página de borde a borde, sin márgenes |

Con A4 y Carta, la página **se pone apaisada sola** cuando la imagen es más ancha que alta, así que un ticket de lado o la foto de una hoja de cálculo ancha no se encoge dentro de una página vertical.

Usa **A4/Carta** cuando el PDF pueda imprimirse o el destinatario espere páginas normales. Todas las páginas salen del mismo tamaño, sean como sean las fotos. Usa **Igual que la imagen** para escaneos bien recortados en los que no quieres bordes blancos. La página se dimensiona como si la imagen se mostrara a 96 DPI, así que un escaneo de 1240 × 1754 px se convierte en una página de 12,9 × 18,3 in. En pantalla no pasa nada, y al imprimir la opción «ajustar a la página» se encarga.

### Calidad y tamaño del archivo

Los JPG **se meten en el PDF tal cual**, byte a byte, sin volver a comprimirlos. De ahí salen dos cosas:

- **Las páginas se ven exactamente igual de nítidas que tus fotos.** No hay desenfoque extra ni artefactos JPEG.
- **El PDF pesa más o menos lo que todas tus imágenes juntas.** Diez fotos de móvil de 3 MB dan un PDF de unos 30 MB. Es demasiado para muchos formularios de subida, y supera el límite de adjuntos de 25 MB de Gmail personal.

Para obtener un PDF más pequeño, reduce antes las fotos con [Comprimir imagen](/compress-image) (la foto de un documento a 1600 px en el lado largo suele seguir leyéndose bien), o crea el PDF y pásalo después por [Comprimir PDF](/compress-pdf), que vuelve a renderizar cada página a menor resolución.

Los PNG se reempaquetan sin pérdida, así que pueden salir más grandes o más pequeños que el PNG original, pero nunca pierden calidad.

### Fotos hechas de lado

Los móviles suelen guardar la foto de lado dentro del archivo, con un indicador que les dice a los visores que la giren. La herramienta lee ese indicador (orientación EXIF) en los JPG y gira la página para que coincida, también sin recodificar. Si una página sigue saliendo de lado, es que la foto en sí se hizo de lado. Gira la imagen con [Rotar y voltear imagen](/rotate-image) y vuelve a crear el PDF, o gira el archivo terminado con [Rotar PDF](/rotate-pdf).

### Consejos para documentos fotografiados

- **Recorta hasta el papel.** Una mesa, una mano o una sombra alrededor de la página ocupan espacio y quedan descuidadas al imprimir. [Recortar imagen](/crop-image) te lleva unos segundos por página.
- **Dispara recto desde arriba** con luz uniforme. La herramienta no endereza páginas ni corrige la perspectiva.
- **El texto no se podrá buscar.** Esto crea un PDF solo de imágenes, sin OCR. Si el destinatario necesita copiar texto, eso es otra herramienta.

### ¿No solo JPG?

El selector de archivos muestra JPG y PNG. Para WebP, GIF, fotos HEIC de iPhone o una mezcla de formatos en un solo PDF, usa [Imagen a PDF](/image-to-pdf). Funciona con el mismo motor, pero acepta cualquier imagen que tu navegador pueda abrir.
