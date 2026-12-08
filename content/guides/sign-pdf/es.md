---
title: Cómo firmar un PDF y qué es realmente una firma dibujada
updated: 2026-11-13
---

### Cómo se firma aquí

1. **Suelta el PDF.** La herramienta cuenta las páginas y preselecciona la **última página**, que es donde suelen estar las líneas de firma.
2. **Dibuja tu firma** en el recuadro blanco con el ratón, el trackpad, el dedo o un lápiz. **Borrar** la limpia para que lo intentes de nuevo.
3. **Elige la página** y luego **dónde va**: abajo a la derecha (por defecto), abajo a la izquierda, arriba a la derecha o arriba a la izquierda.
4. **Ajusta el tamaño** con el control deslizante.
5. Haz clic en **Colocar firma** y descarga `signed.pdf`.

La firma se dibuja en tinta oscura sobre un **fondo transparente**, así que queda encima de líneas, sellos o un nombre impreso sin un recuadro blanco alrededor.

### La colocación, con cifras exactas

- **Solo en las esquinas**, a 24 puntos (unos 8,5 mm o ⅓ de pulgada) de los bordes. No puedes arrastrar la firma a una línea concreta. Si la línea de firma está en medio de la página, esta herramienta no va a caer encima.
- **El tamaño** va del 12 % al 50 % del ancho de la página, con un 28 % por defecto. En una página US Letter, el 28 % son unas 2,4 pulgadas de ancho, y en A4, unos 5,9 cm.
- **El alto es un tercio del ancho**, porque se coloca el recuadro de dibujo entero, espacio vacío incluido. Si firmas en pequeño en una esquina del recuadro, la firma sale pequeña y descentrada. Llena el recuadro.
- **Las páginas giradas y recortadas se respetan.** La colocación sigue la página tal como la ves en un lector, así que en un escaneo apaisado o girado la firma sigue quedando derecha en la esquina que elegiste.

### Firmar varias páginas o varias personas

Cada pasada coloca una firma en una página. Para rubricar todas las páginas o añadir un segundo firmante, firma una vez, vuelve a cargar `signed.pdf` y repite. Cada pasada añade una firma encima de las anteriores.

No hay firma escrita con teclado, ni campo de fecha, ni cuadro de texto. Si necesitas la fecha junto a tu nombre, la solución honesta es escribirla en el recuadro de dibujo junto con tu firma.

### Qué es legalmente una firma dibujada, y qué no

Esto es una explicación sencilla, no asesoramiento jurídico.

**Lo que es: una firma electrónica en el sentido jurídico corriente.** En EE. UU., la ESIGN Act dice que a una firma o contrato «no se le puede negar efecto jurídico… únicamente por estar en forma electrónica» en operaciones de comercio interestatal o exterior. Define la firma electrónica de forma amplia: un sonido, símbolo o proceso vinculado a un registro y «ejecutado o adoptado por una persona con la intención de firmar». Una imagen dibujada de tu firma colocada en un PDF encaja en esa definición. En la UE, el reglamento eIDAS (artículo 25) dice que no se puede rechazar una firma electrónica como prueba solo por ser electrónica, ni por no pertenecer al nivel superior, el «cualificado».

**Lo que no es:**

- **No es una firma digital.** No hay certificado, ni sello contra manipulaciones, ni registro de auditoría que diga quién firmó y cuándo. Cualquiera con un editor de PDF podría cambiar después el documento, o copiar la imagen de la firma, y nada en el archivo lo delataría.
- **En la UE no equivale automáticamente a la firma manuscrita en papel.** Solo una firma electrónica *cualificada*, hecha con un dispositivo o proveedor certificado, tiene ese estatus por ley. Una firma simple como esta es admisible, pero es el tribunal quien decide cuánto peso tiene.
- **No vale para todo.** La propia ESIGN excluye, entre otros, testamentos y fideicomisos testamentarios, adopciones, divorcios y otros asuntos de derecho de familia, documentos judiciales y ciertos avisos, como los de ejecución hipotecaria, desahucio o corte de suministros. Los bancos, las administraciones y los notarios también suelen tener sus propias normas.

En la práctica, una firma dibujada sirve para lo que firma la mayoría de la gente: contratos de alquiler, acuerdos de confidencialidad (NDA), contratos de freelance, formularios del colegio y de RR. HH., confirmaciones de entrega. Cuando la otra parte pida una «firma digital», una «firma cualificada» o firmar a través de una plataforma concreta, usa lo que te pidan.

### PDF que ya están firmados

La herramienta reconstruye el archivo al guardarlo. Si el PDF ya lleva una firma **basada en certificado** (la que en Acrobat muestra una barra de «firmado y todas las firmas son válidas»), añadir una firma dibujada normalmente hará que esa firma aparezca como no válida o modificada. Pregúntale al remitente cómo quiere que firmes tú. Los PDF protegidos con contraseña se rechazan al momento, con una nota sobre cómo hacer una copia desbloqueada.

### Usar tu firma real con tinta

Hay quien prefiere usar la firma que hace en papel en lugar de una dibujada con el ratón. Puedes convertir una foto de ella en una imagen limpia:

1. Firma en un papel blanco liso con un bolígrafo oscuro y hazle una foto de cerca, con luz uniforme y sin la sombra del móvil.
2. Pasa la foto por [Quitar fondo de imagen](/remove-background). Obtienes un PNG sin el papel (guardado con el sufijo `-nobg`). Haz zoom y revisa los trazos finos y los finales de las letras antes de fiarte de él. La eliminación de fondo está pensada para fotos, y las líneas finas de bolígrafo son el caso más difícil.
3. Recorta los bordes con [Recortar imagen](/crop-image).

La herramienta Firmar PDF de aquí **todavía no acepta subir una imagen de firma**, solo una dibujada. Aun así, el PNG transparente sirve en cualquier sitio donde puedas insertar una imagen: Word, Google Docs, firmas de correo o apps de PDF que admiten una imagen de firma. En Mac, Vista Previa también puede capturar directamente una firma con tinta: abre la barra de herramientas de marcación, haz clic en **Firmar**, elige **Cámara** y pon el papel firmado delante de la cámara.

### Herramientas relacionadas

- Numera las páginas de un contrato antes de firmarlo: [Añadir números de página a un PDF](/add-page-numbers)
- Quita las páginas que no deben ir con él: [Eliminar páginas de PDF](/delete-pdf-pages)
- Junta las páginas firmadas con los anexos: [Unir PDF](/merge-pdf)
