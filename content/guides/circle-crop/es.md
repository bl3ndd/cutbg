---
title: "Recorte circular: PNG redondos, transparencia y tamaños de avatar"
updated: 2026-11-13
---

### Qué genera la herramienta

Suelta una imagen y obtienes un **PNG redondo con las esquinas transparentes**. No hay ajustes: la herramienta toma el cuadrado más grande del centro de la imagen, recorta en él un círculo con el borde suavizado (antialiasing) y deja todo lo que queda fuera del círculo totalmente transparente.

- **Tamaño:** el diámetro es igual al lado corto de tu imagen. Una foto de móvil de 4032 × 3024 pasa a 3024 × 3024; una captura de 1080 × 1920, a 1080 × 1080. No se amplía ni se reduce nada.
- **Formato:** siempre PNG, subas lo que subas (JPG, PNG, WebP, HEIC…), porque solo PNG conserva las esquinas transparentes.
- **Nombre:** el nombre original más `-circle`, por ejemplo `me-circle.png`.
- **Las imágenes muy grandes** (más de unos 16,7 megapíxeles) se reducen primero, porque los navegadores no pueden dibujar canvas más grandes. Una nota te avisa cuando pasa.

### Cuando el sujeto no está en el centro

El círculo siempre va centrado, así que una cara cerca del borde de una foto de grupo queda cortada. Se arregla en dos pasos:

1. Abre la foto en [Recortar imagen](/crop-image), elige **1:1** y arrastra el cuadrado para que la cara quede en el medio con espacio alrededor.
2. Suelta aquí ese cuadrado. Como ya es cuadrado, el círculo toca los cuatro lados de tu selección: lo que encuadraste es lo que obtienes.

Todo lo que esté en las esquinas del cuadrado desaparece. Para un plano de cabeza y hombros, deja lo alto del pelo y la barbilla bien dentro del encuadre.

### ¿De verdad necesitas un archivo redondo?

Para perfiles de redes sociales, normalmente no. La mayoría de las plataformas aceptan una imagen **cuadrada** y le aplican su propia máscara (un círculo, o un cuadrado con esquinas redondeadas en algunas apps) al mostrarla. Subir ahí un PNG redondo y transparente no aporta nada y puede provocar el problema del fondo que se describe más abajo.

Un PNG redondo es la opción correcta cuando eres *tú* quien controla el diseño y nada le va a aplicar una máscara: firmas de correo, diapositivas, documentos, páginas de «nuestro equipo», pegatinas e insignias.

### Requisitos oficiales de avatar (comprobados en noviembre de 2026)

Sacados de las páginas de ayuda de cada plataforma. Cuando una plataforma no publica un tamaño en píxeles, no nos lo inventamos.

| Plataforma | Requisito de tamaño | Límite de archivo | Formatos |
|---|---|---|---|
| LinkedIn (foto de perfil) | de 400 × 400 a 7680 × 4320 px | 8 MB | PNG, JPG (sin GIF) |
| LinkedIn (logo de página de empresa) | 400 × 400 recomendado, 268 × 268 mín. | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 recomendado | 2 MB | JPEG, GIF, PNG |
| YouTube | se muestra a 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (sin GIF animado) |
| Página de Facebook | subir a 320 × 320; se muestra a 176 × 176 (ordenador), 196 × 196 (móviles) | — | — |
| Slack | 512 × 512 mín., 1024 × 1024 máx. | — | — |
| GitHub | unos 500 × 500 recomendado, menos de 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Dos conclusiones prácticas de esta tabla. Slack pide al menos 512 × 512, así que un avatar redondo sacado de una imagen de 400 px se queda pequeño ahí. Y el límite de 1 MB de GitHub es fácil de superar con un PNG redondo a tamaño completo: un círculo a resolución completa sacado de una foto de móvil y guardado como PNG casi seguro que pasará de 1 MB, así que redúcelo antes con [Redimensionar imagen](/resize-image).

### Por qué un avatar transparente sale con fondo blanco o negro

Hiciste un PNG redondo perfecto, lo subiste y ahora hay un cuadrado blanco o negro detrás del círculo. Las causas habituales:

- **La plataforma lo convirtió a JPEG.** Los servicios suelen volver a guardar los avatares subidos para ahorrar espacio, y JPEG no puede guardar transparencia. Las esquinas transparentes tienen que rellenarse con *algo*, y el resultado depende del software: unos rellenan en blanco, otros en negro. Probamos el codificador JPEG propio de un navegador: las esquinas transparentes salieron negras (`#040000`).
- **La plataforma muestra su propio fondo.** Si el marco del avatar es un cuadrado con esquinas redondeadas o la app dibuja tu imagen sobre una tarjeta de color, las esquinas transparentes dejan ver ese color.
- **Es el visor, no el archivo.** Algunas galerías, vistas previas de chat y gestores de archivos dibujan las zonas transparentes sobre negro, gris o blanco. El archivo sigue siendo transparente; colócalo en una página o ábrelo en el navegador para comprobarlo.

La solución es la misma en todos los casos: dale a las esquinas un color real. Pasa la foto por [Quitar fondo de imagen](/remove-background), elige ahí un color de fondo sólido y sube ese cuadrado directamente o recórtalo en círculo después. Así no queda nada que la plataforma tenga que rellenar.

### ¿PNG o JPG para un avatar redondo?

| | PNG (lo que genera esta herramienta) | JPG |
|---|---|---|
| Esquinas transparentes | Se conservan | Imposible: las esquinas se rellenan con un color sólido |
| Tamaño de archivo para una foto | Grande | Varias veces más pequeño |
| Ideal para | Firmas, diapositivas, páginas web con fondos de color | Plataformas que de todas formas aplican una máscara circular |

Si necesitas un JPG (por un límite de subida estricto, por ejemplo), conviértelo con [PNG a JPG](/convert-image): las esquinas se vuelven blancas, lo que no se nota en páginas blancas pero aparece como un cuadrado blanco sobre fondos oscuros o de color. En una web oscura, mejor PNG.

### Cómo conseguir un resultado nítido

Los avatares se ven pequeños, pero las pantallas de alta densidad los muestran a dos o tres veces su tamaño nominal en píxeles. Parte de al menos 400–500 px de detalle real alrededor de la cara. Como esta herramienta nunca amplía, un original diminuto y borroso sigue siendo diminuto: el resultado no puede ser más nítido que el centro de tu original.

Para fotos de perfil cuadradas con el tamaño de las redes sociales, usa el [preajuste de foto de perfil](/resize-image) (400 × 400) en lugar de un círculo; para iconos pequeños más o menos redondos, mira [emoji de Discord](/resize-image) (128 × 128) o el [Generador de favicon](/favicon-generator).
