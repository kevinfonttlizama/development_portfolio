/**
 * Fragmentos de traducción del rediseño Píxeles (PLAN §2.1, "i18n fragments").
 *
 * Cada paquete escribe su texto nuevo en su propio archivo, nunca en translations.ts:
 *
 *   px-common.i18n.ts  → pxCommon  (WP0: CTA, WhatsApp, correo, accesibilidad, hero host, grupos)
 *   px-shell.i18n.ts   → pxShell   (WP1: header, footer, app shell)
 *   px-home.i18n.ts    → pxHome    (WP2: portada)
 *   px-pages.i18n.ts   → pxPages   (WP3: páginas internas)
 *   px-hero.i18n.ts    → pxHero    (WP4: concepto de hero elegido)
 *
 * Cada archivo exporta { es: { <raíz>: {...} }, en: { <raíz>: {...} } } con UNA sola raíz.
 * StaticTranslateLoader los mezcla con TRANSLATIONS en un objeto nuevo por idioma; en modo
 * desarrollo falla si una raíz choca con otra y avisa si ES y EN no tienen las mismas claves.
 * Mantener las mismas claves en ES y EN (paridad); si un texto no aplica en un idioma,
 * repetir el valor del otro.
 */
export type PxLang = 'es' | 'en';

/** Árbol de textos: hojas string (o listas) y ramas anidadas. */
export interface PxTree {
  readonly [key: string]: string | readonly string[] | PxTree | readonly PxTree[];
}

export type PxFragment<Root extends string> = {
  readonly [L in PxLang]: { readonly [R in Root]: PxTree };
};
