import { Component, OnDestroy, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';
import { PROJECTS, PROJECT_CATEGORIES, ProjectCategory, ProjectItem } from '../projects/projects.data';
import { TRANSLATIONS } from '../i18n/translations';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-projects-page',
  templateUrl: './projects-page.component.html',
  styleUrls: ['./projects-page.component.scss']
})
export class ProjectsPageComponent implements OnInit, OnDestroy {
  filter: ProjectCategory | 'all' = 'all';
  categories: ProjectCategory[] = PROJECT_CATEGORIES.filter(c => PROJECTS.some(p => p.categories.includes(c)));

  constructor(private seo: SeoService, private language: LanguageService) {}

  get built(): ProjectItem[] { return this.visible('built'); }
  get collabs(): ProjectItem[] { return this.visible('collab'); }

  private visible(role: 'built' | 'collab'): ProjectItem[] {
    return PROJECTS.filter(p => p.role === role && (this.filter === 'all' || p.categories.includes(this.filter)));
  }

  count(c: ProjectCategory | 'all'): number {
    return c === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.categories.includes(c)).length;
  }

  setFilter(c: ProjectCategory | 'all'): void { this.filter = c; }

  ngOnInit(): void {
    const lang = this.language.current;
    const copy = SEO_COPY[lang];
    const path = localizePath('/proyectos', lang);
    this.seo.update({ ...copy.pages.projects, url: path });

    const items = TRANSLATIONS[lang].projects.items;
    this.seo.setJsonLd('ld-collection', {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: copy.names.projectsCollection,
      url: this.seo.absolute(path),
      inLanguage: copy.inLanguage,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: p.role === 'built' ? this.seo.absolute(localizePath(`/proyectos/${p.slug}`, lang)) : p.url,
          name: `${p.name}: ${items[p.slug]?.tagline || ''}`
        }))
      }
    });
    this.seo.setJsonLd('ld-breadcrumb', this.seo.breadcrumbSchema([
      { name: copy.crumbs.home, url: localizePath('/', lang) },
      { name: copy.crumbs.projects, url: path }
    ]));
  }

  ngOnDestroy(): void {
    this.seo.removeJsonLd('ld-collection');
    this.seo.removeJsonLd('ld-breadcrumb');
  }
}
