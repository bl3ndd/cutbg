---
title: Cómo eliminar páginas de un PDF sin Acrobat
updated: 2026-11-13
---

### Cómo funciona

1. Suelta un PDF en el recuadro de arriba. Verás cuántas páginas tiene.
2. En **Eliminar páginas**, escribe las páginas que quieres quitar, por ejemplo `2,5-7`.
3. Haz clic en **Eliminar páginas**. La herramienta crea un PDF nuevo con todas las páginas que no indicaste y te dice cuántas quedan.
4. Descarga `edited.pdf`. Tu original no se toca.

Las páginas se cuentan desde 1, igual que en la casilla de página de tu lector de PDF. No siempre coincide con el número impreso en el pie de página.

### Cómo escribir las páginas que quieres quitar

| Objetivo | Escribe (en un archivo de 20 páginas) |
|---|---|
| Quitar la portada | `1` |
| Quitar la última página | `20` |
| Quitar las tres primeras y la última | `1-3,20` |
| Quitar una página en blanco después de cada capítulo | `6,11,17` |
| Quitar un bloque del medio | `8-12` |

Cómo interpreta el recuadro lo que escribes:

- Los espacios dan igual, y el orden también (`7,2` funciona igual que `2,7`). Un rango escrito al revés, como `7-5`, sigue significando las páginas 5 a 7.
- Puedes poner una página dos veces. Solo se elimina una vez.
- Un número de página que pasa del final da un error que muestra el rango válido, así que nunca acabas con un archivo editado a medias.
- No puedes eliminar todas las páginas. Deja al menos una.

### Quitar páginas en blanco

La herramienta no detecta las páginas en blanco por sí sola. Tú le dices cuáles quitar. La forma rápida de encontrarlas es la tira de miniaturas de tu lector: en Vista Previa, elige Visualización → Miniaturas. En Acrobat Reader o en el visor del navegador, abre la barra lateral. Apunta los números de las páginas vacías y escríbelos como una lista.

Los escáneres que escanean por las dos caras suelen añadir una página trasera en blanco después de cada hoja. En un escaneo de 10 hojas, esas caen en las páginas pares, así que la lista es `2,4,6,8,10,12,14,16,18,20`. Pero revisa primero las miniaturas. Una página trasera con una sola línea de texto no parece tener nada al tamaño de miniatura.

### Qué pasa con los marcadores, los enlaces y los formularios

El archivo nuevo se crea solo con las páginas que conservas, no recortando páginas del archivo viejo. Así el resultado queda limpio, pero todo lo que pertenece al documento en conjunto no se conserva:

| Parte del PDF | En `edited.pdf` |
|---|---|
| Contenido de la página: texto, imágenes, escaneos | Sin cambios, el texto sigue siendo seleccionable |
| Tamaños y orientación de página | Sin cambios, página a página |
| Marcadores (esquema) | Eliminados, incluidos los que apuntaban a páginas que conservaste |
| Enlaces clicables a otras páginas | Dejan de funcionar, aunque la página de destino siga ahí |
| Enlaces a sitios web | Siguen funcionando |
| Campos de formulario rellenables | Ya no es un formulario que funcione. Las casillas pueden seguir mostrando lo que se escribió |
| Etiquetas de página (i, ii, iii…) | Eliminadas. El visor simplemente cuenta 1, 2, 3 |
| Título y autor | Eliminados |
| Firmas digitales | Desaparecen. Vuelve a firmar el documento recortado si hace falta |

Si necesitas conservar un formulario que funcione o los marcadores, elimina las páginas en Vista Previa o en Acrobat. Esas apps editan el documento existente.

### Eliminar no es censurar

Las páginas que eliminas no aparecen en el resultado. Pero la herramienta copia todo aquello a lo que hacen referencia las páginas que conservas, y ahí hay una trampa. Si una página que conservas tiene un **enlace clicable a una página que eliminaste**, como una entrada del índice, los datos de esa página eliminada pueden copiarse al archivo como un resto oculto. No se verá en ningún lector, pero alguien que fisgue en el contenido en bruto del archivo podría encontrarlo.

Así que, si estás quitando páginas *precisamente* porque son confidenciales y el documento tiene enlaces internos (páginas de índice, enlaces del tipo «ver página 12»), no te limites a eliminarlas aquí. Haz primero una copia plana con Imprimir → Guardar como PDF y elimina las páginas de esa copia. Para texto confidencial *dentro* de una página que conservas, necesitas una censura (redacción) de verdad, no eliminar páginas.

### Hacerlo con lo que ya tienes en tu dispositivo

- **Mac (Vista Previa):** Visualización → Miniaturas, selecciona las páginas (Comando-clic para varias) y pulsa Suprimir. Vista Previa guarda los cambios automáticamente, así que duplica antes el archivo si quieres conservar el original.
- **iPhone/iPad (Archivos):** abre el PDF, desliza desde el borde izquierdo para ver las miniaturas, mantén pulsada una página y toca Eliminar.
- **Windows:** no hay un editor de páginas integrado. El truco habitual es **Imprimir → Microsoft Print to PDF** indicando en el intervalo de páginas solo las que quieres. Funciona con documentos sencillos, pero la copia impresa pierde enlaces, marcadores y campos rellenables, igual que con esta herramienta.

### ¿Eliminar, dividir o extraer?

- Quitar unas pocas páginas y quedarte con un solo archivo: esta herramienta.
- Quedarte solo con unas pocas páginas de muchas: es más fácil escribir lo que *conservas* en [Dividir PDF](/split-pdf) (Extraer páginas) que enumerar todo lo que tiras.
- Partir un archivo en varios más pequeños: también [Dividir PDF](/split-pdf).
- Enderezar páginas de lado en lugar de eliminarlas: [Rotar PDF](/rotate-pdf).

### Archivos bloqueados

Si el PDF está cifrado, la herramienta te lo dice en cuanto lo eliges, antes de que escribas nada. Eso incluye los archivos que se abren sin contraseña pero bloquean la edición. Abre el archivo en un lector que pueda mostrarlo, imprímelo como un PDF nuevo y elimina las páginas de esa copia.

### ¿El archivo queda más pequeño?

Normalmente sí, porque solo se copian las fuentes y las imágenes que usan las páginas que quedan. Aun así, depende de cómo se creó el original, así que comprueba el tamaño antes de contar con ello. Si el archivo sigue siendo demasiado grande para enviarlo por correo, pásalo después por [Comprimir PDF](/compress-pdf).
