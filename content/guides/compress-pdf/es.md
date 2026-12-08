---
title: Cómo funciona este compresor de PDF y cuándo no te sirve
updated: 2026-11-13
---

### Qué le pasa realmente a tu archivo

La mayoría de los compresores de PDF intentan reducir las imágenes que hay dentro del PDF y dejan el resto tal cual. Este funciona de otra manera, y conviene saberlo antes de enviarle el resultado a nadie:

1. Cada página se dibuja («renderiza») como una imagen, a la resolución que marca el nivel que elijas.
2. Esa imagen se guarda como JPEG.
3. Se crea un PDF nuevo con un JPEG por página, con el tamaño de página exacto del original.

Así que el resultado es un PDF de **imágenes de página**. En un documento escaneado no pierdes nada, porque las páginas ya eran imágenes. En un documento escrito en Word o exportado desde Google Docs, cambia lo que es el archivo: el texto se convierte en píxeles.

### Los cuatro niveles en cifras

Las páginas de un PDF se miden en puntos (72 por pulgada), así que la escala de renderizado equivale directamente a DPI.

| Nivel | Resolución de renderizado | Calidad JPEG | Ideal para |
|---|---|---|---|
| Menos (mejor calidad) | 144 DPI | 82 | Escaneos que quizá vuelvas a imprimir, letra pequeña, planos |
| **Recomendada** (por defecto) | 108 DPI | 65 | Leer en pantalla, correo, portales de subida |
| Más | 86 DPI | 50 | Bajar de un límite de tamaño estricto |
| Extrema | 72 DPI | 40 | Último recurso. La letra pequeña cuesta leerla |

Si cambias el nivel, el archivo se vuelve a comprimir al momento, así que puedes probarlos todos y quedarte con el más pequeño que siga leyéndose bien. Haz zoom al 100 % y revisa el texto más pequeño de la página, como notas al pie, sellos y cifras de tablas. Ahí es donde los niveles bajos fallan primero.

### Qué tamaños esperar

Lo medimos con un archivo de prueba creado para parecerse a un escaneo de oficina típico: 5 páginas US Letter escaneadas a 300 DPI en papel blanco roto, guardadas como JPEG, **10,0 MB** en total. Lo pasamos por el mismo código que usa esta página, en Chromium:

| Nivel | Resultado | Ahorro |
|---|---|---|
| Menos | 1,81 MB | −82 % |
| Recomendada | 0,87 MB | −91 % |
| Más | 0,53 MB | −95 % |
| Extrema | 0,29 MB | −97 % |

O sea, el resultado sale aproximadamente entre 60 y 380 KB por página, según el nivel. Las páginas con fotos o mucho grano quedan en la parte alta de cada rango, y las páginas limpias de negro sobre blanco, en la baja. Tus cifras serán distintas, pero los escaneos suelen reducirse varias veces.

La misma prueba con un PDF de 5 páginas **solo de texto** (6 KB) dio el resultado contrario. La salida pesó entre 0,46 y 2,1 MB, cien veces *más*, porque una imagen de una página pesa muchísimo más que los pocos caracteres que la describen.

### «Este PDF ya es compacto»

Si el archivo comprimido sale igual de grande o más que el original, en lugar de la descarga verás este mensaje. Casi siempre significa que el PDF es de texto, o que ya estaba bien comprimido. Lo que no va a ayudar:

- **Un nivel más fuerte.** Si Extrema no mejoró el original, nada de aquí lo hará.
- **Pasarlo dos veces.** Una segunda pasada vuelve a renderizar una imagen de una imagen. Pierde calidad y ahorra poco.

Lo que sí funciona con un PDF con mucho texto que sigue siendo demasiado grande:

- **Vuelve a exportarlo desde la app que lo creó.** Word, Pages y Google Docs exportan PDF. Un PDF de texto grande suele llevar fotos enormes incrustadas, así que redúcelas primero con [Comprimir imagen](/compress-image) y vuelve a exportar.
- **En Mac, el filtro propio de Vista Previa:** Archivo → Exportar → Filtro Quartz → *Reducir tamaño de archivo*. Apple avisa de que el resultado puede tener menos calidad que el original, así que revisa las imágenes.
- **Divídelo.** Si el problema es el límite de adjuntos (Gmail personal permite 25 MB), muchas veces es más fácil enviar dos mitades hechas con [Dividir PDF](/split-pdf).

### Qué pierdes en el archivo comprimido

La descarga muestra un aviso sobre esto, y aquí tienes la lista completa:

- **El texto no se puede seleccionar, buscar ni copiar.** Ctrl+F no encuentra nada, y los lectores de pantalla no tienen nada que leer.
- **Los enlaces dejan de funcionar**, tanto los enlaces web como los de «ir a la página» del índice.
- **Los campos de formulario se aplanan.** Lo que se escribió en ellos sigue viéndose, pero ya no se puede editar.
- **Los marcadores, los adjuntos y la información del documento** (título, autor) no se conservan, porque el archivo nuevo se crea desde cero.
- **Las firmas digitales desaparecen.** Una firma con certificado no sobrevive a un archivo reconstruido, así que nunca comprimas un PDF cuya firma tenga que seguir siendo válida.

Lo que se mantiene: el número y el orden de las páginas, el tamaño y la orientación de cada página, y el *aspecto* de todo, incluidos los resaltados y comentarios que se veían en la página.

### Cuándo no usar esta herramienta

- **Currículums para candidaturas en línea.** Los sistemas de seguimiento de candidatos (ATS) leen la capa de texto, y un currículum rasterizado no la tiene.
- **Contratos y manuales en los que la gente necesita buscar**, o formularios que alguien todavía tiene que rellenar.
- **Cualquier cosa para imprenta profesional.** 108 DPI se ve bien en pantalla, pero en papel queda blando. Si no hay más remedio, usa *Menos* (144 DPI).

Para escaneos, documentos fotografiados con el móvil, folletos cargados de imágenes y álbumes de fotos convertidos a PDF, es justo la herramienta que necesitas.

### Errores que puedes ver

- **PDF protegido con contraseña.** La herramienta no puede abrir archivos cifrados. Abre el archivo con su contraseña en tu lector de PDF, usa Imprimir → Guardar como PDF para hacer una copia desbloqueada y comprime esa.
- **«No se pudo renderizar la página N».** Los navegadores limitan el tamaño máximo de un canvas (unos 16,7 megapíxeles en iPhone). Las páginas muy grandes, como pósteres y planos técnicos, se renderizan a menor resolución para que quepan, y en un móvil con poca memoria una página puede fallar igualmente. Prueba en un ordenador.

El archivo se descarga como `compressed.pdf`. Todo el trabajo ocurre en la pestaña de tu navegador, así que no se sube nada.

### Herramientas relacionadas

- Reduce las fotos *antes* de meterlas en un PDF: [Comprimir imagen](/compress-image)
- Crea un PDF a partir de fotos o escaneos: [JPG a PDF](/jpg-to-pdf)
- Quita primero las páginas que no necesitas: [Eliminar páginas de PDF](/delete-pdf-pages)
