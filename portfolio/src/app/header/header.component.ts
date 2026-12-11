import { Component, ElementRef, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID, Renderer2, ViewChild } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Params, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { LanguageService } from '../language.service';
import { AppLang } from '../i18n/translations';
import { alternateOf, langOfPath, toSpanishPath } from '../i18n/i18n-routes';
import { EMAIL, mailLink, waLink } from '../shared/contact';

type NavKey = 'services' | 'projects' | 'blog' | 'contact' | '';

/** route: ruta en español; el pipe `loc` la pasa al idioma de la página. */
interface NavLink { key: NavKey; labelKey: string; route: string; }

/** Desde este ancho se ven los enlaces y no el botón de menú (mismo corte que lt-1200 en el .scss). */
const DESKTOP_NAV = '(min-width: 1201px)';

/**
 * Encabezado del sitio (Píxeles): logo animado, 4 enlaces, el correo, ES | EN, "Agenda una
 * reunión" y, con 1200 px o menos, el botón que abre el menú.
 *
 * El <header> conserva la clase site-header: de ella cuelga la guirnalda de Navidad. El gorro
 * del logo lo pone AppComponent (sigue a la capa de Navidad).
 */
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  menuOpen = false;
  lang: AppLang = 'es';
  active: NavKey = '';
  /** La misma página en cada idioma (si no existe, la sección más cercana). */
  altEs: string | string[] = '/';
  altEn: string | string[] = '/en';
  altQuery: Params | null = null;

  readonly navLinks: NavLink[] = [
    { key: 'services', labelKey: 'nav.services', route: '/servicios' },
    { key: 'projects', labelKey: 'nav.projects', route: '/proyectos' },
    { key: 'blog',     labelKey: 'nav.blog',     route: '/blog' },
    { key: 'contact',  labelKey: 'nav.contact',  route: '/contacto' }
  ];

  /** Enlace de WhatsApp con el mensaje prellenado (el texto llega ya traducido desde la plantilla). */
  readonly wa = waLink;
  /** Correo a la vista: la dirección y su mailto: con asunto y cuerpo (textos de pxCommon.mail). */
  readonly email = EMAIL;
  readonly mail = mailLink;

  @ViewChild('menuBtn') private menuBtn?: ElementRef<HTMLButtonElement>;

  private subs = new Subscription();
  /** Oyentes que solo existen mientras el menú está abierto. */
  private whileOpen: Array<() => void> = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    @Inject(DOCUMENT) private doc: Document,
    private host: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    private router: Router,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    this.onUrl(this.router.url);
    this.subs.add(this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        this.onUrl(e.urlAfterRedirects);
        this.closeMenu();
      }));
    this.subs.add(this.language.lang$.subscribe(l => this.lang = l));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.closeMenu();
  }

  private onUrl(url: string): void {
    this.active = this.keyFor(url);
    const tree = this.router.parseUrl(url);
    // el enlace del idioma actual apunta a esta misma URL: por segmentos decodificados,
    // porque routerLink vuelve a codificar los '%' de una ruta escrita como texto
    const self = ['/', ...(tree.root.children['primary']?.segments.map(s => s.path).filter(Boolean) ?? [])];
    const here = langOfPath(url);
    this.altEs = here === 'es' ? self : alternateOf(url, 'es').path;
    this.altEn = here === 'en' ? self : alternateOf(url, 'en').path;
    const query = tree.queryParams;
    this.altQuery = Object.keys(query).length ? query : null;
  }

  /** Qué enlace del menú corresponde a la URL (3D y Consultoría viven bajo /servicios). */
  private keyFor(url: string): NavKey {
    const path = toSpanishPath(url);
    if (path.startsWith('/servicios')) return 'services';
    if (path.startsWith('/proyectos')) return 'projects';
    if (path.startsWith('/blog')) return 'blog';
    if (path.startsWith('/contacto')) return 'contact';
    return '';
  }

  /** El visitante eligió idioma en el switch: se recuerda (el routerLink navega). */
  choose(lang: AppLang): void {
    this.language.remember(lang);
  }

  toggleMenu(): void {
    if (this.menuOpen) this.closeMenu(); else this.openMenu();
  }

  /** Escape cierra el menú y devuelve el foco al botón que lo abrió. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen) this.closeMenu(true);
  }

  private openMenu(): void {
    if (this.menuOpen || !isPlatformBrowser(this.platformId)) return;
    this.menuOpen = true;
    // sin scroll de la página mientras el menú está abierto (la clase también esconde el botón de WhatsApp)
    this.renderer.addClass(this.doc.body, 'no-scroll');

    const outside = (e: Event) => {
      const t = e.target as Node | null;
      if (t && !this.host.nativeElement.contains(t)) this.closeMenu();
    };
    // clic fuera del encabezado, o el foco del teclado sale del menú: se cierra
    this.whileOpen.push(this.renderer.listen('document', 'click', outside));
    this.whileOpen.push(this.renderer.listen('document', 'focusin', outside));
    // la ventana se agranda hasta mostrar los enlaces: el menú ya no aplica
    const mq = this.doc.defaultView?.matchMedia?.(DESKTOP_NAV);
    if (mq?.addEventListener) {
      const onWide = () => { if (mq.matches) this.closeMenu(); };
      mq.addEventListener('change', onWide);
      this.whileOpen.push(() => mq.removeEventListener('change', onWide));
    }
  }

  closeMenu(returnFocus = false): void {
    if (!this.menuOpen) return;
    this.menuOpen = false;
    this.renderer.removeClass(this.doc.body, 'no-scroll');
    this.whileOpen.forEach(off => off());
    this.whileOpen = [];
    if (returnFocus) this.menuBtn?.nativeElement.focus();
  }
}
