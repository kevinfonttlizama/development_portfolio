import { Component, OnInit } from '@angular/core';
import { BlogDataService, BlogPost } from './blog-data.service';
import { SeoService } from '../seo.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
  posts: BlogPost[] = [];
  featured: BlogPost | undefined;

  constructor(private blog: BlogDataService, private seo: SeoService) {}

  ngOnInit(): void {
    this.posts = this.blog.getAllPosts();
    this.featured = this.posts.find(p => p.featured) || this.posts[0];

    this.seo.update({
      title: 'Blog — Guías de desarrollo web, apps y negocio digital',
      description: 'Artículos prácticos sobre desarrollo web, apps móviles, IA, SEO y negocio digital en Chile. Escritos por quienes construyen los proyectos.',
      url: '/blog',
      keywords: 'blog desarrollo web chile, guias programacion, blog tecnologia chile'
    });

    this.seo.setJsonLd('ld-blog', {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Fonttech Blog',
      url: 'https://www.fonttech.cl/blog',
      blogPost: this.posts.map(p => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `https://www.fonttech.cl/blog/${p.slug}`,
        datePublished: p.date,
        author: { '@type': 'Person', name: p.author }
      }))
    });
  }

  get nonFeatured(): BlogPost[] {
    return this.posts.filter(p => p.slug !== this.featured?.slug);
  }
}
