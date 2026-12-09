import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, Location, isPlatformBrowser } from '@angular/common';
import { Router, RoutesRecognized } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { AppLang } from './i18n/translations';
import { langOfPath } from './i18n/i18n-routes';

const STORAGE_KEY = 'fonttech-lang';

/**
 * Idioma del sitio (ES/EN). Lo decide la URL: /en/... es inglés y el resto,
 * español. Así cada idioma tiene sus propias direcciones, el servidor
 * prerenderiza cada página en su idioma y Google indexa las dos versiones.
 *
 * La preferencia del visitante (lo que eligió en el switch o, si no eligió,
 * el idioma de su navegador) solo se usa para sugerirle la otra versión:
 * nunca se cambia el idioma de una URL ni se redirige automáticamente.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private current$ = new BehaviorSubject<AppLang>('es');
  /** Idioma actual como observable (para el switch del header). */
  readonly lang$ = this.current$.asObservable();
  private chosen$ = new Subject<AppLang>();
  /** Emite cada vez que el visitante elige idioma (switch del header o aviso de idioma). */
  readonly preference$ = this.chosen$.asObservable();
  /** Última elección en esta visita: vale aunque el navegador bloquee localStorage. */
  private chosen: AppLang | null = null;
  private started = false;

  constructor(
    private translate: TranslateService,
    private router: Router,
    private location: Location,
    @Inject(PLATFORM_ID) private platformId: object,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  /**
   * Llamar una vez al arrancar (AppComponent.ngOnInit). Aplica el idioma de la URL
   * inicial (también en el servidor) y lo actualiza en cada navegación, antes de
   * que se creen los componentes de la nueva página.
   */
  init(): void {
    if (this.started) return;
    this.started = true;
    this.translate.addLangs(['es', 'en']);
    this.translate.setDefaultLang('es');
    // La URL inicial pasa por el parser del router: si viene mal formada, el router
    // cae a la portada en español y el idioma tiene que coincidir con esa página.
    this.apply(langOfPath(this.router.serializeUrl(this.router.parseUrl(this.location.path(true)))));
    this.router.events
      .pipe(filter((e): e is RoutesRecognized => e instanceof RoutesRecognized))
      .subscribe(e => this.apply(langOfPath(e.urlAfterRedirects)));
  }

  get current(): AppLang {
    return this.current$.value;
  }

  /** Guarda la elección explícita del visitante (switch ES/EN o aviso de idioma). */
  remember(lang: AppLang): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.chosen = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
    this.chosen$.next(lang);
  }

  /**
   * Idioma preferido del visitante: el que eligió antes o, si nunca eligió, el de
   * su navegador (español si está en español; inglés para cualquier otro).
   * null en el servidor.
   */
  preferred(): AppLang | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    if (this.chosen) return this.chosen;
    // localStorage puede fallar (modo privado, cookies bloqueadas): en ese caso se usa el idioma del navegador
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch { /* ignore */ }
    try {
      const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
      if (nav) return nav.startsWith('es') ? 'es' : 'en';
    } catch { /* ignore */ }
    return null;
  }

  private apply(lang: AppLang): void {
    if (this.translate.currentLang !== lang) this.translate.use(lang);
    if (this.current$.value !== lang) this.current$.next(lang);
    this.doc?.documentElement?.setAttribute('lang', lang);
  }
}
