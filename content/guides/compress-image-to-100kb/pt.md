---
title: Como deixar uma foto abaixo de 100 KB sem estragá-la
updated: 2026-11-13
---

### Quantos pixels cabem em 100 KB: medido

Pegamos duas fotos reais de 12 megapixels de um iPhone 13 Pro (4032 × 3024). Uma é uma cena de rua cheia de detalhes, a outra é uma placa numa parede lisa. Reduzimos cada uma e salvamos como JPG com o codificador de canvas do Chromium, o mesmo que esta página usa no Chrome e no Edge. Os tamanhos estão em KB de 1.000 bytes. **Negrito** quer dizer que cabe abaixo de 100 KB.

**Cena de rua cheia de detalhes**

| Lado maior | Qualidade 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (original) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Placa numa parede lisa**

| Lado maior | Qualidade 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (original) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Então a resposta para "quantos pixels cabem em 100 KB" é mais ou menos **800–1.000 px no lado maior com boa qualidade** para uma foto normal. Detalhes carregados, como folhagem, cascalho, multidões ou água, empurram você para o limite de baixo. Áreas lisas, como paredes, céu ou um fundo liso, deixam você ir maior. O Safari e o Firefox usam outros codificadores JPEG, então os tamanhos neles vão ser um pouco diferentes.

### O que esta página faz com uma foto de 12 MP

O alvo é **100.000 bytes**. A ferramenta tenta primeiro qualidade 92%. Se ficar grande demais, ela procura a maior qualidade entre 92% e 40% que caiba. Se nem 40% couber, ela reduz a largura e a altura e procura de novo. Ela nunca desce abaixo de 40%, porque ali o JPEG se desfaz em blocos.

Nas duas fotos acima, o padrão deu:

| Foto | Resultado | Tamanho |
|---|---|---|
| Cena de rua | 1111 × 833 px com qualidade de cerca de 48% | 99,3 KB |
| Placa na parede | 1416 × 1062 px com qualidade de cerca de 48% | 99,9 KB |

São o máximo de pixels possível com uma qualidade bem baixa. Se o formulário mostra sua foto pequena de qualquer jeito, limite você mesmo o tamanho e a qualidade sobe. Com o *Lado máx. (px)* em 1.000 px no [Comprimir imagem](/compress-image) (alvo de 100 KB), as mesmas fotos saíram com qualidade de **61%** e **80%**.

### Um arquivo de 100 KB mais limpo

1. **Recorte** o que importa, como só o rosto ou só o documento. Use o [Cortar imagem](/crop-image).
2. **Redimensione** para cerca de 1.000 px no lado maior com o [Redimensionar imagem](/resize-image), ou defina o *Lado máx. (px)* no [Comprimir imagem](/compress-image).
3. **Depois comprima** aqui.

Use JPG para fotos. O PNG é sem perdas e raramente deixa uma foto abaixo de 100 KB num tamanho aproveitável.

### 100 KB ou 100 KiB?

Um kilobyte pode querer dizer 1.000 bytes ou 1.024 bytes, e os formulários de envio quase nunca dizem qual dos dois. Esta página mira em 100.000 bytes, o menor dos dois, para que o arquivo passe de qualquer jeito.

É também por isso que o resultado mostra **98 KB**. A ferramenta mostra os tamanhos em unidades de 1.024 bytes, e 100.000 bytes ÷ 1.024 = 97,7. O Explorador de Arquivos do Windows conta do mesmo jeito e também mostra 98 KB. O Finder do macOS usa unidades de 1.000 bytes, então mostra o mesmo arquivo como 100 KB. Não há nada de errado com o arquivo.

### Onde aparecem limites de 100 KB

Um exemplo que conferimos: editais recentes dos concursos bancários IBPS na Índia (2025–26) pedem uma **declaração manuscrita** como JPG de 50–100 KB, com cerca de 800 × 400 px a 200 DPI. Os mesmos editais pedem a foto com 20–50 KB e a assinatura com 10–20 KB. Para esses, use [50 KB](/compress-image) e [20 KB](/compress-image-to-20kb).

Os limites mudam de um edital para outro, então siga sempre o do seu concurso ou portal.

### "Entre 50 KB e 100 KB"

Faixas assim são comuns. Esta página mira logo abaixo do valor máximo, então uma foto grande normalmente fica um pouco abaixo de 100 KB, dentro da faixa. Fique atento a estes casos:

- **O seu arquivo já está abaixo do limite.** Se ele não tem EXIF, GPS nem XMP, você o recebe de volta do jeito que está. Se tem, ele é salvo de novo sem os metadados, sem passar do tamanho original. Nos dois casos, um arquivo de 30 KB continua com uns 30 KB. Se isso estiver abaixo do mínimo, adicione pixels com o [Redimensionar imagem](/resize-image) (mais pixels quer dizer mais bytes) e confira de novo.
- **O formulário também pede dimensões exatas**, como 800 × 400 px. Redimensione exatamente para isso antes. Em tamanhos pequenos, a foto muitas vezes cabe abaixo de 100 KB com qualidade total.

### Quando ainda não funciona

- **O resultado continua PNG.** A sua imagem tem pixels transparentes (comum em assinaturas e logos), então ela é mantida como PNG e só tem o tamanho em pixels reduzido. Se o formulário não precisa de transparência, converta antes com o [PNG para JPG](/convert-image).
- **O formulário recusa WebP.** Um WebP continua WebP aqui. Converta com o [WebP para JPG](/convert-image).
- **Fotos HEIC do iPhone** podem entrar direto. Elas são decodificadas no seu dispositivo e saem como JPG.
- **Você precisa de outro limite.** Tente [50 KB](/compress-image) ou [20 KB](/compress-image-to-20kb) para limites mais apertados. [150 KB](/compress-image) ou [200 KB](/compress-image) mantêm bem mais detalhes.

Você pode soltar vários arquivos de uma vez. Cada um é tratado separadamente e você recebe um ZIP. Os dados de GPS e da câmera são removidos de todos os arquivos de saída.
