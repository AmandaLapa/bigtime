# Big Time — Next.js

Migração do HTML da campanha Big Time para Next.js App Router, TypeScript e Styled Components, mantendo a identidade visual retrô e a montagem dos relógios pelo scroll.

## Executar

Requisitos: Node.js 22.18+ (recomendado Node.js 24 LTS) e npm.

```bash
npm ci
npm run dev
```

Acesse http://localhost:3000. Para simular o ambiente de produção:

```bash
npm run build
npm run start
```

## Configurar o domínio e o SEO

1. Copie `.env.example` para `.env.local`.
2. Defina `NEXT_PUBLIC_SITE_URL` com a URL pública real (HTTPS, sem subcaminho).
3. Execute o build novamente. O domínio é usado pelo canonical, Open Graph, Twitter Card, JSON-LD WebSite, sitemap e robots.txt.
4. Enquanto o domínio estiver vazio, o projeto permanece com `noindex, nofollow` e robots.txt bloqueando crawlers, para evitar indexar previews. Isso não é controle de acesso.
5. Ajuste os textos de acordo com a autorização de uso da marca e a disponibilidade real do produto antes da publicação. Não foi incluído schema Product/Offer nem checkout, pois não foram fornecidos preço, estoque verificável ou fluxo de compra.

## Organização do projeto

```text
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
    site.ts             # configuração de metadados/URL
  styles/
    GlobalStyle.tsx     # reset, tokens e efeitos CRT
public/
  watches/              # fotos originais WebP com transparência
  mascots/              # mascotes do HTML original, convertidos para WebP
  licenses/             # licença da fonte
  icon.svg              # favicon
  og-big-time.png       # imagem 1200×630 para compartilhamento
tests/                  # regressão da linha do tempo do scroll
scripts/smoke.mjs       # teste HTTP no servidor em execução
next.config.ts          # configuração Next.js, cache, imagens e headers
```

## Decisões técnicas

- Next.js 16, React 19, TypeScript e Styled Components 6. SSR/SSG com registry de estilos para evitar HTML sem estilos na primeira renderização.
- Todas as fotos, inclusive as quatro edições de relógio, mantêm recortes independentes em SVG. A pulseira BIG TIME e a batata frita permanecem no respectivo grupo. Não houve alteração nos WebP de relógios fornecidos.
- O HTML original embutia quatro fotografias em base64; agora são arquivos locais cacheáveis. Os mascotes fornecidos via URL foram baixados e convertidos para WebP local, servidos por `next/image`, com tamanhos responsivos e lazy loading.
- Fonte WOFF2 distribuída localmente usando `next/font/local` (sem requisição ao Google no navegador ou build).
- O cálculo da montagem, zoom de 40%, giro de 180°, troca de edições e interpolação de scroll usam os valores do código original. O hook usa requestAnimationFrame enquanto há deslocamento; não renderiza React a cada frame, apenas quando muda a etapa ou edição. O LCD atualiza uma vez por segundo enquanto visível. Listeners, timers, observers e frames são cancelados no desmontar.
- A textura CRT continua presente, mas o ruído de tela passou de animação contínua a estático para reduzir trabalho de pintura. O espaçamento do header, título mobile e tamanhos de texto secundário foram ajustados. Os links de edição agora permitem navegar às quatro edições, e a indicação do scroll é um link real.
- HTML semântico (header, main, section, article, nav, footer), um H1, hierarquia de títulos, textos alternativos, foco visível, skip link e preferência de movimento reduzido. Sem JS, a fotografia montada permanece visível e os links levam aos cards.
- Headers HTTP: CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy e HSTS para URL HTTPS configurada. CSP permite inline scripts de hidratação do App Router e estilos inline necessários ao Styled Components; para política de nonce estrita, seria necessário adotar renderização dinâmica/estratégia de implantação compatível.
- Sem analytics, trackers ou dependência de CDNs de imagens em runtime. Não inclui serviços de checkout.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
# Com servidor iniciado:
npm run smoke
```

Verificado na migração: build de produção, lint, TypeScript, regressão de 1.001 posições e comparação dos frames com o HTML de origem, HTML com estilos SSR e headers, browser Chromium em 1440×900 e 390×844, montagem, quatro edições e scroll de retorno, hora no visor, carregamento de mascotes, preferência reduced-motion e fallback sem JavaScript. Não foi executada auditoria Lighthouse/SEO em domínio real.

## Assets e publicação

Fotografias do relógio: fornecidas pelo autor do projeto. Mascotes: as imagens de referência já contidas no HTML enviado, originalmente hospedadas em static.wikia.nocookie.net e images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com. Verifique as licenças e autorizações aplicáveis antes de publicar. Press Start 2P é incluída com sua licença em public/licenses/.
