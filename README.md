# nexwe-site

Site one-page da nexWe, empresa de sites criativos e sistemas. O site serve para captar contato, que é feito só pelo WhatsApp.

**No ar:** https://nexwe-site.vercel.app (com `noindex`, ainda é a direção visual, não o site final).

## Onde está

O projeto está na **fase 1: direção visual**. O que existe hoje é um mock em HTML puro que serve para aprovar o visual e o movimento antes de construir o site de verdade em Next.js (fase 2).

- **Mock atual:** `design/direcoes/b-c-mesclada.html`. É a página que abre na raiz do deploy.
  - Na entrada, uma linha contorna o símbolo e o verde enche por dentro.
  - Com a rolagem, essa linha se solta pelo canto do N e vira o fio que percorre a página.
  - No contato, o fio desenha o símbolo de novo e a câmera entra no N.
- **Histórico das versões e decisões de design:** `design/direcoes/README.md`.

## Ver localmente

Não precisa de build nem de dependências. A única dependência é o GSAP, que vem por CDN.

```powershell
& "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe" "design\direcoes\b-c-mesclada.html"
```

Pode usar qualquer navegador. `?tema=claro` no fim do endereço abre o tema claro.

## Estrutura

| Caminho | O que é |
|---|---|
| `brand/` | Kit de marca: logos em SVG e PNG (claro, escuro, horizontal, vertical, símbolo) e o PDF do guia. |
| `design/direcoes/` | Mocks das direções visuais. O atual é `b-c-mesclada.html` e as versões anteriores ficam em `-v1` a `-v8`. |
| `design/direcoes/prints-*/` | Prints de conferência de cada versão. |
| `design/direcoes/medir-perf.mjs` | Mede quadros acima de 16 ms no Edge headless. |
| `vercel.json` | Abre o mock atual na raiz e manda `noindex` em todas as páginas. |

## Marca

- **Cores:** verde `#0C996A`, preto `#010F0B`, branco `#FBFDFD`.
- **Fontes:** Chillax nos títulos e Synonym nos textos, as duas do Fontshare.
- **Regras:** use sempre o arquivo da logo, sem distorcer, girar nem recolorir. O tamanho mínimo é 120 px para a logo horizontal e 24 px para o símbolo.

O guia completo é `brand/apresentacao_logo_nexwe.pdf`.

## Deploy

O projeto `nexwe-site` está na Vercel e ligado ao GitHub.

- **Preview:** todo push gera um deploy de preview.
- **Produção:** o push não atualiza `nexwe-site.vercel.app`. Para atualizar, rode a partir de uma cópia limpa da branch:

```powershell
npx vercel deploy --prod --yes
```

## Próximos passos

1. Aprovar a direção visual e escrever o `DESIGN.md` (grid, tokens, motion).
2. Fase 2: construir o site em Next.js a partir do `DESIGN.md`.
3. Preencher o que falta: público, número do WhatsApp e domínio.
