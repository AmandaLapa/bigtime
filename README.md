# Big Time — Next.js

Página promocional da coleção Big Time, com quatro edições de relógio digital e montagem guiada pelo scroll com a identidade visual retrô dos anos 90.

Projeto de portfólio, sem vínculo oficial com o McDonald's.

## Executar

Requisitos: Node.js 22.18+ (recomendado Node.js 24 LTS) e npm.

```bash
git clone https://github.com/AmandaLapa/bigtime.git
cd bigtime
npm ci
npm run dev
```

Acesse http://localhost:3000.

Para simular o ambiente de produção:

```bash
npm run build
npm run start
```

## Configurar domínio e SEO

1. Copie `.env.example` para `.env.local`.
2. Defina `NEXT_PUBLIC_SITE_URL` com a URL pública real (HTTPS, sem subcaminho).
3. Rode o build novamente.

O domínio alimenta o canonical, o Open Graph, o Twitter Card, o JSON-LD do tipo WebSite, o sitemap e o robots.txt.

Enquanto a variável estiver vazia, o projeto permanece com `noindex, nofollow` e o robots.txt bloqueia crawlers, para evitar indexar previews. Isso não é controle de acesso.

## Organização do projeto

```
src/
  app/
    layout.tsx          # layout HTML, SEO, fonte local, registry SSR
    page.tsx            # página principal (Server Component)
    robots.ts           # regras de indexação
    sitemap.ts          # sitemap XML
    not-found.tsx       # tela 404
    fonts/              # Press Start 2P (WOFF2 local)
  components/
    layout/             # Header, Footer e respectivos Styled Components
    hero/               # seção inicial
    story/              # animação, relógio, visor LCD e estilos
    campaign/           # diferenciais e CTA
    mascots/            # coleção com imagens otimizadas
  lib/
    editions.ts         # dados das quatro edições
    story-animation.ts  # cálculo puro dos frames de scroll
    registry.tsx        # SSR do Styled Components
    site.ts             # configuração de metadados e URL
  styles/
    GlobalStyle.tsx     # reset, tokens e efeitos CRT
public/
  watches/              # fotos originais WebP com transparência
  mascots/              # mascotes do HTML original, convertidos para WebP
  licenses/             # licença da fonte
  icon.svg              # favicon
  og-big-time.png       # imagem 1200x630 para compartilhamento
tests/                  # regressão da linha do tempo do scroll
scripts/smoke.mjs       # teste HTTP no servidor em execução
next.config.ts          # configuração Next.js, cache, imagens e headers
```

## Decisões técnicas

- Next.js 16, React 19, TypeScript e Styled Components 6, com SSR/SSG e registry de estilos para evitar HTML sem estilo na primeira renderização.
- As quatro fotos de relógio mantêm recortes independentes em SVG: pulseira superior, caixa e pulseira inferior.
- O LCD atualiza uma vez por segundo enquanto está visível. Listeners, timers, observers e frames são cancelados ao desmontar.
- A textura CRT fica numa camada própria, atrás do conteúdo, com ruído e linhas de varredura. A animação do ruído respeita `prefers-reduced-motion`.
- HTML semântico com `header`, `main`, `section`, `article`, `nav` e `footer`, um único H1, hierarquia de títulos, textos alternativos, foco visível, skip link e suporte a movimento reduzido.
- Headers HTTP com CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` e HSTS quando a URL é HTTPS.
- A CSP permite os scripts inline de hidratação do App Router e os estilos inline do Styled Components. Uma política estrita com nonce exigiria renderização dinâmica e uma estratégia de implantação compatível.
- Sem analytics, rastreadores ou CDNs de imagem em runtime.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
# com o servidor iniciado:
npm run smoke
```

## Assets e publicação

- Fotografias do relógio: fornecidas pelo autor do projeto.
- Mascotes: imagens de referência do HTML original, hospedadas em `static.wikia.nocookie.net` e `images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com`.
- Press Start 2P: incluída com a licença em `public/licenses/`.
