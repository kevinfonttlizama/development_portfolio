import { PxFragment } from './px-fragment';

/**
 * pxShell (WP1): textos nuevos del header, el footer y el app shell (PLAN §2.2).
 * Archivo de WP1: solo WP1 lo edita. Una sola raíz (pxShell), mismas claves en ES y EN.
 * Uso: {{ 'pxShell.<clave>' | translate }}
 *
 * Lo demás del shell reutiliza claves que ya existían (nav.*, footer.*, langSuggest.*) o
 * compartidas (pxCommon.cta.meet, pxCommon.wa.meet, pxCommon.newTab, pxCommon.skip).
 */
export const PX_SHELL = {
  es: {
    pxShell: {
      // nombre accesible del logo (enlace a la portada), en el header y en el footer
      brand: 'FontTech, inicio',
      footer: {
        tagline: 'FontTech · Software, IA y 3D a medida.',
        // alcance, con el ícono de globo
        reach: 'Desde Chile, para clientes de todo el mundo.',
        navLabel: 'Pie de página',
        // crédito del personaje que pasea por el sitio y su botón para ocultarlo o mostrarlo
        claudeCredit: 'Programado junto a Claude',
        hideClaude: 'Ocultar a Claude',
        showClaude: 'Mostrar a Claude',
      },
    },
  },
  en: {
    pxShell: {
      brand: 'FontTech, home',
      footer: {
        tagline: 'FontTech · Custom software, AI and 3D.',
        reach: 'Based in Chile, for clients around the world.',
        navLabel: 'Footer',
        claudeCredit: 'Built alongside Claude',
        hideClaude: 'Hide Claude',
        showClaude: 'Show Claude',
      },
    },
  },
} satisfies PxFragment<'pxShell'>;
