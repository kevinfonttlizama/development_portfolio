/**
 * Portafolio: proyectos reales y en línea.
 *
 * role:
 *   'built'  → lo desarrollamos nosotros (el sitio lo acredita en su footer).
 *            Tiene página de caso en /proyectos/:slug.
 *   'collab' → proyectos en los que hemos colaborado. Se muestran con enlace
 *            al sitio real y sin atribuirnos métricas ni autoría completa.
 *
 * Los textos (resumen, desafío, solución, destacados, leyendas de galería)
 * viven en i18n/translations.ts → projects.items.<slug>.
 */

export type ProjectRole = 'built' | 'collab';
export type ProjectCategory = 'ecommerce' | '3d' | 'education' | 'platform' | 'corporate' | 'marketing';

export interface ProjectItem {
  slug: string;
  name: string;
  url: string;
  domain: string;
  role: ProjectRole;
  categories: ProjectCategory[];
  /** Color de acento del proyecto (tarjetas, detalles). */
  color: string;
  /** Captura de escritorio 1200×750. */
  cover: string;
  /** Captura móvil 520×1040 (opcional). */
  mobile?: string;
  /** Imagen principal del caso (si difiere de la portada). */
  hero?: string;
  /** Galería del caso; leyendas en translations → projects.items.<slug>.gallery (mismo orden). */
  gallery?: string[];
  /** Servicios que el proyecto demuestra (slugs de services.data.ts). */
  services: string[];
  featured?: boolean;
}

const IMG = 'assets/images/proyectos/';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'catblack',
    name: 'Cat Black',
    url: 'https://catblackcl.cl',
    domain: 'catblackcl.cl',
    role: 'built',
    categories: ['ecommerce', '3d', 'education'],
    color: '#0ea5e9',
    cover: IMG + 'catblack-home.jpg',
    mobile: IMG + 'catblack-mobile.jpg',
    hero: IMG + 'cb-3d-banco-automotriz.jpg',
    gallery: [IMG + 'catblack-home.jpg', IMG + 'catblack-academia.jpg', IMG + 'catblack-simuladores.jpg'],
    services: ['desarrollo-3d', 'desarrollo-web', 'seo-posicionamiento'],
    featured: true
  },
  {
    slug: 'codestore',
    name: 'CodeStore',
    url: 'https://codestore.cl',
    domain: 'codestore.cl',
    role: 'built',
    categories: ['platform'],
    color: '#60a5fa',
    cover: IMG + 'codestore-home.jpg',
    mobile: IMG + 'codestore-mobile.jpg',
    gallery: [IMG + 'codestore-home.jpg'],
    services: ['desarrollo-web', 'seo-posicionamiento']
  },
  {
    slug: 'patagonia-integral-fix',
    name: 'Patagonia Integral Fix',
    url: 'https://patagoniaintegralfix.com',
    domain: 'patagoniaintegralfix.com',
    role: 'built',
    categories: ['corporate'],
    color: '#2dd4bf',
    cover: IMG + 'patagonia-home.jpg',
    mobile: IMG + 'patagonia-mobile.jpg',
    gallery: [IMG + 'patagonia-home.jpg'],
    services: ['desarrollo-web', 'seo-posicionamiento']
  },
  {
    slug: 'promo-castrol',
    name: 'Promo Castrol',
    url: 'https://promocastrol.cl',
    domain: 'promocastrol.cl',
    role: 'collab',
    categories: ['marketing'],
    color: '#16a34a',
    cover: IMG + 'castrol-home.jpg',
    services: ['desarrollo-web']
  },
  {
    slug: 'ushop',
    name: 'Ushop',
    url: 'https://cotizador.ushop.cl',
    domain: 'cotizador.ushop.cl',
    role: 'collab',
    categories: ['ecommerce'],
    color: '#dc2626',
    cover: IMG + 'ushop-home.jpg',
    services: ['desarrollo-web']
  },
  {
    slug: 'worklite',
    name: 'Worklite',
    url: 'https://worklite.cl',
    domain: 'worklite.cl',
    role: 'collab',
    categories: ['platform'],
    color: '#22b8d8',
    cover: IMG + 'worklite-home.jpg',
    services: ['desarrollo-web']
  },
  {
    slug: 'kursos',
    name: 'Kursos',
    url: 'https://kursos.cl',
    domain: 'kursos.cl',
    role: 'collab',
    categories: ['education', 'platform'],
    color: '#2563eb',
    cover: IMG + 'kursos-home.jpg',
    services: ['desarrollo-web']
  },
  {
    slug: 'aerotest',
    name: 'AeroTest',
    url: 'https://aerotest.cl',
    domain: 'aerotest.cl',
    role: 'collab',
    categories: ['education'],
    color: '#3b82f6',
    cover: IMG + 'aerotest-home.jpg',
    services: ['desarrollo-web']
  },
  {
    slug: 'nauticatest',
    name: 'NáuticaTest',
    url: 'https://nauticatest.cl',
    domain: 'nauticatest.cl',
    role: 'collab',
    categories: ['education'],
    color: '#0284c7',
    cover: IMG + 'nauticatest-home.jpg',
    services: ['desarrollo-web']
  }
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['ecommerce', '3d', 'education', 'platform', 'corporate', 'marketing'];

export function projectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find(p => p.slug === slug);
}

/**
 * Simuladores 3D publicados en Cat Black Academia (capturas propias del sitio).
 * Nombres en translations → sims.<code>.
 */
export interface Simulator { code: string; img: string; }

export const CATBLACK_SIMULATORS: Simulator[] = [
  { code: 'ot01', img: IMG + 'cb-3d-ot01.jpg' },
  { code: 'ot02', img: IMG + 'cb-3d-ot02-vacio.jpg' },
  { code: 'ot03', img: IMG + 'cb-3d-ot03-carga.jpg' },
  { code: 'ot04', img: IMG + 'cb-3d-ot04-auto.jpg' },
  { code: 'ot05', img: IMG + 'cb-3d-ot05-suv.jpg' },
  { code: 'ot10', img: IMG + 'cb-3d-ot10-split.jpg' },
  { code: 'ot11', img: IMG + 'cb-3d-ot11-split.jpg' },
  { code: 'ot12', img: IMG + 'cb-3d-ot12-limpieza.jpg' },
  { code: 'ot14', img: IMG + 'cb-3d-ot14-r32.jpg' },
  { code: 'ot20', img: IMG + 'cb-3d-ot20-compresor.jpg' },
  { code: 'ot40', img: IMG + 'cb-3d-ot40-vrf.jpg' },
  { code: 'ot41', img: IMG + 'cb-3d-ot41-vrf.jpg' }
];

export const CATBLACK_SIMULATORS_URL = 'https://catblackcl.cl/catblack-academia/simuladores';
