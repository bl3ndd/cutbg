---
title: "Elegir un color de una imagen: HEX, RGB y por qué cambian los valores"
updated: 2026-11-13
---

### Qué hace exactamente el selector

Suelta una foto, una captura o un logo y haz clic en él. La herramienta lee **un píxel** (el que está bajo tu clic) y lo muestra en HEX (`#1e88e5`) y RGB (`rgb(30, 136, 229)`). **Copiar** pone el código HEX en tu portapapeles. Nada más cargar la imagen se elige el píxel central, para que veas un valor al instante.

Cada color nuevo se añade a una fila de hasta ocho muestras recientes. Al hacer clic en una muestra recuperas su HEX y su RGB, así que puedes tomar un botón, su borde y el fondo de la página, y luego volver al que necesites.

Lo que no hace, para que no lo busques:

- **No promedia.** Siempre es un solo píxel, no una media de 3×3 o 5×5.
- **No da HSL, CMYK ni Pantone**: solo HEX y RGB.
- **No elige colores fuera de la imagen.** Solo ve el archivo que soltaste, no el resto de tu pantalla.

Más abajo tienes soluciones para cada caso. Un detalle más: las imágenes de más de unos 16,7 megapíxeles (una foto de móvil de 48 MP, por ejemplo) se reducen al cargarlas, y una nota te lo indica. En esas, cada píxel en el que haces clic ya es una mezcla de unos cuantos píxeles originales.

### Un solo píxel vs. una muestra promediada

Un solo píxel es exactamente lo que quieres en gráficos planos: logos, capturas de interfaces, ilustraciones. En fotos puede despistar, porque los píxeles vecinos varían por el ruido del sensor, la textura y la compresión JPEG. Dos clics a pocos píxeles de distancia en una pared lisa suelen devolver códigos HEX que se diferencian en varias unidades en cada canal.

Si quieres el color típico de una zona en lugar de un píxel:

1. Haz clic en tres o cuatro puntos de la zona y compara las muestras; quédate con la que esté en mitad del rango.
2. O reduce antes la imagen con [Redimensionar imagen](/resize-image): al reducir se mezclan los píxeles vecinos, así que cada píxel de una copia pequeña es en la práctica la media de un bloque del original. Luego elige el color en la copia pequeña.

Evita los bordes. El texto y las formas llevan antialiasing: los píxeles de un borde son una mezcla del primer plano y el fondo, así que si haces clic en el contorno de una letra obtienes un tono intermedio que no existe en ninguna parte del diseño.

### HEX, RGB y HSL

Los tres describen el mismo color sRGB; solo se escriben de forma distinta.

| Formato | Ejemplo | Dónde se usa |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, guías de marca, ajustes de temas |
| RGB | `rgb(30, 136, 229)` | CSS, diálogos de color de Office, controles deslizantes de herramientas de diseño |
| HSL | `hsl(208, 79%, 51%)` | CSS; práctico para crear variantes más claras u oscuras |

El selector da HEX y RGB. Para obtener HSL, pega el HEX en el campo de color de Figma, Photoshop o las DevTools de tu navegador y cambia ahí el formato. HSL merece el paso extra cuando necesitas tonos de un color de marca: mantén el tono y la saturación y cambia solo la luminosidad.

### Por qué el color elegido puede no coincidir con lo que ves

**Perfiles de color.** La imagen se dibuja en un canvas en el espacio de color sRGB, el predeterminado del navegador y el espacio en el que viven los códigos HEX de CSS. Si el archivo lleva otro perfil, el navegador convierte cada píxel a sRGB antes de que la herramienta lo lea. Las fotos de iPhone van etiquetadas como **Display P3**, y las capturas de Mac llevan el perfil de la pantalla en la que se hicieron (Display P3 en los MacBook recientes, o el perfil propio de tu monitor externo).

Lo comprobamos en Chrome: un PNG relleno con el valor `200, 60, 60` y etiquetado como Display P3 se lee como `#d92a34` (`217, 42, 52`), no como `#c83c3c`. Los mismos valores en un archivo sin etiquetar se leen como `#c83c3c`. Es correcto: `#d92a34` es el código sRGB de cómo se ve realmente ese color P3. Pero significa que el HEX no coincidirá con los números en bruto del archivo ni con lo que muestra una app compatible con P3, como Photoshop, cuando trabaja en P3.

**Los colores fuera de sRGB se recortan.** Display P3 tiene rojos y verdes más saturados de los que sRGB puede describir. En la misma prueba, el rojo puro P3 y el rojo puro sRGB salieron los dos como `#ff0000`, aunque el P3 se ve claramente más intenso en una pantalla P3. Si un color vivo de una foto se ve más fuerte que su muestra, es por eso: ningún código HEX sRGB puede reproducirlo.

**Píxeles transparentes.** Un píxel totalmente transparente se lee como `#000000`. Un píxel semitransparente da su propio color sin el fondo sobre el que iría: un azul con un 50 % de transparencia se lee como ese azul, no como la mezcla más clara que ves sobre una página blanca. Elige el color en la parte visible y sólida de un logo.

### Copiar colores de una web, una app o un juego

Haz una captura de pantalla (Windows: **Win + Mayús + S**; Mac: **Cmd + Mayús + 4**; iPhone: botón lateral + subir volumen; la mayoría de los Android: encendido + bajar volumen) y suéltala aquí.

- Night Shift, Luz nocturna y True Tone tiñen lo que *ves*, así que una muestra puede parecer distinta junto al original en pantalla. Compara los colores con esas funciones desactivadas.
- El modo oscuro de una web es otro juego de colores completamente distinto: haz la captura del tema que de verdad quieres.
- En los juegos, elige el color en un elemento plano de la interfaz (una barra de vida, un panel de menú), no en la escena 3D: la iluminación, la niebla y el posprocesado cambian el color de un fotograma a otro.
- En una web, el valor real está en el CSS. Clic derecho en el elemento → **Inspeccionar** y lee ahí el `color` o el `background-color`: es exacto, mientras que una captura es solo un renderizado.

### Elegir colores fuera de la imagen

Chrome y Edge de escritorio (versión 95 o posterior) admiten la **EyeDropper API**, que permite a una página web tomar cualquier píxel de tu pantalla. Firefox, Safari y los navegadores móviles no la admiten, y esta herramienta no la usa. En su lugar puedes usar:

- **DevTools de Chrome/Edge:** abre cualquier muestra de color en el panel Styles y usa el icono del cuentagotas.
- **Windows:** el **Selector de colores** de PowerToys, con el atajo por defecto **Win + Mayús + C**. Copia el HEX por defecto y guarda un historial de 20 colores.
- **Mac:** **Medidor de color digital** (Aplicaciones → Utilidades). Pon el menú desplegable en sRGB para que los valores coincidan con CSS, y copia con **Mayús + Cmd + C**.

### Comprobar el contraste para la accesibilidad

Si estás eligiendo un color de texto y su fondo, comprueba la pareja con WCAG antes de usarla:

| Nivel | Texto normal | Texto grande (18 pt o más, o 14 pt o más en negrita) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Los iconos, los bordes de los campos y otros elementos de la interfaz necesitan 3:1 respecto a lo que tienen al lado. Los umbrales no se redondean, así que 4,49:1 no pasa AA. Elige aquí los dos colores, pega los dos códigos HEX en un comprobador de contraste y, si la proporción se queda corta, oscurece el texto bajando unos puntos la luminosidad HSL. Toma los colores del texto en el centro del trazo de una letra, no en el borde, o el antialiasing hará que el contraste parezca menor de lo que es.

### Herramientas relacionadas

- Recorta el sujeto y toma su color sin el fondo: [Quitar fondo de imagen](/remove-background).
- Aísla un detalle pequeño para que sea más fácil hacer clic: [Recortar imagen](/crop-image).
- Usa un color elegido como fondo del icono Apple touch en el [Generador de favicon](/favicon-generator).
