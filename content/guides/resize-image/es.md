---
title: "Cambiar el tamaño de una imagen: píxeles, proporción y peso"
updated: 2026-10-07
---

### Qué cambia al redimensionar y qué no

Redimensionar cambia la cantidad de píxeles de la imagen. Una foto de móvil de 4000 × 3000 tiene 12 millones de píxeles; reducida a 1600 × 1200 se queda en menos de 2 millones. En una pantalla normal se ve igual, pero se abre antes y pesa una fracción del original.

Lo que no cambia es el encuadre. Si necesitas otra forma —un cuadrado a partir de una foto horizontal, por ejemplo—, eso es recortar. Esta herramienta escala la imagen completa; para formatos exactos usa los tamaños predefinidos de abajo o [Recortar imagen](/crop-image).

### Tres maneras de indicar el tamaño

- **Ancho o alto con «mantener proporción» activado.** Escribes un número y el otro se calcula solo. Es la opción segura: nada se deforma.
- **Escala en porcentaje.** 50 % reduce ambos lados a la mitad; el campo admite de 1 a 400 %.
- **Ambos valores con el candado desactivado.** La imagen se estira o se aplasta hasta lo que escribas. Úsalo solo para cambios mínimos: una cara comprimida un 10 % ya se nota.

### Píxeles y peso del archivo

El peso sigue, más o menos, al número de píxeles. Si reduces ancho y alto a la mitad, quedan una cuarta parte de los píxeles, y una foto de 3 MB suele quedar en torno a 0,6–1 MB. Nunca es exacto: el detalle, el ruido y el formato influyen tanto como las dimensiones.

Si un formulario pide un límite en KB y no en píxeles, redimensionar es ir a ciegas. Usa [Comprimir imagen](/compress-image) o un objetivo fijo como [comprimir a 200 KB](/compress-image), que ajustan la calidad hasta que el archivo entra.

### Qué tamaño elegir

| Destino de la imagen | Lado mayor habitual |
|---|---|
| Adjunto de correo, WhatsApp o chat | 1280–1600 px |
| Blog o página web | 1200–2000 px |
| Diapositiva o fondo de pantalla completo | 1920 px ([Full HD](/resize-image-1920x1080)) o 3840 px ([4K](/resize-image-4k)) |
| Foto de perfil | 400–1024 px |
| Impresión A4 a 300 DPI | 3508 px ([A4](/resize-image)) |

Para redes sociales es más cómodo usar los tamaños exactos: [publicación de Instagram](/resize-image-instagram-post), [historia de Instagram](/resize-image-instagram-story), [miniatura de YouTube](/resize-image). A diferencia del tamaño libre, esos también recortan o añaden márgenes para ajustar la forma.

### Agrandar imágenes

Puedes ampliar hasta un 400 %, pero ampliar no añade detalle. El navegador interpola entre los píxeles existentes y los bordes se suavizan. Hasta 1,5× suele verse bien en pantalla; a partir de 2×, el texto y las texturas finas se ven borrosos. Si necesitas una imagen grande, parte del original más grande que tengas, no de una copia descargada de un chat.

### Formato y calidad del resultado

El resultado conserva el formato de tu archivo: JPG sigue siendo JPG, PNG sigue siendo PNG con su transparencia y WebP sigue siendo WebP si el navegador puede codificarlo (si no, pasa a JPG, o a PNG si tiene zonas transparentes). GIF y SVG salen como PNG, y un GIF animado conserva solo el primer fotograma. JPG y WebP se guardan al 92 % de calidad, indistinguible del original en fotos. Para cambiar de formato a propósito, usa el [conversor de imágenes](/convert-image).

Al guardar un archivo nuevo también se eliminan los metadatos EXIF, como el modelo de cámara o la ubicación GPS. Para ver qué contiene un archivo, ábrelo en el [visor EXIF](/exif-viewer).

### Límite de tamaño

El resultado puede tener como máximo unos 16,7 megapíxeles, por ejemplo 4096 × 4096 o 5000 × 3350. Es el límite de canvas de Safari en iPhone, y la herramienta lo aplica en todos los dispositivos para que el resultado no cambie entre móvil y ordenador. Si escribes más, el tamaño se reduce proporcionalmente y un aviso muestra las dimensiones reales.

Todo ocurre en tu navegador: la imagen nunca se sube, así que redimensionar una foto de 20 MB depende de tu dispositivo, no de tu conexión.
