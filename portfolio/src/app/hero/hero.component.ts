import {
  AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, Injectable,
  Input, NgZone, OnDestroy, OnInit, PLATFORM_ID, ViewChild
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../language.service';
import { localizePath } from '../i18n/i18n-routes';
import { waLink } from '../shared/contact';
import { AppLang, HeroConcept, HeroController, HeroImage, HeroMode, HeroModule } from './concept/hero-concept';

/**
 * Carga (solo en el navegador) el CSS y el módulo de un concepto de hero.
 * Guarda una promesa por dirección: al salir de la portada y volver, el módulo no se pide ni se
 * inyecta de nuevo. El estado vive en el servicio (una instancia por aplicación), no a nivel de
 * módulo: en el prerender cada ruta crea su propia aplicación y aquí no se llama nunca.
 */
@Injectable({ providedIn: 'root' })
export class HeroLoader {
  private readonly styles = new Map<string, Promise<void>>();
  private readonly modules = new Map<string, Promise<HeroModule>>();

  constructor(@Inject(DOCUMENT) private doc: Document) {}

  /** Agrega <link rel="stylesheet"> al <head> (una sola vez) y espera a que cargue. */
  style(href: string): Promise<void> {
    let p = this.styles.get(href);
    if (!p) {
      p = new Promise<void>((resolve, reject) => {
        const link = this.doc.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.setAttribute('data-hero-css', '');
        link.onload = () => resolve();
        link.onerror = () => { link.remove(); this.styles.delete(href); reject(new Error('css')); };
        this.doc.head.appendChild(link);
      });
      this.styles.set(href, p);
    }
    return p;
  }

  /** import() nativo del navegador: webpack no lo toca, así el concepto queda fuera del bundle. */
  module(url: string): Promise<HeroModule> {
    let p = this.modules.get(url);
    if (!p) {
      p = import(/* webpackIgnore: true */ url) as Promise<HeroModule>;
      p.catch(() => this.modules.delete(url));
      this.modules.set(url, p);
    }
    return p;
  }
}

/** Ancho máximo (px) en que el marco usa la proporción y el póster "mobile": el corte del diseño final. */
export const HERO_FRAME_MOBILE_MAX = 699;

/**
 * Hero de la portada: columna de texto + marco para el concepto animado (PLAN §2.4).
 *
 *   <app-hero [concept]="activeHero"></app-hero>      activeHero = ACTIVE_HERO (hero/concept/active-hero.ts)
 *
 * Sin concepto (null): el marco muestra el símbolo de la marca, sin botones, sin animación y sin
 * descargas. Con concepto: póster (<picture>) + escenario vacío en el HTML del servidor; en el
 * navegador, después de `load` y con el hilo libre, se carga el CSS y el módulo del concepto
 * (import nativo) y se monta en el escenario. Todo eso corre fuera de NgZone.
 *
 * Además avisa a la capa de Navidad si el hero está en pantalla (clase nv-fuera en <html>),
 * también cuando no hay concepto.
 */
@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  /** Concepto activo o null. No cambia durante la vida del componente. */
  @Input() concept: HeroConcept | null = null;

  @ViewChild('heroEl', { static: true }) private heroEl!: ElementRef<HTMLElement>;
  @ViewChild('stage') private stageEl?: ElementRef<HTMLElement>;

  readonly mobileMedia = `(max-width: ${HERO_FRAME_MOBILE_MAX}px)`;

  lang: AppLang = 'es';
  titleKey = 'pxHome.hero.title';
  leadKey = 'pxHome.hero.lead';
  /** Línea de confianza bajo la bajada: pxHero.trust si el concepto la trae; si no, pxHome.hero.trust. */
  trust = '';
  summary = '';
  note = '';
  modulesLabel = '';
  pauseLabel = '';
  playLabel = '';
  /** Nombres de los botones de módulo (pxHero.modules), uno por vista. */
  modules: string[] = [];
  poster: { desktop: HeroImage; mobile: HeroImage } | null = null;
  /** Proporciones del marco para CSS: "880 / 560" (aspect-ratio) y 1.5714 (cálculo del ancho máximo). */
  arD = '880 / 560';
  arM = '16 / 10';
  arDn = 880 / 560;
  waMeet = '';
  /** Enlace "Ver proyectos": baja a la sección de proyectos de la portada. */
  workAnchor = 'proyectos';
  workHref = '/#proyectos';
  /** "Book a call" (inglés): baja al bloque de contacto de la portada, como en la página final.
   *  En español el botón abre WhatsApp con el mensaje prellenado (waMeet). */
  readonly contactAnchor = 'contact';
  contactHref = '/en#contact';

  // Estado que se ve en la plantilla
  view = 0;
  paused = false;
  ready = false;
  /** Sin animación: movimiento reducido, ahorro de datos o el módulo falló. Oculta el botón de pausa. */
  still = false;
  liveText = '';

  // Estado interno (navegador)
  private live: string[] = [];
  private mode: HeroMode = 'full';
  private controller: HeroController | null = null;
  private pendingView: number | null = null;
  private destroyed = false;
  private failed = false;
  private onScreen = true;
  private running = false;
  private io?: IntersectionObserver;
  private idleId: number | null = null;
  private timerId: ReturnType<typeof setTimeout> | null = null;
  private loadListener: (() => void) | null = null;
  private readonly onVisibility = () => this.sync();

  constructor(
    private language: LanguageService,
    private translate: TranslateService,
    private loader: HeroLoader,
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: object,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  ngOnInit(): void {
    const lang = this.lang = this.language.current;
    this.waMeet = waLink(this.text('pxCommon.wa.meet'));
    this.workAnchor = lang === 'en' ? 'work' : 'proyectos';
    this.workHref = `${localizePath('/', lang)}#${this.workAnchor}`;
    this.contactHref = `${localizePath('/', lang)}#${this.contactAnchor}`;
    this.trust = this.text('pxHero.trust') || this.text('pxHome.hero.trust');

    const c = this.concept;
    if (!c) return;
    // El concepto trae su titular y su bajada en pxHero; si faltan, quedan los de la portada.
    if (this.text('pxHero.title')) this.titleKey = 'pxHero.title';
    if (this.text('pxHero.lead')) this.leadKey = 'pxHero.lead';
    this.summary = this.text('pxHero.summary');
    this.note = this.text('pxHero.note') || this.text('pxCommon.hero.sampleNote');
    this.modulesLabel = this.text('pxHero.modulesLabel') || this.text('pxCommon.hero.modulesLabel');
    this.pauseLabel = this.text('pxHero.pause') || this.text('pxCommon.hero.pause');
    this.playLabel = this.text('pxHero.play') || this.text('pxCommon.hero.play');
    const names = this.list('pxHero.modules');
    this.modules = Array.from({ length: Math.max(0, c.views) }, (_, i) => names[i] || String(i + 1));
    this.live = this.list('pxHero.live');
    this.poster = c.posters[lang] ?? c.posters.es;
    const [dw, dh] = c.frame.desktop;
    const [mw, mh] = c.frame.mobile;
    this.arD = `${dw} / ${dh}`;
    this.arM = `${mw} / ${mh}`;
    this.arDn = dw / dh;

    // Movimiento reducido o ahorro de datos: el módulo se monta quieto ('still') y no hay botón de pausa.
    // Se decide aquí (antes del primer pintado del navegador) para no cambiar la plantilla después.
    const win = isPlatformBrowser(this.platformId) ? this.doc.defaultView : null;
    if (win) {
      const reduce = !!win.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const saveData = !!(win.navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      this.mode = reduce || saveData ? 'still' : 'full';
      this.still = this.mode === 'still';
    }
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.zone.runOutsideAngular(() => this.startInBrowser());
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (!isPlatformBrowser(this.platformId)) return;
    const win = this.doc.defaultView;
    this.io?.disconnect();
    this.doc.removeEventListener('visibilitychange', this.onVisibility);
    if (this.loadListener) win?.removeEventListener('load', this.loadListener);
    if (this.idleId !== null) win?.cancelIdleCallback?.(this.idleId);
    if (this.timerId !== null) clearTimeout(this.timerId);
    this.disposeController();
    // Fuera de la portada la nieve de Navidad no se ve (PLAN §2.6).
    this.doc.documentElement.classList.add('nv-fuera');
  }

  /** Botón de módulo. Si el módulo aún no está listo, el clic queda en espera (vale el último). */
  go(index: number): void {
    this.view = index;
    this.announce(index);
    if (this.controller) this.safely(() => this.controller?.goTo(index));
    else this.pendingView = index;
  }

  /** Botón de pausa (WCAG 2.2.2). La elección del visitante manda sobre el observador. */
  togglePause(): void {
    this.paused = !this.paused;
    this.sync();
  }

  /** "Ver proyectos": baja con scroll suave a la sección (sin JS, el enlace #ancla funciona igual). */
  toWork(ev: Event): void {
    this.toAnchor(ev, this.workAnchor);
  }

  /** "Book a call" (inglés): baja al bloque de contacto de la portada. */
  toContact(ev: Event): void {
    this.toAnchor(ev, this.contactAnchor);
  }

  private toAnchor(ev: Event, id: string): void {
    const target = this.doc.getElementById(id)?.closest('section') ?? this.doc.getElementById(id);
    if (!target) return;
    ev.preventDefault();
    target.scrollIntoView({ block: 'start' });
    (target as HTMLElement).focus?.({ preventScroll: true });
  }

  // ------------------------------------------------------------------ navegador

  private startInBrowser(): void {
    const win = this.doc.defaultView;
    if (!win) return;
    const root = this.doc.documentElement;

    // Un solo observador sobre el hero: decide la nieve (nv-fuera) y la pausa del concepto.
    if (typeof win.IntersectionObserver === 'function') {
      this.io = new win.IntersectionObserver(entries => {
        this.onScreen = entries[entries.length - 1].isIntersecting;
        if (this.destroyed) return;
        root.classList.toggle('nv-fuera', !this.onScreen);
        this.sync();
      }, { rootMargin: '0px 0px -50% 0px' });
      this.io.observe(this.heroEl.nativeElement);
    } else {
      root.classList.remove('nv-fuera');
    }

    const concept = this.concept;
    if (!concept) return;

    this.doc.addEventListener('visibilitychange', this.onVisibility);

    // Después de `load` y con el hilo libre: nunca antes de que el póster esté a la vista.
    const whenIdle = () => {
      this.loadListener = null;
      const run = () => { this.idleId = null; this.timerId = null; void this.load(concept); };
      if (typeof win.requestIdleCallback === 'function') this.idleId = win.requestIdleCallback(run, { timeout: 1500 });
      else this.timerId = setTimeout(run, 200);
    };
    if (this.doc.readyState === 'complete') whenIdle();
    else { this.loadListener = whenIdle; win.addEventListener('load', whenIdle, { once: true }); }
  }

  private async load(concept: HeroConcept): Promise<void> {
    if (this.destroyed) return;
    const basePath = `/assets/hero/${concept.id}/`;
    try {
      if (concept.css) await this.loader.style(basePath + concept.css);
      if (this.destroyed) return;
      const mod = await this.loader.module(basePath + concept.entry);
      const stage = this.stageEl?.nativeElement;
      if (this.destroyed || !stage) return;
      const controller = await mod.mount(stage, {
        lang: this.lang,
        mode: this.mode,
        basePath,
        onView: (index, byUser) => this.onView(index, byUser),
        onReady: () => this.onReady(),
        onFail: reason => this.onFail(reason)
      });
      if (this.destroyed) { this.safely(() => controller.dispose()); return; }
      this.controller = controller;
      if (this.pendingView !== null) {
        const queued = this.pendingView;
        this.pendingView = null;
        this.safely(() => controller.goTo(queued));
      }
      this.running = true;   // un módulo recién montado está andando
      this.sync();
    } catch (err) {
      this.onFail(err instanceof Error ? err.message : String(err));
    }
  }

  /** Pausa o reanuda según: hero en pantalla, pestaña visible y elección del visitante. */
  private sync(): void {
    const c = this.controller;
    if (!c || this.destroyed || this.mode === 'still') return;
    const shouldRun = this.onScreen && !this.doc.hidden && !this.paused;
    if (shouldRun === this.running) return;
    this.running = shouldRun;
    this.safely(() => (shouldRun ? c.resume() : c.pause()));
  }

  private onView(index: number, byUser: boolean): void {
    if (this.destroyed) return;
    const say = byUser ? (this.live[index] ?? '') : null;
    if (index === this.view && (say === null || say === this.liveText)) return;
    // Sin botones del host no hay nada que pintar en los avances automáticos.
    if (say === null && !this.modules.length) { this.view = index; return; }
    this.update(() => { this.view = index; if (say !== null) this.liveText = say; });
  }

  private onReady(): void {
    if (this.destroyed || this.failed || this.ready) return;
    this.update(() => { this.ready = true; });
  }

  /** El módulo no pudo mostrar la animación: queda el póster y se esconde el botón de pausa. */
  private onFail(_reason: string): void {
    if (this.destroyed) return;
    this.failed = true;
    this.update(() => { this.ready = false; this.still = true; });
  }

  private announce(index: number): void {
    this.liveText = this.live[index] ?? '';
  }

  private disposeController(): void {
    const c = this.controller;
    this.controller = null;
    if (c) this.safely(() => c.dispose());
  }

  /** Vuelve a la zona solo para actualizar el estado de la plantilla. */
  private update(change: () => void): void {
    this.zone.run(() => { change(); this.cdr.markForCheck(); });
  }

  /** Un error del módulo del concepto no debe romper la página. */
  private safely(fn: () => void): void {
    try { fn(); } catch { /* el póster sigue a la vista */ }
  }

  /** Texto de una clave, o '' si la clave no existe (ngx-translate devuelve la clave misma). */
  private text(key: string): string {
    const v: unknown = this.translate.instant(key);
    return typeof v === 'string' && v !== key ? v : '';
  }

  private list(key: string): string[] {
    const v: unknown = this.translate.instant(key);
    return Array.isArray(v) ? v.map(x => String(x)) : [];
  }
}
