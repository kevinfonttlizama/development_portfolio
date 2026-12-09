import {
  AfterViewInit, Component, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID, ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { MascotService } from './mascot.service';
import {
  MascotAction, MascotPose, MascotRenderer, MascotStyle, RenderOpts, applyAction, basePose
} from './mascot-renderer';
import { AnalyticsService } from '../analytics.service';

/** Rutina automática: acción y duración (s). */
const ROUTINE: Array<[MascotAction | 'idle', number]> = [
  ['idle', 1.8], ['wave', 2.4], ['code', 4.4], ['idea', 4.4], ['dance', 4.2],
  ['juggle', 4.2], ['fly', 4.4], ['cheer', 3.4], ['sleep', 4.6]
];
const ROUTINE_TOTAL = ROUTINE.reduce((s, [, d]) => s + d, 0);

/**
 * Vitrina del personaje: Claude en grande recorre sus acciones solo y el
 * estilo va cambiando; un clic lo hace saltar y cambiar de estilo. Sin
 * botones ni etiquetas: solo el clic. Sincronizado con el que pasea por el
 * sitio a través de MascotService.
 */
@Component({
  selector: 'app-claude-showcase',
  template: `
    <div class="cs" [class.compact]="compact">
      <div class="cs-stage" #stage>
        <p class="cs-hello" aria-hidden="true">Hello from <span>Claude</span></p>
        <button type="button" class="cs-hit" (click)="onClick()" [attr.aria-label]="'claude.aria' | translate">
          <canvas #cv aria-hidden="true"></canvas>
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./claude-showcase.component.scss']
})
export class ClaudeShowcaseComponent implements AfterViewInit, OnDestroy {
  /** Versión chica (ej. página 404). */
  @Input() compact = false;
  /** Cambia de estilo solo cada tantos ms (0 = no). */
  @Input() autoRotate = 6500;

  @ViewChild('cv', { static: true }) cvRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('stage', { static: true }) stageRef!: ElementRef<HTMLElement>;

  style: MascotStyle = 'pixel';

  private renderer = new MascotRenderer();
  private ctx?: CanvasRenderingContext2D;
  private w = 300;
  private h = 300;
  private dpr = 1;
  private raf = 0;
  private last = 0;
  private clock = 0;
  private running = false;
  private reduced = false;
  private jumpT = -1;
  private poofT = -1;
  private lastInteraction = -1e9;
  private lastRotate = 0;
  private dark = true;
  private bg = '#07080b';
  private themeCheck = 0;

  private ro?: ResizeObserver;
  private io?: IntersectionObserver;
  private sub?: Subscription;

  constructor(
    private mascot: MascotService,
    private analytics: AnalyticsService,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    // arranca con el estilo vigente (evita un cambio de valor tras el primer render)
    this.style = this.mascot.style;
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.ctx = this.cvRef.nativeElement.getContext('2d') || undefined;
    if (!this.ctx) return;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.sub = this.mascot.style$.subscribe(s => {
      const changed = s !== this.style;
      this.style = s;
      if (changed) {
        this.poofT = 0;
        if (!this.running) this.drawFrame();
      }
    });

    this.zone.runOutsideAngular(() => {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.stageRef.nativeElement);
      this.io = new IntersectionObserver(entries => {
        if (entries[0]?.isIntersecting) this.start();
        else this.stop();
      });
      this.io.observe(this.stageRef.nativeElement);
    });
    this.resize();
  }

  ngOnDestroy(): void {
    this.stop();
    this.ro?.disconnect();
    this.io?.disconnect();
    this.sub?.unsubscribe();
  }

  onClick(): void {
    this.lastInteraction = this.clock;
    this.jumpT = 0;
    const next = this.mascot.nextStyle();
    this.analytics.event('claude_click', { style: next, place: 'showcase' });
    if (!this.running) this.drawFrame();
  }

  // ---- loop --------------------------------------------------------------------

  private start(): void {
    if (this.running || !this.ctx) return;
    if (this.reduced) { this.drawFrame(); return; }
    this.running = true;
    this.last = performance.now();
    this.lastRotate = this.clock;
    this.raf = requestAnimationFrame(this.loop);
  }

  private stop(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private loop = (now: number): void => {
    if (!this.running) return;
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    this.clock += dt;

    // rota el estilo solo, salvo que la persona haya elegido uno hace poco
    if (this.autoRotate > 0 &&
        this.clock - this.lastInteraction > 20 &&
        (this.clock - this.lastRotate) * 1000 > this.autoRotate) {
      this.lastRotate = this.clock;
      this.mascot.nextStyle();
    }
    if (this.jumpT >= 0) this.jumpT += dt;
    if (this.poofT >= 0) { this.poofT += dt / 0.55; if (this.poofT >= 1) this.poofT = -1; }

    this.drawFrame();
    this.raf = requestAnimationFrame(this.loop);
  };

  /** Pose del momento según la rutina automática. */
  private routine(t: number): MascotPose {
    const p = basePose(t);
    if (this.reduced) { p.blink = 0; p.look = 0; p.happy = 0.5; return p; }

    let c = t % ROUTINE_TOTAL;
    for (const [a, dur] of ROUTINE) {
      if (c < dur) {
        if (a !== 'idle') applyAction(p, a, Math.min(1, c / 0.35, (dur - c) / 0.35), c);
        break;
      }
      c -= dur;
    }

    // salto por clic
    if (this.jumpT >= 0) {
      const J = 0.55;
      if (this.jumpT < J) {
        const k = this.jumpT / J;
        p.lift = Math.max(p.lift, Math.sin(k * Math.PI) * 18);
        p.squash = k < 0.12 ? 0.45 * (1 - k / 0.12) : -0.2 * Math.sin(k * Math.PI);
        p.happy = 1;
        p.typing = 0;
      } else if (this.jumpT < J + 0.18) {
        p.squash = Math.sin(((this.jumpT - J) / 0.18) * Math.PI) * 0.6;
        p.happy = 1;
      } else {
        this.jumpT = -1;
      }
    }
    return p;
  }

  private drawFrame(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    if ((this.themeCheck += 1) > 30 || !this.running) { this.themeCheck = 0; this.refreshTheme(); }
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    // el saludo "Hello from Claude" ocupa la parte de arriba: el personaje va más abajo
    const o: RenderOpts = { style: this.style, dark: this.dark, bg: this.bg, fit: 0.62, footY: 0.86 };
    this.renderer.draw(ctx, this.w, this.h, this.routine(this.clock), o);
    if (this.poofT >= 0) this.renderer.drawPoof(ctx, this.w, this.h, this.poofT, o);
  }

  private resize(): void {
    const el = this.stageRef.nativeElement;
    const r = el.getBoundingClientRect();
    this.w = Math.max(80, Math.round(r.width));
    this.h = Math.max(80, Math.round(r.height));
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    const cv = this.cvRef.nativeElement;
    cv.width = Math.round(this.w * this.dpr);
    cv.height = Math.round(this.h * this.dpr);
    if (!this.running) this.drawFrame();
  }

  private refreshTheme(): void {
    const root = document.documentElement;
    this.dark = root.getAttribute('data-theme') !== 'light';
    // el escenario tiene su propio fondo: lo usamos para "tapar" en neón/boceto/plano
    const stageBg = getComputedStyle(this.stageRef.nativeElement).getPropertyValue('--stage-bg').trim();
    this.bg = stageBg || getComputedStyle(root).getPropertyValue('--color-bg').trim() || (this.dark ? '#07080b' : '#fbfbfc');
  }
}
