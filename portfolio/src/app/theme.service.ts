import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'light' | 'dark';

/** Clave que usaba el selector de tema; se borra para no dejar preferencias viejas. */
const STORAGE_KEY = 'fonttech-theme';
const THEME_COLOR = '#0B0D12';

/**
 * Rediseño Píxeles: el sitio es solo oscuro. La API se mantiene para que los llamadores
 * sigan compilando (el header pierde su botón de tema en WP1), pero siempre queda 'dark':
 * html[data-theme="dark"] y theme-color #0B0D12.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly themeSubject = new BehaviorSubject<Theme>('dark');
  readonly theme$ = this.themeSubject.asObservable();

  constructor(
    @Inject(DOCUMENT) private doc: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.init();
  }

  private init(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    this.applyTheme();
  }

  /** Sin efecto: solo hay tema oscuro. */
  toggleTheme(): void {
    this.applyTheme();
  }

  /** Sin efecto: solo hay tema oscuro. */
  setTheme(_theme: Theme): void {
    this.applyTheme();
  }

  isDarkMode(): boolean {
    return true;
  }

  getTheme(): Theme {
    return 'dark';
  }

  private applyTheme(): void {
    this.themeSubject.next('dark');
    if (!isPlatformBrowser(this.platformId)) return;
    this.doc.documentElement.setAttribute('data-theme', 'dark');
    const meta = this.doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLOR);
  }
}
