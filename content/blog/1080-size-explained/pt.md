---
title: 'Formato 1080x1920, 1080x1080 e 1080p: o tamanho 1080 explicado'
description: >-
  O que 1080 realmente significa em tamanhos de imagem? Um guia em português
  claro sobre 1080p, 1080x1080, 1080x1350 e 1080x1920, além de como atingir cada
  um exatamente.
date: '2026-09-28'
keyword: 1080 size
tool: resize-image
---

"Faça em 1080" é uma das instruções mais vagas no trabalho com fotos. Dependendo de quem disse, pode significar 1920 × 1080, 1080 × 1080, 1080 × 1350 ou 1080 × 1920 — quatro formas completamente diferentes. Se você recebeu uma especificação que apenas diz "tamanho 1080" e não tem certeza do que exportar, aqui está o que o número realmente significa e como chegar lá sem espremer sua foto.

## De onde vem o número 1080

1080 começou como um número de **vídeo**. "1080p" significa um quadro que tem 1080 pixels de altura e 1920 pixels de largura — o padrão Full HD. O *p* significa varredura progressiva, não pixels, e não tem nada a ver com configurações de qualidade de imagem ou DPI.

As redes sociais então pegaram emprestado o número por uma razão diferente. Instagram (e depois a maioria dos aplicativos baseados em feed) limita imagens carregadas em **1080 pixels na borda longa do feed**, o que na prática significa 1080 pixels de largura. Então em vídeo, 1080 geralmente é uma altura. Nas redes sociais, 1080 geralmente é uma largura. Esse único giro é a fonte da maioria da confusão.

## Os quatro tamanhos "1080" comuns

### 1920 × 1080 — paisagem, 16:9
Full HD. Use para miniaturas de vídeo, slides de apresentação, papéis de parede de desktop, telas de TV e visualizações ao estilo YouTube. Qualquer coisa horizontal que mencione "1080" quase sempre significa isto.

### 1080 × 1080 — quadrado, 1:1
O clássico quadrado de feed do Instagram/Facebook. Ainda seguro em qualquer lugar, ainda o corte mais indulgente se você não sabe onde a imagem vai acabar.

### 1080 × 1350 — retrato, 4:5
A forma mais alta que um post de feed padrão é permitido. Ocupa mais espaço de tela vertical do que um quadrado, é por isso que a maioria das pessoas postando fotos agora usa isto. Se você vê "1080 1350" em um briefing, é isto.

### 1080 × 1920 — vertical, 9:16
Móvel em tela cheia: Stories, Reels, TikTok, Shorts, papéis de parede de telefone. A mesma contagem de pixels que 1920 × 1080, apenas girado.

Há outros incomuns também — 1500 × 1080, 1920 × 1920 — mas são cortes personalizados em vez de padrões. Se um cliente pedir um, apenas trate os dois números como largura × altura literal.

## Como atingir um tamanho exato sem distorcer a foto

Esta é a parte que a maioria das ferramentas acerta errado para você. Se o seu original é uma foto de telefone 4:3 (digamos 4032 × 3024) e você força em 1080 × 1350, algo tem que ceder: ou a imagem se estica, ou parte dela é cortada. O alongamento parece ruim imediatamente — rostos ficam estreitos, horizontes se curvam.

A ordem de operações confiável é **cortar primeiro, redimensionar segundo**:

1. Descubra a proporção de aspecto alvo (1080 × 1350 = 4:5; 1080 × 1920 = 9:16; 1920 × 1080 = 16:9).
2. [Corte a imagem](/crop-image) para essa proporção, escolhendo o que permanece no quadro você mesmo em vez de deixar uma ferramenta adivinhar.
3. Depois [redimensione](/resize-image) para os números de pixel exatos. Como a proporção já corresponde, este passo apenas escala — nada se deforma.

Se a captura está de lado para começar, [gire-a](/rotate-image) antes de cortar para não tentar corrigir orientação e enquadramento ao mesmo tempo.

## Não aumentar escala para atingir 1080

Se a sua fonte tem 600 pixels de largura, redimensioná-la para 1080 não adiciona detalhes — apenas espalha os pixels existentes sobre mais espaço e parece mole. Exporte no tamanho nativo e deixe a plataforma escalar, ou comece com um original maior. Ir para *baixo* para 1080 a partir de um grande arquivo de câmera sempre está bom; ir para cima raramente está.

## Pixels e tamanho de arquivo são coisas diferentes

Uma imagem 1080 × 1350 pode ter 180 KB ou 4 MB dependendo do formato e compressão. Se um formulário de carregamento reclamar sobre o tamanho, a correção não é dimensões menores — é [compressão](/compress-image), ou trocar de formato. PNG é enorme para fotos; JPEG em 80–85% de qualidade geralmente é indistinguível e uma fração do peso. Se você recebeu um arquivo HEIC, WebP ou TIFF que o carregador rejeita, [converta-o](/convert-image) para JPEG ou PNG primeiro e mantenha as dimensões 1080.

## Fazendo tudo isto em privado

Cada ferramenta cutbg funciona inteiramente dentro da aba do seu navegador. Sua foto é decodificada e re-codificada pelo seu próprio dispositivo — nada é carregado em um servidor, não há conta para criar, e nada para deletar depois. Isso importa quando a imagem é um ativo de cliente, uma foto de produto sob embargo, ou apenas uma foto de sua família que você preferiria não entregar a um site aleatório. Abra a ferramenta, solte o arquivo, defina 1080 onde pertence, e baixe.
