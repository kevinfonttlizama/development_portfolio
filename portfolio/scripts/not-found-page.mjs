/**
 * Genera 404.html en la raíz del build a partir de las páginas 404 prerenderizadas.
 *
 * Vercel sirve ese único archivo, con estado 404, para cualquier ruta que no exista,
 * también las que empiezan con /en. Por eso lleva las dos versiones:
 *   - el documento es la 404 en español (404/index.html);
 *   - la 404 en inglés (en/404/index.html) va dentro de un <template>, y un script en
 *     línea la pone en pantalla, antes del primer pintado, cuando la URL es /en/...
 * Así quien llega a una dirección en inglés que no existe no ve primero la página en
 * español mientras carga Angular (que después toma el control y la dibuja de nuevo en
 * el idioma de la URL). Sin JavaScript se ve la versión en español.
 *
 * Uso: node scripts/not-found-page.mjs [carpeta]   (por defecto dist/portfolio/browser)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] || 'dist/portfolio/browser';
const esFile = join(DIST, '404', 'index.html');
const enFile = join(DIST, 'en', '404', 'index.html');

function fail(msg) {
  console.error(`404: ${msg}`);
  process.exit(1);
}

for (const f of [esFile, enFile]) {
  if (!existsSync(f)) fail(`no existe ${f}; ¿corrió el prerender con las rutas /404 y /en/404?`);
}

const es = readFileSync(esFile, 'utf8');
const en = readFileSync(enFile, 'utf8');

/** Posición del contenido de <app-root> … </app-root> dentro del HTML. */
function appRoot(html, file) {
  const open = html.indexOf('<app-root');
  const start = open < 0 ? -1 : html.indexOf('>', open) + 1;
  const end = html.lastIndexOf('</app-root>');
  if (start <= 0 || end < start) fail(`no se encontró <app-root> en ${file}`);
  return { start, end, inner: html.slice(start, end) };
}

function titleOf(html, file) {
  const m = /<title>([^<]*)<\/title>/.exec(html);
  if (!m) fail(`no se encontró <title> en ${file}`);
  return m[1]
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');
}

const esRoot = appRoot(es, esFile);
const enRoot = appRoot(en, enFile);
const enTitle = titleOf(en, enFile);
titleOf(es, esFile);

if (/<\/template|<script/i.test(enRoot.inner)) fail('la 404 en inglés trae <script> o </template>: no se puede incrustar');

// Las dos páginas son el mismo componente: deben compartir estilos. Si algún día no
// coinciden, la versión en inglés podría verse sin parte del CSS hasta que cargue Angular.
const cssOf = html => (html.match(/<style[\s\S]*?<\/style>/g) || []).join('');
if (cssOf(es) !== cssOf(en)) console.warn('404: aviso, los estilos en línea de /404 y /en/404 no son iguales');

// 1) En <head>, justo después de <title>: si la URL es /en/..., marca el documento como
//    inglés y oculta <app-root> hasta que el script de más abajo ponga la versión en inglés.
const headScript =
  '<script>(function(){if(/^\\/en(\\/|$)/.test(location.pathname)){var d=document.documentElement;' +
  `d.lang="en";d.classList.add("nf-en");document.title=${JSON.stringify(enTitle).replace(/</g, '\\u003c')}}})();</script>` +
  '<style>html.nf-en app-root{visibility:hidden}</style>';

// 2) Después de </app-root>: la 404 en inglés y el script que la pone en pantalla.
//    El finally quita siempre la marca: la página nunca puede quedar oculta.
const swapScript =
  `<template id="nf-en">${enRoot.inner}</template>` +
  '<script>(function(){var d=document.documentElement,t=document.getElementById("nf-en");' +
  'try{if(d.classList.contains("nf-en")){var r=document.querySelector("app-root");if(r&&t)r.innerHTML=t.innerHTML}}' +
  'finally{if(t&&t.parentNode)t.parentNode.removeChild(t);d.classList.remove("nf-en")}})();</script>';

const rootClose = esRoot.end + '</app-root>'.length;
let out = es.slice(0, rootClose) + swapScript + es.slice(rootClose);
const titleEnd = out.indexOf('</title>') + '</title>'.length;
out = out.slice(0, titleEnd) + headScript + out.slice(titleEnd);

const target = join(DIST, '404.html');
writeFileSync(target, out);
console.log(`404: ${target} listo (español + inglés para /en/...)`);
