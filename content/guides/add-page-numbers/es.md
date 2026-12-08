---
title: Cómo añadir números de página a un PDF
updated: 2026-11-13
---

### Qué puedes ajustar

Suelta un PDF en el recuadro de arriba y se numera al instante con los valores por defecto: abajo al centro, empezando en 1. Si cambias cualquier opción, la herramienta vuelve a numerar a partir de tu archivo original, así que nunca acabarás con dos números apilados en una página. El resultado se descarga como `numbered.pdf`.

| Opción | Valores |
|---|---|
| **Posición** | Abajo al centro, abajo a la derecha, abajo a la izquierda, arriba al centro, arriba a la derecha, arriba a la izquierda |
| **Empezar en** | Cualquier número entero desde 0. Si lo dejas vacío, empieza en 1 |
| **Mostrar total** | Desactivado: `1`, `2`, `3`. Activado: `1 / 12`, `2 / 12`, `3 / 12` |

Lo que no se puede cambiar: el número siempre va en Helvetica de 11 pt, gris oscuro, a unos 1 cm (28 pt) de los bordes. No hay prefijo «Página», ni fórmula «Página X de Y» (el total aparece como `X / Y`), ni selector de fuente o color. Si un cliente insiste en que ponga literalmente «Página 3 de 12», esta herramienta no te lo va a dar.

### Cómo se colocan los números

- **Todas las páginas llevan número**, incluida la primera. Más abajo te explicamos cómo dejar la portada sin numerar.
- **Cada página se mide por separado.** En un archivo que mezcla páginas A4, Carta y apaisadas, «abajo a la derecha» queda en la esquina inferior derecha de cada página, no en un punto fijo tomado de la primera.
- **Las páginas giradas y recortadas se respetan.** La herramienta calcula cómo se ve realmente la página en un lector (después de aplicar el giro y el recorte guardados) y coloca el número derecho en el borde que elegiste. Si un escaneo apaisado está guardado como una página vertical girada, el número sigue apareciendo abajo tal como lo lees.
- **El número es texto real** dibujado encima de la página. Se puede buscar y seleccionar, y se imprime sobre lo que ya haya ahí. No lleva ningún recuadro blanco detrás.

Ese último punto importa si la página ya tiene un pie de página. Elige una posición que esté vacía en la mayoría de las páginas (una esquina superior suele estar libre), o el nuevo número se solapará con el texto del pie. En páginas oscuras, como diapositivas con fondo negro, el número gris se leerá mal.

### Empezar por otro número

**Empezar en** fija el número de la primera página. No se salta páginas. Algunos casos habituales:

- **El archivo es la parte 2 de un documento más largo.** La parte 1 terminó en la página 40, así que empieza en 41. Con *Mostrar total* activado, el segundo número es el de la última página, no el total de páginas: un archivo de 20 páginas que empieza en 41 muestra `41 / 60`, `42 / 60` … `60 / 60`.
- **La portada debe contar, pero sin mostrar número.** La herramienta no puede saltarse una página, así que separa la portada, numera el resto empezando en 2 y vuelve a unirlas. Los pasos están más abajo.
- **Quieres que la portada sea la página 0.** Empieza en 0. La portada muestra `0` y la siguiente, `1`. Es la única forma de conseguir que «la primera página de contenido sea la 1» sin dividir el archivo, pero la portada llevará un 0 visible.

### Dejar la primera página sin número

1. Abre [Dividir PDF](/split-pdf) y usa *Extraer páginas* dos veces: una con `1` (la portada) y otra con `2-N` (todo lo demás).
2. Numera aquí el segundo archivo. Empieza en 1 si la portada no debe contar, o en 2 si sí.
3. Junta la portada y el archivo numerado en [Unir PDF](/merge-pdf). Comprueba que la portada esté la primera de la lista antes de descargar.

La misma idea sirve para saltarte un índice o un anexo: separa la parte que no debe numerarse, numera el resto y vuelve a unirlo.

### Primero une, luego numera

Si vas a juntar varios archivos en un solo documento, únelos **antes** de numerar. Si numeras cada archivo por separado, obtienes varias secuencias que empiezan todas en 1. Si numeras el archivo ya unido, tienes una sola secuencia continua. Si más tarde añades o quitas páginas, los números estampados no se actualizan. Elimina páginas con [Eliminar páginas de PDF](/delete-pdf-pages) en la versión sin numerar y vuelve a numerar.

### Números estampados vs. etiquetas de página

Un PDF también puede llevar **etiquetas de página**: un ajuste invisible que le dice al lector qué mostrar en su casilla de página, como `i, ii, iii` para las páginas preliminares y `1, 2, 3` a partir de ahí. Esta herramienta no las toca. Dibuja números visibles sobre las páginas y deja las etiquetas que ya existan tal como estaban. Por eso es normal que la casilla de página del lector diga `iv` mientras en la página se ve `4`. En las copias impresas, y para quien lee en papel, solo existe el número estampado.

### ¿Y la numeración Bates?

La numeración Bates es la versión jurídica de numerar páginas. Cada página de un conjunto de documentos (por ejemplo, una entrega de pruebas en un proceso de *discovery*) recibe un identificador único, normalmente un prefijo del caso o de la parte más un número con ceros a la izquierda, como `SMITH000123`. La numeración sigue a lo largo de todos los documentos del conjunto, no por archivo.

Esta herramienta no puede añadir prefijos ni ceros a la izquierda, así que no genera números Bates de verdad. Lo que *sí* puede hacer es mantener una secuencia simple entre archivos: numera el primero empezando en 1, apunta su último número y empieza el siguiente archivo en el número siguiente. O une todo primero y numéralo una sola vez. Para una entrega legal real, usa una herramienta con una función Bates de verdad, porque el formato suele fijarlo el tribunal o la otra parte.

### Antes de enviarlo

- Repasa `numbered.pdf` una vez. Busca páginas donde el número caiga encima de texto que ya existía.
- Si además necesitas girar páginas, gíralas primero con [Rotar PDF](/rotate-pdf) y luego numera. Los números estampados antes de girar giran con la página y acaban en un lateral.
- Los marcadores, los campos de formulario, las etiquetas de página y el título se conservan en el archivo numerado. Una firma digital no: cualquier cambio en un archivo firmado la invalida, así que numera antes de firmar.
- Los PDF cifrados se rechazan, incluso los que se abren sin contraseña pero bloquean la edición. Imprime el archivo como un PDF nuevo y numera esa copia.
