import type { PxArtName } from './px/px-glyphs';

/**
 * Los 12 servicios en cinco grupos, en el orden y con los dibujos del #servicios del diseño
 * (web/index.html L605-650). Las claves son los slugs en español de SERVICES_DATA
 * (services/services.data.ts, archivo congelado: no se toca; su campo `icon` ya no se usa).
 *
 * accent: el color del grupo, avanzando por el degradado de marca (cian → lavanda → lila).
 * Úsese como `--page-accent: var(<accentVar>)` en las páginas de servicio.
 * labelKey: el título del grupo en pxCommon.groups.
 * anchor: id de la fila del grupo en el #servicios de la portada (como en el diseño).
 */
export type ServiceGroupId = 'portal' | 'erp' | 'agent' | 'sim' | 'shield';
export type GroupAccent = 'cyan' | 'lav' | 'lilac';

export interface ServiceGroup {
  readonly id: ServiceGroupId;
  readonly art: PxArtName;
  readonly accent: GroupAccent;
  readonly accentVar: `--${GroupAccent}`;
  readonly labelKey: `pxCommon.groups.${ServiceGroupId}`;
  readonly anchor: string;
  readonly slugs: readonly string[];
}

export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    id: 'portal', art: 'portal', accent: 'cyan', accentVar: '--cyan', labelKey: 'pxCommon.groups.portal', anchor: 'svc-run',
    slugs: ['desarrollo-web', 'desarrollo-movil', 'software-escritorio'],
  },
  {
    id: 'erp', art: 'erp', accent: 'cyan', accentVar: '--cyan', labelKey: 'pxCommon.groups.erp', anchor: 'svc-connect',
    slugs: ['desarrollo-apis', 'devops-servidores', 'web-scraping'],
  },
  {
    id: 'agent', art: 'agent', accent: 'lav', accentVar: '--lav', labelKey: 'pxCommon.groups.agent', anchor: 'svc-ai',
    slugs: ['agentes-ia', 'ia-aplicada'],
  },
  {
    id: 'sim', art: 'sim', accent: 'lilac', accentVar: '--lilac', labelKey: 'pxCommon.groups.sim', anchor: 'svc-3d',
    slugs: ['desarrollo-3d'],
  },
  {
    id: 'shield', art: 'shield', accent: 'lilac', accentVar: '--lilac', labelKey: 'pxCommon.groups.shield', anchor: 'svc-decide',
    slugs: ['consultoria-tecnologica', 'pentesting', 'seo-posicionamiento'],
  },
];

/** slug ES → grupo. */
export const GROUP_BY_SLUG: Readonly<Record<string, ServiceGroup>> = Object.freeze(
  SERVICE_GROUPS.reduce<Record<string, ServiceGroup>>((acc, g) => {
    for (const s of g.slugs) acc[s] = g;
    return acc;
  }, {})
);

/** Grupo de un servicio por su slug en español (SERVICES_DATA[i].slug). */
export function groupOfService(slug: string | null | undefined): ServiceGroup | undefined {
  return slug ? GROUP_BY_SLUG[slug] : undefined;
}
