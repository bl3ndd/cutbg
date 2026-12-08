---
title: 'Como Cortar uma Foto em Círculo (Gratuito, Sem Upload)'
description: >-
  Precisa de uma foto de perfil redonda ou logo? Veja como cortar uma foto em
  círculo no seu navegador, gratuitamente, sem upload e sem cadastro.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Fotos de perfil redondas estão em toda parte — Slack, Zoom, Teams, contas Google, WhatsApp, avatares de autor WordPress, a maioria das páginas de equipe do site. Então quando alguém pergunta como cortar uma foto em círculo, a resposta honesta geralmente os surpreende: **você quase nunca precisa de um arquivo circular.** Você precisa de um quadrado perfeito com o assunto centralizado, e o app desenha o círculo para você.

Aqui está como acertar esse quadrado, e o que fazer no raro caso de você genuinamente precisar de uma imagem redonda com cantos transparentes.

## Por que um corte quadrado é a resposta 90% das vezes

Apps que exibem avatares circulares não armazenam imagens redondas. Eles armazenam seu upload quadrado (ou retangular) e aplicam uma máscara circular CSS por cima. Um círculo inscrito em um quadrado toca o meio de cada borda, então a área visível é o quadrado menos os quatro cantos — cerca de 21% da foto fica oculta.

Essa é a parte que as pessoas erram. Se você fazer upload de uma foto onde sua cabeça preenche a moldura de borda a borda, a máscara circular vai cortar o topo do seu cabelo e as duas orelhas. Corte para o círculo, não para o quadrado.

## Passo a passo: um corte quadrado centralizado

1. Abra a [ferramenta de corte](/crop-image) no seu navegador. Nada é enviado — a imagem é processada no seu próprio dispositivo, então uma foto do seu rosto nunca sai do seu laptop.
2. Arraste uma seleção **quadrada 1:1**. Bloqueie a proporção de aspecto se a ferramenta oferecer, para você não acabar 4 pixels fora e ter um avatar espremido.
3. Posicione a seleção para que o conteúdo importante fique no terço do meio. Para um retrato: olhos aproximadamente um terço do caminho para baixo, e um espaço visível de fundo acima da cabeça e dos dois lados.
4. Exporte, e então verifique o resultado imaginando um círculo desenhado dentro dele. Qualquer coisa tocando um canto vai desaparecer.
5. Se o arquivo for maior do que você precisa, passe por [redimensionar](/resize-image) — 400×400 ou 512×512 é bastante para quase qualquer espaço de avatar — e então [comprimir](/compress-image) se houver limite de tamanho de upload.

Um teste rápido de sanidade: coloque o polegar sobre cada canto da imagem exportada. Se nada importante está sob o polegar, o corte circular ficará bom.

### Logos e fotos de produtos

Logos são o caso mais complicado, porque uma marca de palavra é larga e um círculo não é. Não reduza o logo inteiro até ele caber no círculo — vai ficar minúsculo. Em vez disso, corte a parte do ícone ou monograma, centralizado, com espaço de respiração. Se o logo fica em um fundo que você não quer, [remova o fundo](/remove-background) primeiro e salve como PNG para que a área transparente se misture com qualquer cor que a plataforma use.

## Quando você realmente precisa de uma imagem redonda

Há alguns casos em que um quadrado não funciona: colocar um retrato redondo em um slide colorido, um folheto impresso, ou uma assinatura de email onde nenhuma máscara CSS existe. Opções, mais fáceis primeiro:

- **PowerPoint / Google Slides / Canva:** insira sua imagem quadrada, e então use o corte de forma ("Cortar para forma → Oval"). Como sua imagem já é quadrada, o oval se torna um círculo perfeito.
- **Páginas da web:** mantenha o arquivo quadrado e adicione `border-radius: 50%` em CSS. Uma linha, sem edição de imagem, e o arquivo fica menor.
- **Word ou assinatura de email:** insira a imagem, depois Picture Format → Crop to Shape → Oval.

Em cada um desses, começar a partir de um corte quadrado centralizado adequado é o que faz o resultado parecer intencional em vez de acidentalmente decapitado.

## Salve como PNG se houver transparência

Se sua imagem redonda tiver cantos transparentes, deve ser um PNG — JPG não tem canal alfa e preencherá os cantos com branco. Se você precisar trocar de formato, o [conversor de imagem](/convert-image) lida com PNG, JPG e WebP no navegador.

Uma última observação sobre privacidade: fotos de perfil são pessoais, e a maioria dos sites "corte de círculo gratuito" faz upload do seu arquivo para um servidor para processá-lo. Toda ferramenta cutbg funciona inteiramente no seu navegador — sem upload, sem conta, sem cópia do seu rosto sentada no bucket de armazenamento de alguém. Feche a aba e desapareceu.
