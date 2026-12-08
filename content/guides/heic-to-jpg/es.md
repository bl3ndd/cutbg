---
title: HEIC a JPG — lo que conviene saber
updated: 2026-10-07
---

### Qué es HEIC y por qué tus fotos están en ese formato

Desde iOS 11, el iPhone guarda las fotos en **HEIC** (High Efficiency Image Container) por defecto. Ocupa más o menos la mitad que un JPG con la misma imagen y además admite cosas que JPG no puede guardar: color de 10 bits, mapas de profundidad del modo Retrato, los fotogramas de las Live Photos y, en los iPhone recientes, datos HDR.

El problema es la compatibilidad. Windows necesita un códec adicional para abrir HEIC, muchas webs y formularios lo rechazan, los Android antiguos no lo muestran y casi cualquier trámite que pide «una foto de menos de 200 KB» espera un JPG. Ahí es cuando toca convertir.

### Cómo funciona la conversión aquí

1. Arrastra uno o varios archivos `.heic` o `.heif` al recuadro de arriba. Puedes subir un lote entero.
2. Elige JPG (más ligero, funciona en todas partes) o PNG (sin pérdida, más pesado).
3. Descarga cada archivo por separado o todos juntos en un solo ZIP.

La decodificación se hace **en tu navegador** con una versión WebAssembly de libheif, el mismo decodificador de código abierto que usan muchas aplicaciones de escritorio. Las fotos no se suben a ningún servidor, algo que en HEIC importa más que en otros formatos: las fotos del iPhone suelen llevar la ubicación GPS donde se hicieron.

### Qué fotos del iPhone se convierten y cuáles no

| Foto | ¿Se convierte? | Notas |
|---|---|---|
| Foto normal (iOS 11–17) | Sí | El caso más habitual |
| Foto HDR de iOS 18 o posterior | Sí | Pasa a JPG de rango estándar |
| Modo Retrato | Sí | Se pierde el mapa de profundidad; el desenfoque se mantiene |
| Live Photo | Sí | Obtienes la imagen fija; el vídeo corto no forma parte del HEIC |
| Ráfaga | Sí | Cada fotograma es un archivo aparte |
| ProRAW (`.dng`) | No | Es otro formato, no HEIC |

### ¿JPG o PNG?

Elige **JPG** para casi todo: compartir, enviar por correo, subir a formularios, imprimir. Una foto de 12 MP del iPhone suele quedar entre 2 y 4 MB en JPG de alta calidad. Elige **PNG** solo si vas a seguir editando la imagen y no quieres ningún artefacto de compresión; cuenta con archivos entre tres y cinco veces más grandes.

Si el resultado sigue pesando demasiado para un formulario, pásalo por [Comprimir imagen](/compress-image) o directamente a un tamaño fijo como [100 KB](/compress-image-to-100kb).

### Problemas frecuentes

- **«La foto sale girada después de convertir».** HEIC guarda la orientación aparte; este conversor la aplica, así que el JPG sale derecho. Si otra herramienta la mostraba de lado, es que ignoraba esa marca de orientación.
- **«Los colores se ven un poco más apagados».** Las fotos HDR de iOS 18 en adelante tienen que adaptarse al rango estándar para caber en un JPG. Es normal: la foto se verá igual que en una pantalla sin HDR.
- **«Quiero quitar la ubicación antes de compartir».** Al convertir, la imagen se vuelve a codificar sin los metadatos originales. Para comprobar qué queda, usa el [visor EXIF](/exif-viewer), o [elimina los metadatos](/remove-metadata) de cualquier foto.

### Cómo evitar que el iPhone guarde en HEIC

En el iPhone: **Ajustes → Cámara → Formatos → Más compatible**. A partir de ahí las fotos nuevas se guardan en JPG. Las que ya hiciste siguen en HEIC, y para eso está este conversor. Otra opción: **Ajustes → Fotos → Transferir a Mac o PC → Automático** hace que el iPhone convierta a JPG cuando copias las fotos por cable.
