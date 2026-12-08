---
title: Como girar um PDF e salvar de vez
updated: 2026-11-13
---

### Por que a sua rotação volta ao que era

Um app de PDF pode chamar de "girar" duas coisas diferentes:

- **Girar a visualização.** O app só gira a página na sua tela. Nada muda no arquivo, então da próxima vez que você abrir (ou outra pessoa abrir), a página está de lado de novo.
- **Girar a página.** Cada página de um PDF tem uma entrada `/Rotate`, um número que é sempre múltiplo de 90. Ela diz a todo leitor como girar a página antes de mostrá-la. Mude esse número, salve, e a nova orientação vai junto com o arquivo para onde ele for.

Quando alguém diz "eu girei, mas não salvou", o app quase sempre fez a primeira coisa. Esta ferramenta faz a segunda. Ela define o `/Rotate` das páginas e grava um arquivo novo, `rotated.pdf`.

### Como a ferramenta funciona

1. Solte um PDF na caixa acima. A quantidade de páginas aparece e o arquivo é processado na hora com o padrão, **90° à direita**.
2. Se precisar, escolha outra direção no menu: **90° à direita**, **180°** ou **90° à esquerda**. Cada escolha recomeça a partir do arquivo original, então passar de 90° para 180° dá 180° no total, e não 270°.
3. Baixe o `rotated.pdf`.

Alguns detalhes que importam:

- **Todas as páginas giram para o mesmo lado.** A ferramenta ainda não escolhe páginas individuais (veja abaixo como corrigir uma página só).
- **O giro se soma ao que já existe.** Se uma página já estava salva a 90° e você escolhe 90° à direita, ela fica a 180°. É isso que você quer quando um visualizador mostra a página de lado: gire na direção em que ela parece errada.
- **Nada é renderizado de novo.** Só o número da rotação muda. O texto continua selecionável, as digitalizações mantêm a resolução e você não perde nada de qualidade.

### O que vai junto para o arquivo girado

A ferramenta edita o seu PDF no lugar, em vez de remontá-lo, então sobrevive mais coisa do que na maioria das edições de PDF:

| Parte do PDF | Depois de girar |
|---|---|
| Texto, imagens, gráficos vetoriais | Inalterados |
| Marcadores (sumário lateral) | Mantidos |
| Campos de formulário preenchíveis | Mantidos |
| Rótulos de página (i, ii, iii…) | Mantidos |
| Título e autor | Mantidos |
| Campo "Producer" | Muda para pdf-lib, a biblioteca que salva o arquivo |
| Assinaturas digitais | **Deixam de ser válidas.** O arquivo inteiro é regravado, então os bytes assinados mudam |

Se um documento precisa de uma assinatura válida, gire primeiro e assine depois. Você pode assinar em seguida com o [Assinar PDF](/sign-pdf), se uma assinatura desenhada bastar.

PDFs criptografados são recusados com uma mensagem clara. Isso inclui arquivos que abrem sem senha mas têm restrições de "sem edição", já que eles também são criptografados. Imprima o arquivo como um novo PDF antes, mas fica o aviso: imprimir elimina links, marcadores e campos de formulário.

### O que os outros apps fazem de verdade

| App | O que o botão de girar faz |
|---|---|
| **Adobe Acrobat Reader (grátis)** | Gira só a visualização. As respostas do próprio fórum da Adobe dizem que uma rotação permanente exige o Acrobat pago (Organizar páginas). |
| **Pré-Visualização no Mac** | Gira as próprias páginas. Clique em Girar (Option-clique para a direita). Para várias páginas, selecione-as antes em Visualizar → Miniaturas. O Pré-Visualização salva as alterações automaticamente. |
| **App Arquivos no iPhone/iPad** | Abra o PDF, deslize a partir da borda esquerda para mostrar as miniaturas, mantenha uma página pressionada e escolha Girar à Esquerda ou Girar à Direita. Age sobre aquela página. |
| **Visualizadores de PDF do navegador (Chrome, Edge, Firefox)** | O comportamento depende do navegador e da versão. Considere que gira só a visualização até o teste de reabrir abaixo provar o contrário. |

No Mac ou no iPhone talvez você nem precise desta ferramenta, e esses apps conseguem girar uma página só, o que esta não consegue.

### Confira se a rotação ficou mesmo

Não confie na tela logo depois de girar. Faça estas três verificações no arquivo baixado:

1. **Feche e abra de novo** no mesmo app. Uma rotação só de visualização já sumiu a essa altura.
2. **Abra em outro app**, como o seu navegador se você usou um leitor de desktop, ou o contrário. Qualquer app lê o `/Rotate` do mesmo jeito.
3. **Mande para você mesmo** e abra no celular. Se estiver de pé ali, vai estar de pé para quem você mandar.

Se o arquivo estiver certo nas três, pronto.

### Só algumas páginas estão de lado

Scanners costumam misturar: a maioria das páginas de pé e um par de tabelas em paisagem de lado. Como esta ferramenta gira tudo, o jeito é este:

1. No [Dividir PDF](/split-pdf), extraia as páginas de lado num arquivo próprio (e o resto em outro, ou como intervalos).
2. Gire só esse arquivo aqui.
3. Junte as partes de novo com o [Juntar PDF](/merge-pdf). Confira a ordem dos arquivos na lista antes de baixar.

No Mac ou no iPhone é mais rápido corrigir essas páginas no Pré-Visualização ou no Arquivos, como descrito acima.

### Solução de problemas

- **Saiu de cabeça para baixo.** Passe o `rotated.pdf` de novo com 180°, ou recomece do original com a direção oposta.
- **Aqui parece certo, mas em outro app aparece de lado.** Provavelmente você está olhando o original, e não o `rotated.pdf`. Confira o nome do arquivo nos seus Downloads.
- **Os números de página foram parar na lateral.** Gire primeiro e depois use o [Adicionar números de página ao PDF](/add-page-numbers). Ele posiciona os números de acordo com a aparência da página depois da rotação, então eles ficam embaixo da página do jeito que você a vê.
