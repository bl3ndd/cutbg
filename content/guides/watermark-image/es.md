---
title: "Cómo añadir una marca de agua a una imagen: guía práctica"
updated: 2026-10-07
---

### Qué puede hacer una marca de agua y qué no

Una marca de agua es un texto grabado en los píxeles. Indica quién hizo la foto, desanima la reutilización casual y deja claro para qué sirve la imagen: «MUESTRA», «BORRADOR» o, en la copia de un documento de identidad, «Copia solo para solicitud de alquiler, 10/2026».

Lo que no puede es impedir la copia. Una marca en una esquina se recorta en segundos, y una marca tenue sobre un fondo liso se puede retocar, cada vez más con herramientas automáticas. Tómala como un elemento disuasorio y una etiqueta, no como protección. Cuanto más difícil de quitar, más tapa la foto: ese es el equilibrio que eliges.

### Texto en una esquina o patrón repetido

- **Una sola marca** en una de nueve posiciones: esquinas, centros de los bordes o el centro. Abajo a la derecha es el sitio clásico de la firma: discreto, pero también el más fácil de recortar.
- **En el centro** cuesta más eliminarla sin estropear la imagen, aunque queda encima del motivo.
- **Repetir en toda la imagen** coloca el texto en diagonal por toda la foto. Es la opción adecuada para pruebas a clientes, fotos de producto enviadas antes del pago y copias de documentos: no queda ninguna zona limpia que recortar.

### Ajustes que funcionan

- **Texto.** Breve: un nombre, @usuario, la web o «© 2026 Nombre». Hasta 60 caracteres.
- **Tamaño**: es un porcentaje del lado corto de la imagen (2–16 %), así que el mismo ajuste se ve proporcionado en una foto de 1000 px y en una de 6000 px. Un 4–6 % va bien para una firma en la esquina; un 8–12 % para una marca central. En modo repetido, un tamaño menor da un patrón más denso.
- **Opacidad** del 10 al 100 %. Entre 30 y 50 % se ve sin estropear la foto; para un patrón repetido, 15–25 % deja la imagen visible; para pruebas y documentos, súbela.
- **Color.** El blanco funciona en la mayoría de fotos; el texto oscuro va mejor en escenas muy claras, como nieve o un producto sobre fondo blanco. El texto lleva una sombra suave que mantiene legible el blanco sobre zonas claras.

### Marca de agua en lote

Arrastra varias fotos a la vez. La vista previa muestra la primera; los mismos ajustes se aplican a todas y descargas un único ZIP con archivos llamados `…-watermarked`. Como el tamaño es relativo y la posición se ancla a los bordes, una mezcla de fotos verticales y horizontales queda coherente.

Revisa la vista previa pensando en tu foto más clara y en la más oscura: una marca blanca que se ve perfecta en una foto nocturna puede desaparecer en una de playa. Si el lote es muy variado, divídelo en dos tandas con colores distintos.

### Formato y calidad

El resultado conserva el formato de cada archivo: JPG sigue en JPG (guardado al 92 % de calidad), PNG sigue en PNG con su transparencia y WebP sigue en WebP si el navegador puede codificarlo. Tus archivos originales no se modifican, así que guárdalos: en la nueva copia la marca es permanente.

Límites actuales: la marca es solo texto, en una fuente del sistema en negrita; no admite logotipos en imagen. Las fotos de más de unos 16,7 megapíxeles se reducen primero a ese tamaño, el límite de canvas de Safari en iPhone.

### Un buen orden de pasos

1. [Redimensiona](/resize-image) primero al tamaño final. Reducir una imagen después de marcarla emborrona las letras finas.
2. Oculta lo privado —caras, matrículas, direcciones— con [Pixelar imagen](/pixelate-image).
3. Añade aquí la marca de agua.
4. Si hay un límite de subida, [comprime](/compress-image) al final.

Al añadir la marca, la imagen también se vuelve a guardar sin sus datos EXIF, incluida la ubicación GPS. Para revisar un archivo antes de publicarlo, usa el [visor EXIF](/exif-viewer). Todo funciona en tu navegador; las fotos nunca se suben.
