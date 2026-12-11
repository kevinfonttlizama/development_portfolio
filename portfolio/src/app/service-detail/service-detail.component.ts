import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SERVICES_DATA, ServiceItem, contactQueryFor } from '../services/services.data';
import { CATBLACK_SIMULATORS, CATBLACK_SIMULATORS_URL, ProjectItem, Simulator, projectBySlug } from '../projects/projects.data';
import { SeoService } from '../seo.service';
import { TRANSLATIONS } from '../i18n/translations';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { LanguageService } from '../language.service';
import { SITE_URL } from '../site.config';
import { groupOfService } from '../shared/service-groups';
import { PxArtName } from '../shared/px/px-glyphs';

@Component({
  selector: 'app-service-detail',
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.scss']
})
export class ServiceDetailComponent implements OnInit, OnDestroy {
  service: ServiceItem | undefined;
  related: ServiceItem[] = [];
  proof: ProjectItem[] = [];
  /** Parámetro del botón "Cotizar": ?tipo=… en español, ?type=… en inglés. */
  contactQuery: Record<string, string> = { tipo: 'web' };
  sims: Simulator[] = CATBLACK_SIMULATORS.slice(0, 6);
  simsUrl = CATBLACK_SIMULATORS_URL;
  /** Dibujo de píxeles y color del grupo del servicio (shared/service-groups.ts). */
  art: PxArtName = 'portal';
  accent = 'var(--cyan)';
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe(p => {
      const lang = this.language.current;
      const slug = p.get('slug') || '';
      // en inglés la URL lleva el slug traducido (/en/services/web-development)
      this.service = SERVICES_DATA.find(s => (lang === 'en' ? s.en.slug : s.slug) === slug);
      if (!this.service) { this.router.navigate([localizePath('/servicios', lang)], { replaceUrl: true }); return; }
      const s = this.service;
      this.contactQuery = contactQueryFor(s, lang);
      this.art = this.artOf(s.slug);
      this.accent = `var(${groupOfService(s.slug)?.accentVar ?? '--cyan'})`;
      const samePillar = SERVICES_DATA.filter(x => x.slug !== s.slug && x.pillar === s.pillar);
      const others = SERVICES_DATA.filter(x => x.slug !== s.slug && x.pillar !== s.pillar);
      this.related = [...samePillar, ...others].slice(0, 3);
      this.proof = (s.projects || [])
        .map(ps => projectBySlug(ps))
        .filter((x): x is ProjectItem => !!x);
      this.applySeo(s);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.seo.removeJsonLd('ld-service');
    this.seo.removeJsonLd('ld-faq');
    this.seo.removeJsonLd('ld-breadcrumb');
  }

  simLabel(code: string): string {
    return code.replace(/^ot(\d+)$/i, 'OT-$1');
  }

  /** Dibujo del grupo al que pertenece un servicio (por su slug en español). */
  artOf(slug: string): PxArtName {
    return groupOfService(slug)?.art ?? 'portal';
  }

  private applySeo(s: ServiceItem): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    const t = TRANSLATIONS[lang].serviceItems[s.slug] || {};
    const path = localizePath(`/servicios/${s.slug}`, lang);
    const meta = lang === 'en' ? s.en : s;
    this.seo.update({
      title: meta.metaTitle,
      description: meta.metaDescription,
      url: path,
      image: s.slug === 'desarrollo-3d' ? `${SITE_URL}/assets/${copy.ogImages.threeD}` : undefined,
      imageAlt: s.slug === 'desarrollo-3d' ? copy.ogAlt.threeD : undefined,
      keywords: meta.keywords
    });

    const service: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: t.title,
      serviceType: t.title,
      description: t.description,
      url: this.seo.absolute(path),
      provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'FontTech', url: SITE_URL },
      areaServed: 'Worldwide'
    };
    if (this.proof.length) {
      service['subjectOf'] = this.proof.map(p => ({
        '@type': 'CreativeWork',
        name: p.name,
        url: p.role === 'built' ? this.seo.absolute(localizePath(`/proyectos/${p.slug}`, lang)) : p.url
      }));
    }
    this.seo.setJsonLd('ld-service', service);

    const faq = t.faq as Array<{ q: string; a: string }> | undefined;
    if (faq?.length) {
      this.seo.setJsonLd('ld-faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    } else {
      this.seo.removeJsonLd('ld-faq');
    }
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: copy.crumbs.home, url: localizePath('/', lang) },
      { name: copy.crumbs.services, url: localizePath('/servicios', lang) },
      { name: t.title, url: path }
    ]));
  }
}
