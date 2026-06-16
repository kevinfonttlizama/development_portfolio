import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogDataService, BlogPost } from '../blog/blog-data.service';
import { SeoService } from '../seo.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-blog-post',
  templateUrl: './blog-post.component.html',
  styleUrls: ['./blog-post.component.scss']
})
export class BlogPostComponent implements OnInit, OnDestroy {
  post: BlogPost | undefined;
  related: BlogPost[] = [];
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blog: BlogDataService,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe(p => {
      const slug = p.get('slug') || '';
      this.post = this.blog.getPostBySlug(slug);
      if (!this.post) { this.router.navigate(['/blog']); return; }
      this.related = this.blog.getAllPosts()
        .filter(x => x.slug !== this.post!.slug && x.category === this.post!.category)
        .slice(0, 3);
      if (this.related.length < 3) {
        const extras = this.blog.getAllPosts().filter(x => x.slug !== this.post!.slug && !this.related.includes(x)).slice(0, 3 - this.related.length);
        this.related = [...this.related, ...extras];
      }
      this.applySeo();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.seo.removeJsonLd('ld-article');
    this.seo.removeJsonLd('ld-breadcrumb');
  }

  private applySeo(): void {
    if (!this.post) return;
    const p = this.post;
    this.seo.update({
      title: p.title,
      description: p.excerpt,
      url: `/blog/${p.slug}`,
      type: 'article',
      image: p.image,
      author: p.author,
      tags: p.tags,
      keywords: p.tags.join(', ')
    });
    this.seo.setJsonLd('ld-article', {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt,
      image: p.image,
      author: { '@type': 'Person', name: p.author, jobTitle: p.authorRole },
      publisher: { '@type': 'Organization', name: 'Fonttech', logo: { '@type': 'ImageObject', url: 'https://www.fonttech.cl/assets/FONTTECH_LOGO.jpg' } },
      datePublished: p.date,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://www.fonttech.cl/blog/${p.slug}` },
      keywords: p.tags.join(', ')
    });
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Blog', url: '/blog' },
      { name: p.title, url: `/blog/${p.slug}` }
    ]));
  }
}
