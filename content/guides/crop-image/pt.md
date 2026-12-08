---
title: Cortar foto online — proporções, tamanhos e dicas
updated: 2026-10-07
---

### Cortar não é o mesmo que redimensionar

Os dois se confundem o tempo todo. **Cortar** (recortar) tira uma parte da imagem: você fica com um retângulo dos pixels originais e descarta o resto. **Redimensionar** mantém a imagem inteira, mas muda quantos pixels ela tem. Se um formulário pede "1080 × 1080", normalmente você precisa dos dois: cortar no formato certo (1:1) e depois redimensionar para o número exato de pixels.

Esta ferramenta faz a primeira parte, e sem reamostrar: os pixels dentro da caixa são copiados um a um, então a área cortada fica exatamente tão nítida quanto no original.

### Como cortar aqui

1. Arraste uma foto JPG, PNG, WebP ou HEIC do iPhone.
2. Escolha uma proporção: **Livre**, **1:1**, **4:3**, **3:2** ou **16:9**.
3. Arraste dentro da caixa para movê-la; arraste a alça redonda no canto inferior direito para aumentar ou diminuir. Com uma proporção escolhida, a caixa mantém o formato.
4. Acompanhe a medida embaixo da imagem: ela mostra a seleção em pixels reais do original, por exemplo `2400×1800 px`.
5. Clique em **Recortar**, confira a prévia e baixe. O arquivo ganha o sufixo `-cropped`.

A caixa não pode ser menor que 5% da largura da imagem — um corte minúsculo de uma foto enorme ficaria borrado de qualquer jeito num tamanho normal.

### Qual proporção para quê

| Proporção | Uso típico |
|---|---|
| 1:1 | Avatares, fotos de perfil, posts quadrados, miniaturas de produto |
| 4:3 | A maioria das fotos de celular já é 4:3; apresentações em projetores antigos |
| 3:2 | Revelação 10×15 cm, fotos de câmera DSLR |
| 16:9 | Thumbnails de vídeo, slides widescreen, papéis de parede, banners de site |
| Livre | Tirar uma borda, deixar um print só com uma janela, documentos |

Os presets são horizontais (mais largos que altos). Para formatos em pé, como 4:5 ou 9:16, use **Livre** e ajuste a caixa pela medida em pixels — para 4:5, a altura deve ser 1,25 vez a largura. Se o tamanho exato em pixels importa, os presets de redimensionamento fazem o corte por você: [Instagram retrato](/resize-image) (1080 × 1350) e [Stories do Instagram](/resize-image-instagram-story) (1080 × 1920) preenchem o quadro a partir do centro.

### O que acontece com formato e qualidade

- **JPG continua JPG**, salvo de novo com 92% de qualidade. Um único salvamento nesse nível não aparece; evite cortar o mesmo JPG dez vezes seguidas.
- **PNG continua PNG**, sem perdas, e áreas transparentes continuam transparentes.
- **WebP continua WebP** nos navegadores que conseguem gravá-lo; o Safari salva PNG (se houver transparência) ou JPG.
- **HEIC** é decodificado no navegador e salvo como JPG.

Como a imagem é redesenhada numa tela (canvas), o arquivo cortado não leva mais dados EXIF nem localização GPS. Imagens muito grandes (acima de uns 16,7 megapixels) são reduzidas ao abrir, porque os navegadores não conseguem desenhar telas maiores; aparece um aviso quando isso acontece.

### Dicas para um corte melhor

- **Regra dos terços.** Coloque olhos, horizonte ou o objeto principal a um terço de uma borda, e não bem no centro — costuma ficar mais natural.
- **Deixe folga em avatares.** Muitos sites mostram a foto de perfil como círculo, o que corta os cantos. Mantenha o rosto no meio com espaço em volta.
- **Corte antes de comprimir.** Menos pixels significam arquivo menor, então cortar primeiro facilita chegar a alvos como [50 KB](/compress-image) sem artefatos visíveis.
- **Endireite antes.** Se a foto está de lado, corrija com [Girar imagem](/rotate-image) antes de cortar.

### Ferramentas relacionadas

- [Redimensionar imagem](/resize-image) — defina largura e altura exatas depois do corte.
- [Cortar foto em círculo](/circle-crop) — avatar redondo com cantos transparentes; corte aqui em 1:1 antes para escolher o que fica dentro do círculo.
- [Remover fundo](/remove-background) — recorte o assunto em vez de cortar em volta dele.
- [Desfocar e pixelar imagem](/pixelate-image) — esconda um detalhe que não dá para deixar de fora.
- [Grade do Instagram](/instagram-grid) — divida uma foto larga em blocos para o seu perfil.
