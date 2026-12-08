---
title: Comprimir una foto a 2 MB sin perder resolución
updated: 2026-10-07
---

### 2 MB suele bastar para la foto entera

A diferencia de límites pequeños como 100 KB, un tope de 2 MB rara vez te cuesta píxeles. Una foto de móvil típica de 12 megapíxeles (4000 × 3000) guardada como JPG de alta calidad pesa unos 2,5–5 MB; dejarla por debajo de 2 MB normalmente solo implica un nivel de calidad JPG algo menor, difícil de notar sin ampliar al 100 %.

Lo que puedes esperar, aproximadamente:

- **Foto de móvil de 12 MP**: cabe a resolución completa en la mayoría de los casos, con una calidad de alrededor del 70–85 %
- **Foto de cámara de 24 MP** (6000 × 4000): a menudo cabe a tamaño completo con una calidad más baja; las tomas con mucho detalle se reducen un poco
- **Modos de 48–200 MP de los móviles**: todo lo que supera unos 16,7 megapíxeles se escala primero al límite del lienzo del navegador (unos 4700 × 3500 para una foto 4:3) y después se comprime
- **Páginas escaneadas y capturas**: muy por debajo de 2 MB como JPG, incluso en alta resolución

Todo es aproximado: una foto de un bosque frondoso necesita más bytes que un retrato contra una pared.

### Dónde aparecen los límites de 2 MB

Es un valor por defecto muy habitual en formularios de subida: portales de documentos, solicitudes que piden un DNI o certificado escaneado, tickets de soporte, plataformas educativas y de trabajo, adjuntos de foros y chats y algunos campos de foto de perfil. Estos sistemas suelen guardar el original, así que una foto a resolución completa bien comprimida es mejor que una reducida en exceso.

### Cómo comprime esta página a 2 MB

- El objetivo es **2 000 000 bytes**: 2 MB contados en unidades decimales. El archivo cabe incluso en webs que cuentan 1 MB como 1 000 000 bytes exactos, y con margen en las que usan 1 048 576. El panel de resultados cuenta en unidades de 1024 bytes, así que lo muestra como unos **1,91 MB**; es normal.
- La herramienta prueba calidades del 92 % al 40 % y se queda con la más alta que cabe. Las dimensiones solo se reducen si al 40 % sigue sin caber, algo que casi nunca pasa con 2 MB.
- Un JPG, PNG o WebP que ya está por debajo del límite se devuelve sin tocar.

### Elegir el formato

- **JPG** es la respuesta correcta para fotos y escaneos. Se acepta en todas partes y cabe en 2 MB sin esfuerzo.
- **PNG** es el formato problemático. Una captura Full HD o un escaneo grande en PNG supera 2 MB con facilidad. Si no tiene transparencia, esta página lo guarda automáticamente como JPG. Si la tiene, sigue en PNG y puede reducirse de tamaño; [PNG a WebP](/convert-image) conserva la transparencia en un archivo más pequeño, si la web acepta WebP.
- **HEIC** de iPhone: conviértelo antes con [HEIC a JPG](/heic-to-jpg); muchos formularios no aceptan HEIC.

### ¿Necesitas un PDF de menos de 2 MB?

Los portales de documentos piden a menudo un PDF en lugar de una imagen. Comprime aquí primero tus escaneos o fotos y luego únelos con [JPG a PDF](/jpg-to-pdf). Los JPG se insertan en el PDF tal cual, sin recomprimir, así que unas páginas comprimidas dan un PDF pequeño. Si ya tienes un PDF pesado, usa [Comprimir PDF](/compress-pdf).

### ¿Puede hacer que un archivo llegue a 2 MB?

No. Búsquedas como «imagen de 2 MB» a veces vienen de formularios que exigen un tamaño *mínimo*, pero comprimir solo hace los archivos más pequeños. Un archivo de menos de 2 MB vuelve tal cual. Para hacerlo más grande, aumenta sus dimensiones con [Redimensionar imagen](/resize-image), o guárdalo como PNG con [JPG a PNG](/convert-image), que siempre pesa más que el JPG.

### Otros límites cercanos

Si el formulario permite menos, [1 MB](/compress-image-to-1mb) mantiene nítidas la mayoría de las fotos a tamaño de pantalla. Si permite más, [3 MB](/compress-image) o [5 MB](/compress-image-to-5mb) te dejan conservar la máxima calidad. Los lotes funcionan igual en todas las páginas, con un ZIP al final, y no se sube nada: la compresión ocurre en tu dispositivo.
