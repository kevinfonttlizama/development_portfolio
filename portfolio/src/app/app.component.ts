import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { LanguageService } from './language.service';
import { AnalyticsService } from './analytics.service';
import { ThemeService } from './theme.service';
import { CHRISTMAS } from './shared/christmas.config';
import { waLink } from './shared/contact';

/** Los dos logos animados del shell (header y footer). */
const LOGOS = '.brand [data-logo-animado]';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  /**
   * Destino del enlace "Saltar al contenido": la ruta actual + #main. Con <base href="/">,
   * un href="#main" a secas llevaría a la portada.
   */
  skipHref = '/#main';
  /** Enlace de WhatsApp con el mensaje prellenado (el texto llega ya traducido desde la plantilla). */
  readonly wa = waLink;

  /** page_view de la última navegación, aún sin enviar (ver ngOnInit). */
  private pendingView?: { url: string; timer: ReturnType<typeof setTimeout> };
  private observers: MutationObserver[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    @Inject(DOCUMENT) private doc: Document,
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
    private router: Router,
    private language: LanguageService,
    private analytics: AnalyticsService,
    // solo se instancia: deja html[data-theme="dark"] y borra la preferencia de tema antigua
    _theme: ThemeService
  ) {}

  ngOnInit(): void {
    this.language.init();
    this.skipHref = this.skipTarget(this.router.url);
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) this.skipHref = this.skipTarget(e.urlAfterRedirects);
    });

    if (!isPlatformBrowser(this.platformId)) return;

    this.analytics.init();
    this.router.events.subscribe(e => {
      // otra navegación antes de enviar la anterior: se envía ya, mientras el <title> sigue
      // siendo el de esa página
      if (e instanceof NavigationStart) { this.flushPageView(); return; }
      if (!(e instanceof NavigationEnd)) return;
      // 'instant': con scroll-behavior: smooth en <html>, 'auto' animaría el salto
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      // diferido: el componente de la página nueva fija el <title> después de NavigationEnd
      this.pendingView = { url: e.urlAfterRedirects, timer: setTimeout(() => this.flushPageView()) };
    });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) this.watchChristmasHat();
  }

  ngOnDestroy(): void {
    this.observers.forEach(o => o.disconnect());
    this.observers = [];
  }

  /** "Saltar al contenido": lleva el foco al <main> de la página, sin cambiar la URL. */
  toMain(event: Event): void {
    // el <main id="main"> de la página; si una página no lo tiene, su componente (lo que sigue al router-outlet)
    const main = this.doc.querySelector<HTMLElement>('main#main') ?? this.doc.querySelector<HTMLElement>('main')
      ?? this.host.nativeElement.querySelector<HTMLElement>('router-outlet + *');
    if (!main) return;   // nada a qué saltar: queda el salto normal del enlace
    event.preventDefault();
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    main.focus({ preventScroll: true });
    // el inicio del contenido queda bajo el header (scroll-padding-top de index.html)
    main.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
  }

  private skipTarget(url: string): string {
    return url.split('#')[0] + '#main';
  }

  /**
   * Gorro de Navidad en los logos del header y del footer: la variante "gorro" del logo animado
   * mientras la capa de Navidad está encendida (clase nv-activa en <html>, que pone navidad.js)
   * y la normal el resto del tiempo. Así el gorro sigue las fechas de la capa, ?navidad=off y
   * "reducir movimiento". Es el gorros() del diseño (fonttech-pixeles/web/index.html).
   *
   * La variante solo se cambia en un logo que su script ya montó (data-logo-listo): al arrancar,
   * Angular vuelve a dibujar el header y el script le pasa el reloj de la entrada al logo nuevo
   * solo si es de la misma variante; si el logo nuevo naciera con gorro, la entrada partiría de cero.
   * Solo en el navegador y fuera de la zona de Angular: no hay nada que volver a dibujar.
   */
  private watchChristmasHat(): void {
    if (typeof MutationObserver === 'undefined') return;
    const root = this.doc.documentElement;
    const logos = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>(LOGOS));
    if (!logos.length) return;
    const apply = () => {
      const variant = CHRISTMAS.hat && root.classList.contains('nv-activa') ? 'gorro' : 'normal';
      for (const logo of logos) {
        if (logo.hasAttribute('data-logo-listo') && logo.getAttribute('data-variante') !== variant) {
          logo.setAttribute('data-variante', variant);
        }
      }
    };
    this.zone.runOutsideAngular(() => {
      const onLayer = new MutationObserver(apply);
      onLayer.observe(root, { attributes: true, attributeFilter: ['class'] });
      const onMount = new MutationObserver(apply);
      logos.forEach(logo => onMount.observe(logo, { attributes: true, attributeFilter: ['data-logo-listo'] }));
      this.observers.push(onLayer, onMount);
    });
    apply();
  }

  private flushPageView(): void {
    const p = this.pendingView;
    if (!p) return;
    this.pendingView = undefined;
    clearTimeout(p.timer);
    this.analytics.pageView(p.url);
  }
}
