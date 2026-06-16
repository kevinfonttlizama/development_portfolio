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
    this.seo.setJsonLd('ld-website', this.seo.websiteSchema());

    this.latestPosts = this.blog.getAllPosts().slice(0, 3);
  }

  toggleFaq(i: number): void { this.openFaq = this.openFaq === i ? null : i; }
}
