import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Params, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { LanguageService } from '../language.service';
import { AppLang, TRANSLATIONS } from '../i18n/translations';
import { alternateOf } from '../i18n/i18n-routes';

const DISMISS_KEY = 'fonttech-lang-suggest';

interface SuggestCopy { label: string; text: string; action: string; dismiss: string; }

/**
 * Aviso discreto cuando la página existe en el idioma que prefiere el visitante
 * (el que eligió antes o el de su navegador): "This page is also available in English".
 * No redirige nunca (Google recomienda no redirigir por idioma) y solo se muestra
 * en el navegador, así que no aparece en el HTML prerenderizado.
 */
@Component({
  selector: 'app-lang-suggest',
  templateUrl: './lang-suggest.component.html',
  styleUrls: ['./lang-suggest.component.scss']
})
export class LangSuggestComponent implements OnInit, OnDestroy {
  show = false;
  target: AppLang = 'en';
  href = '/en';
  /** ?query de la página actual: se conserva al cambiar de idioma, igual que en el switch del header. */
  query: Params | null = null;
  copy: SuggestCopy = TRANSLATIONS.en.langSuggest;
  /** Cerrado en esta visita: vale aunque el navegador bloquee localStorage. */
  private closed = false;
  private subs = new Subscription();

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.subs.add(this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => this.update(e.urlAfterRedirects)));
    // Si el visitante elige en el header el idioma de la página en que ya está, no hay
    // navegación: se vuelve a evaluar aquí para ocultar el aviso.
    this.subs.add(this.language.preference$.subscribe(() => {
      if (this.show) this.update(this.router.url);
    }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  /** El visitante acepta: se recuerda su idioma (el routerLink hace la navegación). */
  accept(): void {
    this.show = false;
    this.language.remember(this.target);
  }

  dismiss(): void {
    this.closed = true;
    try { localStorage.setItem(DISMISS_KEY, 'off'); } catch { /* ignore */ }
    this.show = false;
  }

  private update(url: string): void {
    const pref = this.language.preferred();
    if (!pref || pref === this.language.current || this.dismissed()) { this.show = false; return; }
    const alt = alternateOf(url, pref);
    if (!alt.exact) { this.show = false; return; }
    const query = this.router.parseUrl(url).queryParams;
    this.target = pref;
    this.href = alt.path;
    this.query = Object.keys(query).length ? query : null;
    this.copy = TRANSLATIONS[pref].langSuggest;
    this.show = true;
  }

  private dismissed(): boolean {
    if (this.closed) return true;
    try { return localStorage.getItem(DISMISS_KEY) === 'off'; } catch { return false; }
  }
}
