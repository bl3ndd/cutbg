---
title: "Códigos QR que nunca caducan: tipos, tamaño de impresión y qué llevan dentro"
updated: 2026-11-30
---

### Qué crea el generador

Elige un tipo, rellena los campos y la vista previa se redibuja mientras escribes. Hay seis tipos:

- **Enlace**: una dirección web. Si escribes `example.com` sin `https://`, se añade solo; si no, muchas cámaras de móvil muestran el código como texto plano en vez de ofrecer abrirlo.
- **Texto**: cualquier otra cosa, codificada tal como la escribes: una nota, un número de serie, un mensaje corto.
- **Wi-Fi**: nombre de la red, contraseña y tipo de seguridad. El móvil ofrece conectarse a la red sin que nadie teclee la contraseña.
- **Contacto**: una tarjeta de contacto (vCard 3.0): nombre, teléfono, email, empresa, cargo, sitio web, dirección. El móvil ofrece guardarla como contacto nuevo.
- **Email**: abre un email nuevo con la dirección y, si quieres, el asunto y el texto ya rellenados.
- **SMS**: abre un mensaje de texto a un número, opcionalmente con el mensaje ya escrito.

Puedes descargar un **PNG** (1024 × 1024 px) o un **SVG**, que se ve nítido a cualquier tamaño. Puedes cambiar el color del código y del fondo, el margen y la corrección de errores, y añadir un logo en el centro.

Lo que no hace, para que no lo busques:

- **No hay códigos dinámicos.** No puedes cambiar adónde lleva un código después de imprimirlo (más abajo explicamos por qué).
- **No hay estadísticas de escaneos.** Nadie cuenta los escaneos: ni nosotros ni un enlace de seguimiento.
- **No hay generación por lotes** de cientos de códigos desde una hoja de cálculo. Un código cada vez.

### Estático o dinámico: por qué estos nunca caducan

Hay dos tipos de código QR. Un código **estático** contiene el propio contenido: el enlace, la contraseña wifi o la tarjeta de contacto están escritos en el patrón de blanco y negro. Un código **dinámico** contiene un enlace corto a un servicio, y ese servicio redirige a tu dirección real. Esa redirección es lo que permite editar el destino más tarde y contar escaneos, y también es la razón por la que el código deja de funcionar si el servicio cierra o si termina una prueba gratuita y se desactiva la redirección.

Todos los códigos de aquí son estáticos. No hay nada entre el código y su contenido, así que funciona mientras funcione el contenido: un enlace funciona mientras la página esté en línea, un código wifi funciona hasta que cambies la contraseña. La otra cara es que una errata es para siempre. Escanea la vista previa con el móvil antes de imprimir una tirada.

### Qué lleva dentro cada tipo

Los formatos son los estándar que entienden las cámaras de los móviles, así que puedes comprobar qué contiene un código:

| Tipo | Se codifica como |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Contacto | `BEGIN:VCARD` … `END:VCARD`, versión 3.0 |
| Email | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Algunos detalles que hacen que los códigos se escaneen bien:

- En los códigos wifi, los caracteres `\ ; , : "` dentro del nombre de la red o de la contraseña se escapan con una barra invertida. Sin eso, una contraseña como `cafe;2024` se cortaría en el punto y coma, y el móvil probaría una contraseña equivocada.
- **Red oculta** añade `H:true` para que el móvil busque una red que no emite su nombre.
- Una red abierta (seguridad «Ninguna») no lleva contraseña.
- Los campos de contacto vacíos se omiten, lo que hace el código más pequeño. Los espacios, guiones y paréntesis se quitan de los números de teléfono.

### Qué tamaño alcanza el código

Cuanto más codificas, más cuadrados (módulos) necesita el código. Medido en este generador:

| Contenido | Tamaño | L | M | Q | H |
|---|---|---|---|---|---|
| Enlace corto | 23 bytes | 25 | 25 | 29 | 29 |
| Enlace a una página | 39 bytes | 29 | 29 | 33 | 37 |
| Enlace con parámetros de seguimiento | 108 bytes | 41 | 45 | 49 | 57 |
| Red wifi | 44 bytes | 29 | 33 | 33 | 37 |
| Contacto con nombre, empresa, teléfono, email y sitio web | 157 bytes | 49 | 53 | 61 | 69 |

Las cifras son módulos por lado, sin contar el margen. Lo máximo que cabe en un solo código es 2953 bytes en L y 1273 en H. Por encima de eso, el generador te avisa de que hay demasiados datos.

Las letras que no son del alfabeto latino ocupan más: un carácter tailandés o japonés son 3 bytes, así que una frase en tailandés da un código más denso que una en inglés de la misma longitud.

### Impresión: tamaño, margen, contraste

**La regla del 10:1.** Un móvil puede escanear desde aproximadamente diez veces el ancho del código. Un código que se lee a 30 cm (una tarjeta de visita, una carta de restaurante) necesita unos 3 cm; a 1 m (un póster), unos 10 cm; a 3 m (un escaparate), unos 30 cm. Eso es el mínimo. Con poca luz o con móviles antiguos, hazlo más grande.

**El tamaño del módulo importa más que el del código.** Con 3 cm de ancho, un código de enlace de 29 módulos tiene módulos de alrededor de 1 mm, algo muy seguro. Una tarjeta de contacto de 69 módulos en nivel H se queda en módulos de unos 0,43 mm, al límite en impresoras baratas. Si un código de contacto sale denso, quita los campos que no necesites, baja la corrección de errores o imprímelo más grande.

**¿PNG o SVG?** El PNG mide 1024 px de ancho, suficiente para pantallas y para impresiones de hasta unos 8,7 cm a 300 dpi. Para cualquier cosa más grande, o cuando la imprenta pide un archivo vectorial, usa el SVG.

**Deja el margen.** El estándar pide un borde libre de cuatro módulos alrededor del código, y ese es el valor por defecto aquí. Los lectores lo usan para encontrar los bordes del código. Recortarlo, o poner texto o un marco pegado al código, es una causa habitual de que un código impreso no se escanee. Ponlo en 0 solo si vas a añadir tú el espacio en blanco en tu diseño.

**Oscuro sobre claro.** Los lectores comparan el brillo, no el tono. El generador te avisa cuando el código es más claro que el fondo (un código invertido que muchos lectores no pueden leer) o cuando el contraste es inferior a 3:1. Un código azul marino sobre blanco está bien. Un código azul medio sobre gris medio no, aunque a ti te parezca legible.

### Corrección de errores y logos

La corrección de errores son datos redundantes que permiten al lector reconstruir una parte dañada o tapada del código: alrededor del **7 % en L, 15 % en M, 25 % en Q y 30 % en H**. Más corrección significa un código más denso. M es el valor por defecto porque aguanta el desgaste normal sin recargar el código.

Cuando añades un logo, ocupa el 20 % del ancho del código y va sobre una placa del color del fondo. La corrección de errores pasa entonces a **H** y se queda ahí hasta que quitas el logo. El logo se recorta en cuadrado desde el centro. Un logo con fondo propio suele quedar mejor si antes [quitas el fondo](/remove-background) o haces una [versión redonda](/circle-crop).

Un logo gasta parte del margen de corrección de errores, que entonces deja menos sitio para suciedad, dobleces y reflejos. Prueba siempre a escanear el código impreso, no solo el de la pantalla.

### Privacidad

Todo ocurre en tu navegador. Las contraseñas wifi, los números de teléfono y los enlaces no se envían a ninguna parte: no hay un servidor que genere el código ni una cuenta.

Para poner varios códigos en una hoja imprimible, descárgalos como PNG y júntalos con [imagen a PDF](/image-to-pdf).
