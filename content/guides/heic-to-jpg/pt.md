---
title: HEIC para JPG — o que você precisa saber
updated: 2026-10-07
---

### O que é HEIC e por que suas fotos estão nesse formato

Desde o iOS 11, o iPhone salva as fotos em **HEIC** (High Efficiency Image Container) por padrão. O arquivo ocupa mais ou menos metade do espaço de um JPG com a mesma imagem e ainda guarda coisas que o JPG não suporta: cor de 10 bits, mapa de profundidade do modo Retrato, os quadros das Live Photos e, nos iPhones mais novos, dados de HDR.

O problema é a compatibilidade. O Windows precisa de um codec extra para abrir HEIC, muitos sites e formulários recusam o formato, Androids antigos não conseguem exibir e quase todo cadastro que pede "uma foto de até 200 KB" espera um JPG. É aí que você precisa converter.

### Como a conversão funciona aqui

1. Arraste um ou vários arquivos `.heic` ou `.heif` para a caixa acima — pode ser um lote inteiro.
2. Escolha JPG (menor, abre em qualquer lugar) ou PNG (sem perdas, maior).
3. Baixe cada arquivo ou todos de uma vez em um único ZIP.

A decodificação acontece **no seu navegador**, com uma versão WebAssembly da libheif, o mesmo decodificador de código aberto usado por aplicativos de desktop. Suas fotos não são enviadas para nenhum servidor — o que importa mais no caso do HEIC: fotos de iPhone costumam trazer a localização GPS de onde foram tiradas.

### Quais fotos do iPhone convertem e quais não

| Foto | Converte? | Observação |
|---|---|---|
| Foto comum (iOS 11–17) | Sim | O caso mais frequente |
| Foto HDR do iOS 18 ou mais novo | Sim | Vira JPG de faixa dinâmica padrão |
| Modo Retrato | Sim | O mapa de profundidade é descartado; o desfoque fica |
| Live Photo | Sim | Você recebe a imagem estática; o vídeo curto não faz parte do HEIC |
| Fotos em sequência (burst) | Sim | Cada quadro é um arquivo separado |
| ProRAW (`.dng`) | Não | É outro formato, não HEIC |

### JPG ou PNG?

Escolha **JPG** para quase tudo: compartilhar, mandar por e-mail, enviar em formulários, imprimir. Uma foto de 12 MP do iPhone costuma ficar entre 2 e 4 MB em JPG de alta qualidade. Escolha **PNG** só se você ainda vai editar a imagem e não quer nenhum artefato de compressão — espere arquivos de três a cinco vezes maiores.

Se o resultado ainda estiver pesado demais para um formulário, passe pelo [Comprimir imagem](/compress-image) ou direto para um tamanho fixo como [100 KB](/compress-image-to-100kb).

### Problemas comuns

- **"A foto ficou girada depois de converter."** O HEIC guarda a orientação separadamente; este conversor aplica essa informação, então o JPG sai na posição certa. Se outra ferramenta mostrou a foto de lado, ela ignorou a orientação.
- **"As cores ficaram um pouco mais apagadas."** Fotos HDR do iOS 18 em diante precisam ser adaptadas para a faixa padrão do JPG. É esperado: a foto vai parecer igual ao que aparece numa tela sem HDR.
- **"Quero tirar a localização antes de compartilhar."** A conversão já recodifica a imagem sem os metadados originais. Para conferir o que sobrou, use o [visualizador EXIF](/exif-viewer), ou [remova os metadados](/remove-metadata) de qualquer foto.

### Como fazer o iPhone parar de salvar em HEIC

No iPhone: **Ajustes → Câmera → Formatos → Mais Compatível**. As fotos novas passam a ser salvas em JPG. As que você já tirou continuam em HEIC — para elas existe este conversor. Outra opção: **Ajustes → Fotos → Transferir para Mac ou PC → Automático** faz o iPhone converter para JPG quando você copia as fotos pelo cabo.
