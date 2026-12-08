---
title: "QR Codes que nunca expiram: tipos, tamanho de impressão e o que vai dentro"
updated: 2026-11-30
---

### O que o gerador faz

Escolha um tipo, preencha os campos e a prévia é redesenhada enquanto você digita. São seis tipos:

- **Link** — um endereço da web. Se você digitar `example.com` sem `https://`, ele é adicionado automaticamente; sem isso, muitas câmeras de celular mostram o código como texto simples em vez de oferecer abrir o link.
- **Texto** — qualquer outra coisa, codificada exatamente como foi digitada: um recado, um número de série, uma mensagem curta.
- **Wi-Fi** — nome da rede, senha e tipo de segurança. O celular oferece entrar na rede sem ninguém digitar a senha.
- **Contato** — um cartão de contato (vCard 3.0): nome, telefone, e-mail, empresa, cargo, site, endereço. O celular oferece salvar como novo contato.
- **E-mail** — abre um novo e-mail com o endereço e, se quiser, o assunto e o texto já preenchidos.
- **SMS** — abre uma mensagem de texto para um número, opcionalmente com a mensagem já escrita.

Você pode baixar um **PNG** (1024 × 1024 px) ou um **SVG**, que fica nítido em qualquer tamanho. Dá para mudar a cor do código e do fundo, a margem e a correção de erros, e colocar um logo no meio.

O que ele não faz, para você não ficar procurando:

- **Sem códigos dinâmicos.** Não dá para mudar para onde o código leva depois de impresso (o porquê está mais abaixo).
- **Sem estatísticas de leitura.** Ninguém conta as leituras — nem a gente, nem um link de rastreamento.
- **Sem geração em lote** de centenas de códigos a partir de uma planilha. Um código por vez.

### Estático x dinâmico: por que estes nunca expiram

Existem dois tipos de QR Code. Um código **estático** guarda o próprio conteúdo: o link, a senha do Wi-Fi ou o cartão de contato ficam gravados no padrão preto e branco. Um código **dinâmico** guarda um link curto para um serviço, e o serviço redireciona para o seu endereço real. É esse redirecionamento que permite editar o destino depois e contar as leituras — e é também por isso que o código para de funcionar se o serviço fechar ou se um teste grátis acabar e o redirecionamento for desligado.

Todos os códigos daqui são estáticos. Não há nada entre o código e o conteúdo, então ele funciona enquanto o conteúdo funcionar: um link funciona enquanto a página estiver no ar, um código de Wi-Fi funciona até você trocar a senha. O outro lado é que um erro de digitação é permanente. Leia a prévia com o celular antes de imprimir um lote.

### O que vai dentro de cada tipo

Os formatos são os padrões que as câmeras de celular entendem, então você pode conferir o que um código guarda:

| Tipo | Codificado como |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Contato | `BEGIN:VCARD` … `END:VCARD`, versão 3.0 |
| E-mail | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Alguns detalhes que fazem os códigos serem lidos corretamente:

- Nos códigos de Wi-Fi, os caracteres `\ ; , : "` dentro do nome da rede ou da senha são escapados com uma barra invertida. Sem isso, uma senha como `cafe;2024` seria cortada no ponto e vírgula, e o celular tentaria a senha errada.
- **Rede oculta** adiciona `H:true` para o celular procurar uma rede que não transmite o nome.
- Uma rede aberta (segurança "Nenhuma") fica sem senha nenhuma.
- Campos de contato vazios ficam de fora, o que deixa o código menor. Espaços, hífens e parênteses são removidos dos números de telefone.

### Qual tamanho o código chega a ter

Quanto mais você codifica, mais quadradinhos (módulos) o código precisa. Medido neste gerador:

| Conteúdo | Tamanho | L | M | Q | H |
|---|---|---|---|---|---|
| Link curto | 23 bytes | 25 | 25 | 29 | 29 |
| Link de página | 39 bytes | 29 | 29 | 33 | 37 |
| Link com parâmetros de rastreamento | 108 bytes | 41 | 45 | 49 | 57 |
| Rede Wi-Fi | 44 bytes | 29 | 33 | 33 | 37 |
| Contato com nome, empresa, telefone, e-mail e site | 157 bytes | 49 | 53 | 61 | 69 |

Os números são módulos por lado, sem a margem. O máximo que um único código comporta é 2.953 bytes em L e 1.273 em H. Acima disso, o gerador avisa que os dados são longos demais.

Letras fora do alfabeto latino ocupam mais espaço: um caractere tailandês ou japonês tem 3 bytes, então uma frase em tailandês gera um código mais denso que uma em inglês do mesmo tamanho.

### Impressão: tamanho, margem, contraste

**A regra prática do 10:1.** Um celular consegue ler a uma distância de cerca de dez vezes a largura do código. Um código lido a 30 cm (cartão de visita, cardápio) precisa de uns 3 cm; a 1 m (pôster), uns 10 cm; a 3 m (vitrine), uns 30 cm. Isso é o mínimo. Com pouca luz ou celulares antigos, faça maior.

**O tamanho do módulo importa mais que o tamanho do código.** Com 3 cm de largura, um código de link de 29 módulos tem módulos de cerca de 1 mm, o que é bem seguro. Um cartão de contato de 69 módulos no nível H fica com módulos de uns 0,43 mm, no limite para impressoras baratas. Se um código de contato sair denso, tire os campos que não precisa, diminua a correção de erros ou imprima maior.

**PNG ou SVG.** O PNG tem 1024 px de largura, o que basta para telas e para impressões de até uns 8,7 cm a 300 dpi. Para algo maior, ou quando a gráfica pedir arte vetorial, use o SVG.

**Deixe a margem.** O padrão pede uma borda livre de quatro módulos em volta do código, e esse é o valor padrão aqui. Os leitores usam essa borda para achar as bordas do código. Cortá-la, ou colocar texto ou moldura colados no código, é um motivo comum para um código impresso não ser lido. Coloque 0 só se você mesmo for deixar o espaço em branco no seu layout.

**Escuro sobre claro.** Os leitores comparam brilho, não matiz. O gerador avisa quando o código está mais claro que o fundo (um código invertido que muitos leitores não conseguem ler) ou quando o contraste fica abaixo de 3:1. Um código azul-marinho no branco está ótimo. Um código azul médio sobre cinza médio não, mesmo que pareça legível para você.

### Correção de erros e logos

A correção de erros são dados redundantes que permitem ao leitor reconstruir uma parte danificada ou coberta do código: cerca de **7% em L, 15% em M, 25% em Q e 30% em H**. Mais correção significa um código mais denso. M é o padrão porque aguenta o desgaste normal sem deixar o código carregado.

Quando você adiciona um logo, ele ocupa 20% da largura do código e fica sobre uma placa na cor do fundo. A correção de erros então muda para **H** e fica assim até você remover o logo. O logo é cortado em quadrado a partir do centro. Um logo com fundo próprio costuma ficar melhor se você [remover o fundo](/remove-background) antes ou fizer uma [versão redonda](/circle-crop).

Um logo gasta parte da margem de correção de erros, que passa a ter menos folga para sujeira, dobras e reflexos. Sempre teste a leitura do código impresso, não só o da tela.

### Privacidade

Tudo acontece no seu navegador. Senhas de Wi-Fi, números de telefone e links não são enviados para lugar nenhum: não há servidor gerando o código nem conta.

Para colocar vários códigos numa folha para imprimir, baixe todos como PNG e junte com [imagem para PDF](/image-to-pdf).
