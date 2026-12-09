import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Inclinación 3D sutil que sigue al puntero (solo con mouse; nada en táctil
 * ni con "reducir movimiento"). Expone --mx/--my (0–100 %) para que el CSS
 * pueda dibujar un brillo que sigue al cursor.
 */
@Directive({ selector: '[appTilt]' })
export class TiltDirective implements OnInit, OnDestroy {
  /** Inclinación máxima en grados. */
  @Input() tiltMax = 5;

  private cleanup: Array<() => void> = [];
  private frame = 0;

  constructor(
    private el: ElementRef<HTMLElement>,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const node = this.el.nativeElement;
    this.zone.runOutsideAngular(() => {
      const move = (e: PointerEvent) => {
        const r = node.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => {
          const rx = (0.5 - py) * this.tiltMax * 2;
          const ry = (px - 0.5) * this.tiltMax * 2;
          node.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
          node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        });
      };
      const leave = () => {
        cancelAnimationFrame(this.frame);
        node.style.transform = '';
      };
      node.addEventListener('pointermove', move);
      node.addEventListener('pointerleave', leave);
      this.cleanup.push(
        () => node.removeEventListener('pointermove', move),
        () => node.removeEventListener('pointerleave', leave)
      );
    });
  }

  ngOnDestroy(): void {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.cleanup.forEach(fn => fn());
  }
}
