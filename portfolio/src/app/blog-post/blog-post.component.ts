import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogDataService, BlogPost } from '../blog/blog-data.service';
import { SeoService } from '../seo.service';
import { LanguageService } from '../language.service';
import { Subscription } from 'rxjs';
import { SEO_COPY } from '../i18n/seo-copy';
import { blogPostPath, localizePath } from '../i18n/i18n-routes';
import { SITE_URL } from '../site.config';

@Component({
  selector: 'app-blog-post',
  templateUrl: './blog-post.component.html',
  styleUrls: ['./blog-post.component.scss']
})
export class BlogPostComponent implements OnInit, OnDestroy {
  post: BlogPost | undefined;
  related: BlogPost[] = [];
  heroImage: string | null = null;
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blog: BlogDataService,
    private seo: SeoService,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe(p => {
      const lang = this.language.current;
      const slug = p.get('slug') || '';
      this.post = this.blog.getPostBySlug(slug, lang);
      if (!this.post) { this.router.navigate([localizePath('/blog', lang)], { replaceUrl: true }); return; }
      const post = this.post;
      const all = this.blog.getRecentByDate(100, lang);
      this.related = all.filter(x => x.slug !== post.slug && x.category === post.category).slice(0, 3);
      if (this.related.length < 3) {
        const extras = all.filter(x => x.slug !== post.slug && !this.related.includes(x)).slice(0, 3 - this.related.length);
        this.related = [...this.related, ...extras];
      }
      const prefix = `${SITE_URL}/`;
      this.heroImage = post.image.startsWith(prefix) ? post.image.slice(prefix.length) : null;
      this.applySeo(post);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.seo.removeJsonLd('ld-article');
    this.seo.removeJsonLd('ld-breadcrumb');
  }

  /** Los enlaces internos dentro del artículo navegan con el router (sin recargar la página). */
  onBodyClick(ev: MouseEvent): void {
    const a = (ev.target as HTMLElement | null)?.closest?.('a');
    const href = a?.getAttribute('href') || '';
    if (!a || !href.startsWith('/') || href.startsWith('//') || a.target === '_blank') return;
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button !== 0) return;
    ev.preventDefault();
    this.router.navigateByUrl(href);
  }

  private applySeo(p: BlogPost): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    const path = blogPostPath(p);
    this.seo.update({
      title: p.seoTitle || p.title,
      description: p.excerpt,
      url: path,
      type: 'article',
      image: p.image,
      author: p.author,
      publishedTime: p.dateISO,
      tags: p.tags,
      keywords: p.tags.join(', ')
    });
    this.seo.setJsonLd('ld-article', {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt,
      image: p.image,
      inLanguage: copy.inLanguage,
      author: { '@type': 'Person', name: p.author, jobTitle: p.authorRole },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'FontTech',
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/FONTTECH_LOGO.jpg` }
      },
      datePublished: p.dateISO,
      mainEntityOfPage: { '@type': 'WebPage', '@id': this.seo.absolute(path) },
      keywords: p.tags.join(', ')
    });
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: copy.crumbs.home, url: localizePath('/', lang) },
      { name: copy.crumbs.blog, url: localizePath('/blog', lang) },
      { name: p.title, url: path }
    ]));
  }
}
