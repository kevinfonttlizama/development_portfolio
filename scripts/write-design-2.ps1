$ErrorActionPreference = 'Stop'
$root = "C:\Users\kevin\Desktop\development_portfolio\portfolio\src\app"

# ============ HOME ============
@'
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';
import { BlogDataService, BlogPost } from '../blog/blog-data.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  latestPosts: BlogPost[] = [];
  faqs = [
    { q: '¿Cuánto cuesta un proyecto con ustedes?', a: 'Depende del alcance. Una landing parte en torno a $800.000 CLP, una plataforma compleja puede llegar a varios millones. Te damos una cotización clara en 24h.' },
    { q: '¿Trabajan con clientes fuera de Chile?', a: 'Sí, trabajamos remoto con clientes en toda Latinoamérica, España y Estados Unidos.' },
    { q: '¿Quién es dueño del código?', a: 'Tú, siempre. Entregamos el repositorio, las credenciales y la documentación al cierre del proyecto.' },
    { q: '¿Ofrecen mantención posterior?', a: 'Sí. Tras el lanzamiento ofrecemos planes mensuales de mantención, soporte y mejoras continuas.' },
    { q: '¿Cómo es el proceso?', a: '1) Reunión para entender tu negocio. 2) Propuesta con alcance, tiempos y precio. 3) Diseño y desarrollo por sprints con avances semanales. 4) Lanzamiento y soporte.' }
  ];
  openFaq: number | null = 0;

  constructor(private seo: SeoService, private blog: BlogDataService) {}

  ngOnInit(): void {
    this.seo.update({
      title: 'Desarrollo web, apps y software a medida en Chile',
      description: 'Diseñamos y desarrollamos páginas web, apps móviles y agentes de IA para empresas chilenas. Software a medida, SEO y soporte continuo.',
      url: '/',
      keywords: 'desarrollo web chile, desarrollador chile, apps moviles, software a medida chile, agentes ia, seo chile'
    });
    this.seo.setJsonLd('ld-org', this.seo.organizationSchema());
    this.seo.setJsonLd('ld-business', this.seo.localBusinessSchema());

    this.latestPosts = this.blog.getAllPosts().slice(0, 3);
  }

  toggleFaq(i: number): void { this.openFaq = this.openFaq === i ? null : i; }
}
'@ | Set-Content -Encoding UTF8 "$root\home\home.component.ts"

@'
<main>
  <app-hero></app-hero>

  <app-services [limit]="6"></app-services>

  <!-- Proceso -->
  <section class="process section">
    <div class="container">
      <header class="section-header">
        <span class="eyebrow">Cómo trabajamos</span>
        <h2 class="text-balance">Un proceso simple,<br>resultados medibles.</h2>
      </header>
      <div class="process-grid">
        <article class="process-step">
          <span class="step-num">01</span>
          <h3>Descubrimiento</h3>
          <p>Reunión inicial sin costo para entender tu negocio, objetivos y restricciones reales.</p>
        </article>
        <article class="process-step">
          <span class="step-num">02</span>
          <h3>Propuesta</h3>
          <p>Documento claro con alcance, tiempos, precio y entregables. Sin sorpresas.</p>
        </article>
        <article class="process-step">
          <span class="step-num">03</span>
          <h3>Construcción</h3>
          <p>Avances semanales por sprints. Ves el producto crecer y nos ajustamos contigo.</p>
        </article>
        <article class="process-step">
          <span class="step-num">04</span>
          <h3>Lanzamiento</h3>
          <p>Despliegue, capacitación y soporte continuo. Te acompañamos también después.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Blog -->
  <section class="home-blog section">
    <div class="container">
      <header class="section-header">
        <span class="eyebrow">Aprende con nosotros</span>
        <h2 class="text-balance">Guías escritas por quienes<br>construyen los proyectos.</h2>
        <a routerLink="/blog" class="btn btn-link">Ver todos los artículos</a>
      </header>

      <div class="post-grid">
        <a *ngFor="let p of latestPosts" [routerLink]="['/blog', p.slug]" class="post-card">
          <span class="post-category" [style.color]="p.categoryColor">{{ p.category }}</span>
          <h3>{{ p.title }}</h3>
          <p class="post-excerpt">{{ p.excerpt }}</p>
          <div class="post-meta">
            <span>{{ p.date }}</span><span>·</span><span>{{ p.readTime }}</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="faq section">
    <div class="container container-narrow">
      <header class="section-header">
        <span class="eyebrow">Preguntas frecuentes</span>
        <h2 class="text-balance">Resolvemos las dudas<br>antes de empezar.</h2>
      </header>
      <div class="faq-list">
        <details *ngFor="let f of faqs; let i = index" class="faq-item" [open]="openFaq === i">
          <summary (click)="$event.preventDefault(); toggleFaq(i)">
            <span>{{ f.q }}</span>
            <i class="bi" [class.bi-plus]="openFaq !== i" [class.bi-dash]="openFaq === i"></i>
          </summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>

  <!-- CTA final -->
  <section class="final-cta section">
    <div class="container">
      <div class="cta-box">
        <h2 class="text-balance">¿Hablamos de tu próximo proyecto?</h2>
        <p class="lead">Cuéntanos qué quieres construir. Te respondemos en menos de 24 horas con una propuesta clara.</p>
        <div class="cta-actions">
          <a routerLink="/contacto" class="btn btn-primary">Cotizar proyecto</a>
          <a href="https://wa.me/56979624710" target="_blank" rel="noopener" class="btn btn-ghost">
            <i class="bi bi-whatsapp"></i> WhatsApp directo
          </a>
        </div>
      </div>
    </div>
  </section>

  <a href="https://wa.me/56979624710" target="_blank" rel="noopener" class="float-whatsapp" aria-label="WhatsApp">
    <i class="bi bi-whatsapp"></i>
  </a>
</main>
'@ | Set-Content -Encoding UTF8 "$root\home\home.component.html"

@'
.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto var(--space-8);
  display: flex; flex-direction: column; align-items: center; gap: var(--space-3);
  h2 { font-size: clamp(2rem, 4.5vw, 3.5rem); }
}

/* Proceso */
.process-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-5);
}
.process-step {
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-bg-elevated);
  display: flex; flex-direction: column; gap: var(--space-3);
  transition: all var(--duration) var(--ease);

  &:hover { border-color: var(--color-accent); transform: translateY(-2px); }
  .step-num { font-family: var(--font-mono); font-size: var(--text-sm); color: var(--color-accent); }
  h3 { font-family: var(--font-serif); font-size: var(--text-2xl); }
  p { color: var(--color-text-muted); font-size: var(--text-sm); line-height: 1.6; }
}

/* Blog cards */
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
  min-height: 280px;

  &:hover { border-color: var(--color-border-strong); transform: translateY(-2px); }
  .post-category {
    font-family: var(--font-mono); font-size: var(--text-xs);
    text-transform: uppercase; letter-spacing: 0.1em;
  }
  h3 {
    font-family: var(--font-sans);
    font-weight: 600;
    font-size: var(--text-xl);
    line-height: 1.3;
    letter-spacing: -0.02em;
  }
  .post-excerpt {
    color: var(--color-text-muted); font-size: var(--text-sm);
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;
    overflow: hidden; flex: 1;
  }
  .post-meta {
    display: flex; gap: var(--space-2);
    font-family: var(--font-mono); font-size: var(--text-xs);
    color: var(--color-text-subtle); margin-top: auto;
  }
}

/* FAQ */
.faq-list { display: flex; flex-direction: column; gap: var(--space-2); }
.faq-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-elevated);
  overflow: hidden;
  transition: border-color var(--duration) var(--ease);

  &[open] { border-color: var(--color-border-strong); }

  summary {
    display: flex; justify-content: space-between; align-items: center;
    padding: var(--space-5); cursor: pointer; list-style: none;
    font-size: var(--text-lg); font-weight: 500; letter-spacing: -0.01em;
    &::-webkit-details-marker { display: none; }
    i { color: var(--color-accent); font-size: 1.25rem; }
  }
  p {
    padding: 0 var(--space-5) var(--space-5);
    color: var(--color-text-muted); line-height: 1.7;
    max-width: 64ch;
  }
}

/* CTA final */
.cta-box {
  padding: var(--space-9) var(--space-7);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(ellipse 60% 80% at 50% 0%, var(--color-accent-soft), transparent 70%),
    var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: var(--space-4);

  h2 { font-size: clamp(2rem, 4.5vw, 3.5rem); }
  .lead { text-align: center; }
}
.cta-actions { display: flex; gap: var(--space-3); flex-wrap: wrap; justify-content: center; margin-top: var(--space-3); }

/* Floating WhatsApp */
.float-whatsapp {
  position: fixed; bottom: 24px; right: 24px; z-index: 50;
  width: 56px; height: 56px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: #25d366; color: #fff; font-size: 1.5rem;
  box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
  transition: transform var(--duration) var(--ease);
  &:hover { transform: scale(1.08); }
}

@media (max-width: 640px) {
  .cta-box { padding: var(--space-7) var(--space-5); }
}
'@ | Set-Content -Encoding UTF8 "$root\home\home.component.scss"

# ============ CONTACT ============
@'
import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  form = {
    nombre: '', email: '', telefono: '',
    tipo: 'web', presupuesto: '5-10M', mensaje: ''
  };
  enviado = false;

  ngOnInit(): void {
    this.seo.update({
      title: 'Contacto — Cotiza tu proyecto de software',
      description: 'Cuéntanos sobre tu proyecto de desarrollo web, app móvil o IA. Respondemos en menos de 24 horas con una propuesta clara.',
      url: '/contacto',
      keywords: 'contacto fonttech, cotizar pagina web chile, cotizar app movil chile'
    });
  }

  constructor(private seo: SeoService) {}

  enviarWhatsapp(): void {
    const msg = encodeURIComponent(
      `Hola Fonttech, soy ${this.form.nombre} (${this.form.email}).\n` +
      `Proyecto: ${this.form.tipo}\n` +
      `Presupuesto: ${this.form.presupuesto}\n\n${this.form.mensaje}`
    );
    window.open(`https://wa.me/56979624710?text=${msg}`, '_blank');
    this.enviado = true;
  }
}
'@ | Set-Content -Encoding UTF8 "$root\contact\contact.component.ts"

@'
<section class="contact section">
  <div class="container container-narrow">
    <header class="contact-header">
      <span class="eyebrow">Hablemos</span>
      <h1 class="text-balance">Cuéntanos<br>tu proyecto.</h1>
      <p class="lead">Te respondemos en menos de 24 horas con una propuesta clara: alcance, tiempos y precio. Sin compromiso.</p>
    </header>

    <div class="contact-grid">
      <form class="contact-form" (ngSubmit)="enviarWhatsapp()" #f="ngForm">
        <div class="field">
          <label for="nombre">Nombre</label>
          <input id="nombre" name="nombre" type="text" [(ngModel)]="form.nombre" required>
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" [(ngModel)]="form.email" required>
        </div>
        <div class="field">
          <label for="tipo">Tipo de proyecto</label>
          <select id="tipo" name="tipo" [(ngModel)]="form.tipo">
            <option value="web">Página web / plataforma</option>
            <option value="app">App móvil</option>
            <option value="ia">Agente de IA</option>
            <option value="seo">SEO y posicionamiento</option>
            <option value="otro">Otro</option>
          </select>
        </div>
        <div class="field">
          <label for="presupuesto">Presupuesto referencial (CLP)</label>
          <select id="presupuesto" name="presupuesto" [(ngModel)]="form.presupuesto">
            <option value="<1M">Menos de $1.000.000</option>
            <option value="1-5M">$1.000.000 – $5.000.000</option>
            <option value="5-10M">$5.000.000 – $10.000.000</option>
            <option value="10-30M">$10.000.000 – $30.000.000</option>
            <option value=">30M">Más de $30.000.000</option>
            <option value="no-se">Aún no lo sé</option>
          </select>
        </div>
        <div class="field full">
          <label for="mensaje">Cuéntanos sobre tu proyecto</label>
          <textarea id="mensaje" name="mensaje" rows="6" [(ngModel)]="form.mensaje" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="f.invalid">
          <i class="bi bi-whatsapp"></i> Enviar por WhatsApp
        </button>
        <p *ngIf="enviado" class="sent-msg">Abrimos WhatsApp con tu mensaje. Si no se abrió, escríbenos directamente al +56 9 7962 4710.</p>
      </form>

      <aside class="contact-info">
        <h3>Canales directos</h3>
        <a href="https://wa.me/56979624710" class="info-link" target="_blank" rel="noopener">
          <i class="bi bi-whatsapp"></i>
          <div><strong>WhatsApp</strong><span>+56 9 7962 4710</span></div>
        </a>
        <a href="mailto:contacto@fonttech.cl" class="info-link">
          <i class="bi bi-envelope"></i>
          <div><strong>Email</strong><span>contacto@fonttech.cl</span></div>
        </a>
        <div class="info-link static">
          <i class="bi bi-geo-alt"></i>
          <div><strong>Ubicación</strong><span>Chile · Trabajamos 100% remoto</span></div>
        </div>
        <div class="info-link static">
          <i class="bi bi-clock"></i>
          <div><strong>Horario</strong><span>Lun–Vie · 9:00 – 19:00 CLT</span></div>
        </div>
      </aside>
    </div>
  </div>
</section>
'@ | Set-Content -Encoding UTF8 "$root\contact\contact.component.html"

@'
.contact { padding-top: calc(68px + var(--space-8)); }

.contact-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto var(--space-8);
  display: flex; flex-direction: column; align-items: center; gap: var(--space-4);
  h1 { font-size: clamp(2.5rem, 6vw, 4.5rem); }
  .lead { text-align: center; }
}

.contact-grid {
  display: grid; grid-template-columns: 1.4fr 1fr; gap: var(--space-7);
  align-items: start;
}

.contact-form {
  display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4);
  padding: var(--space-6);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);

  .field { display: flex; flex-direction: column; gap: var(--space-2); }
  .field.full { grid-column: 1 / -1; }
  label { font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-muted); font-weight: 500; }
  input, select, textarea {
    background: var(--color-bg);
    border: 1px solid var(--color-border-strong);
    color: var(--color-text);
    font-family: var(--font-sans);
    font-size: var(--text-sm);
    padding: 0.75rem;
    border-radius: var(--radius-sm);
    transition: border-color var(--duration) var(--ease);
    &:focus { outline: none; border-color: var(--color-accent); }
  }
  textarea { resize: vertical; min-height: 120px; font-family: inherit; }
  button { grid-column: 1 / -1; padding: 0.875rem; }
  .sent-msg { grid-column: 1 / -1; color: var(--color-success); font-size: var(--text-sm); }
}

.contact-info {
  display: flex; flex-direction: column; gap: var(--space-3);
  padding: var(--space-6);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);

  h3 { font-family: var(--font-sans); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-text-subtle); margin-bottom: var(--space-3); font-weight: 600; }
}

.info-link {
  display: flex; gap: var(--space-3); align-items: center;
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  transition: background var(--duration) var(--ease);
  color: var(--color-text);

  &:not(.static):hover { background: var(--color-bg); }

  i { font-size: 1.25rem; color: var(--color-accent); width: 24px; }
  div { display: flex; flex-direction: column; }
  strong { font-weight: 500; font-size: var(--text-sm); }
  span { font-size: var(--text-xs); color: var(--color-text-muted); font-family: var(--font-mono); }
}

@media (max-width: 860px) {
  .contact-grid { grid-template-columns: 1fr; }
  .contact-form { grid-template-columns: 1fr; }
}
'@ | Set-Content -Encoding UTF8 "$root\contact\contact.component.scss"

Write-Host "OK: Home + Contact creados"
