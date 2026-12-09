import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';
import { LanguageService } from '../language.service';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent implements OnInit {
  constructor(private seo: SeoService, private language: LanguageService) {}

  ngOnInit(): void {
    const lang = this.language.current;
    this.seo.update({
      ...SEO_COPY[lang].pages.notFound,
      url: localizePath('/404', lang),
      robots: 'noindex, follow'
    });
  }
}
