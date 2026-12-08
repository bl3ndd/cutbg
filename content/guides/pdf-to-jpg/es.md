---
title: PDF a JPG, con la resolución que hay detrás de cada calidad
updated: 2026-11-13
---

### Qué obtienes

Cada página del PDF se renderiza como imagen, en JPG o PNG. Una sola página se descarga como una imagen. Si son dos o más, recibes `pages.zip`, con archivos que llevan el nombre de tu PDF: `report-page-1.jpg`, `report-page-2.jpg`, etc. El panel de resultados muestra una vista previa de las seis primeras páginas, para que puedas revisarlas antes de descargar.

Esto convierte **páginas enteras** en imágenes, con texto, imágenes y todo. No extrae las fotos incrustadas dentro de un PDF a su resolución original.

### Qué significan «Estándar», «Alta» y «Máxima»

Las páginas de un PDF se miden en puntos, 72 por pulgada. El ajuste de calidad multiplica esa cifra, así que cada nivel equivale a unos DPI fijos:

| Ajuste | DPI | Página US Letter | Página A4 |
|---|---|---|---|
| Estándar | 72 | 612 × 792 px | 595 × 841 px |
| **Alta** (por defecto) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Máxima | 216 | 1836 × 2376 px | 1785 × 2525 px |

Cuál elegir:

- **Estándar (72 DPI):** miniaturas, una vista previa en un chat o una diapositiva, o un vistazo rápido a una página en el móvil. La letra pequeña se emborrona.
- **Alta (144 DPI):** la opción de todos los días. El texto normal se lee limpio a pantalla completa, y sirve para formularios de subida que piden «una foto del documento» y para pegar una página en una presentación.
- **Máxima (216 DPI):** hacer zoom en letra pequeña, tablas y planos, recortar solo una parte de una página o imprimir en casa a un tamaño razonable.

No hay opción de 300 DPI. Para imprenta profesional, envía el propio PDF. Se imprime más nítido que cualquier imagen sacada de él.

Al cambiar el formato o la calidad, todo el documento se vuelve a renderizar al momento.

### ¿JPG o PNG?

Los JPG se guardan con calidad 92, un ajuste alto en el que cuesta ver artefactos de compresión. PNG es sin pérdida. Ninguno conserva la transparencia: los dos llevan el fondo de página blanco que muestra un lector de PDF.

Medimos los dos formatos con dos tipos de página, en Chromium y con el mismo código de renderizado que esta página. Una era una página densa de texto mecanografiado y la otra un escaneo de oficina a 300 DPI, ambas US Letter:

| Ajuste | Página de texto: JPG | Página de texto: PNG | Página escaneada: JPG | Página escaneada: PNG |
|---|---|---|---|---|
| Estándar | 196 KB | 209 KB | 163 KB | 835 KB |
| Alta | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Máxima | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

La conclusión:

- Para **escaneos y páginas con fotos**, JPG es de 4 a 6 veces más pequeño sin diferencia visible. Usa JPG.
- Para **texto, gráficos y capturas de diapositivas**, los tamaños son parecidos, y PNG mantiene los bordes de las letras perfectamente nítidos. Elige PNG si vas a editar la imagen o hacer zoom. [PDF a PNG](/pdf-to-png) es el mismo convertidor con salida PNG.
- La mayoría de los formularios de subida que piden «solo JPG» aceptan un JPG en Alta. Si el tuyo limita el tamaño del archivo, compáralo con la tabla de arriba. Un JPG en Alta de una sola página de un documento normal suele quedarse muy por debajo de 1 MB.

### Convertir solo algunas páginas

La herramienta siempre convierte todas las páginas. Para una sola página de un documento largo, sácala primero con [Dividir PDF](/split-pdf) (usa *Extraer páginas* y escribe el número de página) y luego convierte ese archivo pequeño. También es más rápido, porque un documento de 200 páginas en Máxima puede tardar un rato en un navegador, sobre todo en el móvil.

### Para un resultado limpio

- **¿El texto sale borroso en la imagen?** Cambia a Máxima, o comprueba si el PDF ya era un escaneo de baja resolución. Renderizar no puede añadir detalle que no existe.
- **¿La imagen sale de lado?** La página tiene la misma rotación que muestra tu lector de PDF. Corrige antes el PDF con [Rotar PDF](/rotate-pdf), o gira la imagen después con [Rotar y voltear imagen](/rotate-image).
- **«No se pudo renderizar la página N».** Los navegadores limitan el tamaño de imagen (unos 16,7 megapíxeles en iPhone). Las páginas enormes, como pósteres, mapas y planos CAD, se reducen automáticamente para que quepan. Si alguna sigue fallando, el dispositivo se quedó sin memoria. Prueba un ajuste más bajo o un ordenador.
- **¿PDF protegido con contraseña?** Aquí no se puede abrir. Ábrelo con la contraseña en tu lector, guarda una copia desbloqueada con Imprimir → Guardar como PDF y convierte esa.
- **¿Faltan fuentes o salen caracteres raros?** El renderizador incluye fuentes estándar y mapas de caracteres asiáticos, así que los documentos en chino, japonés o coreano se ven bien aunque las fuentes no estén incrustadas.

### En el móvil

En iPhone, las descargas van a Archivos → Descargas. Toca ahí un ZIP para descomprimirlo y luego comparte las imágenes a Fotos si las quieres en tu fototeca. En Android, todo va a Descargas.

### En sentido contrario

¿Has cambiado las imágenes y necesitas otra vez un PDF? [JPG a PDF](/jpg-to-pdf) las vuelve a juntar, una imagen por página. Para reducir un PDF lleno de escaneos sin convertirlo, usa [Comprimir PDF](/compress-pdf).
