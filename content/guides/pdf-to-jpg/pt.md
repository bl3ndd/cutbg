---
title: PDF para JPG, com a resolução por trás de cada qualidade
updated: 2026-11-13
---

### O que você recebe

Cada página do PDF é renderizada como imagem, em JPG ou PNG. Uma página é baixada como uma imagem só. Duas ou mais vêm num `pages.zip`, com arquivos nomeados a partir do seu PDF: `report-page-1.jpg`, `report-page-2.jpg` e assim por diante. O painel de resultado mostra uma prévia das seis primeiras páginas, para você conferir antes de baixar.

Isto transforma **páginas inteiras** em imagens, com texto, figuras e tudo. Não extrai as fotos embutidas no PDF na resolução original.

### O que significam "Padrão", "Alta" e "Máxima"

As páginas de PDF são medidas em pontos, 72 por polegada. A configuração de qualidade multiplica esse valor, então cada nível equivale a um DPI fixo:

| Configuração | DPI | Página Carta (EUA) | Página A4 |
|---|---|---|---|
| Padrão | 72 | 612 × 792 px | 595 × 841 px |
| **Alta** (padrão) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Máxima | 216 | 1836 × 2376 px | 1785 × 2525 px |

Qual escolher:

- **Padrão (72 DPI):** miniaturas, uma prévia num chat ou num slide, ou uma olhada rápida numa página pelo celular. Textos pequenos ficam borrados.
- **Alta (144 DPI):** a escolha do dia a dia. O texto corrido fica bem legível em tela cheia, e serve para formulários de envio que pedem "uma foto do documento" e para colar uma página numa apresentação.
- **Máxima (216 DPI):** dar zoom em letras miúdas, tabelas e desenhos, recortar só uma parte da página ou imprimir em casa num tamanho razoável.

Não há opção de 300 DPI. Para impressão profissional, mande o próprio PDF. Ele imprime mais nítido do que qualquer imagem feita a partir dele.

Mudar o formato ou a qualidade renderiza o documento inteiro de novo na hora.

### JPG ou PNG?

Os JPGs são salvos com qualidade 92, um nível alto em que os artefatos de compressão são difíceis de notar. O PNG é sem perdas. Nenhum dos dois mantém transparência: os dois ficam com o fundo branco de página que um leitor de PDF mostra.

Medimos os dois formatos em dois tipos de página, no Chromium, com o mesmo código de renderização desta página. Uma era uma página densa de texto digitado, a outra uma digitalização de escritório a 300 DPI, ambas em Carta (EUA):

| Configuração | Página de texto: JPG | Página de texto: PNG | Página digitalizada: JPG | Página digitalizada: PNG |
|---|---|---|---|---|
| Padrão | 196 KB | 209 KB | 163 KB | 835 KB |
| Alta | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Máxima | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

A conclusão:

- Para **digitalizações e páginas com fotos**, o JPG é de 4 a 6 vezes menor sem perda visível. Use JPG.
- Para **texto, gráficos e prints de slides**, os tamanhos ficam próximos, e o PNG mantém as bordas das letras perfeitamente nítidas. Escolha PNG se você for editar ou dar zoom na imagem. O [PDF para PNG](/pdf-to-png) é o mesmo conversor, com saída em PNG.
- A maioria dos formulários que pedem "só JPG" aceita um JPG em Alta. Se o seu limita o tamanho do arquivo, compare com a tabela acima. Um JPG em Alta de uma página de documento normal costuma ficar bem abaixo de 1 MB.

### Convertendo só algumas páginas

A ferramenta sempre converte todas as páginas. Para uma página de um documento longo, recorte-a antes com o [Dividir PDF](/split-pdf) (use *Extrair páginas* e digite o número da página) e depois converta esse arquivo pequeno. Também é mais rápido, já que um documento de 200 páginas em Máxima pode demorar um pouco no navegador, principalmente no celular.

### Para um resultado limpo

- **Texto borrado na imagem?** Mude para Máxima, ou veja se o PDF já não era uma digitalização em baixa resolução. A renderização não consegue criar detalhes que não existem.
- **Imagem de lado?** A página tem a mesma rotação que aparece no seu leitor de PDF. Corrija o PDF antes com o [Girar PDF](/rotate-pdf) ou gire a imagem depois com o [Girar e espelhar imagem](/rotate-image).
- **"Não foi possível renderizar a página N."** Os navegadores limitam o tamanho de imagem (cerca de 16,7 megapixels no iPhone). Páginas enormes, como pôsteres, mapas e desenhos de CAD, são reduzidas automaticamente para caber. Se alguma ainda falhar, o dispositivo ficou sem memória. Tente uma configuração menor ou um computador.
- **PDF protegido por senha?** Ele não pode ser aberto aqui. Abra-o com a senha no seu leitor, salve uma cópia desbloqueada com Imprimir → Salvar como PDF e converta essa cópia.
- **Fontes faltando ou caracteres estranhos?** O renderizador vem com fontes padrão e mapas de caracteres asiáticos, então documentos em chinês, japonês ou coreano são renderizados corretamente mesmo quando as fontes não estão embutidas.

### No celular

No iPhone, os downloads vão para Arquivos → Downloads. Toque num ZIP ali para descompactá-lo e depois compartilhe as imagens com o app Fotos se quiser tê-las na sua biblioteca. No Android, tudo vai para Downloads.

### O caminho inverso

Alterou as imagens e precisa de um PDF de novo? O [JPG para PDF](/jpg-to-pdf) junta tudo de volta, uma imagem por página. Para deixar menor um PDF cheio de digitalizações sem convertê-lo, use o [Comprimir PDF](/compress-pdf).
