---
title: Como adicionar números de página a um PDF
updated: 2026-11-13
---

### O que dá para configurar

Solte um PDF na caixa acima e ele é numerado na hora com o padrão: embaixo no centro, começando em 1. Mude qualquer opção e a ferramenta refaz a numeração a partir do arquivo original, então você nunca fica com dois números empilhados na mesma página. Baixe o resultado como `numbered.pdf`.

| Opção | Escolhas |
|---|---|
| **Posição** | Embaixo no centro, embaixo à direita, embaixo à esquerda, em cima no centro, em cima à direita, em cima à esquerda |
| **Começar em** | Qualquer número inteiro a partir de 0. Se deixar vazio, começa em 1 |
| **Mostrar total** | Desligado: `1`, `2`, `3`. Ligado: `1 / 12`, `2 / 12`, `3 / 12` |

O que não dá para mudar: o número é sempre Helvetica 11 pt em cinza-escuro, a cerca de 1 cm (28 pt) das bordas. Não tem prefixo "Página", não tem o texto "Página X de Y" (o total aparece como `X / Y`) e não tem seletor de fonte ou cor. Se um cliente fizer questão das palavras exatas "Página 3 de 12", esta ferramenta não vai gerar isso.

### Como os números são posicionados

- **Toda página recebe um número**, inclusive a primeira. Veja mais abaixo como deixar a capa sem número.
- **Cada página é medida separadamente.** Num arquivo que mistura páginas A4, Carta e em paisagem, "embaixo à direita" fica no canto inferior direito de cada página, e não num ponto fixo tirado da primeira página.
- **Páginas giradas e recortadas são tratadas.** A ferramenta calcula como a página realmente aparece no leitor (depois de qualquer rotação e recorte salvos no arquivo) e coloca o número de pé, na borda que você escolheu. Se uma digitalização em paisagem estiver salva como uma página retrato girada, o número continua aparecendo embaixo, do jeito que você lê.
- **O número é texto de verdade**, desenhado por cima da página. Dá para pesquisar e selecionar, e ele é impresso sobre o que já estiver ali. Não há caixa branca atrás dele.

Esse último ponto importa se a página já tiver um rodapé. Escolha uma posição que esteja vazia na maioria das páginas (um canto de cima costuma estar livre), senão o número novo vai ficar por cima do texto do rodapé antigo. Em páginas escuras, como slides com fundo preto, o número cinza vai ficar difícil de ler.

### Começar de outro número

**Começar em** define o número da primeira página. Ele não pula páginas. Alguns casos comuns:

- **O arquivo é a parte 2 de um documento maior.** A parte 1 terminou na página 40, então comece em 41. Com *Mostrar total* ligado, o segundo número é o número da última página, não a quantidade de páginas: um arquivo de 20 páginas começando em 41 mostra `41 / 60`, `42 / 60` … `60 / 60`.
- **A capa deve contar, mas sem mostrar número.** A ferramenta não consegue pular uma página, então separe a capa, numere o resto começando em 2 e junte tudo de novo. O passo a passo está abaixo.
- **Você quer que a capa seja a página 0.** Comece em 0. A capa mostra `0` e a página seguinte `1`. É o único jeito de ter "a primeira página de conteúdo é a 1" sem dividir o arquivo, mas a capa vai ficar com um 0 visível.

### Deixar a primeira página sem número

1. Abra o [Dividir PDF](/split-pdf) e use *Extrair páginas* duas vezes: uma para `1` (a capa) e outra para `2-N` (todo o resto).
2. Numere o segundo arquivo aqui. Comece em 1 se a capa não deve contar, ou em 2 se ela deve.
3. Junte a capa e o arquivo numerado no [Juntar PDF](/merge-pdf). Confira se a capa está em primeiro na lista antes de baixar.

A mesma ideia serve para pular um sumário ou um apêndice: separe a parte que não deve ser numerada, numere o resto e junte de novo.

### Primeiro junte, depois numere

Se você está unindo vários arquivos num documento só, junte **antes** de numerar. Numerar cada arquivo separadamente gera várias sequências, cada uma começando em 1. Numerar o arquivo já unido gera uma sequência contínua. Se depois você adicionar ou remover páginas, os números carimbados não se atualizam. Exclua páginas com o [Excluir páginas de PDF](/delete-pdf-pages) na versão sem numeração e numere de novo.

### Números carimbados vs. rótulos de página

Um PDF também pode ter **rótulos de página**: uma configuração invisível que diz ao leitor o que mostrar na caixa de página, como `i, ii, iii` nas páginas iniciais e `1, 2, 3` depois. Esta ferramenta não mexe neles. Ela desenha números visíveis nas páginas e deixa os rótulos que já existirem do jeito que estão. Então é normal a caixa de página do seu leitor mostrar `iv` enquanto a própria página mostra `4`. Cópias impressas e quem lê no papel só veem o número carimbado.

### E a numeração Bates?

A numeração Bates é a versão do mundo jurídico para a numeração de páginas. Cada página de um conjunto de documentos (uma produção de provas no processo, por exemplo) recebe um ID único, normalmente um prefixo do caso ou da parte mais um número com zeros à esquerda, como `SMITH000123`. A numeração corre por todos os documentos do conjunto, e não por arquivo.

Esta ferramenta não adiciona prefixos nem zeros à esquerda, então não gera numeração Bates de verdade. O que ela *consegue* fazer é manter uma sequência simples entre arquivos: numere o primeiro arquivo começando em 1, anote o último número e comece o próximo arquivo um número acima. Ou junte tudo antes e numere uma vez só. Para uma produção jurídica de verdade, use uma ferramenta com recurso Bates adequado, já que o formato normalmente é definido pelo tribunal ou pela outra parte.

### Antes de enviar

- Passe uma vez por todo o `numbered.pdf`. Procure páginas em que o número caiu em cima de texto que já existia.
- Se você também precisa girar páginas, gire primeiro com o [Girar PDF](/rotate-pdf) e depois numere. Números carimbados antes de girar giram junto com a página e acabam ficando na lateral.
- Marcadores, campos de formulário, rótulos de página e o título continuam no arquivo numerado. Uma assinatura digital não: qualquer alteração num arquivo assinado invalida a assinatura, então numere antes de assinar.
- PDFs criptografados são recusados, mesmo os que abrem sem senha mas bloqueiam a edição. Imprima o arquivo como um novo PDF e numere essa cópia.
