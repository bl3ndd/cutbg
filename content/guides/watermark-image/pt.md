---
title: "Como colocar marca d'água em fotos: guia prático"
updated: 2026-10-07
---

### O que uma marca d'água faz e o que não faz

Marca d'água é um texto gravado nos pixels. Ela mostra quem fez a foto, desestimula o uso casual por terceiros e marca a finalidade da imagem: "AMOSTRA", "RASCUNHO" ou, na cópia de um documento, "Cópia apenas para cadastro de aluguel, 10/2026".

Ela não impede cópias. Uma marca no canto é cortada em segundos, e uma marca fraca sobre fundo liso pode ser retocada, cada vez mais com ferramentas automáticas. Encare a marca d'água como um desestímulo e uma etiqueta, não como proteção. Quanto mais difícil de remover, mais ela cobre a foto — esse é o equilíbrio que você escolhe.

### Texto no canto ou padrão repetido

- **Uma marca só** fica em uma de nove posições: cantos, meio das bordas ou centro. Canto inferior direito é o lugar clássico da assinatura — discreto, mas também o mais fácil de cortar.
- **No centro** é mais difícil de tirar sem estragar a foto, mas fica em cima do assunto.
- **Repetir pela imagem** espalha o texto na diagonal pela foto inteira. É a escolha certa para provas de cliente, fotos de produto enviadas antes do pagamento e cópias de documentos: não sobra área limpa para cortar.

### Configurações que funcionam

- **Texto.** Curto: nome, @perfil, site ou "© 2026 Nome". Até 60 caracteres.
- **Tamanho** é uma porcentagem do lado menor da imagem (2–16%), então a mesma configuração fica proporcional numa foto de 1000 px e numa de 6000 px. Uns 4–6% servem para uma assinatura no canto; 8–12% para uma marca central. No modo repetido, um tamanho menor gera um padrão mais denso.
- **Opacidade** de 10 a 100%. Entre 30 e 50% fica visível sem estragar a foto; num padrão repetido, 15–25% mantém a imagem apreciável; para provas e documentos, aumente.
- **Cor.** Branco funciona na maioria das fotos; texto escuro é melhor em cenas muito claras, como neve ou produto em fundo branco. O texto tem uma sombra suave que mantém o branco legível sobre áreas claras.

### Marca d'água em lote

Solte várias fotos de uma vez. A prévia mostra a primeira; as mesmas configurações valem para todas, e você baixa um único ZIP com arquivos chamados `…-watermarked`. Como o tamanho é relativo e a posição é ancorada nas bordas, uma mistura de fotos verticais e horizontais sai consistente.

Confira a prévia pensando na sua foto mais clara e na mais escura: uma marca branca nítida numa foto noturna pode sumir numa foto de praia. Se o lote for muito variado, divida em duas rodadas com cores diferentes.

### Formato e qualidade

O resultado mantém o formato de cada arquivo: JPG continua JPG (salvo com 92% de qualidade), PNG continua PNG com transparência, WebP continua WebP quando o navegador consegue gerá-lo. Seus arquivos originais não são alterados, então guarde-os — na nova cópia a marca é permanente.

Limites atuais: a marca é só texto, numa fonte do sistema em negrito; logotipos em imagem não são suportados. Fotos acima de cerca de 16,7 megapixels são reduzidas primeiro a esse tamanho, o limite de canvas do Safari no iPhone.

### Uma boa ordem de passos

1. [Redimensione](/resize-image) primeiro para o tamanho final. Reduzir a imagem depois de marcar deixa letras finas borradas.
2. Esconda o que for privado — rostos, placas, endereços — com [Pixelar imagem](/pixelate-image).
3. Coloque a marca d'água aqui.
4. Se houver limite de envio, [comprima](/compress-image) no fim.

Ao aplicar a marca, a imagem também é salva de novo sem os dados EXIF, incluindo a localização GPS. Para conferir um arquivo antes de publicar, use o [visualizador EXIF](/exif-viewer). Tudo roda no navegador; as fotos nunca são enviadas.
