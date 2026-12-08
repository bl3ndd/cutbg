---
title: "Pegar a cor de uma imagem: HEX, RGB e por que os valores mudam"
updated: 2026-11-13
---

### O que o seletor faz, exatamente

Solte uma foto, um print ou um logo e clique nele. A ferramenta lê **um pixel** — o que está embaixo do seu clique — e mostra em HEX (`#1e88e5`) e RGB (`rgb(30, 136, 229)`). **Copiar** coloca o código HEX na sua área de transferência. Logo depois de carregar, o pixel central já é escolhido, para você ver um valor na hora.

Cada cor nova vai para uma fileira de até oito amostras recentes. Clicar numa amostra traz de volta o HEX e o RGB dela, então você pode pegar a cor de um botão, da borda dele e do fundo da página e depois voltar para a que precisar.

O que ele não faz, para você não ficar procurando:

- **Não tira média.** É sempre um único pixel, e não uma média de 3×3 ou 5×5.
- **Não mostra HSL, CMYK nem Pantone** — só HEX e RGB.
- **Não pega cores fora da imagem.** Ele só enxerga o arquivo que você soltou, e não o resto da sua tela.

Há alternativas para cada um desses casos mais abaixo. Mais um detalhe: imagens acima de uns 16,7 megapixels (uma foto de celular de 48 MP, por exemplo) são reduzidas ao carregar, e um aviso informa isso. Nelas, cada pixel em que você clica já é uma mistura de alguns pixels originais.

### Um pixel vs. uma amostra com média

Um único pixel é exatamente o certo para gráficos chapados: logos, prints de interface, ilustrações. Em fotos ele pode enganar, porque os pixels vizinhos variam por causa do ruído do sensor, da textura e da compressão JPEG. Dois cliques a poucos pixels de distância numa parede lisa muitas vezes dão códigos HEX que diferem em várias unidades em todos os canais.

Se você quer a cor típica de uma área, e não de um pixel:

1. Clique em três ou quatro pontos da área e compare as amostras; escolha a que estiver no meio da variação.
2. Ou reduza a imagem antes com o [Redimensionar imagem](/resize-image) — reduzir mistura os pixels vizinhos, então cada pixel de uma cópia pequena é, na prática, a média de um bloco do original. Depois pegue a cor da cópia pequena.

Evite as bordas. Textos e formas têm antialiasing: os pixels ao longo de uma borda são uma mistura do primeiro plano com o fundo, então clicar no contorno de uma letra dá um tom intermediário que não existe em lugar nenhum do design.

### HEX, RGB e HSL

Os três descrevem a mesma cor sRGB; só são escritos de forma diferente.

| Formato | Exemplo | Onde é usado |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, manuais de marca, configurações de tema |
| RGB | `rgb(30, 136, 229)` | CSS, janelas de cor do Office, controles deslizantes de ferramentas de design |
| HSL | `hsl(208, 79%, 51%)` | CSS; prático para criar variações mais claras ou mais escuras |

O seletor mostra HEX e RGB. Para ter HSL, cole o HEX no campo de cor do Figma, do Photoshop ou das DevTools do seu navegador e troque o formato por lá. O HSL vale o passo extra quando você precisa de tons de uma cor da marca: mantenha o matiz e a saturação e mude só a luminosidade.

### Por que a cor capturada pode ser diferente do que você vê

**Perfis de cor.** A imagem é desenhada num canvas no espaço de cor sRGB, o padrão do navegador e o espaço em que vivem os códigos HEX do CSS. Se o arquivo traz outro perfil, o navegador converte cada pixel para sRGB antes de a ferramenta lê-lo. As fotos do iPhone vêm marcadas como **Display P3**, e os prints do Mac levam o perfil da tela em que foram tirados (Display P3 nos MacBooks recentes, ou o perfil do seu monitor externo).

Testamos isso no Chrome: um PNG preenchido com o valor `200, 60, 60` e marcado como Display P3 é lido como `#d92a34` (`217, 42, 52`), e não `#c83c3c`. Os mesmos valores num arquivo sem perfil são lidos como `#c83c3c`. Isso está correto: `#d92a34` é o código sRGB de como aquela cor P3 realmente aparece. Mas quer dizer que o HEX não vai bater com os números brutos dentro do arquivo nem com o que um app que entende P3, como o Photoshop, mostra quando está trabalhando em P3.

**Cores fora do sRGB são cortadas.** O Display P3 comporta vermelhos e verdes mais saturados do que o sRGB consegue descrever. No mesmo teste, o vermelho puro P3 e o vermelho puro sRGB saíram os dois como `#ff0000`, embora o P3 pareça visivelmente mais intenso numa tela P3. Se uma cor viva numa foto parece mais forte que a amostra dela, o motivo é esse — nenhum código HEX sRGB consegue reproduzi-la.

**Pixels transparentes.** Um pixel totalmente transparente é lido como `#000000`. Um pixel semitransparente dá a própria cor, sem o fundo sobre o qual ficaria — um azul 50% transparente é lido como aquele azul, e não como a mistura mais clara que você vê numa página branca. Pegue a cor da parte visível e sólida de um logo.

### Copiando cores de um site, app ou jogo

Tire um print (Windows: **Win + Shift + S**; Mac: **Cmd + Shift + 4**; iPhone: botão lateral + aumentar volume; a maioria dos Android: liga/desliga + diminuir volume) e solte aqui.

- O Night Shift, a Luz noturna e o True Tone tingem o que você *vê*, então uma amostra pode parecer diferente do original na tela. Compare as cores com esses recursos desligados.
- O modo escuro de um site é um conjunto de cores totalmente diferente — tire o print do tema que você realmente quer.
- Em jogos, pegue a cor de um elemento de interface chapado (uma barra de vida, um painel de menu), e não da cena 3D: iluminação, neblina e pós-processamento mudam a cor de um quadro para outro.
- Num site, o valor verdadeiro está no CSS. Clique com o botão direito no elemento → **Inspecionar** e leia o `color` ou o `background-color` ali — é exato, enquanto o print é só uma renderização dele.

### Pegando cores fora da imagem

O Chrome e o Edge para desktop (versão 95+) suportam a **EyeDropper API**, que deixa uma página web pegar qualquer pixel da sua tela. O Firefox, o Safari e os navegadores de celular não suportam, e esta ferramenta não a usa. Em vez disso, você pode usar:

- **DevTools do Chrome/Edge:** abra qualquer amostra de cor no painel Styles e use o ícone de conta-gotas.
- **Windows:** o **Seletor de Cores** do PowerToys, atalho padrão **Win + Shift + C**. Ele copia o HEX por padrão e guarda um histórico de 20 cores.
- **Mac:** o **Medidor de Cor Digital** (Aplicativos → Utilitários). Ajuste o menu pop-up para sRGB para que os valores batam com o CSS e copie com **Shift + Cmd + C**.

### Conferindo o contraste para acessibilidade

Se você está escolhendo uma cor de texto e o fundo dela, confira o par em relação às WCAG antes de usar:

| Nível | Texto normal | Texto grande (18 pt+, ou 14 pt+ em negrito) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Ícones, bordas de campos e outras partes da interface precisam de 3:1 em relação ao que está ao lado. Os limites não são arredondados, então 4,49:1 não passa no AA. Pegue as duas cores aqui, cole os dois códigos HEX num verificador de contraste e, se a proporção ficar curta, escureça o texto baixando a luminosidade HSL alguns pontos. Pegue as cores de texto do meio do traço da letra, e não da borda, senão o antialiasing vai fazer o contraste parecer menor do que é.

### Ferramentas relacionadas

- Recorte o objeto e depois pegue a cor dele sem o fundo: [Remover fundo de imagem](/remove-background).
- Isole um detalhe pequeno para ficar mais fácil de clicar: [Cortar imagem](/crop-image).
- Use uma cor capturada como fundo do ícone Apple touch no [Gerador de favicon](/favicon-generator).
