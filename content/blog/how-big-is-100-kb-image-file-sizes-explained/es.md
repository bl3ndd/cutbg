---
title: ¿Cuán grande es 100 KB? Tamaños de archivo de imagen explicados
description: >-
  Qué se ve realmente como 100 KB en una foto, por qué el tamaño del archivo y
  el tamaño de píxeles son cosas diferentes, y cómo alcanzar cualquier límite de
  KB de forma gratuita en tu navegador.
date: '2026-08-24'
keyword: how big is 100 kb
tool: compress-image
---

Los formularios de carga aman decir cosas como "máx 100 KB" o "el archivo debe ser menor a 1 MB" — y luego no dicen nada sobre lo que eso significa para una foto real. Si alguna vez te has preguntado si 100 KB es grande o pequeño, por qué tu foto del teléfono es 4 MB, o por qué redimensionar una imagen a veces apenas cambia su tamaño de archivo, esta guía lo aclara.

## Qué es realmente 100 KB

Un kilobyte (KB) es aproximadamente mil bytes. Un megabyte (MB) es aproximadamente mil kilobytes. Entonces:

- 100 KB es una décima parte de 1 MB
- Una foto típica moderna de teléfono es de 2–6 MB, que es **20 a 60 veces más grande** que 100 KB
- Un correo electrónico de texto plano es algunos KB; una canción es 3–8 MB; un video corto es cientos de MB

En términos de imagen, 100 KB es pequeño pero perfectamente usable. Un JPEG bien comprimido a 100 KB puede ser cómodamente 800×800 píxeles y seguir viéndose limpio en la pantalla. Es un tamaño malo para una foto de calidad de impresión, y un tamaño completamente normal para una foto de perfil, un escaneo de documento, o una carga de identificación.

## El tamaño del archivo y el tamaño de píxeles son dos cosas diferentes

Esta es la parte que confunde a casi todos. "1024 × 1024" describe **dimensiones** — cuántos píxeles de ancho y alto tiene la imagen. "250 KB" describe **tamaño de archivo** — cuánto espacio en disco ocupa la datos comprimidos.

Están relacionados pero no son lo mismo. Tres cosas deciden el tamaño del archivo:

1. **Dimensiones.** Una foto de 4000 × 3000 tiene 12 millones de píxeles. Reducir a la mitad cada lado a 2000 × 1500 deja 3 millones de píxeles — una cuarta parte de los datos.
2. **Calidad de compresión.** JPEG descarta detalles para ahorrar espacio. Calidad 90 podría ser 900 KB; calidad 60 de la misma foto podría ser 180 KB y verse casi idéntica en la pantalla.
3. **Contenido.** Una foto de un bosque ocupado tiene mucho más detalle para almacenar que un logo de color plano. Dos imágenes con dimensiones idénticas pueden diferir diez veces en tamaño de archivo.

Por eso redimensionar solo a veces no te coloca bajo un límite, y por qué guardar de nuevo una captura de pantalla como PNG puede hacerla *más grande* que el JPEG con el que empezaste.

## Cómo verificar el tamaño del archivo de una imagen

- **Windows:** haz clic derecho en el archivo → Propiedades → Tamaño
- **Mac:** selecciona el archivo → presiona Command + I → Tamaño
- **iPhone:** abre la foto, toca el botón de información (i)
- **Android:** abre en Galería/Fotos → detalles o el menú de tres puntos

Ignora "tamaño en disco" si lo ves — los formularios de carga se preocupan por el tamaño de archivo simple.

## Cómo alcanzar un límite específico de KB

Trabaja en este orden y casi siempre llegarás bajo el límite sin arruinar la imagen:

### 1. Corta las dimensiones primero

Si un formulario solo muestra tu imagen a 500 píxeles de ancho, una carga de 4000 píxeles de ancho es pura pérdida. Usa la [herramienta de redimensionamiento](/resize-image) para reducirla a algo sensato — 1000–1500 píxeles en el lado largo es suficiente para la mayoría de cargas web. Este es generalmente el ahorro único más grande, y no te cuesta nada visible.

### 2. Luego comprime

Pasa el resultado a través del [compresor de imágenes](/compress-image) y establece un tamaño objetivo. Reducir la calidad JPEG de máximo a alrededor del 70% generalmente corta el tamaño del archivo a la mitad o más sin diferencia que notarías en una pantalla.

### 3. Verifica el formato

Las fotos pertenecen a JPEG. Los logos, capturas de pantalla y cualquier cosa con color plano o transparencia pertenecen a PNG. Poner una foto en PNG puede hacerla fácilmente cinco veces más grande de lo que necesita ser — cámbiala con el [convertidor de formato](/convert-image) si estás en la incorrecta.

### 4. Elimina los extras

Las fotos de cámara llevan datos EXIF, miniaturas y a veces coordenadas GPS. Raramente es más de algunas docenas de KB, pero cuando estás luchando por los últimos 10 KB importa — y [eliminar metadatos](/remove-metadata) también te evita publicar tu dirección de casa por accidente.

## Tamaños aproximados a esperar

- **10–20 KB:** avatar o icono pequeño, artefactos de compresión visibles en fotos
- **50–100 KB:** bueno para fotos de identificación, escaneos de documentos, avatares de foro
- **200–500 KB:** imágenes de ancho completo en web, encabezados de blog, la mayoría de publicaciones en redes sociales
- **1–3 MB:** fotos de alto detalle, uso de impresión, archivos de cámara originales

## Todo ocurre en tu dispositivo

Todas las herramientas de cutbg se ejecutan completamente dentro de tu navegador. Tu foto nunca se carga en un servidor, no hay registro, y nada se almacena en ningún lado — lo que importa cuando lo que estás comprimiendo bajo 100 KB es un escaneo de pasaporte o una tarjeta de identificación. Cierra la pestaña y desaparece.
