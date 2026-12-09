import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { LanguageService } from './language.service';
import { AnalyticsService } from './analytics.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  /** page_view de la última navegación, aún sin enviar (ver ngOnInit). */
  private pendingView?: { url: string; timer: ReturnType<typeof setTimeout> };

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router,
    private language: LanguageService,
    private analytics: AnalyticsService
  ) {}

  ngOnInit(): void {
    this.language.init();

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

  private flushPageView(): void {
    const p = this.pendingView;
    if (!p) return;
    this.pendingView = undefined;
    clearTimeout(p.timer);
    this.analytics.pageView(p.url);
  }
}
