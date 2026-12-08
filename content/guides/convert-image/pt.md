---
title: "JPG, PNG, WebP ou AVIF: qual formato de imagem escolher"
updated: 2026-10-07
---

### Qual formato para quê

- **JPG** — fotos para compartilhar, imprimir ou enviar em qualquer lugar. Arquivos pequenos, abre em tudo, sem transparência.
- **PNG** — prints de tela, logotipos, gráficos com texto, qualquer coisa com fundo transparente. Sem perdas, por isso fica pesado em fotos.
- **WebP** — imagens para sites. Bem menor que o JPG com qualidade parecida e aceita transparência. Todo navegador atual exibe, mas alguns programas antigos e formulários de envio ainda recusam.
- **AVIF** — menor ainda, mas o suporte à codificação é limitado e muitos aplicativos ainda não abrem.
- **GIF** — o formato antigo para animações simples, limitado a 256 cores.

| Formato | Transparência | Tamanho em fotos | Abre em | Bom para |
|---|---|---|---|---|
| JPG | Não | Pequeno | Tudo | Fotos |
| PNG | Sim | Grande (sem perdas) | Tudo | Gráficos, prints, logotipos |
| WebP | Sim | Menor que JPG | Navegadores modernos, maioria dos apps | Sites |
| AVIF | Sim | O menor | Navegadores modernos, menos apps | Sites, onde houver suporte |
| GIF | Só liga/desliga | Grande, 256 cores | Tudo | Animação simples |

### O que este conversor consegue gerar

Dá para converter em JPG, PNG, WebP e AVIF. Quem codifica é o seu navegador, então as opções dependem dele:

- **JPG e PNG** funcionam em qualquer navegador.
- **WebP** funciona no Chrome, Edge e Firefox. Em alguns navegadores, principalmente o Safari, a opção fica desativada porque o navegador não consegue gravar WebP.
- **AVIF** a maioria dos navegadores exibe, mas não cria; por isso a opção costuma ficar desativada e marcada como não suportada. O conversor nunca entrega um PNG renomeado para `.avif` — se o navegador não consegue gerar o formato de verdade, ele avisa.

Para converter imagem em PNG, JPG ou WebP, serve como entrada tudo o que o navegador abre: JPG, PNG, WebP, GIF, BMP, SVG, ICO e AVIF. Um GIF animado é convertido pelo primeiro quadro. O SVG é renderizado com 2048 px no lado maior. Para fotos de iPhone em HEIC, use o conversor dedicado [HEIC para JPG](/heic-to-jpg).

### Transparência

JPG não tem transparência. Ao converter um logotipo PNG ou um recorte em JPG, as áreas transparentes ficam **brancas** (e não pretas, como acontece em alguns conversores). PNG, WebP e AVIF mantêm a transparência como está.

Se você precisa de um fundo transparente para começar, crie com [Remover fundo](/remove-background) e salve como PNG ou WebP.

### Qualidade e conversões repetidas

JPG, WebP e AVIF são formatos com perdas; o conversor salva com 92% de qualidade, o que mantém as fotos visualmente limpas. Cada novo salvamento com perdas descarta mais um pouco, então converta a partir do melhor original, e não de uma cópia da cópia.

Converter JPG em PNG não traz de volta a qualidade perdida — só deixa o arquivo várias vezes maior. Faça isso apenas quando um editor ou formulário exigir PNG. No sentido contrário, uma foto salva em PNG costuma encolher bastante em JPG ou WebP.

Não há controle de qualidade aqui. Se o arquivo precisa caber num limite, converta primeiro e depois use [Comprimir imagem](/compress-image).

### Conversão em lote

Selecione vários arquivos de uma vez: todos são convertidos para o mesmo formato e baixados num único ZIP. Arquivos com o mesmo nome ganham um número em vez de se sobrescreverem. Trocar o formato de destino reprocessa o lote inteiro.

### Limites que vale conhecer

- Imagens acima de cerca de 16,7 megapixels são reduzidas a esse tamanho (o limite de canvas do Safari no iPhone, aplicado em todos os aparelhos); um aviso informa quando isso acontece.
- Metadados EXIF — câmera, data, GPS — não são copiados. Para removê-los de propósito sem converter, use [Remover metadados](/remove-metadata).
- Tudo acontece no navegador; os arquivos nunca são enviados.

Para um par específico, as páginas diretas são mais rápidas: [PNG para JPG](/convert-image), [JPG para PNG](/convert-image), [WebP para JPG](/convert-image), [JPG para WebP](/convert-image), [AVIF para JPG](/convert-image).
