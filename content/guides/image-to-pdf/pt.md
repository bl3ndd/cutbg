---
title: Formatos misturados e fotos do iPhone num só PDF
updated: 2026-11-13
---

### Qualquer imagem que o seu navegador consiga abrir

Esta página monta um PDF com uma imagem por página, como o [JPG para PDF](/jpg-to-pdf). A diferença é o que ela aceita. Você pode soltar **HEIC, WebP, GIF, BMP, AVIF, PNG e JPG juntos** no mesmo lote, e cada arquivo é convertido para algo que um PDF consegue guardar, sem você precisar converter nada antes.

Veja como cada formato é tratado:

| Você adiciona | O que vai para o PDF | Qualidade |
|---|---|---|
| JPG | O arquivo original, sem alterações | Idêntica à da fonte |
| PNG | Os mesmos pixels, reempacotados sem perdas | Idêntica, com transparência mantida |
| HEIC / HEIF (iPhone) | Decodificado no seu dispositivo, depois JPG ou PNG (veja abaixo) | Visualmente igual |
| WebP, GIF, BMP, AVIF e outros | Convertidos para PNG antes | Sem perdas em relação ao que o navegador decodifica |

A conversão tem alguns limites: dos **GIFs** só entra o primeiro quadro. **WebP animado** se comporta do mesmo jeito. Um arquivo que o seu navegador não consegue decodificar de jeito nenhum (um arquivo RAW de câmera, um PSD, um TIFF na maioria dos navegadores) interrompe a montagem com um erro, em vez de deixar uma página em branco. Tire esse arquivo ou converta-o antes com o [Conversor de imagens](/convert-image).

### Fotos do iPhone (HEIC) direto para PDF

O iPhone salva as fotos em HEIC por padrão, e a maioria das ferramentas de PDF recusa esses arquivos ou pede para você converter para JPG antes. Aqui dá para soltar do jeito que estão:

- **No Chrome, Edge e Firefox**, que não leem HEIC, a página decodifica cada foto com um decodificador embutido e transforma em um JPG de alta qualidade (qualidade 92) antes de montar o PDF. Ela também lê os arquivos HEIC mais novos, no estilo HDR, que o iOS 18 e posteriores geram.
- **No Safari**, que lê HEIC nativamente, a foto é convertida em um PNG sem perdas. As páginas ficam iguais, mas o PDF pode sair bem maior do que no Chrome.
- **Fotos muito grandes são reduzidas.** Os navegadores limitam o tamanho do canvas, e no iPhone o limite é de cerca de 16,7 megapixels. Uma foto de 48 MP de um iPhone recente é reduzida para uns 16,7 MP (cerca de 4.700 × 3.500 px). Ainda é muito mais detalhe do que uma página A4 precisa.

De qualquer jeito, conte com um PDF maior do que os arquivos HEIC com que você começou. O HEIC é um formato muito eficiente, e o PDF não consegue guardá-lo diretamente. Se o tamanho importa, veja a última seção.

Converter dezenas de arquivos HEIC leva um tempinho, já que cada um é decodificado por vez para o celular não ficar sem memória. Lotes grandes funcionam bem; só não são instantâneos.

### Escolhendo o tamanho da página

| Configuração | Resultado |
|---|---|
| **A4** (padrão) | Todas as páginas são A4. A imagem é encaixada dentro de margens de 0,5″ e centralizada |
| **Carta (EUA)** | O mesmo, em páginas de 8,5 × 11 pol |
| **Igual à imagem** | Cada página fica com o formato da própria imagem, sem margens |

Quando você mistura fontes, essa escolha pesa mais que o normal. Um lote de fotos verticais do celular, prints largos e PNGs quadrados em **A4 ou Carta** dá um documento arrumado em que todas as páginas têm o mesmo tamanho. Imagens largas ganham automaticamente uma página em paisagem, então não ficam encolhidas.

Com **Igual à imagem**, cada página mantém as proporções da sua imagem, então o PDF fica parecendo um álbum de fotos, e as páginas variam de tamanho quando as imagens variam. A página é dimensionada como se a imagem fosse exibida a 96 DPI. Uma foto de iPhone de 4032 × 3024 gera uma página de 42 × 31,5 polegadas. Isso funciona na tela, mas use A4 ou Carta se alguém for imprimir.

PNGs transparentes e logos mantêm a transparência, então mostram o branco da página por trás em qualquer visualizador.

### Ordem e rotação

As páginas seguem a ordem da sua seleção, e uma nova seleção substitui a anterior em vez de se somar a ela. Não tem tela para reordenar, então nomeie os arquivos como `01`, `02`, `03`… e selecione-os ordenados por nome.

Fotos de celular de lado são colocadas de pé usando a marcação de orientação delas. Se alguma página ainda sair de lado, corrija no arquivo pronto com o [Girar PDF](/rotate-pdf).

### No celular

A página funciona do mesmo jeito no Safari do iOS e no Chrome do Android. Escolha as fotos direto do app Fotos ou do Arquivos, e o PDF pronto vai para Downloads. Se um lote muito grande falhar no celular, monte em duas ou três partes e junte tudo com o [Juntar PDF](/merge-pdf).

### Mantendo o PDF pequeno

O PDF fica mais ou menos do tamanho das imagens que estão nele, depois da conversão. Para ele caber num e-mail:

1. **Reduza as fotos antes** com o [Comprimir imagem](/compress-image), por exemplo para 2000 px no lado maior. É mais do que suficiente para uma página.
2. **Ou comprima o PDF pronto** com o [Comprimir PDF](/compress-pdf). Ele renderiza cada página de novo como JPEG, o que funciona bem para PDFs só de fotos como este.

Se você só precisa das fotos em JPG e não de um PDF, o [Conversor HEIC para JPG](/heic-to-jpg) é o caminho mais rápido.
