---
title: "Imagem para post do LinkedIn 1200×627: prévias de link, posts com foto e desfoque"
updated: 2026-11-13
---

### O que este tamanho predefinido gera

Uma imagem de exatamente **1200 × 627 pixels** — o formato paisagem 1,91:1 que o LinkedIn usa em prévias de link e posts com link.

- **Preencher (cortar)** — o padrão. A imagem é ampliada ou reduzida para cobrir todo o quadro, e o que sobra é cortado igualmente dos dois lados (em cima e embaixo, na maioria das fotos).
- **Ajustar (sem cortar)** — a imagem inteira é dimensionada para caber no quadro e o resto é preenchido: **branco** em resultados JPG, **transparente** em PNG e WebP.
- **O formato acompanha o seu arquivo:** JPG continua JPG com qualidade 92%, PNG continua PNG, HEIC do iPhone vira JPG. No Safari, WebP sai como JPG (ou PNG, se tiver transparência), porque o Safari não consegue salvar WebP.
- **Os metadados são removidos** (EXIF, GPS) e o arquivo recebe um nome como `slide-linkedin-post.jpg`.

### Qual tamanho do LinkedIn você precisa de verdade?

O LinkedIn tem regras diferentes para cada tipo de imagem. Veja o que dizem as páginas de ajuda dele (conferido em novembro de 2026):

| Uso | Especificação do LinkedIn | Limite de arquivo |
|---|---|---|
| Prévia de link (`og:image` do seu site) | mínimo 1200 × 627, proporção recomendada 1,91:1 | 5 MB |
| Imagem num post de Página de empresa com URL | 1,91:1 (1200 × 627), mais de 200 px de largura | 3 MB, PNG ou JPEG |
| Foto enviada num post pessoal | pelo menos 552 × 276; 1080 px de largura recomendados; proporção de 3:1 a 4:5 | 5 MB |
| Anúncio patrocinado com imagem única | 1200 × 628 paisagem, 1200 × 1200 quadrado, 720 × 900 vertical (4:5) | 5 MB, JPG/PNG/GIF |

Na prática, isso quer dizer:

- **Vai compartilhar um link ou definir a imagem de prévia do seu site ou blog?** 1200 × 627 é o tamanho certo — é o mínimo declarado pelo LinkedIn para `og:image`. Este tamanho predefinido foi feito para isso.
- **Vai enviar uma foto direto num post?** 1200 × 627 é permitido (1,91:1 está dentro da faixa de 3:1 a 4:5), mas é o formato mais baixo do feed. Imagens quadradas e verticais ocupam mais altura da tela, principalmente no celular. Para imagens quadradas ou verticais 4:5 com 1080 px de largura, os tamanhos [1080 × 1080](/resize-image-instagram-post) e [1080 × 1350](/resize-image) geram exatamente essas medidas — o nome diz Instagram, mas o que importa são os pixels.
- **Banner do perfil?** É outro formato: [LinkedIn Banner, 1584 × 396](/resize-image).

Imagens fora da faixa de 3:1 a 4:5 são centralizadas e cortadas pelo LinkedIn para caber. E lembre que, depois de publicadas, as fotos não podem ser editadas nem redimensionadas — acerte a imagem antes de publicar.

### Prévias de link vs. imagens enviadas

As duas se comportam de forma diferente, e confundir uma com a outra causa a maioria das reclamações de "imagem errada".

**Prévia de link.** Quando você cola uma URL, o LinkedIn busca a página e lê as tags Open Graph dela. A imagem vem do `og:image` do site, não do seu computador. Para mudá-la, o dono do site troca essa imagem (de preferência 1200 × 627, com menos de 5 MB) — e depois você atualiza a cópia do LinkedIn com o **Post Inspector**: digite a URL e confira a prévia. A atualização só vale para posts novos; os posts que já existem continuam com a prévia antiga. Se uma imagem correta mesmo assim não aparecer, o LinkedIn diz que o site pode estar impedindo que ele busque a imagem, ou que a imagem está num diretório protegido.

**Imagem enviada.** Quando você anexa uma foto, é esse arquivo que aparece, no tamanho e formato que você enviou (dentro dos limites de proporção do LinkedIn). Este tamanho predefinido serve para os dois casos, mas só o da imagem enviada está sob o seu controle direto.

### O que o Preencher corta da sua imagem

1,91:1 é largo, então a maioria das imagens perde alguma coisa:

| Original | Preencher (cortar) | Ajustar (sem cortar) |
|---|---|---|
| Slide ou print de 1920 × 1080 (16:9) | cerca de 7% da altura cortados | 1115 × 627, faixas de cerca de 43 px de cada lado |
| Foto de celular de 4032 × 3024 (4:3) | 30% da altura cortados | 836 × 627, faixas de 182 px de cada lado |
| Foto vertical de 3024 × 4032 | 61% da altura cortados | 470 × 627, faixas de 365 px de cada lado |
| Quadrado de 1080 × 1080 | 48% da altura cortados | 627 × 627, faixas de 287 px de cada lado |

Para slides e prints em 16:9, o Preencher quase não custa nada. Em fotos verticais, o Preencher fica só com uma faixa do meio, e o Ajustar deixa faixas grandes. Melhor: recorte antes a parte que você quer no [Cortar imagem](/crop-image) (16:9 é a proporção predefinida mais próxima por lá; o Preencher corta o pouco que sobrar) ou publique a foto na vertical.

As faixas do Ajustar ficam brancas num JPG. Num card branco do feed isso parece proposital; no modo escuro, não. Se isso incomoda, comece de um PNG — as faixas ficam transparentes — ou recorte em vez de ajustar.

### Por que as imagens do LinkedIn ficam borradas

- **A imagem original era pequena demais.** A própria ajuda do LinkedIn avisa que fotos pequenas e de baixa resolução podem aparecer com baixa qualidade. Este tamanho predefinido amplia uma imagem pequena até 1200 × 627, mas ampliar só estica os pixels — não acrescenta detalhes. Comece com pelo menos 1200 px de largura.
- **Texto pequeno.** Slides e infográficos com letras minúsculas ficam ilegíveis no celular, onde a imagem aparece numa fração dos 1200 px. Menos palavras, letras maiores.
- **Salvar várias vezes.** Um print de um print, ou um JPG salvo de novo por vários apps, acumula artefatos de compressão. Exporte o slide ou design original direto para PNG ou JPG e redimensione uma vez só.
- **Formato errado.** Se a imagem não tem o formato em que é exibida, o LinkedIn corta ou redimensiona de novo. Enviar no tamanho exato evita um segundo redimensionamento.

Um JPG de 1200 × 627 a 92% fica bem abaixo de todos os limites da tabela acima. Um PNG desse tamanho também não passa de 5 MB (sem compressão, 1200 × 627 em RGBA dá cerca de 3 MB), mas uma foto com muito ruído salva como PNG pode chegar perto do limite de 3 MB das Páginas — use JPG para fotos. Se precisar de um arquivo menor, o [Comprimir imagem](/compress-image) reduz o tamanho do arquivo sem mudar as dimensões.

A imagem é processada no seu navegador e nunca é enviada.
