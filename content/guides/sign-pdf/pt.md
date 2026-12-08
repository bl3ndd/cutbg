---
title: Como assinar um PDF e o que uma assinatura desenhada realmente é
updated: 2026-11-13
---

### Como a assinatura funciona aqui

1. **Solte o PDF.** A ferramenta conta as páginas e já deixa selecionada a **última página**, onde as linhas de assinatura costumam ficar.
2. **Desenhe sua assinatura** na caixa branca com mouse, trackpad, dedo ou caneta. **Limpar** apaga tudo para você tentar de novo.
3. **Escolha a página** e depois **onde ela vai**: embaixo à direita (o padrão), embaixo à esquerda, em cima à direita ou em cima à esquerda.
4. **Ajuste o tamanho** no controle deslizante.
5. Clique em **Inserir assinatura** e baixe o `signed.pdf`.

A assinatura é desenhada em tinta escura sobre um **fundo transparente**, então ela fica por cima de linhas, carimbos ou de um nome impresso sem uma caixa branca em volta.

### O posicionamento em números exatos

- **Só nos cantos**, com uma distância de 24 pontos (cerca de 8,5 mm ou ⅓ de polegada) das bordas. Não dá para arrastar a assinatura até uma linha específica. Se a linha de assinatura estiver no meio da página, esta ferramenta não vai cair nela.
- **O tamanho** vai de 12% a 50% da largura da página, 28% por padrão. Numa página Carta (EUA), 28% dá cerca de 2,4 polegadas de largura, e no A4 cerca de 5,9 cm.
- **A altura é um terço da largura**, porque a caixa de desenho inteira é inserida, espaço vazio incluído. Se você assinar pequeno num canto da caixa, a assinatura sai pequena e fora do centro. Preencha a caixa.
- **Páginas giradas e recortadas são tratadas.** O posicionamento segue a página do jeito que você a vê no leitor, então numa digitalização em paisagem ou girada a assinatura continua de pé no canto que você escolheu.

### Assinar várias páginas ou várias pessoas

Cada rodada coloca uma assinatura numa página. Para rubricar todas as páginas ou adicionar um segundo signatário, assine uma vez, carregue o `signed.pdf` de novo e repita. Cada passada adiciona uma assinatura por cima das anteriores.

Não há assinatura digitada, campo de data nem caixa de texto. Se você precisa da data ao lado do seu nome, a solução honesta é escrevê-la na caixa de desenho junto com a sua assinatura.

### O que uma assinatura desenhada é juridicamente, e o que não é

Esta é uma explicação simples, não uma orientação jurídica.

**O que ela é: uma assinatura eletrônica no sentido jurídico do dia a dia.** Nos EUA, o ESIGN Act diz que uma assinatura ou contrato "não pode ter seu efeito jurídico negado … apenas por estar em forma eletrônica" em transações de comércio interestadual ou exterior. A lei define assinatura eletrônica de forma ampla: um som, símbolo ou processo vinculado a um registro e "executado ou adotado por uma pessoa com a intenção de assinar". A imagem desenhada da sua assinatura colocada num PDF se encaixa nessa definição. Na UE, o eIDAS (artigo 25) diz que uma assinatura eletrônica não pode ser recusada como prova só por ser eletrônica, ou por não ser do nível mais alto, a "qualificada".

**O que ela não é:**

- **Não é uma assinatura digital.** Não tem certificado, nem selo contra adulteração, nem trilha de auditoria registrando quem assinou e quando. Qualquer pessoa com um editor de PDF poderia mudar o documento depois, ou copiar a imagem da assinatura, e nada no arquivo mostraria isso.
- **Na UE, ela não equivale automaticamente à tinta no papel.** Só uma assinatura eletrônica *qualificada*, feita com um dispositivo ou provedor certificado, tem esse status por lei. Uma assinatura simples como esta é admitida como prova, mas é o tribunal que decide o peso que ela tem.
- **Ela não é aceita para tudo.** O próprio ESIGN exclui, entre outros, testamentos e trusts testamentários, adoção, divórcio e outras questões de direito de família, documentos judiciais e certos avisos, como de execução de hipoteca, despejo ou corte de serviços públicos. Bancos, órgãos públicos e cartórios também costumam ter regras próprias.

Na prática, uma assinatura desenhada serve para o que a maioria das pessoas assina: contratos de aluguel, NDAs, contratos de freelancer, formulários de escola e de RH, confirmações de entrega. Quando a outra parte pedir uma "assinatura digital", uma "assinatura qualificada" ou a assinatura por uma plataforma específica, use o que ela pedir.

### PDFs que já estão assinados

A ferramenta remonta o arquivo ao salvar. Se o PDF já tiver uma assinatura **baseada em certificado** (aquela que mostra uma barra "assinado e todas as assinaturas são válidas" no Acrobat), adicionar uma assinatura desenhada normalmente vai fazer essa assinatura aparecer como inválida ou alterada. Pergunte a quem enviou como quer que você assine também. PDFs protegidos por senha são recusados na hora, com uma explicação de como fazer uma cópia desbloqueada.

### Usando sua assinatura de caneta de verdade

Tem gente que prefere usar a assinatura que faz no papel em vez de uma desenhada com o mouse. Dá para transformar uma foto dela numa imagem limpa:

1. Assine numa folha branca lisa com uma caneta escura e fotografe com luz uniforme, de perto, sem a sombra do celular.
2. Passe a foto pelo [Remover fundo de imagem](/remove-background). Você recebe um PNG sem o papel (salvo com o sufixo `-nobg`). Dê zoom e confira os traços finos e as pontas das letras antes de confiar no resultado. A remoção de fundo é ajustada para fotos, e linhas finas de caneta são o caso mais difícil.
3. Ajuste as bordas com o [Cortar imagem](/crop-image).

O Assinar PDF daqui **ainda não aceita enviar uma imagem de assinatura**, só uma desenhada. Mesmo assim, o PNG transparente funciona em qualquer lugar onde dá para inserir uma imagem: Word, Google Docs, assinaturas de e-mail ou apps de PDF que aceitam uma imagem de assinatura. No Mac, o Pré-Visualização também consegue capturar uma assinatura de caneta direto: abra a barra de marcação, clique em **Assinar**, escolha **Câmera** e mostre o papel assinado para a câmera.

### Ferramentas relacionadas

- Numere as páginas de um contrato antes de assinar: [Adicionar números de página ao PDF](/add-page-numbers)
- Tire as páginas que não devem ir junto: [Excluir páginas de PDF](/delete-pdf-pages)
- Junte as páginas assinadas com os anexos: [Juntar PDF](/merge-pdf)
