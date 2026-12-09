import { Component, OnDestroy, OnInit } from '@angular/core';
import { BlogDataService, BlogPost } from './blog-data.service';
import { SeoService } from '../seo.service';
import { LanguageService } from '../language.service';
import { SEO_COPY } from '../i18n/seo-copy';
import { blogPostPath, localizePath } from '../i18n/i18n-routes';
import { SITE_URL } from '../site.config';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit, OnDestroy {
  posts: BlogPost[] = [];
  featured: BlogPost | undefined;
  categories: string[] = [];
  category = '';

  constructor(private blog: BlogDataService, private seo: SeoService, private language: LanguageService) {}

  ngOnInit(): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    // /blog muestra los artículos en español y /en/blog los adaptados al inglés
    this.posts = this.blog.getRecentByDate(100, lang);
    this.featured = this.posts.find(p => p.featured) || this.posts[0];
    this.categories = Array.from(new Set(this.posts.map(p => p.category)));

    const path = localizePath('/blog', lang);
    this.seo.update({ ...copy.pages.blog, url: path });

    this.seo.setJsonLd('ld-blog', {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: copy.names.blog,
      url: this.seo.absolute(path),
      inLanguage: copy.inLanguage,
      blogPost: this.posts.map(p => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: this.seo.absolute(blogPostPath(p)),
        image: p.image,
        datePublished: p.dateISO,
        author: { '@type': 'Person', name: p.author }
      }))
    });
  }

  ngOnDestroy(): void {
    this.seo.removeJsonLd('ld-blog');
  }

  /** La imagen se muestra solo si es propia (las de stock quedan para compartir en redes). */
  ownImage(p: BlogPost): string | null {
    const prefix = `${SITE_URL}/`;
    return p.image.startsWith(prefix) ? p.image.slice(prefix.length) : null;
  }

  get list(): BlogPost[] {
    return this.posts.filter(p => p.slug !== this.featured?.slug && (!this.category || p.category === this.category));
  }
}
