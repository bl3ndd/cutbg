---
title: Remover o fundo de uma imagem — guia prático
updated: 2026-11-25
---

### O que a ferramenta faz de verdade

O removedor de fundo roda um modelo de segmentação (IS-Net) dentro do seu navegador. Ele analisa cada pixel, estima a chance de aquele pixel fazer parte do assunto principal — uma pessoa, um produto, um bicho de estimação, um logo — e deixa todo o resto transparente. Os pixels da borda ficam semitransparentes, e é por isso que cabelo e contornos suaves não parecem recortados com tesoura.

Nada é enviado para servidor nenhum. A única coisa baixada é o próprio motor: cerca de 56 MB (o modelo e o ambiente de execução), uma única vez. No celular, isso só acontece quando você toca na caixa de envio, arrasta um arquivo para ela ou testa um exemplo. No computador, o download também pode começar quando você passa o ponteiro sobre a caixa de envio ou depois de alguns segundos na página, para o primeiro resultado sair mais rápido; isso não acontece se o navegador estiver no modo de economia de dados ou a conexão for lenta. Nas próximas vezes, no mesmo navegador, ele costuma iniciar bem mais rápido.

### Passo a passo

1. Toque em **Escolher uma imagem** ou arraste um arquivo. JPG, PNG e WebP vão direto para o modelo; HEIC do iPhone, AVIF e outros formatos que o navegador consegue ler são convertidos para PNG antes, automaticamente.
2. Espere o recorte. Num notebook leva alguns segundos; num celular mais antigo, bem mais. A barra continua se mexendo enquanto o modelo trabalha.
3. Escolha o fundo: **transparente**, **branco**, **preto** ou qualquer cor do seletor.
4. Baixe. O arquivo é sempre um PNG chamado `suafoto-nobg.png`.

É uma imagem por vez: o modelo é pesado, e processar uma de cada vez evita que a aba fique sem memória no celular.

### Quais fotos dão o resultado mais limpo

O modelo vai bem com um único assunto claro, que se destaca do que está em volta. As bordas saem melhores quando:

- o assunto está em foco e o fundo é mais suave ou simples;
- há contraste de cor ou de luz entre assunto e fundo (casaco escuro em parede escura é difícil);
- o assunto não está cortado de um jeito estranho na borda da foto.

Espere resultados mais fracos com vidro, fumaça, pelo fino sobre fundo poluído, objetos finos como raios de bicicleta e fotos de grupo em que não fica claro quem é "o assunto". Sombras no chão costumam sumir, então foto de produto pode parecer flutuando — acrescente uma sombra suave depois, se precisar.

### Transparente, branco ou colorido?

| Para que você precisa | Escolha | Por quê |
|---|---|---|
| Logos, figurinhas, layouts | Transparente | Encaixa em qualquer fundo |
| Anúncios em marketplace, fotos estilo documento | Branco | Muitas lojas e formulários pedem fundo liso e claro |
| Cor da marca, capa de perfil | Cor personalizada | Combina exatamente com o design |

Se algum app mostrar seu PNG transparente com fundo **preto**, o arquivo está certo: alguns mensageiros e galerias de celular exibem a transparência como preto. Escolha Branco se a imagem for vista nesses apps.

### Imagens grandes e tamanho do arquivo

Fotos muito grandes são reduzidas antes do processamento — tudo acima de 4096 px no lado maior ou de uns 16 megapixels. Uma foto de 48 MP do celular volta, portanto, menor que o original, o que ainda sobra para web, redes sociais e impressão em tamanhos comuns.

PNG transparente é maior que JPG. Se você escolheu um fundo sólido e precisa de um arquivo leve para um formulário, converta com [PNG para JPG](/convert-image) e depois reduza para um alvo como [200 KB](/compress-image). Mantenha logos transparentes em PNG: JPG não guarda transparência e preencheria o fundo.

### O que fazer com o recorte depois

- Tire o espaço vazio em volta com [Cortar imagem](/crop-image).
- Para um avatar redondo, passe o resultado no [Cortar foto em círculo](/circle-crop).
- Defina um tamanho exato com [Redimensionar imagem](/resize-image) ou um preset como [Foto de perfil](/resize-image).
- Antes de postar uma foto sua ou da sua casa, veja o que o arquivo original esconde no [visualizador EXIF](/exif-viewer). O PNG baixado aqui é uma imagem recém-codificada: dados da câmera e GPS do original não vêm junto.

### Se der problema

- **"Não foi possível carregar o motor."** O download de 56 MB foi interrompido — geralmente conexão móvel fraca ou bloqueador de conteúdo. Toque em *Tentar novamente* numa conexão estável.
- **A aba recarrega ou trava no celular.** Feche outras abas ou reduza a foto antes com [Redimensionar imagem](/resize-image); o modelo usa bastante memória.
- **Parte do assunto sumiu.** O modelo escolheu errado o que manter. Corte a foto mais justa em volta do que você quer preservar e tente de novo.
