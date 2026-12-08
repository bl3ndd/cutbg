---
title: "Redimensionar imagem: pixels, proporção e tamanho"
updated: 2026-10-07
---

### O que muda ao redimensionar e o que não muda

Redimensionar altera a quantidade de pixels da imagem. Uma foto de celular de 4000 × 3000 tem 12 milhões de pixels; reduzida para 1600 × 1200, fica com menos de 2 milhões. Numa tela comum ela parece igual, mas abre mais rápido e pesa uma fração do original.

O enquadramento não muda. Se você precisa de outro formato — um quadrado a partir de uma foto horizontal, por exemplo —, isso é cortar. Esta ferramenta escala a imagem inteira; para formatos exatos, use os tamanhos prontos abaixo ou [Cortar imagem](/crop-image).

### Três jeitos de definir o tamanho

- **Largura ou altura com "manter proporção" ligado.** Você digita um número e o outro acompanha. É o padrão seguro: nada fica esticado.
- **Escala em porcentagem.** 50% reduz os dois lados pela metade; o campo aceita de 1 a 400%.
- **Os dois valores com a trava desligada.** A imagem é esticada ou achatada até o que você digitar. Só vale para mudanças mínimas — um rosto achatado em 10% já fica estranho.

### Pixels e tamanho do arquivo

O peso do arquivo acompanha, mais ou menos, o número de pixels. Reduzir largura e altura pela metade deixa um quarto dos pixels, então uma foto de 3 MB costuma ficar entre 0,6 e 1 MB. Nunca é exato: detalhes, ruído e formato pesam tanto quanto as dimensões.

Se um formulário pede um limite em KB e não em pixels, redimensionar vira tentativa e erro. Use [Comprimir imagem](/compress-image) ou um alvo fixo como [comprimir para 200 KB](/compress-image), que ajustam a qualidade até o arquivo caber.

### Qual tamanho escolher

| Para onde vai a imagem | Lado maior, em geral |
|---|---|
| Anexo de e-mail, WhatsApp | 1280–1600 px |
| Blog ou site | 1200–2000 px |
| Slide ou papel de parede em tela cheia | 1920 px ([Full HD](/resize-image-1920x1080)) ou 3840 px ([4K](/resize-image-4k)) |
| Foto de perfil | 400–1024 px |
| Impressão A4 a 300 DPI | 3508 px ([A4](/resize-image)) |

Para redes sociais, os tamanhos exatos são mais práticos: [post do Instagram](/resize-image-instagram-post), [story do Instagram](/resize-image-instagram-story), [thumbnail do YouTube](/resize-image). Diferente do tamanho livre, eles também cortam ou completam a imagem para chegar ao formato certo.

### Aumentar imagens

Dá para ampliar até 400%, mas ampliar não cria detalhes. O navegador interpola entre os pixels existentes, e as bordas ficam mais suaves. Até cerca de 1,5× costuma ficar bom na tela; a partir de 2×, textos e texturas finas ficam borrados. Se você precisa de uma imagem grande, comece pelo maior original que tiver, e não por uma cópia baixada de um chat.

### Formato e qualidade do resultado

O resultado mantém o formato do arquivo: JPG continua JPG, PNG continua PNG com transparência, e WebP continua WebP quando o navegador consegue gerá-lo (caso contrário vira JPG, ou PNG se tiver áreas transparentes). GIF e SVG saem como PNG, e um GIF animado fica só com o primeiro quadro. JPG e WebP são salvos com 92% de qualidade, sem diferença visível em fotos. Para trocar de formato de propósito, use o [conversor de imagens](/convert-image).

Ao salvar um arquivo novo, os metadados EXIF — modelo da câmera, localização GPS — também são descartados. Para ver o que um arquivo carrega, abra no [visualizador EXIF](/exif-viewer).

### Limite de tamanho

O resultado pode ter no máximo cerca de 16,7 megapixels, por exemplo 4096 × 4096 ou 5000 × 3350. Esse é o limite de canvas do Safari no iPhone, e a ferramenta o aplica em qualquer aparelho para que o resultado não mude entre celular e computador. Se você digitar mais, o tamanho é reduzido proporcionalmente e um aviso mostra as dimensões obtidas.

Tudo roda no navegador: a imagem nunca é enviada, então redimensionar uma foto de 20 MB depende do seu aparelho, não da sua internet.
