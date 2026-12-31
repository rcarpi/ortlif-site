# DESIGN.md — ORTLIF

Documento de referência do site `ortlif.com.br`. Descreve o sistema que já está no código — não propõe um segundo sistema nem substitui o `site/assets/css/brand-tokens.css`. Se mudar um valor aqui, mude primeiro no CSS e depois neste arquivo.

## Mundo

A ORTLIF é uma empresa de engenharia de software, integração de sistemas, automação e nuvem para pequenas e médias empresas. O site fala com quem tem uma rotina cheia de tarefas repetitivas, não com compradores de tecnologia. Por isso o tom é direto, em português do Brasil, sem jargão não explicado.

- Frase central: "Automatizamos os processos da sua empresa um por vez, até a rotina ficar mais fácil."
- Assinatura: "Simplificando o complexo."
- Ação principal em todo o site: "Conta qual tarefa você faz um por um" (link para `/checklist/` no topo; WhatsApp no corpo e no rodapé).
- O conteúdo técnico vive em `/tecnico/` e os artigos para clientes em `/artigos/`. Os dois são gerados por `doc/mkt/postagem/2026/12/artigos/publicar.py`, que copia cabeçalho, rodapé e scripts de `site/cookies/index.html` e injeta `artigo.css`.

O "mundo" visual é o de um painel de operação calmo: fundo navy, um único azul de ação e cartões com borda fina. Não há ilustrações decorativas nem fotos de banco de imagens; o motivo gráfico é o símbolo da marca e órbitas/retângulos que sugerem sistemas conectados.

## Tokens

Fonte de verdade: `:root` em `site/assets/css/style.css` e `site/assets/css/brand-tokens.css`.

| Token | Valor | Uso |
| --- | --- | --- |
| `--navy` / `--ortlif-navy` | `#0B1220` | Fundo do hero, texto sobre o azul de ação, destaque de frases |
| `--blue` / `--ortlif-blue` | `#2D8CFF` | Única cor de ação: `.primary`, `.accept`, pontos, ícones, bordas e links de destaque |
| `--blue-hover` | `#4C9BFF` | Hover de `.primary` e do botão "Aceitar todos" |
| `--gray` / `--ortlif-gray` | `#E6E9F0` | Bordas e superfícies claras |
| `--ink` | `#101827` | Texto do corpo em fundo claro |
| `--muted` | `#687386` | Texto secundário em fundo claro |
| `--white` / `--ortlif-white` | `#FFFFFF` | Fundo das seções claras e texto sobre navy |
| `--font` / `--ortlif-font` | `'Inter', Arial, sans-serif` | Tipografia única |

Superfícies auxiliares do CSS: `#0f1929` (seções escuras e manifesto), `#080e18` (rodapé), `#f7f9fc` (lista de dores), `#e8f7ef` / `#126b43` (botão de WhatsApp), `#48d6a1` (ponto de "Sistemas conectados").

**Regra da cor de ação:** um azul sólido, sem gradiente azul→violeta em botões, títulos, logos, capas ou barras. Texto sobre `#2D8CFF` usa `--navy` (5,62:1 no normal, 6,63:1 no hover `#4C9BFF`), nunca branco (3,33:1, abaixo de AA em 14px). Os SVGs em `assets/img/` e `assets/brand/` e `assets/img/og-cover.jpg` usam traço e preenchimento `#2D8CFF`; `og-cover.svg` mantém apenas um halo radial azul sobre navy.

Contrastes verificados (WCAG AA): `#b6c0d0` sobre `#080e18` (9,6:1), `#9aa9bd` sobre `#0f1929` (7,9:1), `#d7deea` sobre `#080e18` (13,9:1), `#5f6a7b` sobre `#fff` (5,48:1), `#172235` sobre `#fff` (15,95:1), `#126b43` sobre `#e8f7ef` (5,6:1).

## Moldura

- **Container:** `width: min(1160px, calc(100% - 48px))`, centrado.
- **Cabeçalho:** absoluto sobre o hero, `.nav-wrap` de 82px; `.brand` com símbolo + wordmark ORTLIF; links de navegação e `.nav-cta` para `/checklist/`. Abaixo de 900px vira menu com `.menu-toggle`.
- **Hero:** navy, duas colunas (`1.05fr .95fr`), `padding: 160px 0 30px`, `min-height: 720px`. H1 `clamp(40px, 4.5vw, 58px)` com peso 600 e tracking negativo; palavra-chave em `--blue`. À direita, o motivo de órbitas, núcleo e dois cartões flutuantes ("código" e "status").
- **Seções claras:** `.section-light` branca com `.intro` (dores nomeadas em lista com borda esquerda azul) e `.steps` (como trabalhamos, em três passos).
- **Seções escuras:** `.section-dark` (`#0f1929`) para soluções, manifesto com a frase central e `/checklist/`; `.contact` para o box de contato.
- **Rodapé:** `#080e18`, marca + slogan, links de redes sociais e linha inferior com links de política/termos.
- **Páginas geradas:** usam o mesmo cabeçalho/rodapé do molde `cookies/index.html` mais `artigo.css` (migalha, progresso de leitura, cartões, botões e passos). Alterações de estrutura devem ser feitas no molde e em `artigo.css`, não manualmente em cada página gerada.
- **Cache:** a folha é referenciada com `?v=AAAAAMMDD-N`. Ao mudar `style.css`, atualize a versão em todas as páginas HTML e no molde antes de publicar.

### Acessibilidade e interação

- Alvos de toque de links e botões: no mínimo 44×44 px (navegação, CTAs, rodapé, redes, links secundários, botões de cookies e menu mobile).
- Texto legível: nenhum texto visível abaixo de 14px; links e botões secundários também em 14px.
- `:focus-visible` com `outline: 2px solid var(--blue)` e `outline-offset: 3px`.
- Cinco efeitos sutis já presentes e desligados por `@media (prefers-reduced-motion: reduce)`: foco visível, revelação ao entrar na viewport (`.reveal-item`), elevação leve no hover de cartões, pulso do ponto verde e sublinhado animado de links inline/navegação.
- Cookies: `assets/js/consent.js` gera o banner e o formulário de consentimento; o botão "Aceitar todos" segue a cor de ação azul sólida com texto navy.

## Anti-genérico

O que mantém o site com cara própria e o que não deve ser reintroduzido:

1. **Uma cor de ação, não arco-íris.** Azul `#2D8CFF` sólido em CTA, links de destaque e símbolo. Nada de gradiente azul→roxo, glow violeta nem "New ✨", emoji em rótulo ou contador inflado.
2. **Dor concreta em vez de promessa vaga.** As frases da home e do checklist nomeiam tarefas reais ("conferir pagamento um por um", "responder 'e aí, saiu?' copiando status"), em vez de "transforme seu negócio com IA".
3. **Um processo por vez.** O método em três passos, o checklist de dez tarefas e o texto do WhatsApp repetem a mesma ideia: escolher uma tarefa, automatizar, seguir. Sem catálogo de 40 serviços nem prova social inventada.
4. **Estrutura editorial como conteúdo.** `/artigos/` e `/tecnico/` tratam tecnologia em linguagem de negócio e engenharia com exemplos executáveis; o visual permanece quieto para o texto ser o protagonista.
5. **Movimento mínimo e respeitoso.** Sem partículas, blobs animados, parallax nem contadores que correm; os cinco efeitos existem para dar retorno de interação e desaparecem com `prefers-reduced-motion`.
6. **Sem segundos sistemas.** Não criar CSS alternativo, tema paralelo nem nova paleta para uma página nova: reutilizar `style.css`, `brand-tokens.css`, o molde `cookies/index.html` e `artigo.css`.
