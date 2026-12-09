import { Injectable, Inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SERVICES_DATA } from './services/services.data';
import { TRANSLATIONS } from './i18n/translations';
import { SEO_COPY } from './i18n/seo-copy';
import { alternateOf, localizePath } from './i18n/i18n-routes';
import { LanguageService } from './language.service';
import { SITE_URL } from './site.config';

export interface SeoData {
  title: string;
  description: string;
  /** Ruta de la página (en su idioma): '/servicios/desarrollo-web', '/en/services/web-development'. */
  url?: string;
  image?: string;
  /** og:image:alt. Sin valor: el texto de la tarjeta por defecto, o el título de la página si hay otra imagen. */
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  keywords?: string;
  /** Por defecto "index, follow, max-image-preview:large". */
  robots?: string;
}

const SITE = {
  name: 'FontTech',
  url: SITE_URL,
  logo: `${SITE_URL}/assets/FONTTECH_LOGO.jpg`,
  twitter: '@fonttech_cl',
  phone: '+56-9-7962-4710',
  email: 'contacto@fonttech.dev'
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private title: Title,
    private meta: Meta,
    private language: LanguageService,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  /** URL absoluta de una ruta del sitio. */
  absolute(path: string): string {
    return path.startsWith('http') ? path : `${SITE.url}${path === '/' ? '/' : path}`;
  }

  update(data: SeoData): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    const fullTitle = data.title.includes(SITE.name) ? data.title : `${data.title} | ${SITE.name}`;
    const path = data.url || localizePath('/', lang);
    const url = this.absolute(path);
    const image = data.image || `${SITE.url}/assets/${copy.ogImages.home}`;
    const imageAlt = data.imageAlt || (data.image ? fullTitle : copy.ogAlt.home);
    const type = data.type || 'website';
    const robots = data.robots || 'index, follow, max-image-preview:large';

    this.title.setTitle(fullTitle);

    const tags: Array<{ name?: string; property?: string; content: string }> = [
      { name: 'description', content: data.description },
      { name: 'robots', content: robots },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: data.description },
      { property: 'og:image', content: image },
      { property: 'og:image:secure_url', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { property: 'og:site_name', content: SITE.name },
      { property: 'og:locale', content: copy.ogLocale },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: SITE.twitter },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: data.description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt }
    ];

    // Solo las tarjetas OG propias miden 1200×630; para otras imágenes no declaramos tamaño.
    if (!/\/og-[\w-]+\.jpg$/.test(image)) {
      const drop = ['og:image:width', 'og:image:height'];
      for (let i = tags.length - 1; i >= 0; i--) {
        if (drop.includes(tags[i].property || '')) tags.splice(i, 1);
      }
      drop.forEach(p => this.meta.removeTag(`property="${p}"`));
    }

    if (data.keywords) tags.push({ name: 'keywords', content: data.keywords });
    if (data.author) tags.push({ name: 'author', content: data.author });
    if (type === 'article' && data.publishedTime) {
      tags.push({ property: 'article:published_time', content: data.publishedTime });
    }
    if (type === 'article' && data.modifiedTime) {
      tags.push({ property: 'article:modified_time', content: data.modifiedTime });
    }
    if (type === 'article' && data.author) {
      tags.push({ property: 'article:author', content: data.author });
    }

    // quitar etiquetas de artículo que hayan quedado de una página anterior
    ['article:published_time', 'article:modified_time', 'article:author'].forEach(p => {
      if (!tags.some(t => t.property === p)) this.meta.removeTag(`property="${p}"`);
    });
    this.meta.getTags('property="article:tag"').forEach(el => el.remove());
    if (type === 'article' && data.tags) {
      data.tags.forEach(tag => this.meta.addTag({ property: 'article:tag', content: tag }));
    }
    if (!data.keywords) this.meta.removeTag('name="keywords"');
    if (!data.author) this.meta.removeTag('name="author"');

    tags.forEach(t => {
      const selector = t.name ? `name="${t.name}"` : `property="${t.property}"`;
      this.meta.updateTag(t, selector);
    });

    this.setCanonical(url);
    this.setAlternates(path, /noindex/i.test(robots));
  }

  setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.doc.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /**
   * hreflang: si la página existe en los dos idiomas, cada versión declara a ambas
   * (es, en) y x-default → inglés, la versión para quien no habla ninguno de los dos.
   * Las páginas que solo existen en un idioma (o con noindex) no llevan hreflang.
   */
  private setAlternates(path: string, noindex: boolean): void {
    Array.from(this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]')).forEach(el => el.remove());
    const es = alternateOf(path, 'es');
    const en = alternateOf(path, 'en');
    const both = !noindex && es.exact && en.exact;

    if (both) {
      const add = (hreflang: string, href: string) => {
        const link = this.doc.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', hreflang);
        link.setAttribute('href', this.absolute(href));
        this.doc.head.appendChild(link);
      };
      add('es', es.path);
      add('en', en.path);
      add('x-default', en.path);
    }

    const other = SEO_COPY[this.language.current === 'es' ? 'en' : 'es'].ogLocale;
    if (both) {
      this.meta.updateTag({ property: 'og:locale:alternate', content: other }, 'property="og:locale:alternate"');
    } else {
      this.meta.removeTag('property="og:locale:alternate"');
    }
  }

  setJsonLd(id: string, data: object): void {
    const existing = this.doc.getElementById(id);
    if (existing) existing.remove();
    const script = this.doc.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }

  removeJsonLd(id: string): void {
    const existing = this.doc.getElementById(id);
    if (existing) existing.remove();
  }

  /** Organization: identidad de la marca (la misma entidad en los dos idiomas). */
  organizationSchema(): object {
    const copy = SEO_COPY[this.language.current];
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: SITE.logo,
      description: copy.org.description,
      email: SITE.email,
      knowsAbout: copy.org.knowsAbout,
      areaServed: 'Worldwide',
      sameAs: [
        'https://www.linkedin.com/company/fonttech',
        'https://www.instagram.com/fonttech.cl'
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        email: SITE.email,
        contactType: 'sales',
        availableLanguage: ['Spanish', 'English']
      }
    };
  }

  /** ProfessionalService con el catálogo de servicios (sin precios: cada proyecto se cotiza a medida). */
  localBusinessSchema(): object {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    const items = TRANSLATIONS[lang].serviceItems;
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
      description: copy.org.description,
      image: SITE.logo,
      logo: SITE.logo,
      url: SITE.url,
      telephone: SITE.phone,
      email: SITE.email,
      address: { '@type': 'PostalAddress', addressCountry: 'CL' },
      areaServed: 'Worldwide',
      knowsAbout: copy.org.knowsAbout,
      parentOrganization: { '@id': `${SITE.url}/#organization` },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: copy.names.offerCatalog,
        itemListElement: SERVICES_DATA.map(s => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: items[s.slug]?.title,
            description: items[s.slug]?.description,
            url: this.absolute(localizePath(`/servicios/${s.slug}`, lang))
          }
        }))
      }
    };
  }

  websiteSchema(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      inLanguage: ['es', 'en'],
      publisher: { '@id': `${SITE.url}/#organization` }
    };
  }

  /** Breadcrumb schema. items: [{name, url}] en orden; url = ruta en el idioma de la página. */
  breadcrumbSchema(items: Array<{ name: string; url: string }>): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: this.absolute(item.url)
      }))
    };
  }
}
