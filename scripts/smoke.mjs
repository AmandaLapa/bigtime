// Com o servidor em execução: npm run smoke (opcional: SITE_TEST_URL)
import assert from 'node:assert/strict';

const base = process.env.SITE_TEST_URL || 'http://localhost:3000';
const response = await fetch(base);
assert.equal(response.status, 200);
for (const name of ['content-security-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']) {
  assert(response.headers.has(name), `Header ausente: ${name}`);
}
assert.equal(response.headers.has('x-powered-by'), false);
const html = await response.text();
assert.match(html, /<html lang="pt-BR"/);
assert.match(html, /<h1[^>]*>/);
assert.match(html, /data-styled/);
assert.match(html, /BIG TIME/);
for (const path of ['/robots.txt','/sitemap.xml','/icon.svg','/og-big-time.png','/watches/ronald.webp','/mascots/ronald.webp']) {
  assert.equal((await fetch(new URL(path, base))).status, 200, path);
}
console.log('Smoke test: HTML, SSR dos estilos, headers, SEO e assets OK.');
