---
title: Como funciona a compressão de imagens e até onde ir
updated: 2026-10-07
---

### Duas formas de comprimir

A ferramenta tem dois modos, cada um para um tipo de tarefa:

- **Qualidade**: você escolhe um nível de qualidade (70% por padrão) e cada imagem é recodificada com essa configuração. Serve quando você só quer arquivos mais leves para um site, um chat ou um backup, sem um número exato.
- **Tamanho-alvo**: você digita um limite em KB e a ferramenta encontra a maior qualidade que ainda cabe. Use quando um formulário, portal ou e-mail impõe um teto.

Os dois modos aceitam lotes inteiros. Com vários arquivos, você vê a lista de tamanhos antes e depois e baixa tudo num único ZIP.

### O que acontece com cada formato

| Você envia | Modo qualidade | Modo tamanho-alvo |
|---|---|---|
| JPG | Continua JPG | Continua JPG |
| WebP | Continua WebP (se o navegador conseguir codificar) | Continua WebP (mesma condição) |
| PNG com transparência | Continua PNG | Continua PNG; só as dimensões podem diminuir |
| PNG sem transparência | Continua PNG | Vira JPG, bem menor para fotos |
| Outros formatos que o navegador abre | Viram JPG | Viram JPG (PNG se tiverem transparência) |

PNG é sem perdas, então o controle de qualidade quase não faz efeito nele. Por isso um PNG que mal diminui no modo qualidade costuma cair muito no modo tamanho-alvo: se não tiver pixels transparentes, ele é salvo como JPG. Se você precisa manter a transparência com um arquivo menor, [PNG para WebP](/convert-image) costuma ser o melhor caminho.

### Como o modo tamanho-alvo chega lá

Os tamanhos são contados em kilobytes decimais: um alvo de 200 KB significa 200.000 bytes. Assim o arquivo passa no limite tanto se o site contar 1 KB como 1.000 quanto como 1.024 bytes. (O painel de resultado usa unidades de 1.024 bytes, então um arquivo bem no limite aparece um pouco menor: 200.000 bytes aparecem como 195 KB.)

A busca acontece em duas etapas:

1. Testa qualidades entre 92% e 40% e fica com a mais alta que cabe.
2. Se nem 40% couber, reduz largura e altura e tenta de novo, em vez de descer abaixo de 40%, onde o JPG começa a mostrar blocos.

Ou seja: um alvo pequeno numa foto grande sempre resulta numa imagem menor, não numa imagem estragada. Se um arquivo não conseguir chegar ao alvo (raro, quase sempre limites minúsculos em PNG com transparência), aparece um aviso ao lado do resultado.

### Quanto uma foto pode diminuir de verdade?

Valores aproximados para uma foto comum de celular com qualidade razoável; cenas cheias de detalhes (folhas, cascalho, multidões) precisam de mais bytes, fundos lisos de menos.

- **50 KB**: cerca de 700–900 px no lado maior
- **100 KB**: cerca de 1.000–1.300 px
- **250 KB**: cerca de 1.600–2.000 px
- **1 MB**: 3.000 px ou mais
- **2 MB ou mais**: geralmente o original inteiro de 12 megapixels

Para os limites mais comuns existem páginas prontas: [50 KB](/compress-image), [100 KB](/compress-image-to-100kb), [200 KB](/compress-image), [500 KB](/compress-image), [1 MB](/compress-image-to-1mb) e [2 MB](/compress-image-to-2mb).

### Redimensione antes para um resultado mais limpo

O tamanho do arquivo depende muito mais da quantidade de pixels do que da qualidade. Uma foto de 4.000 × 3.000 tem doze vezes mais pixels que uma de 1.200 × 900. Se a imagem só vai ser vista numa tela, preencha **Lado máximo** (por exemplo 1.600 ou 2.000 px) antes de comprimir: você terá um arquivo menor com qualidade mais alta do que espremendo a foto em tamanho cheio. Para dimensões exatas, use antes o [Redimensionar imagem](/resize-image).

Cortar também ajuda: cada pixel de parede ou céu que você [corta](/crop-image) é um pixel a menos para guardar.

### Dúvidas comuns

- **"O arquivo quase não diminuiu."** Provavelmente já estava bem comprimido ou é um PNG com transparência. Baixe a qualidade, defina um lado máximo ou mude para o modo tamanho-alvo.
- **"Dá para aumentar uma imagem?"** Não, comprimir só reduz. Para aumentar as dimensões, use [Redimensionar imagem](/resize-image).
- **"A foto do iPhone não abre."** Converta antes com [HEIC para JPG](/heic-to-jpg) e depois comprima.
- **"A localização é mantida?"** A recodificação gera um arquivo novo sem o bloco EXIF original. Para conferir ou remover separadamente, use o [visualizador EXIF](/exif-viewer) ou [Remover metadados](/remove-metadata).

Tudo roda no seu navegador: as imagens não são enviadas para nenhum servidor, então até um lote grande só é limitado pela memória do seu aparelho.
