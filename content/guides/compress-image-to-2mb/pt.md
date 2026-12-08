---
title: Comprimir foto para 2 MB mantendo a resolução
updated: 2026-10-07
---

### 2 MB costuma bastar para a foto inteira

Ao contrário de limites pequenos como 100 KB, um teto de 2 MB raramente custa pixels. Uma foto típica de celular de 12 megapixels (4.000 × 3.000) salva como JPG de alta qualidade pesa cerca de 2,5–5 MB; colocá-la abaixo de 2 MB normalmente significa só um nível de qualidade JPG um pouco menor, difícil de perceber sem ampliar a 100%.

O que esperar, aproximadamente:

- **Foto de celular de 12 MP**: cabe em resolução total na maioria dos casos, com qualidade em torno de 70–85%
- **Foto de câmera de 24 MP** (6.000 × 4.000): muitas vezes cabe em tamanho cheio com qualidade menor; fotos muito detalhadas são reduzidas um pouco
- **Modos de 48–200 MP dos celulares**: tudo acima de cerca de 16,7 megapixels é primeiro ajustado ao limite do canvas do navegador (por volta de 4.700 × 3.500 numa foto 4:3) e depois comprimido
- **Páginas digitalizadas e prints**: folgadamente abaixo de 2 MB como JPG, mesmo em alta resolução

Tudo aproximado: uma foto de floresta densa precisa de mais bytes que um retrato contra uma parede.

### Onde aparecem limites de 2 MB

É um padrão muito comum em formulários de envio: portais de documentos, inscrições que pedem RG ou certificado digitalizado, chamados de suporte, plataformas de escola e trabalho, anexos em fóruns e chats e alguns campos de foto de perfil. Esses sistemas geralmente guardam o original, então uma foto em resolução total bem comprimida é melhor que uma reduzida demais.

### Como esta página comprime para 2 MB

- O alvo é **2.000.000 bytes**: 2 MB contados em unidades decimais. O arquivo cabe até em sites que contam 1 MB como exatamente 1.000.000 bytes, e com folga nos que usam 1.048.576. O painel de resultado conta em unidades de 1.024 bytes, então mostra o arquivo como cerca de **1,91 MB** — isso é esperado.
- A ferramenta testa qualidades de 92% a 40% e fica com a mais alta que cabe. As dimensões só diminuem se 40% ainda não couber — o que quase nunca acontece com 2 MB.
- Um JPG, PNG ou WebP que já está abaixo do limite volta sem alteração.

### Escolhendo o formato

- **JPG** é a resposta certa para fotos e digitalizações. É aceito em todo lugar e cabe em 2 MB com facilidade.
- **PNG** é o formato problemático. Um print Full HD ou uma digitalização grande em PNG passa de 2 MB fácil. Sem transparência, esta página salva como JPG automaticamente. Com transparência, continua PNG e pode ser reduzido — [PNG para WebP](/convert-image) mantém a transparência num arquivo menor, se o site aceitar WebP.
- **HEIC** do iPhone: converta antes com [HEIC para JPG](/heic-to-jpg); muitos formulários nem aceitam HEIC.

### Precisa de um PDF abaixo de 2 MB?

Portais de documentos muitas vezes pedem PDF em vez de imagem. Comprima aqui primeiro as digitalizações ou fotos e depois junte tudo com [JPG para PDF](/jpg-to-pdf). Os JPGs entram no PDF como estão, sem recompressão, então páginas comprimidas resultam num PDF pequeno. Se já tem um PDF pesado, use o [Comprimir PDF](/compress-pdf).

### Dá para fazer um arquivo chegar a 2 MB?

Não. Buscas como "imagem de 2 MB" às vezes vêm de formulários que exigem um tamanho *mínimo*, mas comprimir só deixa arquivos menores. Um arquivo abaixo de 2 MB volta como está. Para aumentar um arquivo, aumente as dimensões com o [Redimensionar imagem](/resize-image), ou salve como PNG com [JPG para PNG](/convert-image), que é sempre maior que o JPG.

### Outros limites próximos

Se o formulário permite menos, [1 MB](/compress-image-to-1mb) ainda mantém a maioria das fotos nítida em tamanho de tela. Se permite mais, [3 MB](/compress-image) ou [5 MB](/compress-image-to-5mb) deixam você manter a qualidade máxima. Lotes funcionam igual em todas as páginas, com um ZIP no fim, e nada é enviado — a compressão acontece no seu aparelho.
