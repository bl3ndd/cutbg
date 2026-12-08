---
title: "Comprimir imagens para 5 MB: quando é preciso e como"
updated: 2026-10-07
---

### A maioria das fotos de celular já cabe

Comece olhando o arquivo que você tem. Uma foto comum de celular de 12 megapixels costuma ter 2–5 MB em JPG, então talvez já esteja abaixo de 5 MB — nesse caso esta página devolve a foto intacta em vez de recomprimir à toa.

O limite de 5 MB começa a pesar com:

- **Fotos de câmera**: um JPG de 24–45 MP de uma mirrorless ou DSLR costuma ter 8–20 MB
- **Modos de alta resolução do celular**: fotos de 48, 50 ou 200 MP podem pesar 10–30 MB
- **PNGs grandes**: prints de uma tela 4K, exportações de design, cartazes ou mapas digitalizados
- **Imagens editadas** salvas na qualidade máxima num editor de fotos

### O que cabe em 5 MB

5 MB é generoso. Um JPG de alta qualidade (por volta de 85–90%) comporta cerca de **12–20 megapixels** de uma foto típica — que é mais ou menos o máximo que um navegador consegue processar de qualquer forma. Por isso comprimir para 5 MB normalmente significa um pequeno passo para baixo na qualidade, não uma imagem menor.

Existe um limite técnico em qualquer aparelho: imagens com mais de cerca de **16,7 megapixels** são reduzidas para caber no canvas do navegador antes da compressão. Uma foto de 24 MP (6.000 × 4.000) sai com cerca de 5.000 × 3.350; uma foto 4:3, com cerca de 4.700 × 3.500. Ainda é mais que suficiente para imprimir uma página inteira ou para uma tela 4K.

### Onde aparecem limites de 5 MB

É um teto comum por arquivo em formulários de envio e em inscrições de portfólio ou concursos, um limite frequente para anexos em chats e comunidades e um tamanho prático para e-mail: muitos serviços permitem 20–25 MB por mensagem no total, então fotos de 5 MB deixam você mandar umas quatro sem link de download. São padrões gerais — confira sempre o limite exato informado pelo site.

### Como esta página comprime para 5 MB

- O alvo é **5.000.000 bytes**: 5 MB contados em unidades decimais. O arquivo cabe até em sites que contam 1 MB como exatamente 1.000.000 bytes, e com folga nos que usam 1.048.576. O painel de resultado conta em unidades de 1.024 bytes, então mostra o arquivo como cerca de **4,77 MB** — isso é esperado.
- Testa qualidades de 92% a 40% e fica com a mais alta que cabe. Largura e altura só diminuem se 40% não bastar — com 5 MB isso quase nunca acontece.
- Solte uma pasta inteira de fotos da câmera; cada uma é comprimida separadamente e você baixa um ZIP.

### PNGs grandes: o único caso delicado

PNG é sem perdas, então um ajuste de qualidade não o reduz. O que acontece depende da transparência:

- **Sem transparência** (prints, digitalizações, a maioria das exportações): o arquivo é salvo como JPG, geralmente caindo de dezenas de MB para poucos. Em prints com letras pequenas, confira o resultado — o JPG pode deixar halos leves em volta das letras. Se isso importar, tente [PNG para WebP](/convert-image), se o site aceitar WebP.
- **Com transparência** (logos, recortes, figurinhas): continua PNG e só as dimensões são reduzidas até caber. [PNG para WebP](/convert-image) mantém a transparência numa fração do tamanho.

### "Converter minha foto para 5 MB" — deixar maior?

Algumas pessoas procuram uma "imagem de 5 MB" porque um formulário pede um tamanho mínimo ou um arquivo de alta resolução. Comprimir não acrescenta dados: um arquivo abaixo de 5 MB continua como está. Se você realmente precisa de um arquivo maior:

- Aumente as dimensões em pixels com o [Redimensionar imagem](/resize-image) — mais pixels significam um arquivo maior, embora sem mais detalhes.
- Salve como PNG com [JPG para PNG](/convert-image); uma foto em PNG costuma ter várias vezes o tamanho do JPG.

Se o formulário quer mesmo alta resolução, use a foto original da câmera ou do celular, e não uma cópia tirada de um app de mensagens, que normalmente já foi comprimida.

### Tamanhos próximos

Para regras mais apertadas, use [3 MB](/compress-image), [2 MB](/compress-image-to-2mb) ou [1 MB](/compress-image-to-1mb). Se precisa enviar muitas fotos de uma vez, veja também o [Imagem para PDF](/image-to-pdf) para reuni-las num único documento. Nada é enviado em momento algum — toda a compressão acontece no seu navegador.
