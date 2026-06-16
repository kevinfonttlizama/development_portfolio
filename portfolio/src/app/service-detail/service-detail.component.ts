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
    this.seo.removeJsonLd('ld-breadcrumb');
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
      provider: { '@type': 'Organization', name: 'Fonttech', url: 'https://www.fonttech.cl' },
      areaServed: { '@type': 'Country', name: 'Chile' },
      description: s.description,
      url: `https://www.fonttech.cl/servicios/${s.slug}`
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
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: 'Inicio', url: '/' },
      { name: 'Servicios', url: '/servicios' },
      { name: s.title, url: `/servicios/${s.slug}` }
    ]));
  }
}
