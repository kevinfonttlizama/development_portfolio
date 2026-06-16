import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export interface SeoData {
  title: string;
  description: string;
  url?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  keywords?: string;
}

const SITE = {
  name: 'Fonttech',
  url: 'https://www.fonttech.cl',
  defaultImage: 'https://www.fonttech.cl/assets/og-image.jpg',
  logo: 'https://www.fonttech.cl/assets/FONTTECH_LOGO.jpg',
  twitter: '@fonttech_cl'
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private doc: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  update(data: SeoData): void {
    const fullTitle = data.title.includes('Fonttech') ? data.title : `${data.title} | Fonttech`;
    const url = data.url ? `${SITE.url}${data.url}` : SITE.url;
    const image = data.image || SITE.defaultImage;
    const type = data.type || 'website';

    this.title.setTitle(fullTitle);

    const tags: Array<{ name?: string; property?: string; content: string }> = [
      { name: 'description', content: data.description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: data.description },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: fullTitle },
      { property: 'og:site_name', content: SITE.name },
      { property: 'og:locale', content: 'es_CL' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: SITE.twitter },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: data.description },
      { name: 'twitter:image', content: image }
    ];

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
    if (data.tags) {
      data.tags.forEach(tag => tags.push({ property: 'article:tag', content: tag }));
    }

    tags.forEach(t => {
      const selector = t.name ? `name="${t.name}"` : `property="${t.property}"`;
      this.meta.updateTag(t, selector);
    });

    this.setCanonical(url);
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

  /** Organization schema – inject once globally. */
  organizationSchema(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
      logo: SITE.logo,
      sameAs: [
        'https://www.linkedin.com/company/fonttech',
        'https://www.instagram.com/fonttech.cl'
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+56-9-7962-4710',
        contactType: 'sales',
        areaServed: 'CL',
        availableLanguage: ['Spanish', 'English']
      }
    };
  }

  localBusinessSchema(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Fonttech',
      image: SITE.logo,
      '@id': SITE.url,
      url: SITE.url,
      telephone: '+56-9-7962-4710',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'CL'
      },
      areaServed: { '@type': 'Country', name: 'Chile' }
    };
  }

  /** WebSite schema with SearchAction (sitelinks search box). */
  websiteSchema(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: SITE.url,
      inLanguage: 'es-CL',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE.url}/blog?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    };
  }

  /** Breadcrumb schema. items: [{name, url}] in order. */
  breadcrumbSchema(items: Array<{ name: string; url: string }>): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`
      }))
    };
  }
}
