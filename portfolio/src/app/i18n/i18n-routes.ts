import { AppLang } from './translations';
import { SERVICES_DATA } from '../services/services.data';
import { PROJECTS } from '../projects/projects.data';
import { BLOG_POSTS_EN } from '../blog/blog-posts.en';

/**
 * Direcciones por idioma.
 *
 * El español vive en la raíz (/servicios/desarrollo-web) y el inglés bajo /en,
 * con slugs traducidos (/en/services/web-development). Cada idioma tiene así sus
 * propias URLs, y Google puede indexar las dos versiones por separado.
 *
 * En plantillas y en código se escriben siempre las rutas en español; el pipe
 * `loc` (o localizePath) las convierte al idioma de la página actual.
 */

export const EN_PREFIX = '/en';

/** Primer segmento de cada sección: español → inglés. */
const SECTION_EN: Record<string, string> = {
  proyectos: 'projects',
  servicios: 'services',
  blog: 'blog',
  contacto: 'contact',
  '404': '404'
};

/** Slugs de servicios y artículos: español → inglés (los proyectos usan el mismo slug). */
const SERVICE_EN: Record<string, string> = Object.fromEntries(SERVICES_DATA.map(s => [s.slug, s.en.slug]));
const BLOG_EN: Record<string, string> = Object.fromEntries(BLOG_POSTS_EN.map(p => [p.esSlug || '', p.slug]));
/** Solo los proyectos propios tienen página de caso. */
const CASE_SLUGS = new Set(PROJECTS.filter(p => p.role === 'built').map(p => p.slug));

const SECTION_ES = invert(SECTION_EN);
const SERVICE_ES = invert(SERVICE_EN);
const BLOG_ES = invert(BLOG_EN);

/** Ruta equivalente en otro idioma. `exact` es false si esa página no existe en ese idioma. */
export interface AltPath { path: string; exact: boolean; }

/** Idioma de una URL: /en y /en/... son inglés; todo lo demás, español. */
export function langOfPath(url: string): AppLang {
  // primer segmento como lo ve el router: sin parámetros de matriz (;x=1) y decodificado
  let first = (segments(split(url).path)[0] || '').split(';')[0];
  try { first = decodeURIComponent(first); } catch { /* URL mal formada: se deja igual */ }
  return '/' + first === EN_PREFIX ? 'en' : 'es';
}

/**
 * Equivalente de una URL (en cualquiera de los dos idiomas) en `lang`, sin ?query ni #hash.
 * Si la página no existe en ese idioma (un artículo que solo está en español),
 * devuelve la sección más cercana con exact = false.
 */
export function alternateOf(url: string, lang: AppLang): AltPath {
  const path = normalize(split(url).path);
  if (langOfPath(path) === lang) return { path, exact: true };
  return lang === 'en' ? esToEn(path) : enToEs(path);
}

/**
 * Ruta → misma página en `lang`, conservando ?query y #hash. Pensada para los
 * enlaces internos, que se escriben en español: localizePath('/contacto', 'en') = '/en/contact'.
 */
export function localizePath(url: string, lang: AppLang): string {
  const { rest } = split(url);
  return alternateOf(url, lang).path + rest;
}

/** Ruta en español de la misma página (para lógica que solo conoce las rutas en español). */
export function toSpanishPath(url: string): string {
  return alternateOf(url, 'es').path;
}

/** Ruta de un artículo del blog según su idioma. */
export function blogPostPath(post: { slug: string; lang?: AppLang }): string {
  return post.lang === 'en' ? `${EN_PREFIX}/blog/${post.slug}` : `/blog/${post.slug}`;
}

function esToEn(path: string): AltPath {
  const [section, slug, ...extra] = segments(path);
  if (!section) return { path: EN_PREFIX, exact: true };
  const sec = own(SECTION_EN, section);
  if (!sec) return { path: EN_PREFIX, exact: false };
  const base = `${EN_PREFIX}/${sec}`;
  if (!slug) return { path: base, exact: true };
  if (extra.length) return { path: base, exact: false };

  const en = section === 'servicios' ? own(SERVICE_EN, slug)
    : section === 'blog' ? own(BLOG_EN, slug)
    : section === 'proyectos' && CASE_SLUGS.has(slug) ? slug
    : undefined;
  return en ? { path: `${base}/${en}`, exact: true } : { path: base, exact: false };
}

function enToEs(path: string): AltPath {
  const [, section, slug, ...extra] = segments(path);
  if (!section) return { path: '/', exact: true };
  const sec = own(SECTION_ES, section);
  if (!sec) return { path: '/', exact: false };
  const base = `/${sec}`;
  if (!slug) return { path: base, exact: true };
  if (extra.length) return { path: base, exact: false };

  const es = section === 'services' ? own(SERVICE_ES, slug)
    : section === 'blog' ? own(BLOG_ES, slug)
    : section === 'projects' && CASE_SLUGS.has(slug) ? slug
    : undefined;
  return es ? { path: `${base}/${es}`, exact: true } : { path: base, exact: false };
}

function split(url: string): { path: string; rest: string } {
  const i = url.search(/[?#]/);
  return i < 0 ? { path: url, rest: '' } : { path: url.slice(0, i), rest: url.slice(i) };
}

function segments(path: string): string[] {
  return path.split('/').filter(Boolean);
}

/** Sin barras repetidas ni barra final: '/en/services/' → '/en/services'. */
function normalize(path: string): string {
  return '/' + segments(path).join('/');
}

/**
 * Lee un mapa solo por sus claves propias. Sin esto, una URL como /constructor o
 * /toString encontraría los miembros heredados de Object y se trataría como una
 * página con traducción.
 */
function own(map: Record<string, string>, key: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;
}

function invert(map: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
}
