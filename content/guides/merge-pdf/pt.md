---
title: Como juntar arquivos PDF — ordem, tamanhos de página e o que se perde
updated: 2026-11-13
---

### Como funciona

1. Selecione todos os PDFs que você quer combinar **de uma vez só**: Shift- ou Command/Ctrl-clique neles no seletor de arquivos, ou arraste todos juntos para a caixa.
2. A ferramenta lista os arquivos numerados (1., 2., 3.…) e já junta tudo nessa ordem.
3. Confira a linha embaixo do botão de download: ela mostra quantos PDFs entraram e quantas páginas saíram. Baixe o `merged.pdf`.

Duas coisas que pegam as pessoas de surpresa:

- **Cada nova seleção substitui a anterior.** Não dá para adicionar um quarto arquivo aos três que você já escolheu. Escolha os quatro juntos de novo. Se os arquivos estão em pastas diferentes, copie todos para uma pasta só antes.
- **Arquivos que não são PDF são ignorados sem aviso.** Se você soltar três PDFs e um JPG, sai a junção dos três PDFs. Para incluir imagens, transforme-as antes num PDF com o [JPG para PDF](/jpg-to-pdf) ou o [Imagem para PDF](/image-to-pdf) e depois junte.

### Acertando a ordem

A lista numerada *é* a ordem do arquivo final. A página 1 do arquivo 1 vem primeiro, depois todo o arquivo 1, depois o arquivo 2, e assim por diante. A ordem vem do seu seletor de arquivos ou do arraste. Ainda não dá para reordenar arrastando na lista.

Se a lista sair na ordem errada:

- Renomeie os arquivos para que fiquem na ordem que você quer: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Os zeros à esquerda impedem que o `10` venha antes do `2`.
- Selecione-os de novo numa pasta ordenada por nome e confira a lista.
- Ou junte em etapas: junte os dois primeiros e depois selecione esse resultado junto com o próximo arquivo.

Sempre dê uma olhada na lista numerada antes de baixar. É o único lugar onde a ordem aparece.

### Tamanhos de página misturados

A ferramenta não redimensiona nada. Cada página mantém o próprio tamanho e orientação, então um relatório em A4, um formulário em Carta (EUA) e uma planilha impressa em paisagem acabam num arquivo só, nos tamanhos originais. Os leitores mostram as páginas assim. Na hora de imprimir, confira a opção de escala da janela de impressão para que as páginas de tamanho diferente caibam no papel.

Normalmente é isso que você quer, já que nada fica esmagado ou cortado. Se um arquivo saiu do scanner de lado, corrija com o [Girar PDF](/rotate-pdf) antes de juntar. O Girar PDF gira todas as páginas de um arquivo, então faça isso enquanto as páginas de lado ainda estão num arquivo separado.

### O que se perde ao juntar PDFs

O arquivo final é um PDF novo, montado com as páginas dos seus arquivos. As páginas chegam intactas, mas o que pertence a cada documento como um todo fica para trás:

| Parte do PDF | No `merged.pdf` |
|---|---|
| Texto, imagens, digitalizações | Inalterados. O texto continua selecionável, nada é recomprimido |
| Tamanho e orientação da página | Mantidos, página por página |
| Links para sites | Continuam funcionando |
| Links que pulam para outra página | Param de funcionar |
| Marcadores (sumário lateral) | Não incluídos |
| Campos de formulário preenchíveis | Deixam de ser preenchíveis. O que já tinha sido digitado pode continuar aparecendo na página |
| Rótulos de página (i, ii, iii…) | Não incluídos. As páginas são contadas de 1 a N |
| Título, autor e outras propriedades | Não incluídos |
| Assinaturas digitais | Não incluídas, e um arquivo assinado deixa de estar "assinado" depois de juntado |

Então **preencha formulários e assine documentos por último**, depois que o arquivo final estiver montado. Se você precisa manter marcadores ou um formulário funcionando depois da junção, use o Pré-Visualização no Mac ou um editor de PDF para desktop que consiga juntar sumários e campos de formulário.

### Arquivos protegidos por senha

Cada arquivo é verificado antes da junção. Se algum estiver criptografado, a junção para e o erro mostra o nome desse arquivo. Assim você sabe qual corrigir, em vez de receber um arquivo final com páginas em branco. Arquivos que abrem sem senha mas bloqueiam a edição também contam como criptografados.

Para resolver, abra o arquivo bloqueado no seu leitor (com a senha, se ele pedir), imprima como um novo PDF (**Salvar como PDF** no Mac, **Microsoft Print to PDF** no Windows) e junte essa cópia. A cópia impressa perde os próprios links e campos de formulário, mas para um extrato ou uma carta digitalizada isso não faz diferença.

### Limites

A ferramenta não limita a quantidade de arquivos ou de páginas. Tudo roda na memória do seu navegador, então o limite real é o seu dispositivo. Um celular pode ficar sem memória com digitalizações muito grandes. Se travar, junte em grupos menores e depois junte os resultados, ou reduza antes os arquivos mais pesados com o [Comprimir PDF](/compress-pdf).

As páginas são copiadas como estão, sem recompressão, então não espere que o arquivo final fique menor que os originais somados.

### Juntando no Mac sem usar um site

No Pré-Visualização, abra os PDFs, escolha Visualizar → Miniaturas em cada um e arraste as miniaturas de uma barra lateral para a outra. Para adicionar um arquivo inteiro, arraste o ícone dele do Finder para a barra lateral. O Pré-Visualização salva a alteração no arquivo em que você soltou, então duplique-o antes se quiser manter o original.

### Depois de juntar

- Adicione uma numeração contínua em todo o arquivo combinado: [Adicionar números de página ao PDF](/add-page-numbers). Primeiro junte, depois numere.
- Tire as páginas de que você não precisa no arquivo combinado: [Excluir páginas de PDF](/delete-pdf-pages).
- Precisa enviar só uma parte? [Dividir PDF](/split-pdf).
