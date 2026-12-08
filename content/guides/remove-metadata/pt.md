---
title: Metadados de fotos — o que fica escondido e como remover
updated: 2026-11-13
---

### O que uma foto de celular de verdade carrega

Este é um JPG real de uma rua, tirado com um iPhone 13 Pro e lido com o ExifTool:

- **14 tags de GPS**: latitude e longitude, mais altitude (27,8 m), a direção da bússola para onde a câmera apontava e a estimativa de precisão do próprio celular (8,4 m). É o bastante para encontrar o prédio e o lado da rua.
- **Câmera e horário**: modelo, lente ("back triple camera 5.7mm f/1.5"), versão do iOS e o horário da captura com o fuso horário.
- **25 tags de maker notes da Apple**: campos privados que só a Apple documenta.
- **Uma miniatura de 160 × 120**: uma cópia minúscula da imagem guardada dentro do bloco EXIF.
- **Um gain map HDR de 2016 × 1512**: uma segunda imagem que o iPhone usa para clarear as altas luzes em telas HDR.
- **Um perfil de cor Display P3.**

Outros arquivos também podem conter **IPTC/XMP** (autor, copyright, legendas, histórico de edição do Lightroom ou do Photoshop) e **chunks de texto PNG** (nome do software, comentários, às vezes prompts de geradores de IA).

### A armadilha da miniatura

A miniatura embutida é um JPG pequeno separado. Alguns editores recortam ou desfocam a imagem principal e deixam a miniatura antiga intacta. O rastreador de bugs do GIMP e o fórum do XnView têm relatos exatamente disso, e isso até aparece listado como uma classe de vulnerabilidade: um JPEG editado cuja miniatura ainda mostra o que foi cortado. Qualquer pessoa consegue extraí-la com um só comando:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Esta ferramenta não tenta corrigir nem refazer a miniatura. Ela descarta a miniatura, junto com todo o resto.

### Como o limpador funciona

1. Solte uma foto. A ferramenta lê todos os blocos de metadados e lista o que encontrou: coordenadas GPS, câmera, lente, data da foto, software, exposição, orientação e autor/copyright, cada item marcado como removido.
2. Ela redesenha os pixels num canvas em branco e salva um arquivo novo. Um canvas guarda só pixels, então EXIF, GPS, maker notes, a miniatura, XMP e IPTC não têm como ir junto.
3. O arquivo novo é analisado de novo. Se não sobrou nada, uma linha verde confirma que o download tem **0** tags de metadados legíveis. É uma verificação feita no arquivo de saída real.
4. Baixe o arquivo. Ele é salvo com o sufixo `-clean`.

A limpeza acontece no seu dispositivo. Para conferir, carregue a página, ative o modo avião e solte uma foto.

### O que muda além dos metadados

| Você envia | Você recebe | Observação |
|---|---|---|
| JPG | JPG | Salvo de novo com qualidade 95% |
| PNG | PNG | Sem perdas, transparência mantida |
| WebP | WebP | PNG ou JPG nos navegadores que não gravam WebP (Safari) |
| HEIC (iPhone) | JPG | As tags são lidas antes no HEIC original, e depois a imagem é decodificada no seu dispositivo |
| GIF | PNG | Só o primeiro quadro |

Alguns efeitos colaterais que você deve conhecer:

- **O arquivo pode ficar maior.** Aquele JPG de 3,76 MB do iPhone saiu com 4,05 MB. O iPhone salva com uma qualidade menor que 95%, e recodificar não faz o arquivo voltar a encolher. Se precisar dele menor, comprima a cópia limpa depois.
- **O HDR se perde.** O gain map é descartado, então a foto aparece como uma imagem padrão (SDR) em telas HDR.
- **As cores são convertidas para sRGB.** No Chrome, o arquivo de saída leva um perfil sRGB genérico, e não Display P3. A maioria das fotos fica igual. Vermelhos e verdes muito saturados podem ficar um pouco mais apagados.
- **A orientação é aplicada de vez.** A imagem é salva do jeito que é exibida, então não precisa de uma tag de orientação.
- **Imagens grandes são reduzidas.** Qualquer coisa acima de uns 16,7 megapixels é reduzida antes, porque os navegadores (principalmente o Safari no iPhone) não conseguem desenhar canvas maiores. A ferramenta avisa quando isso acontece.

### Dá para remover só o GPS?

Aqui, não. É tudo ou nada: todas as tags vão embora, inclusive copyright e dados da câmera. Se você quer manter o resto:

- **iPhone, ao compartilhar**: no Fotos, selecione as fotos, toque em Compartilhar, depois em **Opções**, e desative **Localização**. "Localização Não Incluída" aparece acima do botão Opções. A Apple observa que outros metadados, como data e dispositivo, ainda podem ir junto.
- **iPhone, de vez**: abra a foto, toque no botão **(i)** e depois em **Ajustar → Ajustar Localização → Sem Localização**.
- **Fotos no Mac**: selecione as fotos e escolha **Imagem → Localização → Ocultar Localização**.
- **Pré-Visualização no Mac**: **Ferramentas → Mostrar Inspetor**, depois a aba **(i)**, depois **GPS**, depois **Remover Informações de Localização**, e salve. Isso apaga só o GPS. A aba EXIF continua como está.
- **Windows**: clique com o botão direito no arquivo e escolha **Propriedades → Detalhes → Remover Propriedades e Informações Pessoais**. Dá para marcar campos individuais ou criar uma cópia com "todas as propriedades possíveis removidas". Funciona com JPG, mas nem todo formato aceita isso, então confira o resultado.
- **ExifTool** (qualquer sistema): `exiftool -gps:all= photo.jpg` remove só o bloco de GPS.

Passe o resultado pelo [Visualizador de EXIF](/exif-viewer) para confirmar que o GPS sumiu mesmo.

### Os apps removem isso por você?

Só em parte. Conferido em novembro de 2026, usando fontes com data:

| Canal | O que chega | Fonte |
|---|---|---|
| Menu de compartilhamento do iPhone (Mensagens, Mail, AirDrop) | A localização vai junto, a menos que você a desative em Opções | Guia de Segurança Pessoal da Apple, set. 2026 |
| WhatsApp, envio normal de foto | Bloco EXIF removido. A imagem é recomprimida | Dissertação de perícia forense da Univ. of Colorado Denver, 2020 |
| WhatsApp como "Documento" | O arquivo escolhido é enviado como arquivo, sem recompressão. Considere que todos os metadados vão junto | — |
| Envio para o Facebook | A maior parte do EXIF e todo o XMP removidos. Alguns campos de direitos (criador, copyright) mantidos | Teste do IPTC, primavera (Hemisfério Norte) de 2019 |
| Anexo de e-mail, link de armazenamento em nuvem | O arquivo exatamente como você anexou | — |

Para o Telegram ("enviar como arquivo" vs. foto), Discord e Instagram, não encontramos um teste datado e reproduzível, então não vamos chutar. Os apps mudam de comportamento entre versões, e tudo o que é enviado como *arquivo* ou *documento* sai como o original. Limpe a foto antes e você não precisa saber.

### O que a remoção de metadados não faz

Ela não muda o que está **visível** na imagem. Uma placa de rua, um número de casa, uma placa de carro, um reflexo ou uma carta em cima da mesa podem entregar tanto quanto o GPS. Cubra essas áreas com o [Desfocar e pixelar imagem](/pixelate-image) antes de compartilhar.

Ela também não desfaz nada. Se o original já foi publicado em algum lugar que mantém os metadados, apagá-lo de lá é a única solução.

### Outras ferramentas que também removem

O [Redimensionar imagem](/resize-image), o [Cortar imagem](/crop-image) e o [Conversor HEIC para JPG](/heic-to-jpg) também geram arquivos sem metadados, porque redesenham a imagem do mesmo jeito. O [Comprimir para 100 KB](/compress-image-to-100kb) também remove, mesmo quando a foto já está abaixo do limite.

Para que as fotos novas não sejam marcadas: no iPhone, vá em **Ajustes → Privacidade e Segurança → Serviços de Localização → Câmera → Nunca**. No Android, desative a marcação de localização nas configurações do app Câmera (o nome muda conforme o fabricante).
