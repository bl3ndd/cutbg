---
title: Cómo dejar una foto por debajo de 100 KB sin destrozarla
updated: 2026-11-13
---

### Cuántos píxeles caben en 100 KB: medido

Tomamos dos fotos reales de 12 megapíxeles hechas con un iPhone 13 Pro (4032 × 3024). Una es una escena de calle con mucho detalle; la otra, un cartel en una pared lisa. Redujimos cada una y la guardamos como JPG con el codificador de canvas de Chromium, el mismo que usa esta página en Chrome y Edge. Los tamaños van en KB de 1000 bytes. En **negrita**, lo que cabe por debajo de 100 KB.

**Escena de calle con mucho detalle**

| Lado largo | Calidad 92 % | 80 % | 60 % | 40 % |
|---|---|---|---|---|
| 4032 px (original) | 3398 | 1864 | 1152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Cartel en una pared lisa**

| Lado largo | Calidad 92 % | 80 % | 60 % | 40 % |
|---|---|---|---|---|
| 4032 px (original) | 3116 | 1468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Así que la respuesta a «cuántos píxeles son 100 KB» es, más o menos, **800–1000 px en el lado largo con buena calidad** para una foto normal. El detalle denso, como follaje, grava, multitudes o agua, te empuja hacia la parte baja. Las zonas planas, como paredes, cielo o un fondo liso, te dejan ir más grande. Safari y Firefox usan otros codificadores JPEG, así que sus tamaños serán un poco distintos.

### Qué hace esta página con una foto de 12 MP

El objetivo son **100 000 bytes**. La herramienta prueba primero con calidad del 92 %. Si pesa demasiado, busca la calidad más alta entre el 92 % y el 40 % que quepa. Si ni siquiera al 40 % cabe, reduce el ancho y el alto y vuelve a buscar. Nunca baja del 40 %, porque ahí el JPEG se deshace en bloques.

Con las dos fotos de arriba, los valores por defecto dieron:

| Foto | Resultado | Tamaño |
|---|---|---|
| Escena de calle | 1111 × 833 px con calidad de aprox. 48 % | 99,3 KB |
| Cartel en la pared | 1416 × 1062 px con calidad de aprox. 48 % | 99,9 KB |

Es decir, el máximo de píxeles posible con una calidad bastante baja. Si el formulario va a mostrar tu foto en pequeño de todos modos, limita tú el tamaño y la calidad sube. Con *Lado máx. (px)* en 1000 px en [Comprimir imagen](/compress-image) (objetivo de 100 KB), las mismas fotos salieron con calidad del **61 %** y del **80 %**.

### Un archivo de 100 KB más limpio

1. **Recorta** lo que importa, como solo la cara o solo el documento. Usa [Recortar imagen](/crop-image).
2. **Redimensiona** a unos 1000 px en el lado largo con [Redimensionar imagen](/resize-image), o ajusta *Lado máx. (px)* en [Comprimir imagen](/compress-image).
3. **Después comprime** aquí.

Para fotos, quédate con JPG. PNG es sin pérdida y rara vez deja una foto por debajo de 100 KB con un tamaño útil.

### ¿100 KB o 100 KiB?

Un kilobyte puede ser 1000 bytes o 1024 bytes, y los formularios de subida casi nunca dicen a cuál se refieren. Esta página apunta a 100 000 bytes, el menor de los dos, así que el archivo pasa en cualquier caso.

Por eso el resultado dice **98 KB**. La herramienta muestra los tamaños en unidades de 1024 bytes, y 100 000 bytes ÷ 1024 = 97,7. El Explorador de archivos de Windows cuenta igual y también muestra 98 KB. El Finder de macOS usa unidades de 1000 bytes, así que muestra ese mismo archivo como 100 KB. Al archivo no le pasa nada.

### Dónde aparecen los límites de 100 KB

Un ejemplo que comprobamos: las convocatorias recientes de los exámenes bancarios IBPS en India (2025–26) piden una **declaración manuscrita** como JPG de 50–100 KB, de unos 800 × 400 px a 200 DPI. Las mismas convocatorias piden la foto en 20–50 KB y la firma en 10–20 KB. Para esas, usa [50 KB](/compress-image) y [20 KB](/compress-image-to-20kb).

Los límites cambian de una convocatoria a otra, así que guíate siempre por la de tu examen o portal.

### «Entre 50 KB y 100 KB»

Los rangos así son habituales. Esta página apunta justo por debajo del valor máximo, así que una foto grande suele quedar un poco por debajo de 100 KB, dentro del rango. Ojo con estos casos:

- **Tu archivo ya está por debajo del límite.** Si no tiene EXIF, GPS ni XMP, te lo devuelve tal cual. Si los tiene, se vuelve a guardar sin los metadatos, sin superar su tamaño original. En ambos casos, un archivo de 30 KB se queda en torno a 30 KB. Si eso está por debajo del mínimo, añade píxeles con [Redimensionar imagen](/resize-image) (más píxeles significa más bytes) y vuelve a comprobar.
- **El formulario también pide dimensiones exactas**, como 800 × 400 px. Redimensiona primero exactamente a eso. A tamaños pequeños, la foto suele caber por debajo de 100 KB con calidad completa.

### Cuando sigue sin funcionar

- **El resultado sigue siendo PNG.** Tu imagen tiene píxeles transparentes (algo habitual en firmas y logos), así que se mantiene en PNG y solo se reduce su tamaño en píxeles. Si el formulario no necesita transparencia, conviértela antes con [PNG a JPG](/convert-image).
- **El formulario rechaza WebP.** Aquí un WebP sigue siendo WebP. Conviértelo con [WebP a JPG](/convert-image).
- **Las fotos HEIC de iPhone** pueden entrar directamente. Se decodifican en tu dispositivo y salen como JPG.
- **Necesitas otro límite.** Prueba [50 KB](/compress-image) o [20 KB](/compress-image-to-20kb) para límites más estrictos. [150 KB](/compress-image) o [200 KB](/compress-image) conservan bastante más detalle.

Puedes soltar varios archivos a la vez. Cada uno se procesa por separado y recibes un ZIP. El GPS y los datos de la cámara se eliminan de todos los archivos resultantes.
