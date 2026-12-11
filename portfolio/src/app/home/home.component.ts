import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';
import { BlogDataService, BlogPost } from '../blog/blog-data.service';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { LanguageService } from '../language.service';
import { SITE_URL } from '../site.config';
import { ACTIVE_HERO } from '../hero/concept/active-hero';

/**
 * Portada (rediseño Píxeles, PLAN §2.3). Secciones, en orden: hero, franja de logos y datos,
 * para quién, servicios, cómo trabajamos, proyectos, por qué FontTech, guías y contacto.
 * Cada sección es un componente de home/sections; los textos nuevos están en i18n/px/px-home.i18n.ts.
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  /** Concepto de hero activo (null = símbolo de la marca en el marco). Lo define WP4 en active-hero.ts. */
  readonly activeHero = ACTIVE_HERO;
  latestPosts: BlogPost[] = [];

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
  }
}
