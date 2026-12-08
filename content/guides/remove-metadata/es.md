---
title: Metadatos de las fotos — qué esconden y cómo eliminarlos
updated: 2026-11-13
---

### Lo que lleva una foto real de móvil

Este es un JPG real de una calle hecho con un iPhone 13 Pro, leído con ExifTool:

- **14 etiquetas GPS**: latitud y longitud, además de la altitud (27,8 m), la dirección de la brújula hacia la que apuntaba la cámara y la estimación de precisión del propio teléfono (8,4 m). Basta para encontrar el edificio y la acera.
- **Cámara y hora**: modelo, objetivo («back triple camera 5.7mm f/1.5»), versión de iOS y la hora de captura con la diferencia de zona horaria.
- **25 etiquetas de notas del fabricante de Apple**: campos privados que solo documenta Apple.
- **Una miniatura de 160 × 120**: una copia diminuta de la imagen guardada dentro del bloque EXIF.
- **Un mapa de ganancia HDR de 2016 × 1512**: una segunda imagen que el iPhone usa para dar más brillo a las luces en pantallas HDR.
- **Un perfil de color Display P3.**

Otros archivos también pueden llevar **IPTC/XMP** (autor, copyright, pies de foto, historial de edición de Lightroom o Photoshop) y **fragmentos de texto PNG** (nombre del software, comentarios y, a veces, los prompts de un generador de IA).

### La trampa de la miniatura

La miniatura incrustada es un pequeño JPG aparte. Algunos editores recortan o desenfocan la imagen principal y dejan la miniatura antigua intacta. Tanto el gestor de incidencias de GIMP como el foro de XnView tienen reportes de exactamente esto, e incluso figura como una clase de vulnerabilidad: un JPEG editado cuya miniatura todavía muestra lo que se recortó. Cualquiera puede sacarla con un solo comando:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Esta herramienta no intenta arreglar ni reconstruir la miniatura. La elimina, junto con todo lo demás.

### Cómo funciona el limpiador

1. Suelta una foto. La herramienta lee cada bloque de metadatos y enumera lo que encontró: coordenadas GPS, cámara, objetivo, fecha de captura, software, exposición, orientación y autor/copyright, cada uno marcado como eliminado.
2. Vuelve a dibujar los píxeles en un canvas en blanco y guarda un archivo nuevo. Un canvas solo contiene píxeles, así que EXIF, GPS, las notas del fabricante, la miniatura, XMP e IPTC no pueden colarse.
3. El archivo nuevo se vuelve a analizar. Si no queda nada, una línea verde confirma que la descarga tiene **0** etiquetas de metadatos legibles. Es una comprobación sobre el resultado real.
4. Descarga el archivo. Se guarda con el sufijo `-clean`.

La limpieza ocurre en tu dispositivo. Para comprobarlo, carga la página, activa el modo avión y suelta una foto.

### Qué cambia además de los metadatos

| Lo que subes | Lo que obtienes | Nota |
|---|---|---|
| JPG | JPG | Se vuelve a guardar con calidad del 95 % |
| PNG | PNG | Sin pérdida, se conserva la transparencia |
| WebP | WebP | PNG o JPG en navegadores que no pueden escribir WebP (Safari) |
| HEIC (iPhone) | JPG | Primero se leen las etiquetas del HEIC original y luego la imagen se decodifica en tu dispositivo |
| GIF | PNG | Solo el primer fotograma |

Algunos efectos secundarios que conviene conocer:

- **El tamaño del archivo puede aumentar.** Aquel JPG de iPhone de 3,76 MB salió con 4,05 MB. Los iPhone guardan con una calidad inferior al 95 %, y recodificar no devuelve el archivo a su tamaño. Si lo necesitas más pequeño, comprime después la copia limpia.
- **Adiós al HDR.** El mapa de ganancia se elimina, así que en pantallas HDR la foto se ve como una imagen estándar (SDR).
- **Los colores se convierten a sRGB.** En Chrome, el resultado lleva un perfil sRGB genérico, no Display P3. La mayoría de las fotos se ven igual. Los rojos y verdes muy saturados pueden verse algo más apagados.
- **La orientación queda fijada.** La imagen se guarda tal como se muestra, así que no necesita etiqueta de orientación.
- **Las imágenes grandes se reducen.** Todo lo que pase de unos 16,7 megapíxeles se reduce primero, porque los navegadores (sobre todo Safari en iPhone) no pueden dibujar canvas más grandes. La herramienta te avisa cuando pasa.

### ¿Puedo quitar solo el GPS?

Aquí no. Es todo o nada: se van todas las etiquetas, incluidos el copyright y los datos de la cámara. Si quieres conservar el resto:

- **iPhone, al compartir**: en Fotos, selecciona las fotos, toca Compartir, luego **Opciones**, y desactiva **Ubicación**. Encima del botón Opciones aparece «Sin ubicación». Apple advierte de que otros metadatos, como la fecha y el dispositivo, pueden seguir enviándose.
- **iPhone, de forma permanente**: abre la foto, toca el botón **(i)** y luego **Ajustar → Ajustar ubicación → Sin ubicación**.
- **Fotos en Mac**: selecciona las fotos y luego **Imagen → Ubicación → Ocultar ubicación**.
- **Vista Previa en Mac**: **Herramientas → Mostrar inspector**, luego la pestaña **(i)**, luego **GPS**, luego **Eliminar información de ubicación**, y guarda. Esto solo borra el GPS. La pestaña EXIF se queda como está.
- **Windows**: haz clic derecho en el archivo y elige **Propiedades → Detalles → Quitar propiedades e información personal**. Puedes marcar campos concretos o crear una copia «con todas las propiedades posibles quitadas». Funciona con JPG, pero no todos los formatos lo admiten, así que revisa el resultado.
- **ExifTool** (cualquier sistema): `exiftool -gps:all= photo.jpg` elimina solo el bloque GPS.

Pasa el resultado por el [Visor EXIF](/exif-viewer) para confirmar que el GPS ha desaparecido de verdad.

### ¿Las apps lo eliminan por ti?

Solo en parte. Comprobado en noviembre de 2026, con fuentes fechadas:

| Canal | Qué llega | Fuente |
|---|---|---|
| Hoja para compartir del iPhone (Mensajes, Mail, AirDrop) | La ubicación se incluye salvo que la desactives en Opciones | Guía de Seguridad personal de Apple, sept. 2026 |
| WhatsApp, envío normal de foto | Se elimina el bloque EXIF. La imagen se recomprime | Tesis de informática forense de la Univ. de Colorado Denver, 2020 |
| WhatsApp «Documento» | El archivo que elegiste se envía como archivo, sin recomprimir. Da por hecho que todos los metadatos van con él | — |
| Subida a Facebook | Se elimina la mayor parte del EXIF y todo el XMP. Se conservan unos pocos campos de derechos (creador, copyright) | Prueba de IPTC, primavera de 2019 |
| Adjunto de correo, enlace de una nube | El archivo exactamente como lo adjuntaste | — |

Para Telegram («enviar como archivo» frente a foto), Discord e Instagram no encontramos una prueba fechada y reproducible, así que no vamos a adivinar. Las apps cambian de comportamiento entre versiones, y todo lo que se envía como *archivo* o *documento* sale como el original. Limpia antes la foto y no necesitas saberlo.

### Lo que no puede hacer la eliminación de metadatos

No cambia lo que se **ve** en la imagen. Un cartel de la calle, un número de portal, una matrícula, un reflejo o una carta encima de la mesa pueden delatar tanto como el GPS. Tapa esas zonas con [Desenfocar y pixelar imagen](/pixelate-image) antes de compartir.

Tampoco puede deshacer nada. Si el original ya está publicado en algún sitio que conserva los metadatos, la única solución es borrarlo de ahí.

### Otras herramientas que también los eliminan

[Redimensionar imagen](/resize-image), [Recortar imagen](/crop-image) y [Convertidor HEIC a JPG](/heic-to-jpg) también generan archivos sin metadatos, porque vuelven a dibujar la imagen de la misma forma. [Comprimir a 100 KB](/compress-image-to-100kb) también los elimina, incluso cuando la foto ya está por debajo del límite.

Para que las fotos nuevas no se etiqueten: en iPhone, ve a **Ajustes → Privacidad y seguridad → Localización → Cámara → Nunca**. En Android, desactiva la etiqueta de ubicación en los ajustes de la app Cámara (el nombre cambia según el fabricante).
