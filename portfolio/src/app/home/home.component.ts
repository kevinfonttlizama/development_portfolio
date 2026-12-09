import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SeoService } from '../seo.service';
import { BlogDataService, BlogPost } from '../blog/blog-data.service';
import {
  CATBLACK_SIMULATORS, CATBLACK_SIMULATORS_URL, PROJECTS, ProjectItem, Simulator
} from '../projects/projects.data';
import { TRANSLATIONS } from '../i18n/translations';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { LanguageService } from '../language.service';
import { SITE_URL } from '../site.config';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  latestPosts: BlogPost[] = [];
  openFaq: number | null = 0;

  /** Proyectos propios que se muestran en la portada: CodeStore y Cat Black. */
  builtProjects: ProjectItem[] = ['codestore', 'catblack']
    .map(slug => PROJECTS.find(p => p.slug === slug))
    .filter((p): p is ProjectItem => !!p);
  collabs: ProjectItem[] = PROJECTS.filter(p => p.role === 'collab');
  sims: Simulator[] = CATBLACK_SIMULATORS;
  simsUrl = CATBLACK_SIMULATORS_URL;

  @ViewChild('rail') railRef?: ElementRef<HTMLElement>;

  constructor(private seo: SeoService, private blog: BlogDataService, private language: LanguageService) {}

  ngOnInit(): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    this.seo.update({
      ...copy.pages.home,
      url: localizePath('/', lang),
      image: `${SITE_URL}/assets/${copy.ogImages.home}`,
      imageAlt: copy.ogAlt.home
    });
    this.seo.setJsonLd('ld-org', this.seo.organizationSchema());
    this.seo.setJsonLd('ld-business', this.seo.localBusinessSchema());
    this.seo.setJsonLd('ld-website', this.seo.websiteSchema());
    this.seo.setJsonLd('ld-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (TRANSLATIONS[lang].home.faqs as Array<{ q: string; a: string }>).map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });

    // sin artículos de precios en la portada: cada proyecto se cotiza a medida
    this.latestPosts = this.blog.getRecentByDate(100, lang)
      .filter(p => !p.pricing)
      .slice(0, 3);
  }

  ngOnDestroy(): void {
    // al salir de la portada se quitan sus datos estructurados: si no, quedarían en
    // las páginas siguientes (y en el idioma anterior tras cambiar de idioma)
    this.seo.removeJsonLd('ld-org');
    this.seo.removeJsonLd('ld-business');
    this.seo.removeJsonLd('ld-website');
    this.seo.removeJsonLd('ld-faq');
  }

  toggleFaq(i: number): void { this.openFaq = this.openFaq === i ? null : i; }

  simLabel(code: string): string {
    return code.replace(/^ot(\d+)$/i, 'OT-$1');
  }

  scrollRail(dir: 1 | -1): void {
    const el = this.railRef?.nativeElement;
    if (!el) return;
    // avanza una vista completa (el scroll-snap la deja alineada)
    el.scrollBy({ left: dir * (el.clientWidth + 16), behavior: 'smooth' });
  }
}
