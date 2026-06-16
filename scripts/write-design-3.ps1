$ErrorActionPreference = 'Stop'
$root = "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\app"

# ============ BLOG (lista) ============
@'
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
      url: 'https://fonttech.cl/blog',
      blogPost: this.posts.map(p => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `https://fonttech.cl/blog/${p.slug}`,
        datePublished: p.date,
        author: { '@type': 'Person', name: p.author }
      }))
    });
  }

  get nonFeatured(): BlogPost[] {
    return this.posts.filter(p => p.slug !== this.featured?.slug);
  }
}
'@ | Set-Content -Encoding UTF8 "$root\blog\blog.component.ts"

@'
<main class="blog-page">
  <header class="blog-hero">
    <div class="container">
      <span class="eyebrow">Blog</span>
      <h1 class="text-balance">Guías para crecer<br><em>en digital.</em></h1>
      <p class="lead">Artículos escritos por nuestro equipo. Sin relleno, sin clickbait — solo lo que aprendimos construyendo proyectos reales.</p>
    </div>
  </header>

  <article *ngIf="featured" class="featured-post">
    <div class="container">
      <a [routerLink]="['/blog', featured.slug]" class="featured-link">
        <span class="post-category" [style.color]="featured.categoryColor">{{ featured.category }}</span>
        <h2 class="text-balance">{{ featured.title }}</h2>
        <p class="featured-excerpt">{{ featured.excerpt }}</p>
        <div class="post-meta">
          <span>{{ featured.author }}</span><span>·</span>
          <span>{{ featured.date }}</span><span>·</span>
          <span>{{ featured.readTime }}</span>
        </div>
      </a>
    </div>
  </article>

  <section class="container blog-list">
    <h3 class="list-title">Todos los artículos</h3>
    <div class="post-grid">
      <a *ngFor="let p of nonFeatured" [routerLink]="['/blog', p.slug]" class="post-card">
        <span class="post-category" [style.color]="p.categoryColor">{{ p.category }}</span>
        <h3>{{ p.title }}</h3>
        <p class="post-excerpt">{{ p.excerpt }}</p>
        <div class="post-meta">
          <span>{{ p.date }}</span><span>·</span><span>{{ p.readTime }}</span>
        </div>
      </a>
    </div>
  </section>
</main>
'@ | Set-Content -Encoding UTF8 "$root\blog\blog.component.html"

@'
.blog-page { padding-top: 68px; }

.blog-hero {
  padding: var(--space-9) 0 var(--space-7);
  text-align: center;
  position: relative;
  &::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 60% 40% at 50% 0%, var(--color-accent-soft), transparent 70%);
  }
  > .container { position: relative; }
  h1 { font-size: clamp(2.5rem, 6vw, 5rem); margin: var(--space-4) auto var(--space-4); }
  h1 em { font-style: italic; color: var(--color-accent); }
  .lead { margin: 0 auto; }
}

.featured-post {
  padding: var(--space-7) 0;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
}
.featured-link {
  display: flex; flex-direction: column; gap: var(--space-4);
  max-width: 760px; margin: 0 auto;
  text-align: center;
  &:hover h2 { color: var(--color-accent); }

  .post-category { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; }
  h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    transition: color var(--duration) var(--ease);
  }
  .featured-excerpt { color: var(--color-text-muted); font-size: var(--text-lg); line-height: 1.6; max-width: 60ch; margin: 0 auto; }
  .post-meta { display: flex; gap: var(--space-2); justify-content: center; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-subtle); }
}

.blog-list { padding: var(--space-8) 0; }
.list-title {
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-text-subtle);
  margin-bottom: var(--space-5);
  font-weight: 600;
}

.post-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-5);
}
.post-card {
  display: flex; flex-direction: column; gap: var(--space-3);
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-bg-elevated);
  transition: all var(--duration) var(--ease);
  min-height: 260px;

  &:hover { border-color: var(--color-border-strong); transform: translateY(-2px); }
  .post-category { font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; }
  h3 { font-family: var(--font-sans); font-weight: 600; font-size: var(--text-xl); line-height: 1.3; letter-spacing: -0.02em; }
  .post-excerpt {
    color: var(--color-text-muted); font-size: var(--text-sm);
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;
    overflow: hidden; flex: 1;
  }
  .post-meta { display: flex; gap: var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-subtle); margin-top: auto; }
}
'@ | Set-Content -Encoding UTF8 "$root\blog\blog.component.scss"

# ============ BLOG POST ============
@'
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
      publisher: { '@type': 'Organization', name: 'Fonttech', logo: { '@type': 'ImageObject', url: 'https://fonttech.cl/assets/images/clientes/FONTTECH_LOGO__1_-removebg-preview.png' } },
      datePublished: p.date,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://fonttech.cl/blog/${p.slug}` },
      keywords: p.tags.join(', ')
    });
  }
}
'@ | Set-Content -Encoding UTF8 "$root\blog-post\blog-post.component.ts"

@'
<article class="post" *ngIf="post">
  <header class="post-header">
    <div class="container container-narrow">
      <a routerLink="/blog" class="back-link">← Volver al blog</a>
      <span class="post-category" [style.color]="post.categoryColor">{{ post.category }}</span>
      <h1 class="text-balance">{{ post.title }}</h1>
      <p class="post-excerpt">{{ post.excerpt }}</p>
      <div class="post-author">
        <div class="author-avatar">{{ post.author.charAt(0) }}</div>
        <div>
          <strong>{{ post.author }}</strong>
          <span>{{ post.authorRole }} · {{ post.date }} · {{ post.readTime }}</span>
        </div>
      </div>
    </div>
  </header>

  <div class="post-body container container-narrow" [innerHTML]="post.content"></div>

  <footer class="post-footer">
    <div class="container container-narrow">
      <div class="post-tags">
        <span class="tag" *ngFor="let t of post.tags">#{{ t }}</span>
      </div>

      <div class="post-cta">
        <h3>¿Tu proyecto encaja con lo que leíste?</h3>
        <p>Hablemos. Te respondemos en menos de 24h con una propuesta clara.</p>
        <div class="cta-actions">
          <a routerLink="/contacto" class="btn btn-primary">Cotizar mi proyecto</a>
          <a href="https://wa.me/56979624710" target="_blank" rel="noopener" class="btn btn-ghost">
            <i class="bi bi-whatsapp"></i> WhatsApp
          </a>
        </div>
      </div>
    </div>
  </footer>

  <section class="related" *ngIf="related.length">
    <div class="container">
      <h3 class="list-title">Lectura relacionada</h3>
      <div class="post-grid">
        <a *ngFor="let r of related" [routerLink]="['/blog', r.slug]" class="post-card">
          <span class="post-category" [style.color]="r.categoryColor">{{ r.category }}</span>
          <h4>{{ r.title }}</h4>
          <p>{{ r.excerpt }}</p>
        </a>
      </div>
    </div>
  </section>
</article>
'@ | Set-Content -Encoding UTF8 "$root\blog-post\blog-post.component.html"

@'
.post { padding-top: calc(68px + var(--space-7)); }

.post-header {
  padding-bottom: var(--space-7);
  border-bottom: 1px solid var(--color-border);
  text-align: center;
}

.back-link {
  display: inline-block; margin-bottom: var(--space-5);
  font-family: var(--font-mono); font-size: var(--text-sm);
  color: var(--color-text-muted);
  &:hover { color: var(--color-accent); }
}
.post-category {
  display: block;
  font-family: var(--font-mono); font-size: var(--text-xs);
  text-transform: uppercase; letter-spacing: 0.12em;
  margin-bottom: var(--space-4);
}
.post-header h1 {
  font-size: clamp(2rem, 5vw, 4rem);
  max-width: 22ch;
  margin: 0 auto var(--space-4);
}
.post-excerpt {
  color: var(--color-text-muted);
  font-size: var(--text-lg);
  line-height: 1.6;
  max-width: 60ch;
  margin: 0 auto var(--space-6);
}
.post-author {
  display: inline-flex; align-items: center; gap: var(--space-3);
  text-align: left;
  .author-avatar {
    width: 40px; height: 40px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--color-accent); color: #000;
    font-family: var(--font-serif); font-size: 1.25rem;
  }
  strong { display: block; font-size: var(--text-sm); font-weight: 500; }
  span { display: block; font-size: var(--text-xs); color: var(--color-text-muted); font-family: var(--font-mono); }
}

/* Post body — tipografía editorial */
.post-body {
  padding: var(--space-8) var(--space-5);
  font-size: 1.125rem;
  line-height: 1.75;
  color: var(--color-text);

  ::ng-deep {
    h2 {
      font-family: var(--font-serif);
      font-size: clamp(1.75rem, 3vw, 2.5rem);
      letter-spacing: -0.02em;
      line-height: 1.15;
      margin: var(--space-7) 0 var(--space-4);
      color: var(--color-text);
    }
    h3 {
      font-family: var(--font-sans);
      font-size: var(--text-xl);
      font-weight: 600;
      letter-spacing: -0.02em;
      margin: var(--space-6) 0 var(--space-3);
      color: var(--color-text);
    }
    p { margin-bottom: var(--space-4); color: var(--color-text); }
    ul, ol { margin: var(--space-4) 0; padding-left: var(--space-5); }
    li { margin-bottom: var(--space-2); color: var(--color-text); }
    strong { color: var(--color-text); font-weight: 600; }
    a { color: var(--color-accent); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
    a:hover { color: var(--color-accent-hover); }
    blockquote {
      border-left: 3px solid var(--color-accent);
      padding-left: var(--space-5);
      margin: var(--space-6) 0;
      font-family: var(--font-serif);
      font-size: 1.5rem;
      line-height: 1.4;
      color: var(--color-text);
      font-style: italic;
    }
    code {
      font-family: var(--font-mono);
      font-size: 0.9em;
      background: var(--color-bg-elevated);
      padding: 0.15em 0.4em;
      border-radius: 4px;
      color: var(--color-accent);
    }
    pre {
      background: var(--color-bg-elevated);
      border: 1px solid var(--color-border);
      padding: var(--space-4);
      border-radius: var(--radius-md);
      overflow-x: auto;
      margin: var(--space-5) 0;
    }
    img { border-radius: var(--radius-md); margin: var(--space-5) 0; }
  }
}

.post-footer { padding: var(--space-7) 0; border-top: 1px solid var(--color-border); }

.post-tags { display: flex; gap: var(--space-2); flex-wrap: wrap; margin-bottom: var(--space-7); }
.tag {
  padding: 0.25rem 0.75rem; border-radius: 999px;
  background: var(--color-bg-elevated); border: 1px solid var(--color-border);
  font-family: var(--font-mono); font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.post-cta {
  padding: var(--space-7) var(--space-6);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(ellipse 60% 80% at 50% 0%, var(--color-accent-soft), transparent 70%),
    var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  text-align: center;
  display: flex; flex-direction: column; gap: var(--space-3); align-items: center;
  h3 { font-family: var(--font-serif); font-size: var(--text-3xl); }
  p { color: var(--color-text-muted); }
}
.cta-actions { display: flex; gap: var(--space-3); flex-wrap: wrap; justify-content: center; }

.related { padding: var(--space-8) 0; border-top: 1px solid var(--color-border); }
.list-title { font-family: var(--font-sans); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-text-subtle); margin-bottom: var(--space-5); font-weight: 600; }
.post-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-4); }
.post-card {
  display: flex; flex-direction: column; gap: var(--space-2);
  padding: var(--space-5);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--duration) var(--ease);
  &:hover { border-color: var(--color-border-strong); transform: translateY(-2px); }
  h4 { font-family: var(--font-sans); font-weight: 600; font-size: var(--text-lg); letter-spacing: -0.02em; line-height: 1.3; }
  p {
    font-size: var(--text-sm); color: var(--color-text-muted);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
}
'@ | Set-Content -Encoding UTF8 "$root\blog-post\blog-post.component.scss"

# ============ SERVICES PAGE (lista todos) ============
New-Item -ItemType Directory -Path "$root\services-page" -Force | Out-Null

@'
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';
import { SERVICES_DATA, ServiceItem } from '../services/services.data';

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.scss']
})
export class ServicesPageComponent implements OnInit {
  services: ServiceItem[] = SERVICES_DATA;
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Servicios — Desarrollo web, apps, IA, SEO y más',
      description: 'Todos nuestros servicios: desarrollo web a medida, apps móviles, agentes de IA, APIs, SEO, pentesting, DevOps y software de escritorio.',
      url: '/servicios',
      keywords: 'servicios desarrollo software chile, agencia desarrollo web, programadores chile'
    });
  }
}
'@ | Set-Content -Encoding UTF8 "$root\services-page\services-page.component.ts"

@'
<main class="services-page">
  <header class="services-hero">
    <div class="container">
      <span class="eyebrow">Servicios</span>
      <h1 class="text-balance">Diez disciplinas.<br>Un mismo <em>estándar</em>.</h1>
      <p class="lead">Cada servicio nace para resolver un problema concreto. Elige el que más se parece a lo tuyo y te contamos cómo lo abordamos.</p>
    </div>
  </header>

  <section class="container section">
    <div class="services-grid">
      <a *ngFor="let s of services" [routerLink]="['/servicios', s.slug]"
         class="service-card" [style.--card-accent]="s.color">
        <div class="service-icon"><i class="bi" [ngClass]="s.icon"></i></div>
        <h3>{{ s.title }}</h3>
        <p>{{ s.subtitle }}</p>
        <span class="service-link">Ver detalle →</span>
      </a>
    </div>
  </section>
</main>
'@ | Set-Content -Encoding UTF8 "$root\services-page\services-page.component.html"

@'
.services-page { padding-top: 68px; }
.services-hero {
  padding: var(--space-9) 0 var(--space-7);
  text-align: center;
  position: relative;
  &::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 60% 40% at 50% 0%, var(--color-accent-soft), transparent 70%);
  }
  > .container { position: relative; display: flex; flex-direction: column; align-items: center; gap: var(--space-4); }
  h1 { font-size: clamp(2.5rem, 6vw, 5rem); }
  h1 em { font-style: italic; color: var(--color-accent); }
  .lead { text-align: center; }
}

.services-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1px; background: var(--color-border);
  border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden;
}
.service-card {
  --card-accent: var(--color-accent);
  display: flex; flex-direction: column; gap: var(--space-3);
  background: var(--color-bg); padding: var(--space-6);
  transition: background var(--duration) var(--ease); min-height: 220px;

  &:hover {
    background: var(--color-bg-elevated);
    .service-icon { background: var(--card-accent); color: #000; }
    .service-link { color: var(--card-accent); }
  }
  h3 { font-family: var(--font-sans); font-weight: 600; font-size: var(--text-xl); letter-spacing: -0.02em; line-height: 1.3; }
  p { color: var(--color-text-muted); font-size: var(--text-sm); flex: 1; }
}
.service-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; border-radius: var(--radius-md);
  background: rgba(255,255,255,0.04); border: 1px solid var(--color-border);
  color: var(--card-accent); font-size: 1.25rem;
  transition: all var(--duration) var(--ease);
}
.service-link { font-size: var(--text-sm); color: var(--color-text-muted); font-weight: 500; margin-top: auto; }
'@ | Set-Content -Encoding UTF8 "$root\services-page\services-page.component.scss"

# ============ SERVICE DETAIL (dinámico por slug) ============
New-Item -ItemType Directory -Path "$root\service-detail" -Force | Out-Null

@'
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SERVICES_DATA, ServiceItem } from '../services/services.data';
import { SeoService } from '../seo.service';

@Component({
  selector: 'app-service-detail',
  templateUrl: './service-detail.component.html',
  styleUrls: ['./service-detail.component.scss']
})
export class ServiceDetailComponent implements OnInit, OnDestroy {
  service: ServiceItem | undefined;
  related: ServiceItem[] = [];
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe(p => {
      const slug = p.get('slug') || '';
      this.service = SERVICES_DATA.find(s => s.slug === slug);
      if (!this.service) { this.router.navigate(['/servicios']); return; }
      this.related = SERVICES_DATA.filter(s => s.slug !== slug).slice(0, 3);
      this.applySeo();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.seo.removeJsonLd('ld-service');
    this.seo.removeJsonLd('ld-faq');
  }

  private applySeo(): void {
    if (!this.service) return;
    const s = this.service;
    this.seo.update({
      title: s.title,
      description: s.metaDescription,
      url: `/servicios/${s.slug}`,
      keywords: s.keywords
    });
    this.seo.setJsonLd('ld-service', {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: s.title,
      provider: { '@type': 'Organization', name: 'Fonttech', url: 'https://fonttech.cl' },
      areaServed: { '@type': 'Country', name: 'Chile' },
      description: s.description,
      url: `https://fonttech.cl/servicios/${s.slug}`
    });
    if (s.faq?.length) {
      this.seo.setJsonLd('ld-faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: s.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }
  }
}
'@ | Set-Content -Encoding UTF8 "$root\service-detail\service-detail.component.ts"

@'
<main class="service-detail" *ngIf="service" [style.--page-accent]="service.color">
  <header class="sd-hero">
    <div class="container container-narrow">
      <a routerLink="/servicios" class="back-link">← Todos los servicios</a>
      <div class="sd-icon"><i class="bi" [ngClass]="service.icon"></i></div>
      <h1 class="text-balance">{{ service.title }}</h1>
      <p class="lead">{{ service.subtitle }}</p>
      <div class="sd-actions">
        <a routerLink="/contacto" class="btn btn-primary">Cotizar este servicio</a>
        <a href="https://wa.me/56979624710" target="_blank" rel="noopener" class="btn btn-ghost">
          <i class="bi bi-whatsapp"></i> Hablar por WhatsApp
        </a>
      </div>
    </div>
  </header>

  <section class="sd-section">
    <div class="container container-narrow">
      <span class="eyebrow">El problema</span>
      <h2>{{ service.problem }}</h2>
    </div>
  </section>

  <section class="sd-section alt">
    <div class="container container-narrow">
      <span class="eyebrow">Nuestra solución</span>
      <p class="sd-text">{{ service.solution }}</p>
      <p class="sd-text">{{ service.description }}</p>
    </div>
  </section>

  <section class="sd-section">
    <div class="container container-narrow">
      <span class="eyebrow">Qué incluye</span>
      <h3>Funcionalidades clave</h3>
      <ul class="feature-list">
        <li *ngFor="let f of service.features">
          <i class="bi bi-check2"></i><span>{{ f }}</span>
        </li>
      </ul>
    </div>
  </section>

  <section class="sd-section alt">
    <div class="container container-narrow">
      <span class="eyebrow">Stack</span>
      <h3>Tecnologías que usamos</h3>
      <div class="tech-list">
        <span class="tech-tag" *ngFor="let t of service.technologies">{{ t }}</span>
      </div>
    </div>
  </section>

  <section class="sd-section" *ngIf="service.faq?.length">
    <div class="container container-narrow">
      <span class="eyebrow">Preguntas frecuentes</span>
      <h3>Lo que suelen preguntarnos</h3>
      <div class="faq-list">
        <details *ngFor="let f of service.faq" class="faq-item">
          <summary><span>{{ f.q }}</span><i class="bi bi-plus"></i></summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>

  <section class="sd-cta">
    <div class="container">
      <div class="cta-box">
        <h2 class="text-balance">¿Listo para empezar?</h2>
        <p class="lead">Cuéntanos tu caso y te entregamos una propuesta en 24h.</p>
        <a routerLink="/contacto" class="btn btn-primary">Cotizar mi proyecto</a>
      </div>
    </div>
  </section>

  <section class="related">
    <div class="container">
      <h3 class="list-title">Otros servicios</h3>
      <div class="services-grid">
        <a *ngFor="let r of related" [routerLink]="['/servicios', r.slug]" class="rel-card" [style.--card-accent]="r.color">
          <div class="service-icon"><i class="bi" [ngClass]="r.icon"></i></div>
          <h4>{{ r.title }}</h4>
          <p>{{ r.subtitle }}</p>
        </a>
      </div>
    </div>
  </section>
</main>
'@ | Set-Content -Encoding UTF8 "$root\service-detail\service-detail.component.html"

@'
.service-detail { --page-accent: var(--color-accent); padding-top: 68px; }

.sd-hero {
  padding: var(--space-9) 0 var(--space-7);
  text-align: center;
  position: relative;
  &::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 60% 40% at 50% 0%, color-mix(in srgb, var(--page-accent) 12%, transparent), transparent 70%);
  }
  > .container { position: relative; display: flex; flex-direction: column; align-items: center; gap: var(--space-4); }
  h1 { font-size: clamp(2.5rem, 6vw, 5rem); max-width: 18ch; }
  .lead { text-align: center; max-width: 50ch; }
}

.back-link { font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-text-muted); &:hover { color: var(--page-accent); } }
.sd-icon {
  width: 64px; height: 64px;
  display: flex; align-items: center; justify-content: center;
  background: var(--page-accent); color: #000;
  border-radius: var(--radius-lg);
  font-size: 2rem;
  margin: var(--space-3) 0;
}
.sd-actions { display: flex; gap: var(--space-3); flex-wrap: wrap; justify-content: center; margin-top: var(--space-3); }

.sd-section {
  padding: var(--space-8) 0;
  border-top: 1px solid var(--color-border);

  &.alt { background: var(--color-bg-elevated); }
  .eyebrow { color: var(--page-accent); &::before { background: var(--page-accent); } }
  h2 {
    font-size: clamp(1.75rem, 3.5vw, 2.75rem);
    margin-top: var(--space-4);
    max-width: 22ch;
  }
  h3 { font-family: var(--font-sans); font-weight: 600; font-size: var(--text-2xl); letter-spacing: -0.02em; margin-top: var(--space-3); }
  .sd-text { color: var(--color-text-muted); font-size: var(--text-lg); line-height: 1.7; margin-top: var(--space-4); max-width: 60ch; }
}

.feature-list {
  list-style: none; padding: 0; margin: var(--space-5) 0 0;
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-3);
  li {
    display: flex; gap: var(--space-3); align-items: flex-start;
    padding: var(--space-4); background: var(--color-bg-elevated);
    border: 1px solid var(--color-border); border-radius: var(--radius-md);
    i { color: var(--page-accent); font-size: 1.25rem; flex-shrink: 0; }
    span { font-size: var(--text-sm); color: var(--color-text); }
  }
}
.sd-section.alt .feature-list li { background: var(--color-bg); }

.tech-list { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-5); }
.tech-tag {
  padding: 0.4rem 0.9rem; border-radius: 999px;
  background: var(--color-bg); border: 1px solid var(--color-border-strong);
  font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-text);
}

.faq-list { display: flex; flex-direction: column; gap: var(--space-2); margin-top: var(--space-5); }
.faq-item {
  border: 1px solid var(--color-border); border-radius: var(--radius-md);
  background: var(--color-bg-elevated); overflow: hidden;
  &[open] { border-color: var(--color-border-strong); }
  summary {
    display: flex; justify-content: space-between; align-items: center;
    padding: var(--space-4); cursor: pointer; list-style: none;
    font-size: var(--text-base); font-weight: 500;
    &::-webkit-details-marker { display: none; }
    i { color: var(--page-accent); }
  }
  p { padding: 0 var(--space-4) var(--space-4); color: var(--color-text-muted); line-height: 1.7; }
}

.sd-cta { padding: var(--space-8) 0; }
.cta-box {
  padding: var(--space-8) var(--space-6);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(ellipse 60% 80% at 50% 0%, color-mix(in srgb, var(--page-accent) 14%, transparent), transparent 70%),
    var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  text-align: center;
  display: flex; flex-direction: column; gap: var(--space-3); align-items: center;
  h2 { font-size: clamp(2rem, 4vw, 3rem); }
  .lead { text-align: center; }
}

.related { padding: var(--space-8) 0; border-top: 1px solid var(--color-border); }
.list-title { font-family: var(--font-sans); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-text-subtle); margin-bottom: var(--space-5); font-weight: 600; }
.services-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-4);
}
.rel-card {
  --card-accent: var(--color-accent);
  display: flex; flex-direction: column; gap: var(--space-3);
  padding: var(--space-5);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--duration) var(--ease);
  &:hover { border-color: var(--card-accent); transform: translateY(-2px); }
  .service-icon {
    width: 40px; height: 40px;
    display: inline-flex; align-items: center; justify-content: center;
    border-radius: var(--radius-md);
    background: rgba(255,255,255,0.04); border: 1px solid var(--color-border);
    color: var(--card-accent);
  }
  h4 { font-family: var(--font-sans); font-weight: 600; font-size: var(--text-lg); letter-spacing: -0.02em; }
  p { color: var(--color-text-muted); font-size: var(--text-sm); }
}
'@ | Set-Content -Encoding UTF8 "$root\service-detail\service-detail.component.scss"

# ============ NOT FOUND ============
New-Item -ItemType Directory -Path "$root\not-found" -Force | Out-Null

@'
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent implements OnInit {
  constructor(private seo: SeoService) {}
  ngOnInit(): void {
    this.seo.update({
      title: 'Página no encontrada',
      description: 'La página que buscas no existe. Vuelve al inicio o explora nuestros servicios.',
      url: '/404'
    });
  }
}
'@ | Set-Content -Encoding UTF8 "$root\not-found\not-found.component.ts"

@'
<main class="nf">
  <div class="container container-narrow">
    <span class="eyebrow">Error 404</span>
    <h1 class="text-balance">Esta página<br><em>se perdió</em>.</h1>
    <p class="lead">Pero hay muchas más esperándote. Vuelve al inicio o explora nuestros servicios.</p>
    <div class="nf-actions">
      <a routerLink="/" class="btn btn-primary">Volver al inicio</a>
      <a routerLink="/servicios" class="btn btn-ghost">Ver servicios</a>
    </div>
  </div>
</main>
'@ | Set-Content -Encoding UTF8 "$root\not-found\not-found.component.html"

@'
.nf {
  min-height: 80vh;
  display: flex; align-items: center; justify-content: center;
  padding: calc(68px + var(--space-8)) 0 var(--space-9);
  text-align: center;
  .container { display: flex; flex-direction: column; align-items: center; gap: var(--space-4); }
  h1 { font-size: clamp(3rem, 8vw, 6rem); em { font-style: italic; color: var(--color-accent); } }
  .lead { text-align: center; }
  .nf-actions { display: flex; gap: var(--space-3); flex-wrap: wrap; justify-content: center; margin-top: var(--space-3); }
}
'@ | Set-Content -Encoding UTF8 "$root\not-found\not-found.component.scss"

Write-Host "OK: Blog + BlogPost + Services-page + Service-detail + NotFound creados"
