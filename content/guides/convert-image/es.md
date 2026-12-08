---
title: "JPG, PNG, WebP o AVIF: qué formato de imagen elegir"
updated: 2026-10-07
---

### Qué formato para qué

- **JPG**: fotos para compartir, imprimir o subir a cualquier sitio. Archivos pequeños, se abre en todas partes, sin transparencia.
- **PNG**: capturas de pantalla, logotipos, gráficos con texto y cualquier cosa con fondo transparente. Sin pérdida, por eso pesa mucho en fotos.
- **WebP**: imágenes para webs. Bastante más ligero que JPG con calidad similar y admite transparencia. Todos los navegadores actuales lo muestran, pero algunos programas antiguos y formularios de subida aún lo rechazan.
- **AVIF**: todavía más ligero, pero su codificación está poco extendida y muchas aplicaciones aún no lo abren.
- **GIF**: el formato antiguo de animaciones sencillas, limitado a 256 colores.

| Formato | Transparencia | Peso en fotos | Se abre en | Ideal para |
|---|---|---|---|---|
| JPG | No | Pequeño | Todo | Fotos |
| PNG | Sí | Grande (sin pérdida) | Todo | Gráficos, capturas, logotipos |
| WebP | Sí | Menor que JPG | Navegadores modernos, casi todas las apps | Webs |
| AVIF | Sí | El menor | Navegadores modernos, menos apps | Webs, donde se admita |
| GIF | Solo sí/no | Grande, 256 colores | Todo | Animaciones simples |

### Qué puede generar este conversor

Puedes convertir a JPG, PNG, WebP y AVIF. La codificación la hace tu navegador, así que las opciones dependen de él:

- **JPG y PNG** funcionan en cualquier navegador.
- **WebP** funciona en Chrome, Edge y Firefox. En algunos navegadores, sobre todo Safari, la opción aparece desactivada porque el navegador no sabe escribir WebP.
- **AVIF** la mayoría de navegadores lo muestran pero no lo crean, así que la opción suele estar desactivada y marcada como no compatible. El conversor nunca te entrega un PNG renombrado a `.avif`: si el navegador no puede generar el formato real, te lo dice.

Como entrada vale todo lo que abra tu navegador: JPG, PNG, WebP, GIF, BMP, SVG, ICO y AVIF. Un GIF animado se convierte con su primer fotograma. Un SVG se rasteriza a 2048 px en su lado mayor. Para fotos de iPhone en HEIC, usa el conversor específico [HEIC a JPG](/heic-to-jpg).

### Transparencia

JPG no admite transparencia. Al convertir un logotipo PNG o un recorte a JPG, las zonas transparentes se vuelven **blancas** (no negras, como ocurre con algunos conversores). PNG, WebP y AVIF conservan la transparencia tal cual.

Si lo que necesitas es un fondo transparente, créalo con [Quitar fondo](/remove-background) y guárdalo en PNG o WebP.

### Calidad y conversiones repetidas

JPG, WebP y AVIF son formatos con pérdida; el conversor los guarda al 92 % de calidad, lo que mantiene las fotos limpias a la vista. Cada nuevo guardado con pérdida descarta un poco más, así que convierte desde el mejor original que tengas, no desde una copia de una copia.

Pasar de JPG a PNG no recupera la calidad perdida: solo hace el archivo varias veces más grande. Hazlo únicamente si un editor o un formulario exige PNG. A la inversa, una foto guardada en PNG suele reducirse mucho al pasarla a JPG o WebP.

Aquí no hay control deslizante de calidad. Si el archivo debe entrar en un límite, convierte primero y luego usa [Comprimir imagen](/compress-image).

### Conversión por lotes

Selecciona varios archivos a la vez: todos se convierten al mismo formato y se descargan en un único ZIP. Si dos archivos se llaman igual, se añade un número en lugar de sobrescribirse. Al cambiar el formato de destino, se vuelve a procesar todo el lote.

### Límites que conviene conocer

- Las imágenes de más de unos 16,7 megapíxeles se reducen a ese tamaño (el límite de canvas de Safari en iPhone, aplicado en todos los dispositivos); un aviso te lo indica.
- Los metadatos EXIF —cámara, fecha, GPS— no se trasladan. Para eliminarlos a propósito sin convertir, usa [Eliminar metadatos](/remove-metadata).
- Todo ocurre en tu navegador; los archivos nunca se suben.

Para un par concreto, las páginas directas son más rápidas: [PNG a JPG](/convert-image), [JPG a PNG](/convert-image), [WebP a JPG](/convert-image), [JPG a WebP](/convert-image), [AVIF a JPG](/convert-image).
