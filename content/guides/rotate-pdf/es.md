---
title: Cómo rotar un PDF y guardarlo para siempre
updated: 2026-11-13
---

### Por qué la rotación vuelve a como estaba

Hay dos cosas distintas que una app de PDF puede llamar «rotar»:

- **Rotar la vista.** La app solo gira la página en tu pantalla. En el archivo no cambia nada, así que la próxima vez que lo abras (o lo abra otra persona), la página vuelve a estar de lado.
- **Rotar la página.** Cada página de un PDF tiene una entrada `/Rotate`, un número que siempre es múltiplo de 90. Le dice a cualquier lector cómo girar la página antes de mostrarla. Cambia ese número, guarda, y la nueva orientación viaja con el archivo a donde vaya.

Cuando alguien dice «lo giré pero no se guardó», la app casi siempre hizo lo primero. Esta herramienta hace lo segundo. Ajusta `/Rotate` en las páginas y escribe un archivo nuevo, `rotated.pdf`.

### Cómo funciona la herramienta

1. Suelta un PDF en el recuadro de arriba. Aparece el número de páginas y el archivo se procesa al momento con el valor por defecto, **90° a la derecha**.
2. Si lo necesitas, elige otra dirección en el menú: **90° a la derecha**, **180°** o **90° a la izquierda**. Cada opción vuelve a empezar desde tu archivo original, así que pasar de 90° a 180° te da 180° en total, no 270°.
3. Descarga `rotated.pdf`.

Algunos detalles que importan:

- **Todas las páginas giran igual.** La herramienta todavía no permite elegir páginas sueltas (más abajo verás cómo arreglar una sola página).
- **El giro se suma al que ya había.** Si una página ya estaba guardada a 90° y eliges 90° a la derecha, acaba a 180°. Es justo lo que quieres cuando un visor muestra la página de lado: gírala en el sentido en que se ve mal.
- **No se vuelve a renderizar nada.** Solo cambia el número de rotación. El texto sigue siendo seleccionable, los escaneos conservan su resolución y no pierdes ni pizca de calidad.

### Qué se conserva en el archivo rotado

La herramienta edita tu PDF en lugar de reconstruirlo, así que se conserva más que con la mayoría de las ediciones de PDF:

| Parte del PDF | Después de rotar |
|---|---|
| Texto, imágenes, gráficos vectoriales | Sin cambios |
| Marcadores (esquema) | Se conservan |
| Campos de formulario rellenables | Se conservan |
| Etiquetas de página (i, ii, iii…) | Se conservan |
| Título y autor | Se conservan |
| Campo «Producer» | Pasa a pdf-lib, la biblioteca que guarda el archivo |
| Firmas digitales | **Dejan de ser válidas.** Todo el archivo se reescribe, así que los bytes firmados cambian |

Si un documento necesita una firma válida, rótalo primero y fírmalo después. Puedes firmarlo luego con [Firmar PDF](/sign-pdf) si te basta con una firma dibujada.

Los PDF cifrados se rechazan con un mensaje claro. Eso incluye los archivos que se abren sin contraseña pero tienen restricciones de «no editar», porque también están cifrados. Imprime antes el archivo como un PDF nuevo, pero ojo: al imprimir se pierden los enlaces, los marcadores y los campos de formulario.

### Qué hacen realmente otras apps

| App | Qué hace su botón de rotar |
|---|---|
| **Adobe Acrobat Reader (gratis)** | Solo rota la vista. Las respuestas del propio foro de Adobe dicen que una rotación permanente requiere Acrobat de pago (Organizar páginas). |
| **Vista Previa en Mac** | Rota las propias páginas. Haz clic en Rotar (Opción-clic para la derecha). Para varias páginas, selecciónalas antes en Visualización → Miniaturas. Vista Previa guarda los cambios automáticamente. |
| **App Archivos en iPhone/iPad** | Abre el PDF, desliza desde el borde izquierdo para ver las miniaturas, mantén pulsada una página y elige Girar a la izquierda o Girar a la derecha. Actúa sobre esa página. |
| **Visores de PDF del navegador (Chrome, Edge, Firefox)** | Depende del navegador y la versión. Trátalo como solo de vista hasta que la prueba de reapertura de abajo demuestre lo contrario. |

En un Mac o un iPhone quizá ni necesites esta herramienta, y esas apps pueden rotar una sola página, cosa que esta no hace.

### Comprueba que la rotación se quedó de verdad

No te fíes de la pantalla justo después de rotar. Haz estas tres comprobaciones con el archivo descargado:

1. **Ciérralo y vuelve a abrirlo** en la misma app. Una rotación solo de vista ya habrá desaparecido.
2. **Ábrelo en otra app**, como tu navegador si usaste un lector de escritorio, o al revés. Cualquier app lee `/Rotate` igual.
3. **Envíatelo** y ábrelo en el móvil. Si ahí sale derecho, saldrá derecho para quien se lo mandes.

Si el archivo se ve bien en los tres casos, listo.

### Solo algunas páginas están de lado

Los escáneres suelen liarla: casi todas las páginas derechas y un par de tablas apaisadas de lado. Como esta herramienta lo rota todo, este es el truco:

1. En [Dividir PDF](/split-pdf), extrae las páginas de lado a su propio archivo (y el resto a otro, o por rangos).
2. Rota aquí solo ese archivo.
3. Vuelve a juntar las piezas con [Unir PDF](/merge-pdf). Revisa el orden de los archivos en la lista antes de descargar.

En un Mac o un iPhone es más rápido arreglar esas páginas en Vista Previa o Archivos, como se explica arriba.

### Solución de problemas

- **Salió boca abajo.** Vuelve a pasar `rotated.pdf` con 180°, o empieza de nuevo desde el original con la dirección contraria.
- **Aquí se ve bien, pero en otra app sale de lado.** Probablemente estás mirando el original, no `rotated.pdf`. Comprueba el nombre del archivo en Descargas.
- **Los números de página acabaron en un lateral.** Rota primero y luego usa [Añadir números de página a un PDF](/add-page-numbers). Coloca los números según cómo se ve la página después de rotarla, así que quedan abajo tal como la ves.
