# Briefing — Design & Front
- Cliente / negócio: nexWe, empresa de tecnologia focada em sites criativos e sistemas. Posicionamento: a união da criatividade com a objetividade, pensada para o futuro e para o potencial que dá para desbloquear nele.
- Objetivo do site (vender, captar contato, institucional, portfólio): captar contato (pedido de orçamento / conversa).
- Público: [preencher]
- Marca existente (logo, cores, fontes, manual) ou criar do zero: existente. Kit em `nexWe-20261122T192032Z-1-001.zip` (logos SVG/PNG claro e escuro, horizontal, vertical, símbolo + `apresentacao_logo_nexwe.pdf`).
  - Conceito: "O próximo passo, dado junto." next + we. Valores: Próxima, Junto (parceria, não fornecedor), Prática (resolve sem complicar).
  - Símbolo: um traço; inteiro é W (we, vem do fundo), a frente é N (next, perto de quem vê). Ideia de perspectiva.
  - Cores: verde `#0C996A`, preto `#010F0B`, branco `#FBFDFD`. Verde claro de apoio visto no PDF (~`#3DDC97`), não oficial.
  - Tipos: Chillax (títulos, Medium) e Synonym (textos, Regular), ambas no Fontshare.
  - Regras: "nexWe" é lettering, usar sempre o arquivo; margem = altura do "n"; mínimo 120 px (horizontal) e 24 px (símbolo); não distorcer, girar, recolorir nem usar sem contraste.
  - Contraste: verde sobre branco 3,6:1 (só texto ≥ 24 px); verde sobre preto 5,4:1 (passa AA).
- Tom e referências visuais (links, prints): tom simples e direto (do PDF). Referências: [preencher]
- Páginas e seções: one-page. Seções a definir com o df-arte (proposta: hero, serviços, como trabalhamos, cases, contato).
- Nível de motion (discreto, marcante, experiência imersiva com 3D): marcante (o próprio site é a prova do trabalho; leve e acessível, respeita prefers-reduced-motion).
- Stack (HTML puro, Next.js, Astro, Vue/Nuxt...) e projeto novo ou existente: projeto novo (repositório só com README). Stack: Next.js.
- Figma ou imagens de design já prontos: não; só o guia de marca.
- Domínio e hospedagem: [preencher]

## Direção escolhida
- 2026-11-26: mesclar B (Um traço: claro, editorial, símbolo num traço) com C (Primeiro plano: verde em tela cheia, zoom no N pela rolagem). A descartada. Corrigir o zoom pixelado da C.
- 2026-11-26: mesclada aprovada como base (zoom nítido). Pedido novo: uma linha desenha o logo na entrada e vira o fio que percorre a página com o scroll (fio condutor do site).
- 2026-11-26: v2 reprovada no refino: desalinhada e saída do fio errada. Decisão: o logo se DESENROLA no scroll (o traço que formou o logo se desfaz e vira o fio; logo do hero some). Zoom no N fica no fim (contato/WhatsApp). df-arte auditando alinhamento e definindo grid.
- 2026-11-26: v3 pronta: 9 desalinhamentos corrigidos (0 px), grid 12/8/4 col, gutter 32/24/16, ritmo 8; logo se desenrola no hero. Aguardando aprovação do usuário.
- 2026-11-26: pedidos sobre a v3: saída da logo mais suave (sem gancho nem serrilhado, fio longe da borda); símbolo do hero 50% maior e mais ao centro, ainda à direita. Commit + push da branch design/direcao-visual; deploy feito: projeto Vercel nexwe-site (time matheusdgc-projects), ligado ao GitHub; produção em https://nexwe-site.vercel.app com a v3 (noindex).

## Decisões
- 2026-11-26: partir da marca existente; nada de redesenhar logo ou paleta.
- 2026-11-26: captar contato, one-page, motion marcante, Next.js.
- 2026-11-26: contato só por WhatsApp (formulário converte pouco, segundo o usuário). Sem formulário no site. Número: [preencher].

## Progresso
- 2026-11-26: mesclada v4 (`design/direcoes/b-c-mesclada.html`; v3 em `b-c-mesclada-v3.html`). Símbolo do hero 1,5× e centrado no gutter das colunas 8/9; saída da logo sem serrilhado nem gancho (recorte pelo traço, curva de curvatura contínua, fio no fim da coluna 12). Resumo no README (Atualização 4), prints em `design/direcoes/prints-v4/`. Falta rodar de novo a auditoria de alinhamento.
- 2026-11-26: mesclada v3 (`design/direcoes/b-c-mesclada.html`; v2 guardada em `b-c-mesclada-v2.html`). Auditoria de alinhamento: 10 itens fora na v2, todos em 0 px na v3. Grid definido no README de `design/direcoes` (12/8/4 colunas, gutter 32/24/16, margem 56→40, fio em eixos fixos). Logo se desenrola no scroll (traço único da B na entrada; o hero fica preso enquanto a máscara recua do W ao N e o fio nasce do topo do N). Prints em `design/direcoes/prints-v3/`. Aguardando aprovação para o DESIGN.md.
- 2026-11-26: mesclada v2 com o fio condutor (`design/direcoes/b-c-mesclada.html`; v1 guardada em `b-c-mesclada-v1.html`). Uma linha contorna o símbolo na entrada, se solta da ponta do N e costura a página com a rolagem. No contato, desenha o símbolo de novo e a câmera entra no N até o verde (o zoom foi para o fim). Aguardando aprovação para o DESIGN.md.
- 2026-11-26: usuário gostou de B e C e pediu mescla (A sai). Mock em `design/direcoes/b-c-mesclada.html`: abre claro como B, a rolagem entra no N até o verde de C virar a próxima seção. Zoom feito dentro do SVG (sem pixelado). Contato só por WhatsApp (decisão do usuário). Aguardando aprovação para escrever o DESIGN.md.
- 2026-11-26: guia de marca lido; briefing iniciado.
- 2026-11-26: kit de marca extraído em `brand/` (svg, png, PDF). Três direções em `design/direcoes/` (ponto-de-fuga, um-traco, primeiro-plano; resumo em `design/direcoes/README.md`). Recomendação do df-arte: C, Primeiro plano. Aguardando escolha do usuário.
- 2026-11-26: fase 1 iniciada. df-arte (t37) propondo 3 direções em design/direcoes/. Componentes via MCP profitize (plano Vitalício, 27/30 cópias na semana; pegar item pago só com ok do usuário).
- 2026-11-26 (fim da sessão): v4 em andamento com o df-arte (t37): saída da logo mais suave + símbolo 50% maior e mais ao centro. Resumo dele em design/direcoes/README.md (Atualização 4). Falta: conferir a v4, abrir no Brave, commit + push (deploy automático), aprovação do usuário, DESIGN.md, fase 2 (df-front + df-motion).
- 2026-11-27: v4 conferida, commitada (94d5889), no ar em https://nexwe-site.vercel.app. Pendentes da v4: reauditar alinhamento com a nova regra do símbolo; degrau de ~2 px no corte aos 30% (celular); ponta reta e pequeno dente no traço aos 30% (desktop).
