import {
  AfterViewInit, Component, ElementRef, EventEmitter, Inject, Input, NgZone, OnDestroy, Output, PLATFORM_ID, ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface IdeaLabels {
  url: string;
  buy: string;
  assistant: string;
  question: string;
  answer: string;
}

/** Duración de cada fase (ms): boceto, producto, IA. */
const PHASE_MS = [0, 5200, 6000, 7200];

/**
 * Animación del hero · De la idea al producto: una ventana de navegador en 3D donde
 * se dibuja el boceto (innovación), aparece la tienda que vende (ideas que
 * venden) y un asistente de IA atiende y deja todo listo (IA que acelera).
 * Todo es HTML y CSS: nítido en cualquier pantalla.
 */
@Component({
  selector: 'app-hero-idea',
  templateUrl: './hero-idea.component.html',
  styleUrls: ['./hero-idea.component.scss']
})
export class HeroIdeaComponent implements AfterViewInit, OnDestroy {
  @Input() labels: IdeaLabels | null = null;
  @Output() stageChange = new EventEmitter<number>();
  @ViewChild('root', { static: true }) rootRef!: ElementRef<HTMLElement>;
  @ViewChild('scene', { static: true }) sceneRef!: ElementRef<HTMLElement>;

  /** 1 boceto, 2 producto, 3 IA. */
  phase = 1;

  private timer?: ReturnType<typeof setTimeout>;
  private running = false;
  private reduced = false;
  private io?: IntersectionObserver;
  private unlisten?: () => void;

  constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.zone.runOutsideAngular(() => {
      const root = this.rootRef.nativeElement;
      const scene = this.sceneRef.nativeElement;
      this.io = new IntersectionObserver(e => (e[0]?.isIntersecting ? this.start() : this.stop()));
      this.io.observe(root);
      const move = (e: PointerEvent) => {
        const r = root.getBoundingClientRect();
        scene.style.setProperty('--tx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        scene.style.setProperty('--ty', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      };
      const leave = () => { scene.style.setProperty('--tx', '0'); scene.style.setProperty('--ty', '0'); };
      root.addEventListener('pointermove', move);
      root.addEventListener('pointerleave', leave);
      this.unlisten = () => { root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave); };
    });
    const p = this.phase;
    Promise.resolve().then(() => this.stageChange.emit(p));
  }

  ngOnDestroy(): void {
    this.stop();
    this.io?.disconnect();
    this.unlisten?.();
  }

  goTo(i: number): void {
    this.setPhase(Math.max(1, Math.min(3, i || 1)));
    this.schedule();
  }

  private setPhase(i: number): void {
    this.zone.run(() => {
      this.phase = i;
      this.stageChange.emit(i);
    });
  }

  private start(): void {
    if (this.running) return;
    this.running = true;
    this.schedule();
  }

  private stop(): void {
    this.running = false;
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
  }

  private schedule(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = undefined;
    if (!this.running || this.reduced) return;
    this.zone.runOutsideAngular(() => {
      this.timer = setTimeout(() => {
        this.setPhase(this.phase >= 3 ? 1 : this.phase + 1);
        this.schedule();
      }, PHASE_MS[this.phase]);
    });
  }
}
