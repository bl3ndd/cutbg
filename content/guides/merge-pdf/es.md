---
title: "Cómo unir archivos PDF: orden, tamaños de página y qué se pierde"
updated: 2026-11-13
---

### Cómo funciona

1. Selecciona todos los PDF que quieres combinar **de una vez**: Mayús- o Comando/Ctrl-clic en el selector de archivos, o arrástralos todos juntos al recuadro.
2. La herramienta los muestra numerados (1., 2., 3.…) y los une al momento en ese orden.
3. Mira la línea bajo el botón de descarga: indica cuántos PDF entraron y cuántas páginas salieron. Descarga `merged.pdf`.

Dos cosas que pillan a la gente por sorpresa:

- **Cada selección nueva sustituye a la anterior.** No puedes añadir un cuarto archivo a tres que ya elegiste. Vuelve a elegir los cuatro juntos. Si tus archivos están en carpetas distintas, cópialos antes a una sola carpeta.
- **Los archivos que no son PDF se omiten sin avisar.** Si sueltas tres PDF y un JPG, se unen los tres PDF. Para incluir imágenes, conviértelas antes en PDF con [JPG a PDF](/jpg-to-pdf) o [Imagen a PDF](/image-to-pdf), y luego une.

### Que el orden sea el correcto

La lista numerada *es* el orden del archivo unido. Primero va la página 1 del archivo 1, luego todo el archivo 1, después el archivo 2, y así sucesivamente. El orden lo marca tu selector de archivos o el arrastre. Todavía no se puede reordenar arrastrando dentro de la lista.

Si la lista sale en mal orden:

- Renombra los archivos para que se ordenen como quieres: `01 portada.pdf`, `02 informe.pdf`, `03 anexo.pdf`. Los ceros a la izquierda evitan que `10` quede antes que `2`.
- Vuelve a seleccionarlos desde una carpeta ordenada por nombre y revisa la lista.
- O une por etapas: une los dos primeros y luego selecciona ese resultado junto con el siguiente archivo.

Echa siempre un vistazo a la lista numerada antes de descargar. Es el único sitio donde se ve el orden.

### Tamaños de página mezclados

La herramienta no redimensiona nada. Cada página conserva su propio tamaño y orientación, así que un informe A4, un formulario US Letter y una hoja de cálculo impresa en horizontal acaban en un solo archivo con sus tamaños originales. Los lectores los muestran así. Al imprimir, revisa la opción de escala del diálogo de impresión para que las páginas de tamaño distinto quepan en el papel.

Normalmente es lo que quieres, porque nada se aplasta ni se recorta. Si un archivo salió del escáner de lado, corrígelo con [Rotar PDF](/rotate-pdf) antes de unir. Rotar gira todas las páginas de un archivo, así que hazlo mientras las páginas de lado siguen en su propio archivo.

### Qué se pierde al unir PDF

El archivo unido es un PDF nuevo montado con las páginas de tus archivos. Las páginas llegan intactas, pero lo que pertenece a cada documento en conjunto se queda fuera:

| Parte del PDF | En `merged.pdf` |
|---|---|
| Texto, imágenes, escaneos | Sin cambios. El texto sigue siendo seleccionable y nada se vuelve a comprimir |
| Tamaño y orientación de página | Se conservan página a página |
| Enlaces a sitios web | Siguen funcionando |
| Enlaces que saltan a otra página | Dejan de funcionar |
| Marcadores (esquema) | No se incluyen |
| Campos de formulario rellenables | Ya no se pueden rellenar. Lo que ya estaba escrito puede seguir viéndose en la página |
| Etiquetas de página (i, ii, iii…) | No se incluyen. Las páginas se cuentan de 1 a N |
| Título, autor y otras propiedades | No se incluyen |
| Firmas digitales | No se incluyen, y un archivo firmado deja de estar «firmado» en cuanto se une |

Así que **rellena formularios y firma documentos al final**, cuando ya tengas el archivo definitivo. Si necesitas conservar marcadores o un formulario que funcione al unir, usa Vista Previa en Mac o un editor de PDF de escritorio que sepa combinar esquemas y campos de formulario.

### Archivos protegidos con contraseña

Cada archivo se comprueba antes de unir. Si uno está cifrado, la unión se detiene y el error indica qué archivo es. Así sabes cuál tienes que arreglar en lugar de recibir un archivo unido con páginas en blanco. Los archivos que se abren sin contraseña pero bloquean la edición también cuentan como cifrados.

Para arreglarlo, abre el archivo bloqueado en tu lector (con la contraseña si te la pide), imprímelo como un PDF nuevo (**Guardar como PDF** en Mac, **Microsoft Print to PDF** en Windows) y une esa copia. La copia impresa pierde sus propios enlaces y campos de formulario, pero para un extracto o una carta escaneada da igual.

### Límites

La herramienta no limita el número de archivos ni de páginas. Todo se ejecuta en la memoria de tu navegador, así que el límite real es tu dispositivo. Un móvil puede quedarse sin memoria con escaneos muy grandes. Si se atasca, une en grupos más pequeños y luego une los resultados, o reduce antes los archivos más pesados con [Comprimir PDF](/compress-pdf).

Las páginas se copian tal cual, sin volver a comprimirlas, así que no esperes que el archivo unido pese menos que los originales juntos.

### Unir en Mac sin ninguna web

En Vista Previa, abre los PDF, elige Visualización → Miniaturas en cada uno y arrastra miniaturas de una barra lateral a la otra. Para añadir un archivo entero, arrastra su icono desde el Finder a la barra lateral. Vista Previa guarda el cambio en el archivo sobre el que soltaste, así que duplícalo antes si quieres conservar el original.

### Después de unir

- Añade una única secuencia de números a todo el archivo combinado: [Añadir números de página a un PDF](/add-page-numbers). Primero une, luego numera.
- Quita las páginas que no necesitas del archivo combinado: [Eliminar páginas de PDF](/delete-pdf-pages).
- ¿Solo tienes que enviar una parte? [Dividir PDF](/split-pdf).
