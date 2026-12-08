---
title: Como este compressor de PDF funciona e quando ele não ajuda
updated: 2026-11-13
---

### O que realmente acontece com o seu arquivo

A maioria dos compressores de PDF tenta espremer as imagens dentro do PDF e deixa o resto como está. Este funciona de outro jeito, e vale saber disso antes de mandar o resultado para alguém:

1. Cada página é desenhada ("renderizada") como uma imagem, numa resolução definida pelo nível que você escolher.
2. Essa imagem é salva como JPEG.
3. Um PDF novo é montado com um JPEG por página, no tamanho exato das páginas do original.

Ou seja, o resultado é um PDF de **imagens de página**. Num documento digitalizado isso não faz diferença nenhuma, já que as páginas já eram imagens. Num documento digitado no Word ou exportado do Google Docs, muda o que o arquivo é: o texto vira pixels.

### Os quatro níveis em números

As páginas de PDF são medidas em pontos (72 por polegada), então a escala de renderização corresponde diretamente a DPI.

| Nível | Resolução de renderização | Qualidade JPEG | Bom para |
|---|---|---|---|
| Menos (melhor qualidade) | 144 DPI | 82 | Digitalizações que você talvez imprima de novo, letras miúdas, desenhos |
| **Recomendada** (padrão) | 108 DPI | 65 | Leitura na tela, e-mail, portais de envio |
| Mais | 86 DPI | 50 | Ficar abaixo de um limite de tamanho rígido |
| Extrema | 72 DPI | 40 | Último recurso. Textos pequenos ficam difíceis de ler |

Mude o nível e o arquivo é comprimido de novo na hora, então você pode testar todos e ficar com o menor que ainda dá para ler bem. Dê zoom em 100% e confira o menor texto da página, como notas de rodapé, carimbos e números de tabelas. É ali que os níveis baixos desandam primeiro.

### Que tamanhos esperar

Medimos num arquivo de teste montado para parecer uma digitalização típica de escritório: 5 páginas Carta (EUA) digitalizadas a 300 DPI em papel levemente amarelado, salvas como JPEG, **10,0 MB** no total. Passamos pelo mesmo código que esta página usa, no Chromium:

| Nível | Resultado | Economia |
|---|---|---|
| Menos | 1,81 MB | −82% |
| Recomendada | 0,87 MB | −91% |
| Mais | 0,53 MB | −95% |
| Extrema | 0,29 MB | −97% |

Na prática, o resultado fica entre uns 60 e 380 KB por página, dependendo do nível. Páginas com fotos ou muito granulado ficam no alto de cada faixa, e páginas limpas, preto no branco, ficam embaixo. Os seus números vão ser diferentes, mas digitalizações costumam encolher várias vezes.

O mesmo teste num PDF de 5 páginas **só com texto** (6 KB) deu o resultado oposto. A saída ficou entre 0,46 e 2,1 MB, umas cem vezes *maior*, porque a imagem de uma página pesa muito mais que os poucos caracteres que a descrevem.

### "Este PDF já está compacto"

Se o arquivo comprimido sair do mesmo tamanho ou maior que o original, você vê essa mensagem em vez do download. Quase sempre isso quer dizer que o PDF é baseado em texto ou já estava bem comprimido. O que não adianta:

- **Um nível mais forte.** Se a Extrema não ficou menor que o original, nada aqui vai ficar.
- **Comprimir duas vezes.** Uma segunda passada renderiza a imagem de uma imagem. Perde qualidade e economiza pouco.

O que funciona para um PDF cheio de texto que continua grande demais:

- **Exporte de novo pelo app que o criou.** Word, Pages e Google Docs exportam PDF. Um PDF de texto grande normalmente tem fotos enormes embutidas, então reduza essas fotos antes com o [Comprimir imagem](/compress-image) e exporte de novo.
- **No Mac, o filtro do próprio Pré-Visualização:** Arquivo → Exportar → Filtro Quartz → *Reduzir Tamanho do Arquivo*. A Apple avisa que o resultado pode ter qualidade inferior ao original, então confira as imagens.
- **Divida o arquivo.** Se o problema é o limite de anexo (o Gmail pessoal aceita 25 MB), mandar duas metades feitas com o [Dividir PDF](/split-pdf) costuma ser mais fácil.

### O que você perde no arquivo comprimido

O download mostra um aviso sobre isso, e aqui está a lista completa:

- **O texto não pode ser selecionado, pesquisado nem copiado.** O Ctrl+F não encontra nada, e leitores de tela não têm o que ler.
- **Os links param de funcionar**, tanto links para sites quanto os links "ir para a página" do sumário.
- **Os campos de formulário são achatados.** O que foi digitado neles continua visível, mas não dá mais para editar.
- **Marcadores, anexos e informações do documento** (título, autor) não são levados junto, porque o arquivo novo é montado do zero.
- **Assinaturas digitais desaparecem.** Uma assinatura com certificado não sobrevive a um arquivo remontado, então nunca comprima um PDF cuja assinatura precise continuar válida.

O que fica: a quantidade e a ordem das páginas, o tamanho e a orientação de cada página e a *aparência* de tudo, incluindo destaques e comentários que estavam visíveis na página.

### Quando não usar esta ferramenta

- **Currículos para candidaturas online.** Os sistemas de recrutamento (ATS) leem a camada de texto, e um currículo rasterizado não tem uma.
- **Contratos e manuais em que as pessoas precisam pesquisar**, ou formulários que alguém ainda vai preencher.
- **Qualquer coisa para impressão profissional.** 108 DPI fica bom na tela e meio borrado no papel. Se não tiver jeito, use *Menos* (144 DPI).

Para digitalizações, documentos fotografados com o celular, folhetos cheios de imagens e álbuns de fotos transformados em PDF, é exatamente a ferramenta certa.

### Erros que podem aparecer

- **PDF protegido por senha.** A ferramenta não abre arquivos criptografados. Abra o arquivo com a senha no seu leitor de PDF, use Imprimir → Salvar como PDF para criar uma cópia desbloqueada e comprima essa cópia.
- **"Não foi possível renderizar a página N."** Os navegadores limitam o tamanho máximo de um canvas (cerca de 16,7 megapixels no iPhone). Páginas muito grandes, como pôsteres e desenhos técnicos, são renderizadas numa resolução menor para caber, e num celular com pouca memória uma página ainda pode falhar. Tente num computador.

O arquivo é baixado como `compressed.pdf`. Todo o trabalho acontece na aba do seu navegador, então nada é enviado.

### Ferramentas relacionadas

- Reduza as fotos *antes* de colocá-las num PDF: [Comprimir imagem](/compress-image)
- Monte um PDF a partir de fotos ou digitalizações: [JPG para PDF](/jpg-to-pdf)
- Tire antes as páginas de que você não precisa: [Excluir páginas de PDF](/delete-pdf-pages)
