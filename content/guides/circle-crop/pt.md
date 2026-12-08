---
title: "Cortar foto em círculo: PNG redondo, transparência e tamanhos de avatar"
updated: 2026-11-13
---

### O que a ferramenta gera

Solte uma imagem e você recebe um **PNG redondo com os cantos transparentes**. Não há ajustes: a ferramenta pega o maior quadrado do centro da imagem, recorta um círculo dele com a borda suave (com antialiasing) e deixa tudo fora do círculo totalmente transparente.

- **Tamanho:** o diâmetro é igual ao lado menor da sua imagem. Uma foto de celular de 4032 × 3024 vira 3024 × 3024; um print de 1080 × 1920 vira 1080 × 1080. Nada é ampliado nem reduzido.
- **Formato:** sempre PNG, seja o que for que você enviar (JPG, PNG, WebP, HEIC…), porque só o PNG mantém os cantos transparentes.
- **Nome:** o nome original mais `-circle`, por exemplo `me-circle.png`.
- **Imagens muito grandes** (acima de uns 16,7 megapixels) são reduzidas antes, porque os navegadores não conseguem desenhar canvas maiores. Um aviso informa quando isso acontece.

### Quando o assunto não está no meio

O círculo é sempre centralizado, então um rosto perto da borda de uma foto de grupo acaba cortado. Resolva em dois passos:

1. Abra a foto no [Cortar imagem](/crop-image), escolha **1:1** e arraste o quadrado até o rosto ficar no meio, com uma folga em volta.
2. Solte esse quadrado aqui. Como ele já é quadrado, o círculo encosta nos quatro lados da sua seleção — o que você enquadrou é o que sai.

Tudo o que estiver nos cantos do quadrado desaparece. Para uma foto de rosto e ombros, mantenha o alto do cabelo e o queixo bem dentro do quadro.

### Você precisa mesmo de um arquivo redondo?

Para perfis de redes sociais, normalmente não. A maioria das plataformas recebe uma imagem **quadrada** e aplica a própria máscara (um círculo, ou um quadrado de cantos arredondados em alguns apps) na hora de exibir. Enviar um PNG redondo transparente nesses lugares não traz vantagem nenhuma e pode causar o problema de fundo descrito mais abaixo.

Um PNG redondo é a escolha certa quando *você* controla o layout e nada vai aplicar uma máscara por você: assinaturas de e-mail, slides, documentos, páginas de "nossa equipe", figurinhas e selos.

### Requisitos oficiais de avatar (conferidos em novembro de 2026)

Tirados das páginas de ajuda de cada plataforma. Quando uma plataforma não publica um tamanho em pixels, não chutamos um.

| Plataforma | Requisito de tamanho | Limite de arquivo | Formatos |
|---|---|---|---|
| LinkedIn (foto de perfil) | de 400 × 400 a 7680 × 4320 px | 8 MB | PNG, JPG (sem GIF) |
| LinkedIn (logo de Página de empresa) | 400 × 400 recomendado, mínimo 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | 400 × 400 recomendado | 2 MB | JPEG, GIF, PNG |
| YouTube | exibido em 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (sem GIF animado) |
| Página do Facebook | envio em 320 × 320; exibido em 176 × 176 (desktop), 196 × 196 (celular) | — | — |
| Slack | mínimo 512 × 512, máximo 1024 × 1024 | — | — |
| GitHub | cerca de 500 × 500 recomendado, abaixo de 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Dois pontos práticos dessa tabela. O Slack pede pelo menos 512 × 512, então um avatar redondo recortado de uma imagem de 400 px fica pequeno demais lá. E o limite de 1 MB do GitHub é fácil de estourar com um PNG redondo em tamanho cheio: um círculo em resolução total tirado de uma foto de celular, salvo como PNG, vai passar de 1 MB quase com certeza, então reduza antes com o [Redimensionar imagem](/resize-image).

### Por que um avatar transparente aparece com fundo branco ou preto

Você fez um PNG redondo perfeito, enviou, e agora tem um quadrado branco ou preto atrás do círculo. As causas mais comuns:

- **A plataforma converteu para JPEG.** Os serviços costumam salvar de novo os avatares enviados para economizar espaço, e o JPEG não guarda transparência. Os cantos transparentes precisam ser preenchidos com *alguma coisa*, e o resultado depende do software: uns preenchem de branco, outros de preto. Testamos o codificador JPEG do próprio navegador: os cantos transparentes saíram pretos (`#040000`).
- **A plataforma mostra o próprio fundo.** Se a moldura do avatar é um quadrado de cantos arredondados ou o app desenha a sua foto sobre um bloco colorido, os cantos transparentes deixam essa cor aparecer.
- **O visualizador, não o arquivo.** Algumas galerias, prévias de chat e gerenciadores de arquivos desenham as áreas transparentes sobre preto, cinza ou branco. O arquivo continua transparente; coloque-o numa página ou abra no navegador para conferir.

A solução é a mesma em todos os casos: dê uma cor de verdade aos cantos. Passe a foto pelo [Remover fundo de imagem](/remove-background), escolha uma cor de fundo sólida ali e envie esse quadrado direto ou recorte em círculo depois. Aí não sobra nada para a plataforma preencher.

### PNG ou JPG para um avatar redondo?

| | PNG (o que esta ferramenta gera) | JPG |
|---|---|---|
| Cantos transparentes | Mantidos | Impossível — os cantos são preenchidos com uma cor sólida |
| Tamanho do arquivo para uma foto | Grande | Várias vezes menor |
| Melhor para | Assinaturas, slides, páginas web com fundo colorido | Plataformas que já aplicam a máscara de círculo |

Se você precisa de um JPG — por causa de um limite de envio rígido, por exemplo —, converta com o [PNG para JPG](/convert-image): os cantos ficam brancos, o que é invisível em páginas brancas, mas aparece como um quadrado branco em fundos escuros ou coloridos. Num site escuro, prefira PNG.

### Para um resultado nítido

Os avatares aparecem pequenos, mas telas de alta densidade os mostram com duas a três vezes o tamanho nominal em pixels. Comece com pelo menos 400–500 px de detalhe real em volta do rosto. Como esta ferramenta nunca amplia, uma imagem minúscula e borrada continua minúscula — o resultado não pode ser mais nítido que o centro do seu original.

Para fotos de perfil quadradas no tamanho das redes sociais, use o tamanho predefinido [Foto de perfil](/resize-image) (400 × 400) em vez de um círculo; para ícones pequenos meio redondos, veja o [Discord Emoji](/resize-image) (128 × 128) ou o [Gerador de favicon](/favicon-generator).
