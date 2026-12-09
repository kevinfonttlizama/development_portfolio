/**
 * Genera sitemap.xml a partir de las páginas prerenderizadas (corre después de
 * `ng run portfolio:prerender`, ver "prerender" en package.json).
 *
 * De cada <ruta>/index.html toma lo que la página misma declara: el canónico,
 * los alternates hreflang (es / en / x-default), robots (las noindex no entran)
 * y sus imágenes propias. Así el sitemap nunca se desincroniza de las páginas.
 *
 * Uso: node scripts/sitemap.mjs [carpeta]   (por defecto dist/portfolio/browser)
 * Falla (exit 1) si una página no tiene canónico propio del sitio o si sus
 * hreflang no son recíprocos, para que un error así no llegue a producción.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE = 'https://fonttech.dev';
const DIST = process.argv[2] || 'dist/portfolio/browser';

if (!existsSync(join(DIST, 'index.html'))) {
  console.error(`sitemap: no existe ${join(DIST, 'index.html')}; ¿corrió el prerender?`);
  process.exit(1);
}

/** Todos los index.html prerenderizados (sin index.original.html ni assets/). */
function pages(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== 'assets') out.push(...pages(full));
    } else if (name === 'index.html') {
      out.push(full);
    }
  }
  return out;
}

/** Atributos de cada etiqueta <tag ...> del HTML. */
function tags(html, tag) {
  const re = new RegExp(`<${tag}\\b([^>]*)>`, 'gi');
  const attrRe = /([\w:-]+)\s*=\s*"([^"]*)"/g;
  const list = [];
  let m;
  while ((m = re.exec(html))) {
    const attrs = {};
    let a;
    while ((a = attrRe.exec(m[1]))) attrs[a[1].toLowerCase()] = decode(a[2]);
    list.push(attrs);
  }
  return list;
}

function decode(v) {
  return v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function xml(v) {
  return v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

/** URL que corresponde al archivo: dist/en/services/index.html → https://fonttech.dev/en/services */
function urlOf(file) {
  const rel = relative(DIST, file).split(sep).slice(0, -1).join('/');
  return rel ? `${SITE}/${rel}` : `${SITE}/`;
}

const errors = [];
const entries = [];

for (const file of pages(DIST)) {
  const html = readFileSync(file, 'utf8');
  const expected = urlOf(file);
  const metas = tags(html, 'meta');
  const links = tags(html, 'link');

  const robots = metas.find(t => t.name === 'robots')?.content || '';
  if (/noindex/i.test(robots)) continue;

  const canonical = links.find(t => t.rel === 'canonical')?.href;
  if (!canonical) { errors.push(`${expected}: sin <link rel="canonical">`); continue; }
  if (canonical !== expected) { errors.push(`${expected}: el canónico apunta a ${canonical}`); continue; }

  const alternates = links
    .filter(t => t.rel === 'alternate' && t.hreflang && t.href)
    .map(t => ({ hreflang: t.hreflang, href: t.href }));

  const published = metas.find(t => t.property === 'article:modified_time')?.content
    || metas.find(t => t.property === 'article:published_time')?.content;

  // imágenes propias de la página: la de compartir + las del contenido
  const images = new Set();
  const og = metas.find(t => t.property === 'og:image')?.content;
  if (og && og.startsWith(SITE + '/')) images.add(og);
  for (const img of tags(html, 'img')) {
    const src = img.src || '';
    if (src.startsWith('assets/images/')) images.add(`${SITE}/${src}`);
    else if (src.startsWith(SITE + '/assets/images/')) images.add(src);
  }

  entries.push({ loc: canonical, alternates, lastmod: published ? published.slice(0, 10) : '', images: [...images] });
}

// hreflang recíproco: si A declara a B, B debe declarar a A (si no, Google ignora el par)
const byLoc = new Map(entries.map(e => [e.loc, e]));
for (const e of entries) {
  for (const alt of e.alternates) {
    if (alt.hreflang === 'x-default' || alt.href === e.loc) continue;
    const other = byLoc.get(alt.href);
    if (!other) { errors.push(`${e.loc}: hreflang ${alt.hreflang} → ${alt.href}, que no es una página indexable`); continue; }
    if (!other.alternates.some(a => a.href === e.loc)) {
      errors.push(`${e.loc}: ${alt.href} no la declara de vuelta en sus hreflang`);
    }
  }
}

if (errors.length) {
  console.error('sitemap: errores en las páginas prerenderizadas:\n  ' + errors.join('\n  '));
  process.exit(1);
}

entries.sort((a, b) => a.loc.localeCompare(b.loc));

const body = entries.map(e => {
  const lines = [`  <url>`, `    <loc>${xml(e.loc)}</loc>`];
  if (e.lastmod) lines.push(`    <lastmod>${e.lastmod}</lastmod>`);
  for (const a of e.alternates) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="${xml(a.hreflang)}" href="${xml(a.href)}"/>`);
  }
  for (const img of e.images) {
    lines.push(`    <image:image><image:loc>${xml(img)}</image:loc></image:image>`);
  }
  lines.push(`  </url>`);
  return lines.join('\n');
}).join('\n');

const out = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>
`;

writeFileSync(join(DIST, 'sitemap.xml'), out);
const en = entries.filter(e => e.loc.startsWith(`${SITE}/en`)).length;
console.log(`sitemap: ${entries.length} URLs (${entries.length - en} es, ${en} en) → ${join(DIST, 'sitemap.xml')}`);
