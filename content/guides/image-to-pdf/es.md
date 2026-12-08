---
title: Formatos mezclados y fotos de iPhone en un solo PDF
updated: 2026-11-13
---

### Cualquier imagen que tu navegador pueda abrir

Esta página crea un PDF con una imagen por página, como [JPG a PDF](/jpg-to-pdf). La diferencia está en lo que acepta. Puedes soltar **HEIC, WebP, GIF, BMP, AVIF, PNG y JPG juntos** en el mismo lote, y cada archivo se convierte en algo que un PDF puede contener sin que tengas que convertir nada antes.

Así se trata cada formato:

| Lo que añades | Lo que entra en el PDF | Calidad |
|---|---|---|
| JPG | El archivo original, sin cambios | Idéntica al original |
| PNG | Los mismos píxeles, reempaquetados sin pérdida | Idéntica, se conserva la transparencia |
| HEIC / HEIF (iPhone) | Se decodifica en tu dispositivo y pasa a JPG o PNG (ver abajo) | A la vista, igual |
| WebP, GIF, BMP, AVIF y otros | Se convierten primero a PNG | Sin pérdida respecto a lo que decodifica el navegador |

La conversión tiene algunos límites: de los **GIF** solo entra el primer fotograma. Con los **WebP animados** pasa lo mismo. Un archivo que tu navegador no puede decodificar en absoluto (un RAW de cámara, un PSD, un TIFF en la mayoría de navegadores) detiene la creación con un error en lugar de dejar una página en blanco. Quita ese archivo o conviértelo antes con [Convertidor de imágenes](/convert-image).

### Fotos de iPhone (HEIC) directamente a PDF

Los iPhone guardan las fotos en HEIC por defecto, y la mayoría de las herramientas de PDF las rechazan o te piden que las conviertas antes a JPG. Aquí puedes soltarlas tal cual:

- **En Chrome, Edge y Firefox**, que no leen HEIC, la página decodifica cada foto con un decodificador integrado y la convierte en un JPG de alta calidad (calidad 92) antes de crear el PDF. También lee los HEIC más nuevos de estilo HDR que generan iOS 18 y posteriores.
- **En Safari**, que lee HEIC de forma nativa, la foto se convierte en cambio a un PNG sin pérdida. Las páginas se ven igual, pero el PDF puede salir bastante más pesado que en Chrome.
- **Las imágenes muy grandes se reducen.** Los navegadores limitan el tamaño del canvas, y en iPhone el límite ronda los 16,7 megapíxeles. Una foto de 48 MP de un iPhone reciente se reduce a unos 16,7 MP (unos 4700 × 3500 px). Sigue siendo muchísimo más detalle del que necesita una página A4.

En cualquier caso, cuenta con que el PDF pese más que los HEIC de los que partiste. HEIC es un formato muy eficiente y un PDF no puede guardarlo directamente. Si el tamaño te importa, mira la última sección.

Convertir decenas de HEIC lleva un momento, porque se decodifican de uno en uno para que el móvil no se quede sin memoria. Los lotes grandes funcionan bien; simplemente no son instantáneos.

### Elegir el tamaño de página

| Ajuste | Resultado |
|---|---|
| **A4** (por defecto) | Todas las páginas son A4. La imagen se ajusta dentro de márgenes de 0,5″ y se centra |
| **Carta (EE. UU.)** | Lo mismo, en páginas de 8,5 × 11 in |
| **Igual que la imagen** | Cada página toma la forma de su propia imagen, sin márgenes |

Cuando mezclas orígenes, esta elección pesa más de lo normal. Un lote de fotos verticales del móvil, capturas anchas y PNG cuadrados en **A4 o Carta** da un documento ordenado en el que todas las páginas tienen el mismo tamaño. Las imágenes anchas reciben automáticamente una página apaisada, así que no se encogen.

Con **Igual que la imagen**, cada página mantiene las proporciones de su imagen, así que el PDF se lee como un álbum de fotos, y las páginas tienen tamaños distintos si tus imágenes los tienen. La página se dimensiona como si la imagen se mostrara a 96 DPI. Una foto de iPhone de 4032 × 3024 da una página de 42 × 31,5 pulgadas. En pantalla no pasa nada, pero usa A4 o Carta si alguien la va a imprimir.

Los PNG y logos transparentes conservan la transparencia, así que en cualquier visor dejan ver detrás el blanco de la página.

### Orden y rotación

Las páginas siguen el orden de tu selección, y una selección nueva sustituye a la anterior en lugar de sumarse. No hay pantalla para reordenar, así que nombra los archivos `01`, `02`, `03`… y selecciónalos ordenados por nombre.

Las fotos del móvil que salen de lado se enderezan usando su indicador de orientación. Si aun así alguna página sale de lado, corrígela en el archivo terminado con [Rotar PDF](/rotate-pdf).

### En el móvil

La página funciona igual en Safari de iOS y en Chrome de Android. Elige las fotos directamente desde Fotos o Archivos, y el PDF terminado va a Descargas. Si un lote muy grande falla en el móvil, créalo en dos o tres partes y júntalas con [Unir PDF](/merge-pdf).

### Que el PDF pese poco

El PDF pesa más o menos lo mismo que las imágenes que contiene, después de la conversión. Para que sea fácil de enviar por correo:

1. **Reduce antes las fotos** con [Comprimir imagen](/compress-image), por ejemplo a 2000 px en el lado largo. Es más que suficiente para una página.
2. **O comprime el PDF terminado** con [Comprimir PDF](/compress-pdf). Vuelve a renderizar cada página como JPEG, lo que funciona bien con PDF que solo tienen fotos, como este.

Si solo necesitas las fotos como archivos JPG y no como PDF, [Convertidor HEIC a JPG](/heic-to-jpg) es el camino más rápido.
