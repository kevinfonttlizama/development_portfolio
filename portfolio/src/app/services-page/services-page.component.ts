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
