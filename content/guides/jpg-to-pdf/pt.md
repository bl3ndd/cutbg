---
title: Transforme digitalizações, recibos e fotos de documentos num só PDF
updated: 2026-11-13
---

### Para que serve esta ferramenta

A situação de sempre: você fotografou ou digitalizou algumas páginas, como um formulário assinado, recibos para uma prestação de contas ou as páginas de um documento de identidade ou certificado, e alguém quer **um PDF só**. Escolha os arquivos JPG ou PNG, e cada um vira uma página de um único PDF, que é baixado como `images.pdf`.

### Passo a passo

1. Clique em **Escolher imagens** e selecione todas as páginas de uma vez (Ctrl/Cmd-clique ou Shift-clique), ou arraste os arquivos para a caixa.
2. Confira a linha embaixo do botão: ela diz quantas imagens foram escolhidas, uma página por imagem.
3. Escolha um tamanho de página (veja abaixo). O PDF é refeito toda vez que você muda essa opção.
4. Baixe, abra o PDF e passe pelas páginas antes de enviar.

### Acertando a ordem das páginas

As páginas aparecem **na ordem em que o navegador entrega os arquivos**. Não tem tela para reordenar arrastando, então prepare a ordem antes de escolher os arquivos:

- **Nomeie os arquivos com zeros à esquerda**, como `01.jpg`, `02.jpg` … `10.jpg`. Sem os zeros, o `10.jpg` pode ficar antes do `2.jpg`.
- **Selecione numa pasta ordenada por nome** e escolha todos de uma vez.
- **Confira o resultado.** Se uma página estiver fora do lugar, normalmente é mais rápido corrigir o nome e escolher os arquivos de novo do que editar o PDF depois.
- **Esqueceu uma página?** Escolha o conjunto completo de novo. Uma nova seleção substitui a anterior, ela não se soma.

Para juntar este PDF com outro PDF (por exemplo, uma carta de apresentação mais anexos digitalizados), faça este primeiro e depois combine os dois com o [Juntar PDF](/merge-pdf).

### Tamanho da página: A4, Carta ou "Igual à imagem"

| Opção | Página | Onde a imagem fica |
|---|---|---|
| **A4** (padrão) | 210 × 297 mm | Encaixada dentro de margens de 0,5″ (12,7 mm), centralizada, proporção mantida |
| **Carta (EUA)** | 8,5 × 11 pol | Igual, em papel Carta |
| **Igual à imagem** | Exatamente o formato da imagem | Ocupa a página de ponta a ponta, sem margens |

Com A4 e Carta, a página **vira paisagem sozinha** quando a imagem é mais larga do que alta, então um recibo de lado ou a foto de uma planilha larga não fica encolhida numa página vertical.

Use **A4/Carta** quando o PDF puder ser impresso ou quando quem recebe espera páginas normais. Todas as páginas saem do mesmo tamanho, não importa como eram as fotos. Use **Igual à imagem** para digitalizações bem recortadas em que você não quer bordas brancas. A página é dimensionada como se a imagem fosse exibida a 96 DPI, então uma digitalização de 1240 × 1754 px vira uma página de 12,9 × 18,3 pol. Isso funciona bem na tela, e a opção "ajustar à página" resolve na hora de imprimir.

### Qualidade e tamanho do arquivo

Os JPGs **entram no PDF do jeito que estão**, byte por byte, sem recompressão. Daí saem duas coisas:

- **As páginas ficam exatamente tão nítidas quanto as suas fotos.** Não tem borrão extra nem artefatos de JPEG.
- **O PDF pesa mais ou menos o mesmo que todas as imagens somadas.** Dez fotos de celular de 3 MB geram um PDF de uns 30 MB. É grande demais para muitos formulários de envio e passa do limite de anexo de 25 MB do Gmail pessoal.

Para um PDF menor, reduza as fotos antes com o [Comprimir imagem](/compress-image) (a foto de um documento com 1600 px no lado maior costuma continuar legível) ou faça o PDF e depois passe pelo [Comprimir PDF](/compress-pdf), que renderiza cada página de novo numa resolução menor.

Arquivos PNG são reempacotados sem perdas, então podem sair maiores ou menores que o PNG original, mas nunca perdem qualidade.

### Fotos tiradas de lado

Os celulares muitas vezes salvam a foto de lado no arquivo, com uma marcação que diz aos visualizadores para girá-la. A ferramenta lê essa marcação (orientação EXIF) nos JPGs e gira a página para acompanhar, ainda sem recodificar. Se uma página continuar saindo de lado, é porque a própria foto foi tirada de lado. Gire a imagem com o [Girar e espelhar imagem](/rotate-image) e monte o PDF de novo, ou gire o arquivo pronto com o [Girar PDF](/rotate-pdf).

### Dicas para documentos fotografados

- **Recorte até o papel.** Uma mesa, uma mão ou uma sombra em volta da página desperdiçam espaço e ficam desleixados na impressão. O [Cortar imagem](/crop-image) leva poucos segundos por página.
- **Fotografe bem de cima**, com luz uniforme. A ferramenta não endireita páginas nem corrige perspectiva.
- **O texto não vai ser pesquisável.** Isto gera um PDF só de imagens, sem OCR. Se quem recebe precisar copiar texto dele, isso é outra ferramenta.

### Não é só JPG?

O seletor de arquivos mostra JPG e PNG. Para WebP, GIF, fotos HEIC do iPhone ou uma mistura de formatos num só PDF, use o [Imagem para PDF](/image-to-pdf). Ele roda no mesmo motor, mas aceita qualquer imagem que o seu navegador consiga abrir.
