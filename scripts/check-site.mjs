import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = (file) => readFileSync(join(dist, file), 'utf8');
const origin = 'https://www.binder.la';
const files = readdirSync(dist, { recursive: true })
  .filter((file) => statSync(join(dist, file)).isFile())
  .map((file) => file.replaceAll('\\', '/'));

// Limitar las rutas al propio sitio. Las dependencias enlazan a /docs/ de terceros.
const retired = /(?:^|[\s"'\x60(>]|\/\/(?:www\.)?binder\.la)\/(?:test|gentle-waves|canyon-flows|flow-pattern|docs|hito2|testimonios|eventos|imgs-webinar)\b/i;
const internal = /prep-reunion-|onb-(?:anexo|section|step)|anexo-back|hito2-|webinar|registro-evento/i;

function isIndexable(file, path, html) {
  const head = html.split(/<\/head>/i)[0];
  const links = head.match(/<link\b[^>]*>/gi) ?? [];
  const canonical = links.filter((tag) => /\brel\s*=\s*["']canonical["']/i.test(tag));
  assert.equal(canonical.length, 1, 'Se espera una sola canónica en ' + file);
  const href = canonical[0].match(/\bhref\s*=\s*["']([^"']*)["']/i)?.[1];
  assert.equal(href, origin + path, 'Canónica incorrecta en ' + file);

  const meta = head.match(/<meta\b[^>]*>/gi) ?? [];
  const noindex = meta.some((tag) => /\bname\s*=\s*["']robots["']/i.test(tag)
    && /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(tag));
  if (path === '/gracias' || path === '/404') assert(noindex, 'Falta noindex en ' + file);
  return !noindex;
}

const scripts = [];
const indexable = new Set();
for (const file of ['index.html', 'soluciones/index.html', 'gracias/index.html', '404.html']) {
  assert(files.includes(file), 'Falta ' + file);
}
for (const file of files) {
  const marker = retired.exec('/' + file)?.[0] ?? internal.exec(file)?.[0];
  assert(!marker, 'Ruta o activo retirado en dist (' + marker + ')');
  if (!/\.(?:html|m?js|css|map|xml)$/i.test(file)) continue;
  const text = read(file);
  assert(!retired.test(text) && !internal.test(text), 'Referencia retirada o contenido interno en ' + file);
  if (/\.m?js$/i.test(file)) scripts.push(text);
  if (file.endsWith('.html')) {
    const path = '/' + file.replace(/(?:^|\/)index\.html$|\.html$/, '');
    if (isIndexable(file, path, text)) indexable.add(path);
  }
}

const urls = [...read('sitemap.xml').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(([, url]) => url);
assert(indexable.has('/'), 'Falta la portada indexable');
assert.deepEqual(urls.sort(), [...indexable].map((path) => origin + path).sort(),
  'El sitemap debe incluir cada URL canónica indexable una sola vez');
assert(read('robots.txt').split(/\r?\n/).includes('Sitemap: ' + origin + '/sitemap.xml'),
  'Sitemap incorrecto en robots.txt');

const js = scripts.join('\n');
const { redirects } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
for (const [source, destination] of [
  ['/porquebinder', '/#porquebinder'],
  ['/funcionalidades', '/soluciones'],
  ['/cases', '/casos-uso/gestion-procesos'],
  ['/diagnostico-legal-ops', '/diagnostico-legal-ops-formulario-inicio'],
]) {
  const rules = redirects.filter((rule) => rule.source === source);
  assert(rules.length === 1 && rules[0].permanent === true && rules[0].destination === destination,
    'Redirección permanente incorrecta en ' + source);
  const { pathname, hash } = new URL(destination, origin);
  assert(indexable.has(pathname) && !indexable.has(source), 'Revisar el sitemap para ' + source);
  if (hash) assert(js.includes(hash), 'Revisar el ancla de ' + source);
}

const caseLinks = ['index.html', 'soluciones/index.html'].map((file) =>
  new Set([...read(file).matchAll(/<a\b[^>]*\shref\s*=\s*["']([^"']+)["']/gi)].map(([, href]) => href)),
);
for (const [slug, form] of [
  ['clm', 'clm'],
  ['gestion-procesos', 'procesos'],
  ['expediente-digital', 'expediente'],
  ['gestion-tiempo-facturacion', 'tally'],
]) {
  const path = '/casos-uso/' + slug;
  assert(indexable.has(path) && js.includes(path), 'Falta el caso de uso ' + path);
  assert(caseLinks.every((links) => links.has(path)), 'Falta un enlace desde portada o soluciones a ' + path);
  assert(js.includes('formulario-caso-' + form), 'Falta el formulario en ' + path);
}

// La compilación local admite un destino simulado o el nombre de la variable.
assert(js.includes('VITE_BUBBLE_WEBHOOK_URL') || js.includes('/api/1.1/wf/'),
  'Falta la configuración del formulario de Bubble');
assert(js.includes('formulario-contacto') && js.includes('libro-reclamaciones')
  && /\(\s*["']\/gracias["']\s*[,)]/.test(js), 'Revisar los formularios y su confirmación');

const { default: gone, config } = await import('../middleware.js');
assert.equal(config.matcher, '/eventos/webinar-legalops-binder-niubox');
assert.equal(gone().status, 410);
console.log('Sitio verificado localmente. URLs indexables: ' + indexable.size);
