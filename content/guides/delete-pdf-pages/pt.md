---
title: Como excluir páginas de um PDF sem o Acrobat
updated: 2026-11-13
---

### Como funciona

1. Solte um PDF na caixa acima. Você vai ver quantas páginas ele tem.
2. Em **Excluir páginas**, digite as páginas que você quer tirar, por exemplo `2,5-7`.
3. Clique em **Excluir páginas**. A ferramenta monta um PDF novo com todas as páginas que você não listou e mostra quantas sobraram.
4. Baixe o `edited.pdf`. O seu original não é alterado.

Os números de página contam a partir de 1, do mesmo jeito que a caixa de página do seu leitor de PDF. Nem sempre é o número impresso no rodapé.

### Como digitar as páginas a remover

| Objetivo | Digite (num arquivo de 20 páginas) |
|---|---|
| Tirar a capa | `1` |
| Tirar a última página | `20` |
| Tirar as três primeiras e a última | `1-3,20` |
| Tirar uma página em branco depois de cada capítulo | `6,11,17` |
| Tirar um bloco no meio | `8-12` |

Como a caixa interpreta o que você digita:

- Espaços não importam, e a ordem também não (`7,2` funciona igual a `2,7`). Um intervalo digitado ao contrário, como `7-5`, continua querendo dizer das páginas 5 a 7.
- Listar a mesma página duas vezes não tem problema. Ela só é removida uma vez.
- Um número de página além do fim gera um erro que mostra o intervalo válido, então você nunca fica com um arquivo editado pela metade.
- Não dá para excluir todas as páginas. Mantenha pelo menos uma.

### Remover páginas em branco

A ferramenta não detecta páginas em branco sozinha. É você quem diz quais tirar. O jeito rápido de encontrá-las é a faixa de miniaturas do seu leitor: no Pré-Visualização, escolha Visualizar → Miniaturas. No Acrobat Reader ou no visualizador do navegador, abra a barra lateral. Anote os números das páginas vazias e digite como uma lista.

Scanners que digitalizam frente e verso costumam adicionar um verso em branco depois de cada folha. Numa digitalização de 10 folhas, essas páginas caem nas posições pares, então a lista fica `2,4,6,8,10,12,14,16,18,20`. Mas confira as miniaturas antes. Um verso com uma única linha de texto não parece ter nada no tamanho de miniatura.

### O que acontece com marcadores, links e formulários

O arquivo novo é montado só com as páginas que você mantém, e não cortando páginas do arquivo antigo. Isso dá um resultado limpo, mas tudo o que pertence ao documento como um todo não vem junto:

| Parte do PDF | No `edited.pdf` |
|---|---|
| Conteúdo da página: texto, imagens, digitalizações | Inalterado, o texto continua selecionável |
| Tamanhos e orientação das páginas | Inalterados, página por página |
| Marcadores (sumário lateral) | Removidos, inclusive os que apontavam para páginas mantidas |
| Links clicáveis para outras páginas | Param de funcionar, mesmo quando a página de destino continua lá |
| Links para sites | Continuam funcionando |
| Campos de formulário preenchíveis | Deixam de ser um formulário funcional. As caixas podem continuar mostrando o que foi digitado nelas |
| Rótulos de página (i, ii, iii…) | Removidos. O visualizador simplesmente conta 1, 2, 3 |
| Título e autor | Removidos |
| Assinaturas digitais | Somem. Assine de novo o documento encurtado, se precisar |

Se você precisa manter um formulário funcionando ou os marcadores, exclua as páginas no Pré-Visualização ou no Acrobat. Esses apps editam o documento existente.

### Excluir não é tarjar

As páginas que você exclui não aparecem no resultado. Mas a ferramenta copia tudo aquilo a que as páginas mantidas fazem referência, e aí tem um porém. Se uma página mantida tem um **link clicável para uma página que você excluiu**, como um item do sumário, os dados dessa página excluída podem ser copiados para o arquivo como uma sobra escondida. Ela não aparece em nenhum leitor, mas alguém fuçando o conteúdo bruto do arquivo poderia encontrá-la.

Então, se você está removendo páginas *porque* elas são confidenciais e o documento tem links internos (sumários, links do tipo "veja a página 12"), não basta excluí-las aqui. Faça antes uma cópia achatada com Imprimir → Salvar como PDF e exclua as páginas dessa cópia. Para texto confidencial *dentro* de uma página que você vai manter, você precisa de uma tarja de verdade (redação), e não de excluir páginas.

### Fazendo com o que já está no seu dispositivo

- **Mac (Pré-Visualização):** Visualizar → Miniaturas, selecione as páginas (Command-clique para várias) e aperte Delete. O Pré-Visualização salva as alterações automaticamente, então duplique o arquivo antes se quiser manter o original.
- **iPhone/iPad (Arquivos):** abra o PDF, deslize a partir da borda esquerda para mostrar as miniaturas, mantenha uma página pressionada e toque em Apagar.
- **Windows:** não tem um editor de páginas nativo. O truque comum é **Imprimir → Microsoft Print to PDF** com só as páginas que você quer no intervalo de páginas. Funciona para documentos simples, mas a cópia impressa perde links, marcadores e campos preenchíveis, igual a esta ferramenta.

### Excluir, dividir ou extrair?

- Tirar algumas páginas e continuar com um arquivo só: esta ferramenta.
- Manter só algumas páginas de muitas: é mais fácil digitar o que você *mantém* no [Dividir PDF](/split-pdf) (Extrair páginas) do que listar tudo o que vai jogar fora.
- Quebrar um arquivo em vários arquivos menores: também o [Dividir PDF](/split-pdf).
- Corrigir páginas de lado em vez de excluí-las: [Girar PDF](/rotate-pdf).

### Arquivos bloqueados

Se o PDF for criptografado, a ferramenta avisa assim que você o escolhe, antes de digitar qualquer coisa. Isso vale também para arquivos que abrem sem senha mas bloqueiam a edição. Abra o arquivo num leitor que consiga exibi-lo, imprima como um novo PDF e exclua as páginas dessa cópia.

### O arquivo fica menor?

Normalmente sim, porque só as fontes e imagens usadas pelas páginas restantes são copiadas. Mas depende de como o original foi montado, então confira o tamanho antes de contar com isso. Se o arquivo ainda estiver grande demais para mandar por e-mail, passe pelo [Comprimir PDF](/compress-pdf) em seguida.
