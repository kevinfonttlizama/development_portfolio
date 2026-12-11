import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SeoService } from '../seo.service';
import {
  CATBLACK_SIMULATORS, CATBLACK_SIMULATORS_URL, PROJECTS, ProjectItem, Simulator, projectBySlug
} from '../projects/projects.data';
import { SERVICES_DATA, ServiceItem } from '../services/services.data';
import { TRANSLATIONS } from '../i18n/translations';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { LanguageService } from '../language.service';
import { SITE_URL } from '../site.config';
import { groupOfService } from '../shared/service-groups';
import { PxArtName } from '../shared/px/px-glyphs';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss']
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  project?: ProjectItem;
  next?: ProjectItem;
  services: ServiceItem[] = [];
  hasStats = false;
  sims: Simulator[] = CATBLACK_SIMULATORS;
  simsUrl = CATBLACK_SIMULATORS_URL;
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe(pm => {
      const lang = this.language.current;
      const slug = pm.get('slug') || '';
      const p = projectBySlug(slug);
      // solo los proyectos propios tienen página de caso
      if (!p || p.role !== 'built') { this.router.navigate([localizePath('/proyectos', lang)], { replaceUrl: true }); return; }
      this.project = p;
      const built = PROJECTS.filter(x => x.role === 'built');
      this.next = built[(built.indexOf(p) + 1) % built.length];
      this.services = p.services
        .map(s => SERVICES_DATA.find(x => x.slug === s))
        .filter((s): s is ServiceItem => !!s);
      this.hasStats = Array.isArray(TRANSLATIONS[lang].projects.items[p.slug]?.stats);
      this.applySeo(p);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.seo.removeJsonLd('ld-project');
    this.seo.removeJsonLd('ld-breadcrumb');
  }

  simLabel(code: string): string {
    return code.replace(/^ot(\d+)$/i, 'OT-$1');
  }

  /** Dibujo de píxeles del grupo de un servicio (shared/service-groups.ts). */
  artOf(slug: string): PxArtName {
    return groupOfService(slug)?.art ?? 'portal';
  }

  private applySeo(p: ProjectItem): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    const t = TRANSLATIONS[lang].projects.items[p.slug] || {};
    const path = localizePath(`/proyectos/${p.slug}`, lang);
    const image = `${SITE_URL}/${p.hero || p.cover}`;
    const title = copy.projectTitles[p.slug] || `${p.name}: ${t.tagline}`;
    this.seo.update({
      title,
      description: copy.projectDescriptions?.[p.slug] || t.summary,
      url: path,
      image,
      keywords: copy.projectKeywords[p.slug] || copy.projectKeywordsFallback(p.name)
    });
    this.seo.setJsonLd('ld-project', {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.name,
      headline: title,
      description: t.summary,
      url: this.seo.absolute(path),
      sameAs: p.url,
      image,
      inLanguage: copy.inLanguage,
      creator: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'FontTech', url: SITE_URL },
      about: this.services.map(s => TRANSLATIONS[lang].serviceItems[s.slug]?.title).filter(Boolean)
    });
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: copy.crumbs.home, url: localizePath('/', lang) },
      { name: copy.crumbs.projects, url: localizePath('/proyectos', lang) },
      { name: p.name, url: path }
    ]));
  }
}
