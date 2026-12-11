import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';
import { PILLARS, Pillar, PillarInfo, ServiceItem, servicesByPillar, SERVICES_DATA } from '../services/services.data';
import { PxArtName } from '../shared/px/px-glyphs';
import { TRANSLATIONS } from '../i18n/translations';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { LanguageService } from '../language.service';

interface PillarBlock { info: PillarInfo; art: PxArtName; services: ServiceItem[]; }

/** Dibujo de píxeles de cada pilar (reemplaza al campo `icon` de services.data.ts, que ya no se usa). */
const PILLAR_ART: Record<Pillar, PxArtName> = { dev: 'portal', ai: 'agent', '3d': 'sim', consult: 'shield' };

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.scss']
})
export class ServicesPageComponent implements OnInit, OnDestroy {
  blocks: PillarBlock[] = PILLARS.map(info => ({ info, art: PILLAR_ART[info.key], services: servicesByPillar(info.key) }));
  /** Prefijo del ancla de cada bloque: #pilar-dev en español, #pillar-dev en inglés. */
  anchorPrefix = 'pilar-';

  constructor(private seo: SeoService, private language: LanguageService) {}

  ngOnInit(): void {
    const lang = this.language.current;
    this.anchorPrefix = lang === 'en' ? 'pillar-' : 'pilar-';
    const copy = SEO_COPY[lang];
    this.seo.update({ ...copy.pages.services, url: localizePath('/servicios', lang) });

    const items = TRANSLATIONS[lang].serviceItems;
    this.seo.setJsonLd('ld-services', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: copy.names.servicesList,
      itemListElement: SERVICES_DATA.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: this.seo.absolute(localizePath(`/servicios/${s.slug}`, lang)),
        name: items[s.slug]?.title
      }))
    });
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: copy.crumbs.home, url: localizePath('/', lang) },
      { name: copy.crumbs.services, url: localizePath('/servicios', lang) }
    ]));
  }

  /** Salta al bloque del pilar sin cambiar de ruta (href="#…" iría al inicio por el <base href>). */
  jump(ev: MouseEvent, key: string): void {
    // Ctrl/Cmd/Shift + clic: se deja al navegador abrir el enlace en otra pestaña o ventana
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
    const el = typeof document !== 'undefined' ? document.getElementById(this.anchorPrefix + key) : null;
    if (!el) return;
    ev.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  ngOnDestroy(): void {
    this.seo.removeJsonLd('ld-services');
    this.seo.removeJsonLd('ld-breadcrumb');
  }
}
