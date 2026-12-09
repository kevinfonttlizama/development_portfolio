import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Aparición suave al entrar en pantalla.
 *
 * En el servidor (prerender) no hace nada: el HTML queda visible para los
 * buscadores y para quien no ejecuta JS. En el navegador agrega `.reveal` y la
 * cambia a `.is-visible` cuando el elemento entra al viewport.
 *
 * Uso: <div appReveal [revealDelay]="120">…</div>
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  /** Retraso en ms (útil para escalonar tarjetas). */
  @Input() revealDelay = 0;

  private io?: IntersectionObserver;

  constructor(
    private el: ElementRef<HTMLElement>,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') return;
    const node = this.el.nativeElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    node.classList.add('reveal');
    if (this.revealDelay) node.style.setProperty('--reveal-delay', `${this.revealDelay}ms`);

    this.zone.runOutsideAngular(() => {
      this.io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            node.classList.add('is-visible');
            this.io?.disconnect();
          }
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      this.io.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }
}
