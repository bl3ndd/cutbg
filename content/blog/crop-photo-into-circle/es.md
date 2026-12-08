---
title: 'Cómo recortar una foto en círculo (gratis, sin subir archivos)'
description: >-
  ¿Necesitas una foto de perfil redonda o un logo? Aquí te mostramos cómo
  recortar una foto en círculo en tu navegador, gratis, sin subir archivos y sin
  necesidad de registrarte.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Las fotos de perfil redondas están por todas partes — Slack, Zoom, Teams, cuentas de Google, WhatsApp, avatares de autores en WordPress, la mayoría de páginas web de equipos. Por eso cuando alguien pregunta cómo recortar una foto en círculo, la respuesta honesta generalmente los sorprende: **casi nunca necesitas un archivo circular.** Necesitas un cuadrado perfecto con el sujeto centrado, y la aplicación dibuja el círculo por ti.

Aquí te mostramos cómo lograr ese cuadrado correctamente, y qué hacer en el raro caso de que genuinamente necesites una imagen redonda con esquinas transparentes.

## Por qué un recorte cuadrado es la respuesta el 90% de las veces

Las aplicaciones que muestran avatares circulares no almacenan imágenes redondas. Almacenan tu carga cuadrada (o rectangular) y aplican una máscara circular CSS encima. Un círculo inscrito en un cuadrado toca el medio de cada borde, así que el área visible es el cuadrado menos las cuatro esquinas — aproximadamente el 21% de la imagen queda oculto.

Esa es la parte que la gente se equivoca. Si subes una foto donde tu cabeza llena el marco de borde a borde, la máscara circular cortará la parte superior de tu cabello y ambas orejas. Recorta para el círculo, no para el cuadrado.

## Paso a paso: un recorte cuadrado centrado

1. Abre la [herramienta de recorte](/crop-image) en tu navegador. Nada se sube — la imagen se procesa en tu propio dispositivo, así que una foto de tu cara nunca sale de tu laptop.
2. Arrastra una selección cuadrada **1:1**. Bloquea la relación de aspecto si la herramienta lo ofrece, para que no termines 4 píxeles desviado y obtengas un avatar aplastado.
3. Posiciona la selección para que el contenido importante esté en el tercio central. Para un retrato: los ojos aproximadamente un tercio hacia abajo, y un espacio visible de fondo arriba de la cabeza y en ambos lados.
4. Exporta, luego verifica el resultado imaginando un círculo dibujado dentro de él. Cualquier cosa que toque una esquina va a desaparecer.
5. Si el archivo es más grande de lo que necesitas, pásalo a través de [redimensionar](/resize-image) — 400×400 o 512×512 es suficiente para casi cualquier espacio de avatar — y luego [comprimir](/compress-image) si hay un límite de tamaño de carga.

Una prueba rápida de cordura: sostén tu pulgar sobre cada esquina de la imagen exportada. Si nada importante está bajo tu pulgar, el recorte circular se verá bien.

### Logos y fotos de productos

Los logos son el caso más complicado, porque un logotipo de texto es ancho y un círculo no. No encoja todo el logo hasta que quepa en el círculo — se verá diminuto. Recorta la parte del icono o monograma en su lugar, centrado, con espacio respirable. Si el logo está sobre un fondo que no quieres, [elimina el fondo](/remove-background) primero y guarda como PNG para que el área transparente se fusione con el color que use la plataforma.

## Cuándo realmente necesitas una imagen redonda

Hay algunos casos donde un cuadrado no funciona: colocar un retrato redondo en una diapositiva de color, un volante impreso, o una firma de correo electrónico donde no existe máscara CSS. Opciones, la más fácil primero:

- **PowerPoint / Google Slides / Canva:** inserta tu imagen cuadrada, luego usa el recorte de forma ("Recortar a forma → Óvalo"). Como tu imagen ya es cuadrada, el óvalo se convierte en un círculo perfecto.
- **Páginas web:** mantén el archivo cuadrado y agrega `border-radius: 50%` en CSS. Una línea, sin edición de imagen, y el archivo se mantiene más pequeño.
- **Word o firma de correo:** inserta la imagen, luego Formato de imagen → Recortar a forma → Óvalo.

En cada uno de esos casos, comenzar con un recorte cuadrado correctamente centrado es lo que hace que el resultado se vea intencional en lugar de accidentalmente decapitado.

## Guarda como PNG si hay transparencia

Si tu imagen redonda tendrá esquinas transparentes, debe ser un PNG — JPG no tiene canal alfa y rellenará las esquinas con blanco. Si necesitas cambiar formatos, el [convertidor de imagen](/convert-image) maneja PNG, JPG y WebP en el navegador.

Una última nota sobre privacidad: las fotos de perfil son personales, y la mayoría de sitios "recorte de círculo gratis" suben tu archivo a un servidor para procesarlo. Cada herramienta de cutbg se ejecuta completamente en tu navegador — sin subir archivos, sin cuenta, sin copia de tu cara en el cubo de almacenamiento de alguien. Cierra la pestaña y desaparece.
