import { isDevMode } from '@angular/core';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { TRANSLATIONS } from './translations';
import { PX_COMMON } from './px/px-common.i18n';
import { PX_SHELL } from './px/px-shell.i18n';
import { PX_HOME } from './px/px-home.i18n';
import { PX_PAGES } from './px/px-pages.i18n';
import { PX_HERO } from './px/px-hero.i18n';

type Lang = 'es' | 'en';
type Tree = Record<string, unknown>;
type Fragment = Readonly<Record<Lang, Readonly<Tree>>>;

/** Fragmentos del rediseño (PLAN §2.1): cada uno aporta una sola raíz (pxCommon, pxShell...). */
const FRAGMENTS: ReadonlyArray<{ readonly file: string; readonly data: Fragment }> = [
  { file: 'px-common.i18n.ts', data: PX_COMMON },
  { file: 'px-shell.i18n.ts', data: PX_SHELL },
  { file: 'px-home.i18n.ts', data: PX_HOME },
  { file: 'px-pages.i18n.ts', data: PX_PAGES },
  { file: 'px-hero.i18n.ts', data: PX_HERO },
];

const isTree = (v: unknown): v is Tree => !!v && typeof v === 'object' && !Array.isArray(v);

/** Mezcla profunda en un objeto NUEVO: no toca `base` ni `extra`. */
function deepMerge(base: Tree, extra: Tree): Tree {
  const out: Tree = { ...base };
  for (const key of Object.keys(extra)) {
    const a = out[key];
    const b = extra[key];
    out[key] = isTree(a) && isTree(b) ? deepMerge(a, b) : b;
  }
  return out;
}

/** Rutas de hojas ("a.b.c") de un árbol, para comparar ES con EN. */
function leafPaths(node: unknown, prefix = '', acc: string[] = []): string[] {
  if (isTree(node)) {
    for (const key of Object.keys(node)) leafPaths(node[key], prefix ? `${prefix}.${key}` : key, acc);
  } else {
    acc.push(prefix);
  }
  return acc;
}

/**
 * Revisión de los fragmentos (en modo desarrollo la corre el loader):
 * - errores: un fragmento con más de una raíz, o una raíz que ya existe en translations.ts
 *   o en otro fragmento;
 * - paridad: claves que están en un idioma y no en el otro.
 */
export function checkFragments(): { errors: string[]; parity: string[] } {
  const errors: string[] = [];
  const parity: string[] = [];
  const owner = new Map<string, string>();
  for (const { file, data } of FRAGMENTS) {
    for (const lang of ['es', 'en'] as const) {
      const roots = Object.keys(data[lang] ?? {});
      if (roots.length !== 1) errors.push(`${file} (${lang}): debe tener una sola raíz y tiene ${roots.length}`);
      for (const root of roots) {
        if (root in (TRANSLATIONS[lang] ?? {})) errors.push(`${file}: la raíz "${root}" ya existe en translations.ts (${lang})`);
        const prev = owner.get(`${lang}:${root}`);
        if (prev && prev !== file) errors.push(`${file}: la raíz "${root}" ya la usa ${prev} (${lang})`);
        owner.set(`${lang}:${root}`, file);
      }
    }
    const es = new Set(leafPaths(data.es));
    const en = new Set(leafPaths(data.en));
    for (const p of es) if (!en.has(p)) parity.push(`${file}: falta en EN → ${p}`);
    for (const p of en) if (!es.has(p)) parity.push(`${file}: falta en ES → ${p}`);
  }
  return { errors, parity };
}

/**
 * Traducciones completas de un idioma: translations.ts + fragmentos, en un objeto nuevo
 * (TRANSLATIONS no se modifica). Para código que lee textos sin pasar por TranslateService,
 * p. ej. un JSON-LD armado en un componente: TRANSLATIONS[lang] no ve los fragmentos.
 */
export function mergedTranslations(lang: string): Tree {
  const l: Lang = lang === 'en' ? 'en' : 'es';
  let merged: Tree = { ...(TRANSLATIONS[l] as Tree) };
  for (const { data } of FRAGMENTS) merged = deepMerge(merged, data[l] as Tree);
  return merged;
}

/**
 * Carga las traducciones desde el bundle (sin HTTP). Funciona igual en browser
 * y en SSR/prerender, y resuelve de forma síncrona (of), evitando peticiones
 * de red que romperían el render del servidor.
 *
 * Rediseño Píxeles: devuelve translations.ts mezclado con los fragmentos de i18n/px/.
 * La mezcla se arma una vez por idioma en cada instancia (sin estado a nivel de módulo).
 * En modo desarrollo, un choque de raíces lanza un error y la falta de paridad ES/EN avisa.
 */
export class StaticTranslateLoader implements TranslateLoader {
  private readonly cache: Partial<Record<Lang, Tree>> = {};
  private checked = false;

  getTranslation(lang: string): Observable<any> {
    const l: Lang = lang === 'en' ? 'en' : 'es';
    if (!this.checked && isDevMode()) {
      this.checked = true;
      const { errors, parity } = checkFragments();
      if (errors.length) throw new Error('[i18n] Fragmentos inválidos:\n' + errors.join('\n'));
      if (parity.length) console.warn('[i18n] Claves sin par ES/EN:\n' + parity.join('\n'));
    }
    return of(this.cache[l] ??= mergedTranslations(l));
  }
}
