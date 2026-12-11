import { HeroConcept } from './hero-concept';

/**
 * Concepto de hero activo: la propuesta 1 "Recorrido guiado", elegida por el dueño el 2026-12-09
 * (fonttech-pixeles/hero-conceptos/ronda-2/1-recorrido; versión final en fonttech-pixeles/web).
 * WP4 es dueño de este archivo. Con null, el host (WP2) muestra el símbolo de la marca en el marco.
 *
 * - Archivos en src/assets/hero/1-recorrido-v1/ (carpeta versionada: Vercel los sirve como
 *   "immutable"; si cambian, van en una carpeta nueva, 1-recorrido-v2, y se cambia el id aquí).
 *   hero.js (mount), hero.css (la ventana) y los cuatro pósters.
 * - views: 0. El menú de módulos está dentro de la ventana (botones del propio concepto), así que
 *   el host no dibuja botones.
 * - frame: la ventana se dibuja a 880×560 y, en pantallas de 699 px o menos, a 350×470.
 * - Pósters: la vista Panel completa, sin cursor (lo mismo que el modo quieto), por idioma.
 *   Escritorio a 2× de 880×560 y teléfono a 2,2× de 350×470: nítidos a densidad 2 hasta un marco
 *   de 880 y de 385 px de ancho. WebP con transparencia en las esquinas de píxel. Se rehacen montando
 *   el módulo con movimiento reducido y capturando el marco a ese tamaño (script de WP4 fuera del
 *   repositorio: fonttech-rediseno/qa/wp4/posters.mjs).
 */
export const ACTIVE_HERO: HeroConcept | null = {
  id: '1-recorrido-v1',
  entry: 'hero.js',
  css: 'hero.css',
  needsWebGL2: false,
  views: 0,
  frame: { desktop: [880, 560], mobile: [350, 470] },
  posters: {
    es: {
      desktop: { src: 'assets/hero/1-recorrido-v1/poster-escritorio-es.webp', width: 1760, height: 1120 },
      mobile: { src: 'assets/hero/1-recorrido-v1/poster-movil-es.webp', width: 770, height: 1034 },
    },
    en: {
      desktop: { src: 'assets/hero/1-recorrido-v1/poster-escritorio-en.webp', width: 1760, height: 1120 },
      mobile: { src: 'assets/hero/1-recorrido-v1/poster-movil-en.webp', width: 770, height: 1034 },
    },
  },
};
