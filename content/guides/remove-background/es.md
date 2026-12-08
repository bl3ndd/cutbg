---
title: Quitar el fondo de una imagen — guía práctica
updated: 2026-11-25
---

### Qué hace exactamente la herramienta

El eliminador de fondo ejecuta un modelo de segmentación (IS-Net) dentro de tu navegador. Analiza cada píxel, calcula la probabilidad de que pertenezca al sujeto principal —una persona, un producto, una mascota, un logo— y vuelve transparente todo lo demás. Los píxeles del borde quedan semitransparentes, por eso el pelo y los contornos suaves no parecen recortados con tijera.

No se envía nada a ningún servidor. Lo único que se descarga es el propio motor: unos 56 MB (el modelo y su entorno de ejecución), una sola vez. En el móvil, solo cuando tocas el recuadro de subida, arrastras un archivo encima o pruebas un ejemplo. En el ordenador también puede empezar al pasar el puntero por el recuadro o tras unos segundos en la página, para que el primer resultado llegue antes; no ocurre si tu navegador tiene activado el ahorro de datos o la conexión es lenta. Las siguientes veces, en el mismo navegador, suele arrancar mucho más rápido.

### Paso a paso

1. Pulsa **Elegir una imagen** o arrastra un archivo. JPG, PNG y WebP van directos al modelo; HEIC del iPhone, AVIF y otros formatos que tu navegador pueda leer se convierten antes a PNG de forma automática.
2. Espera el recorte. En un portátil tarda unos segundos; en un móvil antiguo, bastante más. La barra sigue moviéndose mientras el modelo trabaja.
3. Elige el fondo: **transparente**, **blanco**, **negro** o cualquier color del selector.
4. Descarga. El archivo siempre es un PNG llamado `tufoto-nobg.png`.

Se procesa una imagen cada vez: el modelo es pesado y, de uno en uno, la pestaña no se queda sin memoria en el móvil.

### Qué fotos dan el mejor resultado

El modelo funciona mejor con un único sujeto claro que se distinga de lo que lo rodea. Los bordes salen más limpios cuando:

- el sujeto está enfocado y el fondo es más suave o sencillo;
- hay contraste de color o de luz entre sujeto y fondo (un abrigo oscuro contra una pared oscura es difícil);
- el sujeto no está cortado de forma rara en el borde de la foto.

Los resultados son peores con cristal, humo, pelo fino sobre un fondo recargado, objetos muy delgados como radios de bicicleta y fotos de grupo donde no está claro cuál es «el sujeto». Las sombras en el suelo suelen desaparecer, así que una foto de producto puede parecer que flota; añade una sombra suave después si la necesitas.

### Transparente, blanco o de color

| Lo necesitas para | Elige | Por qué |
|---|---|---|
| Logos, stickers, diseños | Transparente | Se coloca sobre cualquier fondo |
| Anuncios en tiendas online, fotos tipo carnet | Blanco | Muchas tiendas y formularios piden fondo liso y claro |
| Color de marca, portadas de perfil | Color personalizado | Encaja exactamente con tu diseño |

Si alguna app muestra tu PNG transparente con fondo **negro**, el archivo está bien: algunos mensajeros y galerías del móvil previsualizan la transparencia en negro. Elige Blanco si la imagen se va a ver en ese tipo de apps.

### Imágenes grandes y peso del archivo

Las fotos muy grandes se reducen antes de procesarlas: todo lo que pase de 4096 px en el lado largo o de unos 16 megapíxeles. Una foto de móvil de 48 MP vuelve, por tanto, más pequeña que el original, algo que sigue sobrando para web, redes sociales e impresión a tamaño normal.

Un PNG transparente pesa más que un JPG. Si elegiste un fondo sólido y necesitas un archivo ligero para un formulario, conviértelo con [PNG a JPG](/convert-image) y luego redúcelo a un tamaño como [200 KB](/compress-image). Los logos transparentes, déjalos en PNG: JPG no guarda transparencia y la rellenaría.

### Qué hacer después con el recorte

- Quita el espacio vacío alrededor con [Recortar imagen](/crop-image).
- Para un avatar redondo, pasa el resultado por [Recorte circular](/circle-crop).
- Ajusta un tamaño exacto con [Redimensionar imagen](/resize-image) o un preset como [Foto de perfil](/resize-image).
- Antes de publicar una foto tuya o de tu casa, revisa qué esconde el archivo original con el [visor EXIF](/exif-viewer). El PNG que descargas aquí es una imagen recién codificada: no conserva los datos de la cámara ni el GPS del original.

### Si algo falla

- **«No se pudo cargar el motor».** Se cortó la descarga de 56 MB, normalmente por una conexión móvil débil o un bloqueador. Pulsa *Reintentar* con una conexión estable.
- **La pestaña se recarga o se cierra en el móvil.** Cierra otras pestañas o reduce antes la foto con [Redimensionar imagen](/resize-image); el modelo necesita mucha memoria.
- **Ha desaparecido parte del sujeto.** El modelo eligió mal qué conservar. Recorta la foto más ajustada alrededor de lo que quieres mantener y vuelve a probar.
