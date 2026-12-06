# ORTLIF — site institucional

Site estático em HTML, CSS e JavaScript, preparado para Cloudflare Pages e GitHub.

## Estrutura
- `index.html`: página institucional.
- `servicos/`: páginas individuais dos quatro serviços.
- `sobre/`, `contato/`, `privacidade/`, `cookies/`: páginas institucionais.
- `robots.txt`, `sitemap.xml`, `llms.txt`: descoberta e indexação.
- `assets/js/config.js`: IDs das integrações (preencher quando fornecidos).
- `assets/js/consent.js`: consentimento local para analytics e marketing.
- `assets/js/tracking.js`: eventos de contato e carregamento condicional de tags.
- `_headers`, `_redirects`: configurações para Cloudflare Pages.

## Integrações pendentes de IDs
Edite `assets/js/config.js` e informe os identificadores oficiais: `gtmId` ou `ga4MeasurementId` (escolher um caminho), `metaPixelId` e `linkedinPartnerId`. Os scripts de analytics e marketing só são carregados após a autorização correspondente. Não há IDs fictícios no projeto.

Se usar GTM, configure no container as tags do GA4, Meta e LinkedIn, e os acionadores dos eventos `click_whatsapp`, `click_email` e `select_service`. Para conversão de lead confirmado, implemente um formulário com destino real ou integração de CRM antes de marcar `generate_lead`; o clique de WhatsApp é apenas intenção de contato.

## Publicação
No Cloudflare Pages, conecte o repositório GitHub. Framework preset: `None`; build command vazio; output directory `/`; branch de produção `main`. O domínio canônico previsto é `https://ortlif.com.br/`.

## Pós-publicação
1. Configure o domínio e HTTPS no Cloudflare.
2. Confirme que `https://ortlif.com.br/robots.txt`, `/sitemap.xml` e `/llms.txt` respondem corretamente.
3. Cadastre a propriedade de domínio no Google Search Console e valide por TXT no DNS. Envie o sitemap.
4. Cadastre o domínio no Bing Webmaster Tools e envie o sitemap.
5. Preencha os IDs em `assets/js/config.js`, teste o consentimento e os eventos no navegador/Tag Assistant.
6. Atualize `sameAs` no JSON-LD quando os perfis oficiais de redes sociais forem definidos.
7. Revise juridicamente as páginas de privacidade e cookies antes de considerá-las documentos definitivos.

## Observações
- `robots.txt` permite `OAI-SearchBot` e bloqueia `GPTBot`: rastreamento de busca do ChatGPT e rastreamento para treinamento são controles distintos. Ajuste se essa não for a política desejada.
- `llms.txt` é um arquivo complementar, não substitui sitemap, conteúdo HTML nem indexação convencional.
- O site não contém backend nem formulário funcional. O contato é por e-mail e WhatsApp.
- O domínio e a caixa postal precisam estar ativos no provedor correspondente.
