---
title: Comprimir imagens para 250 KB em anúncios e portais
updated: 2026-10-07
---

### Por que 250 KB é um limite confortável

Com 250 KB você já não está brigando com o tamanho do arquivo. Uma foto JPG com boa qualidade consegue manter cerca de **1.600–2.000 px no lado maior**: o bastante para preencher a tela de um notebook e aguentar o zoom numa página de produto. Comparado a 100 KB, são umas duas vezes e meia mais dados, e isso aparece nos detalhes: textura de tecido, letras miúdas de embalagem, cabelo.

Valores aproximados para um JPG de 250 KB:

- **Foto de produto em fundo branco ou liso**: muitas vezes 2.000 px ou mais, porque fundo vazio quase não ocupa espaço
- **Foto do dia a dia** (cômodo, rua, pessoas): cerca de 1.600–2.000 px
- **Cena muito detalhada** (folhagem, multidão, cascalho): mais perto de 1.200–1.500 px
- **Página digitalizada**: 1.600 px ou mais de largura, nítida para ler letra pequena

### Onde aparece um teto de 250 KB

É um meio-termo comum nas regras de envio: anúncios em marketplaces e sites de classificados, sistemas de gerenciamento de conteúdo e editores de blog, portais de documentos e formulários que pedem foto ou certificado digitalizado, e comunidades com foto de perfil ou galeria. Quando a regra diz "máximo de 250 KB por imagem", geralmente há vários espaços para fotos — e é aí que o processamento em lote ajuda.

### Como esta página chega a 250 KB

- O alvo é **250.000 bytes** (KB decimais), então passa tanto se o site contar 1 KB como 1.000 quanto como 1.024 bytes. O resultado é exibido em unidades de 1.024 bytes, por isso um arquivo bem no limite aparece como cerca de **244 KB**.
- Procura a maior qualidade entre 92% e 40% que cabe. Só se 40% ainda não couber é que as dimensões em pixels são reduzidas.
- Arquivos JPG, PNG ou WebP que já têm menos de 250 KB voltam intactos, sem recompressão à toa.
- Envie todas as fotos do anúncio de uma vez; você recebe um único ZIP.

### Faça cada byte valer

**Corte primeiro.** Em anúncios, o enquadramento importa mais que a resolução: um produto que ocupa o quadro parece maior e mais nítido com o mesmo peso. O [Cortar imagem](/crop-image) resolve isso rápido.

**Use o tamanho que o site exibe.** Muitos marketplaces mostram as fotos com 1.000–1.600 px. Redimensione para isso com o [Redimensionar imagem](/resize-image) antes de comprimir, ou use *Lado máx.* com alvo de 250 KB no [Comprimir imagem](/compress-image): com menos pixels a ferramenta consegue manter uma qualidade maior.

**Escolha o formato de propósito.**

- **JPG**: a escolha segura para fotos; todo formulário aceita.
- **WebP**: qualidade parecida com bem menos bytes. Aqui um WebP continua WebP, mas confira se o site aceita; se não, [WebP para JPG](/convert-image).
- **PNG**: só para gráficos com transparência ou cores chapadas. Um PNG transparente fica em PNG e só diminui perdendo pixels; um PNG sem transparência é salvo como JPG.

**Tire as distrações.** Um fundo bagunçado custa bytes e atenção. O [Remover fundo](/remove-background) entrega um recorte limpo; lembre que o resultado tem transparência, então converta com [PNG para JPG](/convert-image) (fundo branco) antes de comprimir se o site espera JPG.

### "Entre 100 KB e 250 KB"

Se o formulário dá uma faixa, esta página mira logo abaixo do valor de cima, então o resultado normalmente fica dentro dela. Se o seu arquivo já é menor que o mínimo, ele volta sem mudança e continua pequeno demais: aumente as dimensões com o [Redimensionar imagem](/resize-image) e tente de novo. Se o mínimo for menor e você preferir um arquivo mais leve, [200 KB](/compress-image) ou [150 KB](/compress-image) funcionam do mesmo jeito.

### Conferências rápidas antes de enviar

- Abra o resultado em tamanho real e olhe bordas e textos. Se aparecerem blocos, o original era grande demais para 250 KB em resolução total: reduza um pouco e passe de novo.
- Verifique as dimensões pedidas pelo formulário, não só o peso. Alguns recusam imagens pequenas demais em pixels.
- Tem mais espaço em outro lugar? [300 KB](/compress-image) ou [500 KB](/compress-image) dão mais folga.

Tudo é processado no seu navegador: as fotos dos seus anúncios e seus documentos não são enviados para lugar nenhum.
