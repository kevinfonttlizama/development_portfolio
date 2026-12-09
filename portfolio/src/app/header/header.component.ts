import { Component, HostListener, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Params, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ThemeService, Theme } from '../theme.service';
import { LanguageService } from '../language.service';
import { AppLang } from '../i18n/translations';
import { alternateOf, langOfPath, toSpanishPath } from '../i18n/i18n-routes';

type NavKey = 'projects' | 'services' | '3d' | 'consulting' | 'blog' | 'contact' | '';

/** route: ruta en español; el pipe `loc` la pasa al idioma de la página. */
interface NavLink { key: NavKey; labelKey: string; route: string; isNew?: boolean; }

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  scrolled = false;
  menuOpen = false;
  theme: Theme = 'dark';
  lang: AppLang = 'es';
  active: NavKey = '';
  /** La misma página en cada idioma (si no existe, la sección más cercana). */
  altEs: string | string[] = '/';
  altEn: string | string[] = '/en';
  altQuery: Params | null = null;

  navLinks: NavLink[] = [
    { key: 'projects',   labelKey: 'nav.projects',   route: '/proyectos' },
    { key: 'services',   labelKey: 'nav.services',   route: '/servicios' },
    { key: '3d',         labelKey: 'nav.threeD',     route: '/servicios/desarrollo-3d', isNew: true },
    { key: 'consulting', labelKey: 'nav.consulting', route: '/servicios/consultoria-tecnologica', isNew: true },
    { key: 'blog',       labelKey: 'nav.blog',       route: '/blog' }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router,
    private themeService: ThemeService,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    this.onUrl(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        this.onUrl(e.urlAfterRedirects);
        this.menuOpen = false;
        this.setBodyScroll(false);
      });

    this.themeService.theme$.subscribe(t => this.theme = t);
    this.language.lang$.subscribe(l => this.lang = l);
  }

  private onUrl(url: string): void {
    this.active = this.keyFor(url);
    const tree = this.router.parseUrl(url);
    // el botón del idioma actual apunta a esta misma URL: por segmentos decodificados,
    // porque routerLink vuelve a codificar los '%' de una ruta escrita como texto
    const self = ['/', ...(tree.root.children['primary']?.segments.map(s => s.path).filter(Boolean) ?? [])];
    const here = langOfPath(url);
    this.altEs = here === 'es' ? self : alternateOf(url, 'es').path;
    this.altEn = here === 'en' ? self : alternateOf(url, 'en').path;
    const query = tree.queryParams;
    this.altQuery = Object.keys(query).length ? query : null;
  }

  /** Qué ítem del menú corresponde a la URL (3D y Consultoría viven bajo /servicios). */
  private keyFor(url: string): NavKey {
    const path = toSpanishPath(url);
    if (path.startsWith('/proyectos')) return 'projects';
    if (path.startsWith('/servicios/desarrollo-3d')) return '3d';
    if (path.startsWith('/servicios/consultoria-tecnologica')) return 'consulting';
    if (path.startsWith('/servicios')) return 'services';
    if (path.startsWith('/blog')) return 'blog';
    if (path.startsWith('/contacto')) return 'contact';
    return '';
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  /** El visitante eligió idioma en el switch: se recuerda (el routerLink navega). */
  choose(lang: AppLang): void {
    this.language.remember(lang);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const s = window.scrollY > 8;
    if (s !== this.scrolled) this.scrolled = s;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.setBodyScroll(this.menuOpen);
  }

  private setBodyScroll(lock: boolean): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.body.classList.toggle('no-scroll', lock);
  }
}
