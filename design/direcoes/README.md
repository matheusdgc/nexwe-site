# nexWe, fase 1: três direções para o one-page

## Atualização 11: hero centrado

- O texto e o símbolo ficam centrados na altura da tela (antes desciam até o pé e sobrava espaço no topo).
- Em tela larga, o conteúdo do hero fica em 1472 px no meio da tela, então o texto e o símbolo andam juntos para o centro. Até 1600 px nada muda na largura.
- O símbolo continua com a base da tinta na linha de base da última linha do título, e o fio sai do canto do N como antes.

## Atualização 10: botão Arrow Fill e o primeiro case

- **Botão (os três: topo, hero e contato):** virou pílula. O círculo da seta cresce até cobrir o botão em 450 ms (`cubic-bezier(.785,.135,.15,.86)`), o texto troca de cor junto e a seta sai pela direita enquanto outra entra. Enche de branco no tema escuro e sobre o verde, e de verde no tema claro. No toque, vale o `:active`; com movimento reduzido, a troca é instantânea.
- **Trabalhos:** o primeiro card é a Renzo (print em `img/renzo.webp`, link para https://renzo-site.vercel.app). O segundo segue a preencher.

## Atualização 9: o contorno se solta (v9)

Arquivo: `design/direcoes/b-c-mesclada.html`. A v8 (o W se desdobra como arame) fica em `b-c-mesclada-v8.html` e a v7 em `b-c-mesclada-v7.html`.

- **Entrada:** um fio de 6 px contorna a silhueta da logo num traço só, do canto do topo do N até fechar nele (1,6 s, `power2.inOut`). A partir de 85% do contorno, o verde sobe por dentro (0,6 s, `power2.out`) e a linha some (0,3 s).
- **Rolagem (hero preso):**
  - O verde esvazia de cima para baixo no primeiro quinto e deixa só o contorno.
  - O contorno é puxado pelo canto do N. O que ele perde, a ponta do fio ganha, e a ponta chega ao pé do hero quando o contorno acaba. Nada afina: é sempre a mesma linha de 6 px.
- **Um caminho só:** o contorno do arquivo ao contrário, emendado no fio do hero. A última borda do contorno sobe a haste do N na direção do fio, então não há quina na emenda.
- **GSAP 3.13 (só o core, por CDN):** a entrada é uma timeline; a rolagem é seguida por `gsap.quickTo` (0,8 s, `power3.out`) no lugar do rAF caseiro. Página e palco usam a mesma rolagem suavizada.
- **Palco do fim, igual ao hero:** o fio desce até o canto do N, contorna o símbolo, o verde sobe por dentro e o fio de entrada é puxado para dentro do canto. A linha some antes do zoom no N. O eixo do símbolo e a fita que engrossava saíram do código.
- **Desempenho (Edge headless, CPU 4×):** nenhum quadro acima de 16 ms na entrada, no hero e no fim.

## Atualização 8: a logo se transforma no fio (v8)

Arquivo: `design/direcoes/b-c-mesclada.html`. A v7 fica em `b-c-mesclada-v7.html`.

- **Hero:** a logo não afina mais parada. Com a rolagem ela se transforma no fio: o eixo do símbolo se desdobra como um arame (o ângulo de cada trecho vai do da logo ao do fio) e a largura cai no mesmo movimento. O lado do N se desdobra primeiro e o W vem atrás, então a logo escorre para o fio que sai do topo do N. A transformação ocupa os primeiros 40% do hero preso.
- **Palco do fim:** o fio que entra na ponta do W é puxado para dentro do símbolo enquanto ele engrossa. Não sobra resto de linha ao lado da logo pronta.
- **Desempenho (Edge headless, CPU 4×):** nenhum quadro acima de 16 ms na entrada, no hero e no fim.

## Atualização 3: alinhamento, grid e o logo que se desenrola (v3)

Arquivo: `design/direcoes/b-c-mesclada.html`. As versões anteriores estão guardadas em `b-c-mesclada-v2.html` e `b-c-mesclada-v1.html`. Os prints ficam em `design/direcoes/prints-v3/`.

### Grid (vai para o DESIGN.md)

| | Desktop (≥ 1024 px) | Tablet (761–1023) | Celular (≤ 760) |
|---|---|---|---|
| Colunas | 12 | 8 | 4 |
| Gutter | 32 px | 24 px | 16 px |
| Margem lateral | `clamp(40px, 4vw, 56px)`, ou seja 56 px em 1440 | idem | 40 px |
| Blocos de 2 colunas | 6 + 6 colunas | 4 + 4 | 4 (empilha) |

- **A margem vale para tudo:** logo e botão do topo, títulos, texto, cards, botão "Rever a entrada".
- **Ritmo vertical:** todo espaço é múltiplo de 8.
  - Desktop: seções com 128 px em cima e embaixo, 64 px do título ao conteúdo, 48 px entre etapas e entre linhas de grade.
  - Celular: 96 px e 48 px.
  - O tipo é fluido (`clamp`), então não há grade de linha de base rígida. O que se alinha à linha de base são o fio e o símbolo, pelas regras abaixo.
- **Símbolo do hero:**
  - Desktop: encostado no fim da coluna 12. O topo fica na altura das maiúsculas da 1ª linha do título e a base na linha de base da última linha. Em CSS: topo a `.127em` e altura `2.669em` do corpo do título, medidas da Chillax.
  - Celular: encostado na margem direita, 32 px acima das maiúsculas do título.

**Eixos que o fio usa:**

| Eixo | Onde fica | O que o fio faz ali |
|---|---|---|
| Pista esquerda | x = margem ÷ 2 (28 px em 1440, 20 px em 390) | Desce ao lado dos serviços e liga as etapas. |
| Pista direita | x = largura − margem ÷ 2 | Desce pelo hero. No celular, desce também ao lado dos cards. |
| Eixo central | x = meio do gutter entre as colunas 6 e 7 (= centro da tela) | Passa pelo vão entre os cards (só com 2 colunas). |
| Sublinhado | y = linha de base do título + descendente da Chillax (`q`) + 16 px | Corre reto sob o título. |
| Marco das etapas | x = pista esquerda; y = meio da altura das maiúsculas do h3 | Cada marco enche quando o fio chega. |
| Entrada do palco | x = ponta do W do símbolo final, que fica centrado | Entra no palco do fim e desenha o símbolo. |

- Trechos retos só na horizontal ou na vertical.
- As curvas são quartos de círculo com raio de 32 px (24 px no celular), ou menos quando o trecho é curto.
- O fio tem 6 px.

### O que estava fora na v2 e foi corrigido

Medido no navegador, em 1440 e 390 px (emulação de dispositivo), com prints em 13 posições de rolagem em cada largura. Os prints da v2 estão em `prints-v3/antes-v2-*.png`.

**1. Sublinhados**
- *Na v2:* eram curvas, com o fio ondulando 13 a 20 px sob cada título.
- *Na v3:* retos no eixo do sublinhado: 0 px de variação e 0 px fora do eixo.

**2. Margem dos serviços**
- *Na v2:* o fio saía da tela. Ficava em x = 1494–1527 com a página medindo 1425 px (130 px fora da pista), e 25 px fora no celular.
- *Na v3:* fica na pista esquerda, 0 px fora.

**3. Marcos das etapas**
- *Na v2:* o centro ficava 5,6 px acima do meio da maiúscula do h3 (1,2 px no celular).
- *Na v3:* 0 px, com a posição calculada pela linha de base.

**4. Vão dos cards**
- *Na v2:* o fio cruzava o card 1, até 95 px fora do vão. O vão tinha 112 px e não batia com coluna nenhuma.
- *Na v3:* o vão é o gutter central de 32 px, com o fio exatamente no meio. No celular o fio corre na pista direita. Não cruza nenhum card.

**5. Colunas**
- *Na v2:* a 2ª coluna dos serviços começava em 740 px e a dos cards em 768 px (28 px de diferença), porque cada grade usava um gap diferente.
- *Na v3:* as duas começam em 728,5 px, porque as duas usam o mesmo grid de 12 colunas.

**6. Gutter do topo**
- *Na v2:* no celular, o logo e o botão ficavam a 16 px da borda e o texto a 44 px (28 px de diferença).
- *Na v3:* tudo na mesma margem, 40 px.

**7. Símbolo do hero**
- *Na v2:* o topo ficava 142 px acima do título no desktop, sem relação com ele.
- *Na v3:* 0 px da altura das maiúsculas e 0 px da linha de base da última linha. No celular, 31,4 px das maiúsculas (meta de 32).

**8. Símbolo do palco**
- *Na v2:* ficava 7,5 px fora do centro, porque a conta usava a largura da janela com a barra de rolagem.
- *Na v3:* 0 px.

**9. Ritmo vertical**
- *Na v2:* havia espaços de 36, 28, 10, 104 e 88 px.
- *Na v3:* todos são múltiplos de 8.

**10. Texto**
- O fio não cruza nenhum título ou parágrafo (conferido em todas as caixas de texto).

### O desenrolar

- **Entrada:** de volta ao traço único da B.
  - O símbolo preenchido é revelado por uma máscara: um traço de 172 unidades no eixo central, da ponta fina do W até o meio do topo do N, em 1,5 s.
  - 172 é a menor largura que ainda cobre o símbolo inteiro, conferido por diferença de pixels contra o arquivo sem máscara. Assim a logo final tem o peso exato do oficial.
- **Desenrolar:**
  - O hero fica preso por uma tela de rolagem. Nesse trecho, a máscara recua da ponta do W em direção à do N.
  - Na mesma medida, em px, o fio nasce do topo do N, continua na direção do traço, faz a volta e desce pela pista direita. É uma corda puxada: o que o símbolo perde, o fio ganha.
  - Marcos, em fração da tela presa: 0% logo inteiro, 30% metade desfeita, 60% só o fio. Depois a ponta do fio se acomoda a 72% da altura da tela e segue a rolagem pela página.
- **Troca de espessura:**
  - O topo do N é um corte reto, perpendicular ao traço. Dali sai um "pescoço" que afina da largura do N (50 px em 1440) até os 6 px do fio.
  - O perfil é suave, com inclinação zero nas duas pontas, então não aparece degrau nem quina. A frente do pescoço é arredondada enquanto ele cresce.
  - Nos últimos 18% do desenrolar, o resto do N e a base do pescoço afinam juntos até a largura do fio.
- **Final:** igual à v2. O fio desce pelo vão, entra no palco, desenha o símbolo de novo e a câmera entra no N até o verde do contato.
- **Movimento reduzido:**
  - O hero não fica preso e o símbolo aparece inteiro.
  - O fio aparece inteiro e parado. Ele começa no fundo do hero, sem encostar no símbolo, para respeitar a área de proteção.
  - Os marcos aparecem cheios e não há zoom.
- **Técnica:**
  - Tudo é vetor, sem `will-change`. A máscara e o pescoço são SVGs pequenos.
  - O fio da página é um caminho só, montado na carga e no redimensionamento.
  - No quadro de rolagem só se escrevem estilos. Nenhuma medida de layout é lida.

## Atualização 2: o fio condutor (v2)

Arquivo: `design/direcoes/b-c-mesclada.html`. A versão anterior ficou em `b-c-mesclada-v1.html`.

- **A linha nasce:** na entrada, duas linhas de 6 px saem juntas da ponta fina do W e contornam o símbolo pelas bordas de cima e de baixo, até se encontrarem na ponta grossa do N (1,5 s). Quando fecha, o verde preenche e o contorno some, para a logo ficar com o peso do arquivo oficial.
- **Vira o fio:** ao rolar, a linha se solta do ponto onde fechou, a ponta do N. Ela continua o movimento do N (sobe e vira) e desce pela margem. Até ~70% da altura da tela, a ponta do fio acompanha a rolagem (`stroke-dashoffset` ligado ao scroll). No caminho, o fio sublinha o título de cada seção, corre pela margem ao lado dos serviços, liga as etapas de "Como a gente trabalha" (cada marco enche quando o fio chega) e desce pelo vão entre os cards de trabalhos.
- **O zoom:** mudou do começo para o fim, e é o fio que leva até ele. O fio desce até o contato e desenha o símbolo de novo, com a mesma ordem da entrada. O símbolo preenche e a câmera entra no N até o verde tomar a tela; o verde é a seção de contato, com o WhatsApp. Por quê: no começo, o zoom engoliria o fio que acabou de nascer. No fim, ele fecha a história: o fio é o caminho feito junto, e o N chega perto exatamente no próximo passo, que é a conversa. O fio não atravessa o campo verde, porque termina dentro do símbolo.
- **Técnica:** tudo é vetor. O fio é um SVG do tamanho da página, sem `will-change`. O zoom muda o atributo `transform` de um grupo dentro de um SVG do tamanho da tela, como na v1. O quadro de rolagem só escreve; posições e comprimentos são medidos uma vez, na carga e no redimensionamento. Sem GSAP: JS nativo basta.
- **Movimento reduzido:** símbolo pronto, fio inteiro parado, marcos cheios, sem palco preso e sem zoom.
- **Rascunho:** "O que a gente faz", "Como a gente trabalha", "Trabalhos" e "Contato" são só cenário para o fio. As etapas têm nomes plausíveis, mas o conteúdo de cada uma, os cases e os dados do rodapé estão `[preencher]`.

## Atualização: B+C mesclada (escolha do usuário; A sai)

Arquivo: `design/direcoes/b-c-mesclada.html`. Para revisar um ponto do zoom sem rolar: `b-c-mesclada.html#p=0.55` (0 a 1).

- **De B:** fundo claro `#FBFDFD`, título editorial enorme (Chillax 500, `clamp(52px, 8,2vw, 132px)`, entrelinha 0,94, linhas subindo por máscara), apoio em `#3E4A47`, botão preto, símbolo desenhado num traço só (da ponta fina do W para a ponta grossa do N), layout em duas colunas. A linha que atravessava a página saiu: o traço agora é o próprio símbolo.
- **De C:** palco preso por 3 telas. O título sai para cima no primeiro quinto; o ponto do traço grosso vai ao centro e a escala cresce até o verde tomar a tela; a seção seguinte já é o campo verde (título branco ≥ 24 px, texto e fios pretos). O topo troca para a logo toda branca sobre verde no fim.
- **Pixelado corrigido:** o símbolo não é mais um elemento HTML escalado com `will-change`. Ele vive num SVG do tamanho da tela, e o zoom muda o atributo `transform` do grupo dentro do SVG. O navegador redesenha o vetor a cada quadro, então não existe bitmap ampliado. Nenhum `will-change` no arquivo. Recorte 1:1 no meio do zoom (`#p=0.55`): bordas nítidas.
- **Estado inicial:** o conteúdo nasce visível. A classe de entrada só dispara a animação (`animation-fill-mode: both`) e não depende das fontes carregarem; o print sem rolagem mostra título, símbolo e botão.
- **Movimento reduzido:** sem palco preso e sem zoom; o hero vira uma tela normal seguida da faixa verde.

Mocks do hero (HTML estático, abre direto no navegador, fontes do Fontshare). São descartáveis: mostram a direção, não são a implementação. Cada um tem o botão "Rever a entrada" no canto e respeita `prefers-reduced-motion`.

| Direção | Arquivo | Em uma linha |
|---|---|---|
| A. Ponto de fuga | `design/direcoes/ponto-de-fuga.html` | Escuro e com profundidade: tudo nasce no fundo e chega até quem vê. |
| B. Um traço | `design/direcoes/um-traco.html` | Claro e tipográfico: um traço verde sai do símbolo e conduz a rolagem até o WhatsApp. |
| C. Primeiro plano | `design/direcoes/primeiro-plano.html` | O verde da marca ocupa a tela e a rolagem entra no N até ele virar o fundo da próxima seção. |

**Recomendação: C, Primeiro plano.** É a única das três que ninguém confunde com outro estúdio: o verde vira campo, não só destaque, e o movimento conta o conceito do símbolo ao pé da letra (o N chega tão perto que vira a página). Custa pouco para construir (escala e máscara ligadas à rolagem, sem WebGL), então sobra orçamento para o resto do site. B é a alternativa calma e mais barata. A é a mais imersiva, mas preto com verde é o visual mais previsível para uma empresa de tecnologia.

## Base comum (vale para as três)

- **Marca:** paleta, logo e fontes do guia, sem mudança. Chillax 500 nos títulos, Synonym 400 nos textos (20 px de corpo, como no guia).
- **O símbolo se desenha do fundo para a frente:** uma máscara revela o traço da ponta fina (o W, longe) até a ponta grossa (o N, perto). Nunca giramos, distorcemos ou recolorimos a logo: só escala uniforme e revelação.
- **Contato só por WhatsApp.** Todo CTA tem o mesmo rótulo, "Conversar no WhatsApp" (no topo do celular: "WhatsApp"), e abre `https://wa.me/[preencher]?text=Olá, vim pelo site da nexWe e quero conversar sobre um projeto.` Nenhum formulário.
- **Contraste medido:** verde sobre preto 5,38:1 (qualquer tamanho); preto sobre verde 5,38:1 (corpo de texto liberado); branco sobre verde 3,56:1 e verde sobre branco 3,56:1 (só texto ≥ 24 px); secundário `#3E4A47` sobre branco 9,04:1; secundário `#A9B5B1` sobre preto 9,24:1.
- **Seções do one-page (proposta):** hero; o que fazemos (sites criativos, sistemas); como trabalhamos (junto, etapas reais [preencher]); trabalhos [preencher]; dúvidas (opcional); fecho com WhatsApp; rodapé (CNPJ, e-mail, redes [preencher]). No celular, botão de WhatsApp fixo depois do hero.
- **Fatos do negócio:** nada inventado. Exemplos de entrega, cases, número, etapas e dados do rodapé estão `[preencher]`.

## A. Ponto de fuga

**Ideia:** a página é um espaço com profundidade. O símbolo aparece com ecos dele mesmo vindo do ponto de fuga, cada vez mais perto, e as seções seguintes chegam do fundo quando entram na tela.

- **Paleta:** preto `#010F0B` domina (~85%), branco nos textos, verde no símbolo, no destaque do título ("dado junto.") e no botão principal (verde com texto preto). Apoio derivado: `#0B1A16` para superfícies, fios em branco a 12%.
- **Tipografia:** display `clamp(48px, 6,4vw, 104px)` / h2 `clamp(36px, 4,6vw, 64px)` / h3 32 / corpo 20 / meta 15. Entrelinha 1,0 no display, 1,5 no corpo.
- **Motion do hero:** os quatro ecos do símbolo voam do fundo (translateZ) em cascata de 120 ms; as palavras do título chegam de -700 px de profundidade; o símbolo da frente se desenha em 1,3 s. O cursor move as camadas em profundidades diferentes (o fundo anda menos). Na rolagem, o hero recua e as linhas de serviço chegam do fundo. Curva `cubic-bezier(.16,1,.3,1)`, sem quique.
- **Seções:** hero; o que fazemos (duas linhas grandes que chegam do fundo); como trabalhamos; trabalhos vindo do ponto de fuga em túnel; fecho; rodapé.
- **Padrões permitidos:** ecos do símbolo em verde translúcido (é o conceito "o W vem do fundo"), profundidade 3D em CSS.
- **Stack provável:** CSS 3D + um pouco de JS; para o túnel de trabalhos, three.js ou Motion (dependência a combinar na fase 2).

## B. Um traço

**Ideia:** fundo claro, tipografia grande e um único traço verde que nasce embaixo do símbolo e atravessa a página com a rolagem, passando entre os serviços e terminando no fecho, ao lado do botão de WhatsApp. O caminho feito junto, do começo ao contato.

- **Paleta:** branco `#FBFDFD` domina, preto no texto e no botão principal (preto com texto branco, 19:1), verde só no símbolo, no traço e em texto ≥ 24 px. Secundário `#3E4A47`.
- **Tipografia:** display `clamp(56px, 9vw, 144px)` com entrelinha 0,94 e tracking -3% / h2 `clamp(40px, 6vw, 88px)` / h3 `clamp(32px, 3,6vw, 48px)` / corpo 20. A mais editorial das três.
- **Motion do hero:** as três linhas do título sobem por máscara (110 ms entre linhas); o símbolo se desenha em 1,2 s; o traço já aparece até a borda de baixo da primeira tela e cresce com a rolagem. Hover dos links com sublinhado que corre. No celular, o traço corre na margem direita e nunca cruza o texto.
- **Seções:** hero; o que fazemos (dois serviços desencontrados, o traço passa entre eles); como trabalhamos (cada etapa é uma parada do traço); trabalhos; fecho onde o traço termina num ponto verde e no botão; rodapé.
- **Padrões permitidos:** a linha contínua pela página (é o "um traço" do guia e leva o olho até o contato).
- **Stack provável:** SVG + JS nativo; GSAP ScrollTrigger é opcional.

## C. Primeiro plano

**Ideia:** o verde da marca é o fundo e o símbolo, gigante e branco (a variante "fundo verde" do guia), é o cenário. Rolando, a câmera entra no N: ele cresce em volta de um ponto do traço grosso até o branco cobrir a tela e virar a seção seguinte.

- **Paleta:** verde `#0C996A` no hero e nos blocos de marca; título em branco (só ≥ 24 px; aqui sempre acima de 44 px); texto de apoio em preto sobre verde (5,38:1); botões pretos com texto branco. Depois do N, faixa branca com texto preto, e fecho em preto com destaque verde. Um tom sobre tom `#0B8C61` só para a forma do W ao fundo, como no último slide do guia, nunca em texto.
- **Tipografia:** display `clamp(52px, 8,4vw, 136px)` com entrelinha 0,92 (no celular `clamp(44px, 12vw, 56px)`) / h2 `clamp(40px, 6vw, 88px)` / itens de serviço `clamp(32px, 4,4vw, 64px)` / corpo 20.
- **Motion do hero:** entrada com o símbolo se desenhando em 1,4 s e o título subindo por máscara. Palco preso por 2,6 telas: o título sai para cima no primeiro terço; o símbolo escala até 18x em volta de um ponto do traço grosso, que é trazido para o centro da tela; no fim o branco cobre tudo e a próxima seção já está ali. O topo troca para a versão clara quando a faixa branca chega. Com movimento reduzido, nada escala: o hero vira uma tela normal.
- **Seções:** hero com o N; o que fazemos (faixa branca que nasce do N, lista em fios grossos pretos); como trabalhamos; trabalhos; dúvidas; fecho preto com WhatsApp; rodapé.
- **Padrões permitidos:** símbolo gigante cortado pela borda e W tom sobre tom ao fundo (o próprio guia faz isso no slide final).
- **Stack provável:** CSS + JS nativo ligado à rolagem, ou GSAP ScrollTrigger / Motion `useScroll` (dependência a combinar).
- **Falta no kit:** a logo toda branca para fundo verde (o guia mostra, mas o zip não traz). No mock usei o mesmo desenho do arquivo com preenchimento branco. Pedir o arquivo oficial.

## Profitize: o que serve e quanto custa

Nada foi pego. Só consultei com `ver_item` e `ver_previa`.

| Item | Para quê | Custo |
|---|---|---|
| **Kilo** (landing page, já é seu) | Referência para a seção de contato: abre o WhatsApp com a mensagem pronta (o formulário dele fica de fora). Também a mecânica de uma peça da marca que atravessa a página, útil para B. | Grátis (`abrir_meu_item`) |
| **Margem** (landing page, item grátis) | Túnel de profundidade com a câmera na rolagem, base para a seção de trabalhos de A. | 0 cópia |
| **Perspective Tunnel Hero** (componente, React + framer-motion) | Cartões que nascem no fundo de um túnel 3D e passam pela tela. Só vale se A for escolhida, para os trabalhos. | 1 cópia (restam 26 de 30) |
| **Nubo**, seção `nuvem-crescendo` | Palco preso em que uma forma cresce até cobrir a tela: a mesma mecânica de C. O mock já resolve isso sem ele. Só se o front quiser a referência pronta. | 1 cópia |

**Não recomendo:** Lente (já é seu), porque curva e abre a logo em cores, o que o guia proíbe ("não distorça", "não troque as cores"); Sinal, Blip, Lusco e Kairo, porque o efeito principal deles depende de uma paleta (1-bit, vermelho, preto e branco) que briga com a da nexWe; os design systems da biblioteca, porque são estilos de outras marcas.

## 21st.dev (para o df-front buscar na fase 2)

- **Todas:** botão flutuante de WhatsApp, acordeão para as dúvidas.
- **A:** card com perspectiva/tilt 3D para os trabalhos.
- **B:** caminho SVG desenhado pela rolagem e revelação de texto por máscara.
- **C:** "sticky scroll" com zoom/escala presa à rolagem.

## Próximo passo

O usuário escolhe A, B ou C (ou pede mistura). Depois disso escrevo o `DESIGN.md` com tokens, componentes, estados e breakpoints da direção escolhida.

## Atualização 4: saída da logo mais limpa e símbolo maior (v4)

Arquivo: `b-c-mesclada.html` (v3 guardada em `b-c-mesclada-v3.html`). Prints do hero em `prints-v4/` (`hero-1440-00/15/30/45/60.png` e `hero-390-…`).

**Nova regra do símbolo no grid (substitui a da v3, topo na maiúscula da 1ª linha e base na linha de base da última)**

| Largura | Tamanho | Posição |
|---|---|---|
| Desktop (12 col) | 1,5× a v3: largura = 4,28 × o corpo do título (~505 px em 1440) | centro da tinta no eixo do gutter entre as colunas 8 e 9 (~65,7% da largura); base da tinta na linha de base da 3ª linha do título |
| Tablet (8 col) | igual | centro no gutter entre as colunas 5 e 6 |
| Celular (4 col) | 1,5× a v3 | centrado (gutter entre as colunas 2 e 3), acima do título, 32 px da base da tinta ao topo das maiúsculas |

**O desenrolar**

1. Sem serrilhado: a máscara foi trocada por um recorte que segue as seções reais do traço (geradas do arquivo oficial). O corte é reto e perpendicular ao traço, como as pontas da própria marca. Com o símbolo inteiro, o recorte cobre 100% do arquivo (diferença de 0 px nas duas larguras).
2. Saída num gesto só: curva com tangente e curvatura contínuas (curvatura zero no topo do N, cresce e volta a zero quando o fio fica vertical). Sem arco de raio fixo, sem meia-volta.
3. A fita é puxada: a cauda anda num movimento único com easing senoidal, da ponta do W, pelo símbolo e pela curva, até 60% do hero. O símbolo segue legível no começo.
4. Respiro: o fio desce no fim da coluna 12 (desktop/tablet, 56 px da borda + barra) e no meio da margem direita no celular.
5. Pescoço: o traço do N afina até a largura do fio num perfil só, ancorado na ponta.
6. Mantido da v3: grid, alinhamentos, o fio pela página, o palco e o zoom final.

**Pendente**: rodar de novo a auditoria de alinhamento (13 posições) com a nova regra; um degrau de ~2 px na borda esquerda do corte aos 30% no celular.

## Atualização 5: fluidez e performance do desenrolar e do zoom final (v5)

Arquivo: `b-c-mesclada.html`. A v4 está guardada em `b-c-mesclada-v4.html`. Os prints estão em `prints-v5/`:
- `hero-{1440,390}-00…60.png`: % da tela presa do hero.
- `fim-{1440,390}-m20…95.png`: % do palco final; m20 é 20% antes dele.
- `*-reduz-00.png`: movimento reduzido.

A forma não mudou:
- Hero: pixel a pixel igual à v4 nas 5 posições em 1440 e em 4 de 5 em 390. Aos 60% em 390, a ponta do fio está 1 a 2 px adiante, que é a correção do degrau (item 1 abaixo).
- Palco final: só antisserrilhado, diferença máxima de 37/255 em 1440.
- Movimento reduzido: igual à v4.

### O que causava a falta de fluidez

1. **A ponta do fio andava em degraus de 3 px.** A tabela comprimento → posição tem um ponto a cada 3 px, e a busca devolvia o ponto seguinte sem interpolar. Rolando devagar, a ponta pulava.
2. **A rolagem ia direto para a animação.** Cada passo da roda (~100 px) virava um salto do desenrolar e do zoom.
3. **Layout forçado em todo quadro.** O quadro escrevia o recorte e depois lia `palco.getBoundingClientRect()` e `clientWidth`. Na entrada, foram 249 layouts forçados em 397 quadros.
4. **O recorte do símbolo era remontado do zero a cada quadro:** ~635 seções, com `Math.hypot` e quatro `toFixed` por ponto.
5. **Dois rAF:** durante a entrada, rolar rodava o quadro duas vezes por frame.
6. **O fio da página era um caminho só, da altura da página.** Mudar o tracejado invalidava a caixa inteira dele, que cobre quase a página toda.

### O que mudou

- **Interpolação na tabela** (`compDe`, `yDe`): a ponta anda contínua.
- **Rolagem suavizada:** exponencial com constante de 90 ms, independente da taxa de quadros.
  - Saltos maiores que 1,5 tela (links do menu, "Rever a entrada") não são animados.
  - O conteúdo rola nativo. Só o desenho acompanha, com um leve atraso.
- **Um rAF só** para a entrada e a rolagem. O loop para sozinho quando a rolagem assenta e a entrada termina: 0 quadros em 2 s parado.
- **Nada de leitura de layout no quadro.** O topo e a altura do palco e a largura vêm de `montar()`. `scrollY` é lido no começo do quadro, antes de qualquer escrita.
- **Recorte pré-calculado:**
  - As bordas de cada seção e os triângulos dos trechos curvos são montados uma vez, já com o texto do `d`. O quadro só junta textos.
  - O `d` sai idêntico ao da v4, byte a byte (4.000 casos aleatórios, 0 diferenças).
  - Custo: de 174 para 22 µs por quadro, sem throttle.
- **Fio da página em trechos** (uma reta e a curva seguinte por `path`):
  - Só o trecho onde está a ponta muda a cada quadro.
  - O `#linha` continua lá, invisível, só para medir.
- **Só escreve o que mudou** (`poe()`): valor igual não toca no DOM, então não invalida estilo nem pintura.
- **Mantido:**
  - Tudo vetor, sem `will-change` e sem bitmap no zoom (o zoom continua no atributo `transform` do grupo).
  - Grid, posições e a regra do símbolo (1,5×, centro no gutter 8/9, base na linha de base da 3ª linha).

### Antes e depois

Edge headless pelo DevTools Protocol, CPU 4× mais lenta. A rolagem é um gesto real de roda:
- hero: 1,5 tela a 900 px/s;
- palco final: de 0,8 tela antes dele até o verde, a 1.400 px/s.

"Quadro" é o `BeginMainFrame` do thread principal (rAF, estilo, layout e pintura). Para repetir, use `node medir-perf.mjs <html> <rótulo> 1440 900`.

**Desktop 1440 × 900**

| Trecho | Medida | v4 | v5 |
|---|---|---|---|
| Entrada | quadro p95 / máx. | 7,3 / 9,9 ms | 4,7 / 8,8 ms |
| | script por quadro | 1,36 ms | 0,60 ms |
| | layouts forçados | 249 | 2 (só ao iniciar) |
| | quadros perdidos | 5,3% | 0% |
| Hero (desenrolar) | quadro p95 / máx. | 5,5 / 9,0 ms | 4,7 / 8,1 ms |
| | layouts forçados | 40 | 0 |
| | quadros perdidos | 14,8% | 9,7% |
| Palco final (fio + zoom) | quadro p95 / máx. | 4,3 / 7,6 ms | 3,3 / 5,8 ms |
| | layouts forçados | 2 | 0 |
| | quadros perdidos | 5,8% | 2,2% |

**Celular 390 × 844 (DPR 2)**

| Trecho | Medida | v4 | v5 |
|---|---|---|---|
| Entrada | quadro p95 / máx. | 8,3 / 15,5 ms | 6,3 / 11,9 ms |
| | layouts forçados | 229 | 2 |
| | quadros perdidos | 10,3% | 1,7% |
| Hero | quadro p95 / máx. | 4,7 / 9,6 ms | 4,5 / 8,9 ms |
| | layouts forçados | 33 | 0 |
| Palco final | quadro p95 / máx. | 3,9 / 7,2 ms | 3,7 / 12,0 ms |
| | layouts forçados | 2 | 0 |

**Meta (nenhum quadro acima de 16 ms com 4×):** cumprida nos dois tamanhos. O maior quadro foi de 8,8 ms no desktop e 12,0 ms no celular.

### Leitura honesta dos números

- **A v4 já ficava abaixo de 16 ms por quadro nesta máquina.** O ganho em tempo de quadro existe (p95 de 15 a 35% menor, zero layout forçado), mas o que o usuário sentia era outra coisa: os degraus de 3 px da ponta, os saltos a cada passo da roda e o rAF duplo. Isso não aparece no tempo de quadro e foi o que mais mudou.
- **Sem vsync no modo headless:** o rAF roda a ~180 Hz. Por isso:
  - "Quadros perdidos" conta os intervalos acima de 1,5× a mediana, a 180 Hz.
  - Os 60 fps se deduzem do custo por quadro (todos bem abaixo dos 16,7 ms de orçamento), não de um contador a 60 Hz.
- **GPU:** o tempo do thread do GPU por quadro não mudou (1,8 a 2,0 ms no hero). Tirar o recorte, o pescoço ou o fio do hero muda menos de 0,3 ms, então é o custo base de compor a tela, não uma peça específica.
- **O 12,0 ms do palco no celular** é um quadro isolado: na segunda rodada, o máximo ficou em 4,7 ms.
- **Segunda rodada** (mesmo roteiro, v4 → v5): a mesma tendência.
  - Desktop: p95 da entrada 7,8 → 5,5 ms; p95 do hero 6,1 → 4,4 ms; máx. do hero 12,5 → 7,2 ms; p95 do palco 3,9 → 3,5 ms.
  - Celular: p95 da entrada 7,9 → 5,5 ms; p95 do hero 5,2 → 4,5 ms; máx. do palco 4,9 → 4,7 ms.
  - Layouts forçados: de 235–238 para 2 na entrada e de 34–36 para 0 no hero.
- **Repaint:** a área repintada por quadro não foi medida. O `LayerTree.layerPainted` não dispara nesta versão do Edge. A redução do fio em trechos vem da regra do navegador (invalida a caixa do elemento que mudou), não de uma medida.

### Como testar

1. Abra `b-c-mesclada.html` e role devagar pelo hero, com roda e com trackpad: a ponta do fio e o recorte andam sem degrau, mesmo com um passo de roda.
2. Role até o fim: o fio desenha o símbolo e a câmera entra no N sem tranco.
3. Clique em "Rever a entrada" com a página no meio: volta ao topo sem replay acelerado do desenrolar, e o traço único redesenha o símbolo.
4. Com movimento reduzido ligado no sistema: tudo estático, como na v4 (sem suavização, sem palco preso, sem zoom).

**Pendente** (herdado da v4, não mexi): a reauditoria de alinhamento; o dente e a ponta reta no corte aos 30%.

## Atualização 6: logo 30% maior, saída em pincel e fio com curvas largas (v6)

Arquivo: `b-c-mesclada.html`. A v5 está guardada em `b-c-mesclada-v5.html`. Prints em `prints-v6/`: `hero-1440-folha.png` (o desenrolar a cada 28 px de rolagem), `pagina-{1440,390}-folha.png` (a página inteira), `reduz-1440-folha.png` (movimento reduzido).

**Símbolo do hero:** 1,3× a v4 (1,95× a v3). Largura = 5,564 × o corpo do título (~657 px em 1440). Mantidos o centro no gutter 8/9 e a base na linha de base da 3ª linha. No celular continua centrado, 32 px acima das maiúsculas (`margin-bottom: 32px − 1.3744em`).

**Transmorph (logo → fio): o pincel**
- Saiu o "pescoço" (a forma de folha que nascia do corte reto do N). No lugar, o topo da haste do N afina até a largura do fio, como a saída de um pincel. O fio já sai fino da ponta: sem salto de 50 para 6 px.
- O afinamento parte da largura real de cada seção do arquivo, com perfil suave (inclinação zero nas duas pontas). Ele cresce da ponta para baixo assim que o fio começa a sair e cobre o terço de cima da haste (de `N_PINCEL` ao topo). Mais abaixo, as faixas da curva de baixo do N cobrem a haste, e o afinamento viraria degrau.
- Quando a cauda chega a essa parte da haste, o resto do N afina junto com ela até a largura do fio. Não sobra ponta de flecha no fim.

**Percurso do fio**
- O raio depende do espaço livre:
  - 128 px nas curvas em área livre (64 px no celular), por exemplo a descida do hero para o sublinhado de "O que a gente faz";
  - metade disso junto de texto, para a curva não passar por baixo das letras;
  - na entrada do vão entre os cards, a curva fecha antes do topo deles.
- O degrau entre os cards e o palco virou um S só (cúbica com tangente vertical nas duas pontas), do vão até a ponta do W.

**Medido** (`node medir-perf.mjs`, 1440 × 900, CPU 4×): hero p95 3,0 ms, máximo 4,4 ms; entrada p95 3,9 ms; palco p95 1,8 ms. Zero layout forçado no quadro.

**Pendente:** o dente na borda esquerda do corte perto de 30% do hero (herdado da v4, vem da junção do braço do W no arquivo); a reauditoria de alinhamento com o símbolo maior (no desktop ele chega a ~50 px do "dado").

## Atualização 7: o símbolo como uma linha só, tema escuro como principal (v7)

Arquivo: `b-c-mesclada.html`. A v6 está guardada em `b-c-mesclada-v6.html`. Prints em `prints-v7/`: `folha-hero-1440.png` (entrada e desdobra), `folha-pagina-1440.png` e `folha-390.png` (a página inteira), `folha-palco-{1440,390}.png` (o símbolo refeito e o zoom), `folha-claro-1440.png` (tema claro), `folha-reduzido-1440.png` (movimento reduzido).

**A ideia:** o símbolo deixou de ser recortado. Agora ele é uma linha de largura variável: um eixo (da ponta do W ao topo do N) com a meia largura de cada ponto. Com a largura do fio em todos os pontos, é o fio; com a largura do arquivo, é o símbolo. Nada afina na ponta nem é apagado: o símbolo inteiro afina por igual.

- **Eixo:** gerado do arquivo oficial. Nas retas, o meio das seções; nas três curvas, o eixo medial (mesma distância dos dois contornos), mais um disco no centro do arco de fora de cada curva. Com a largura cheia, a diferença para o arquivo é de 0,26% de área a menos e 1,9% a mais (borda antisserrilhada). Em repouso aparece o arquivo, não a reconstrução.
- **Entrada (2,2 s):** um fio desenha o eixo, da ponta do W ao topo do N, e engrossa até o símbolo.
- **Rolagem no hero preso (v7.2, o desenrolar da v6 refinado):**
  1. O símbolo afina inteiro até a largura do fio, nos primeiros 15% da tela presa. Não sobra ponta fina nem parte apagada.
  2. Daí ele se desenrola como na v6: a cauda corre pelo eixo, da ponta do W ao topo do N e pela curva de saída. O que sai do símbolo vira o fio que desce pela página.
  3. O fio só sai do N depois que o símbolo já tem a largura dele, então não há degrau no topo do N.
- **Palco (penúltima seção):**
  1. O fio entra na ponta do W já na direção do braço.
  2. Desenha o eixo do símbolo e engrossa até ele.
  3. A câmera entra no N até o verde do contato.
- **Tamanho:** 1,2× a v6 (6,6768 × o corpo do título, ~788 px em 1440). Para não encostar no "dado", o centro passou para o gutter 9/10 (`--simb-n: 9`). No celular continua 32 px acima das maiúsculas (`margin-bottom: 32px − 1.6239em`).

**Tema escuro (principal):** fundo preto puro `#000000` (v7.1; o `#010F0B` da marca puxava para o verde). Contrastes:
- texto branco `#FBFDFD`: 20,6:1;
- secundário cinza neutro `#B4B4B4`: 10,1:1 no fundo, 9,1:1 nos cards `#111111`;
- fio verde: 5,8:1 sobre o preto;
- botão verde com texto preto: 5,8:1, hover `#12B07C` 7,5:1. Sobre o verde (contato e cabeçalho no fim) o botão fica preto;
- título do contato agora preto sobre o verde: 5,8:1 (o branco dava 3,6:1).

No tema claro o secundário também virou cinza neutro `#454545` (9,4:1). O tema claro é o da v6: abra com `?tema=claro` ou use o botão "Tema claro" no canto.

**Medido** (`node medir-perf.mjs`, 1440 × 900, CPU 4×): entrada p95 5,7 ms; hero p95 3,3 ms; palco p95 2,2 ms. Nenhum quadro acima de 16 ms e nenhum layout forçado durante a rolagem.

**Pendente:**
- O símbolo do palco segue pequeno (até 380 px), como na v6.
