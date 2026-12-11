import { PxFragment } from './px-fragment';

/**
 * pxPages (WP3): textos nuevos de las páginas internas (PLAN §2.5).
 * Archivo de WP3: solo WP3 lo edita. Una sola raíz (pxPages), mismas claves en ES y EN.
 * Uso: {{ 'pxPages.<clave>' | translate }}
 *
 * Las páginas internas conservan su contenido (translations.ts); aquí solo van textos de
 * accesibilidad que no se ven en pantalla.
 */
export const PX_PAGES = {
  es: {
    pxPages: {
      blogPost: {
        // nombre de la región con scroll que envuelve cada tabla de un artículo (lectores de pantalla)
        tableLabel: 'Tabla: se puede desplazar hacia los lados',
      },
    },
  },
  en: {
    pxPages: {
      blogPost: {
        tableLabel: 'Table: scrolls sideways',
      },
    },
  },
} satisfies PxFragment<'pxPages'>;
