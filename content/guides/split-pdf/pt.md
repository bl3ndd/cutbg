---
title: Dividir PDF em páginas ou intervalos, grátis
updated: 2026-10-07
---

### Duas formas de dividir

Ao soltar um PDF na caixa acima, a ferramenta mostra quantas páginas ele tem e oferece dois modos:

- **Cada página separada** — cada página vira um PDF de uma página só. Você recebe todas em um ZIP, com o nome do original: `relatorio-page-1.pdf`, `relatorio-page-2.pdf` e assim por diante.
- **Extrair páginas** — você digita quais páginas quer, e elas são copiadas para **um único PDF novo**.

Tudo acontece no navegador. O arquivo é lido no seu aparelho e nunca enviado a um servidor, o que importa quando o PDF é um contrato, um extrato bancário ou um exame médico.

### Como escrever um intervalo de páginas

O campo aceita números de página e intervalos separados por vírgula. Espaços não importam.

| Você digita | Você recebe |
|---|---|
| `3` | Só a página 3 |
| `1-5` | Páginas 1 a 5 |
| `1-3,7` | Páginas 1, 2, 3 e 7 |
| `2,4,6,8` | Só essas quatro páginas |
| `10-12, 15-20` | Dois blocos juntos em um arquivo |

Algumas regras que evitam uma segunda tentativa:

- As páginas contam a partir de **1**, como no campo de página do seu leitor de PDF — não pelo número impresso no rodapé, que pode começar depois (capa, sumário).
- As páginas sempre saem **na ordem original**. Digitar `5,1` dá a página 1 e depois a 5. Repetir uma página não a duplica.
- Um número maior que a última página gera um erro claro mostrando o intervalo válido, em vez de um arquivo quebrado.

### Qual modo para cada tarefa

- **Enviar só a parte necessária.** Extraia `4-6` de um contrato de 40 páginas e anexe um arquivo pequeno em vez do documento inteiro.
- **Formulários que pedem um documento por arquivo.** Inscrições costumam pedir RG, comprovante de residência e holerite em uploads separados. Se tudo foi escaneado num PDF só, use *Cada página separada* e escolha os arquivos do ZIP.
- **Imprimir parte de um documento.** Extrair um intervalo gera um arquivo que você manda para a gráfica ou para um colega sem explicar "imprime só da 12 à 18".
- **Ficar abaixo do limite do e-mail.** Divida em dois intervalos (`1-50` e `51-100`) e envie separadamente. Se as páginas forem digitalizações pesadas, [Comprimir PDF](/compress-pdf) pode bastar.

### O que é mantido nos arquivos divididos

As páginas são copiadas como estão: o texto continua selecionável, as imagens mantêm a resolução, e tamanho e orientação da página não mudam. Links para outras páginas, marcadores e campos de formulário que dependem do resto do documento podem se perder, porque as páginas a que apontam não estão mais no arquivo.

### PDF protegido por senha

Se o PDF estiver criptografado, a ferramenta avisa na hora em vez de gerar páginas em branco. Abra-o no seu leitor com a senha, use **Imprimir → Salvar como PDF** (ou "Microsoft Print to PDF" no Windows) para criar uma cópia sem proteção e divida essa cópia.

### No celular

Funciona em navegadores de celular. No iPhone, o ZIP das páginas vai para o app Arquivos (Downloads) — toque nele para descompactar. No Android, vai para Downloads, e a maioria dos gerenciadores de arquivos abre ZIP direto. Para uma ou duas páginas, *Extrair páginas* é mais prático no celular, porque você recebe um único PDF em vez de um ZIP.

### Outras ferramentas de PDF

- Juntar páginas de novo ou combinar arquivos diferentes: [Juntar PDF](/merge-pdf).
- Remover algumas páginas e manter o resto num arquivo: [Excluir páginas do PDF](/delete-pdf-pages).
- Endireitar digitalizações de lado antes de dividir: [Girar PDF](/rotate-pdf).
- Precisa das páginas como imagem? [PDF para JPG](/pdf-to-jpg).
