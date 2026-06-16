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
