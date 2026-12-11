import {
  AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, NgZone,
  OnDestroy, PLATFORM_ID, ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { StageShape, buildStages } from './px-process-stages';

/**
 * Portada · Cómo trabajamos: cuatro pasos y la tira de etapas con un requerimiento de ejemplo
 * (PLAN §2.3 punto 5). El servidor entrega la tira en su estado final. En el navegador, si la
 * tira está bajo el pliegue y se permite el movimiento, se dibuja una sola vez al llegar a ella.
 */
@Component({
  selector: 'app-px-process',
  templateUrl: './px-process.component.html',
  styleUrls: ['./px-process.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxProcessComponent implements AfterViewInit, OnDestroy {
  @ViewChild('strip', { static: true }) private strip!: ElementRef<HTMLElement>;

  readonly steps = [
    { n: '1', title: 'pxHome.proc.st1t', text: 'pxHome.proc.st1', build: false },
    { n: '2', title: 'pxHome.proc.st2t', text: 'pxHome.proc.st2', build: false },
    { n: '3', title: 'pxHome.proc.st3t', text: 'pxHome.proc.st3', build: true },
    { n: '4', title: 'pxHome.proc.st4t', text: 'pxHome.proc.st4', build: false },
  ];
  readonly stages: StageShape[][] = buildStages();

  /** Requerimiento de ejemplo a la vista (0 a 2). */
  example = 0;
  /** El texto del ejemplo se está cambiando (se desvanece un instante). */
  swapping = false;

  private io?: IntersectionObserver;
  private raf = 0;
  private timers: ReturnType<typeof setTimeout>[] = [];
  private reduce = false;

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reduce || typeof IntersectionObserver === 'undefined') return;
    const el = this.strip.nativeElement;
    // La posición se lee en el próximo cuadro, antes de que se pinte: leerla aquí forzaría el diseño de toda la
    // portada dentro del arranque de Angular (una tarea ya larga). El cambio de clase llega igual antes del pintado.
    this.zone.runOutsideAngular(() => {
      this.raf = requestAnimationFrame(() => {
        this.raf = 0;
        // Solo si la tira todavía no se ve: lo que ya está en pantalla no se borra para volver a dibujarlo.
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add('pre');
        this.io = new IntersectionObserver(entries => {
          if (!entries.some(e => e.isIntersecting)) return;
          this.io?.disconnect();
          el.classList.add('is-play');
          el.classList.remove('pre');
          this.timers.push(setTimeout(() => el.classList.remove('is-play'), 4200));
        }, { threshold: .35 });
        this.io.observe(el);
      });
    });
  }

  ngOnDestroy(): void {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.io?.disconnect();
    this.timers.forEach(t => clearTimeout(t));
  }

  /** "Otro ejemplo": pasa al siguiente de los tres requerimientos. */
  next(): void {
    const to = (this.example + 1) % 3;
    if (this.reduce || !isPlatformBrowser(this.platformId)) { this.example = to; return; }
    this.swapping = true;
    this.timers.push(setTimeout(() => {
      this.example = to;
      this.swapping = false;
      this.cdr.markForCheck();
    }, 250));
  }

  trackIndex(i: number): number { return i; }
}
