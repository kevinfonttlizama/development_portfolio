import {
  AfterViewInit, Component, ElementRef, Inject, Input,
  OnDestroy, PLATFORM_ID, ViewChild, ViewEncapsulation
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Particle {
  x: number; y: number;      // posición actual (px CSS)
  tx: number; ty: number;    // objetivo (forma)
  vx: number; vy: number;    // velocidad
  r: number;                 // radio del punto
  color: string;
  alpha: number;
  fx: number; fy: number;    // frecuencias de deriva
  phase: number;
}

/**
 * Codepoints de Bootstrap Icons 1.11.3 (la misma fuente que ya cargamos por CDN).
 * Permiten dibujar el glifo del ícono en un canvas y muestrear sus píxeles
 * para que las partículas formen ese dibujo según la sección.
 */
const ICON_CODEPOINTS: Record<string, number> = {
  'bi-globe2': 63447,              // desarrollo web
  'bi-phone': 62695,               // apps móviles → teléfono
  'bi-cpu': 62166,                 // agentes IA → chip
  'bi-diagram-3-fill': 62189,      // APIs
  'bi-shield-shaded': 62779,       // pentesting → escudo
  'bi-bar-chart-line-fill': 61819, // SEO
  'bi-robot': 63153,               // IA aplicada → robot
  'bi-database': 63684,            // scraping
  'bi-server': 62764,              // devops
  'bi-laptop': 62550,              // software escritorio
};

const DEFAULT_PALETTE = ['#38bdf8'];

/**
 * Fondo de partículas tipo "antigravity": puntos que flotan suavemente y en
 * conjunto forman una figura (el logo de Fonttech o el ícono de la sección),
 * reaccionando al puntero. SSR-safe.
 *
 * El color especial `'theme'` se resuelve al color de texto actual
 * (`--color-text`), de modo que el logo se ve negro en tema claro y claro en
 * tema oscuro.
 */
@Component({
  selector: 'app-particle-field',
  template: `<canvas #cv class="pf-canvas"></canvas>`,
  styleUrls: ['./particle-field.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ParticleFieldComponent implements AfterViewInit, OnDestroy {
  /** URL de imagen a muestrear (PNG transparente o silueta opaca). Prioritaria sobre `icon`. */
  @Input() image?: string;
  /** Clase de Bootstrap Icon, ej. 'bi-phone'. */
  @Input() icon?: string;
  /** Color único (si no se pasa `colors`). Acepta el token 'theme'. */
  @Input() color = '#38bdf8';
  /** Paleta de colores. Acepta el token 'theme' en cualquier entrada. */
  @Input() colors?: string[];
  /** Fracción del lado menor que ocupa la figura (0–1). */
  @Input() fill = 0.62;
  /** Separación entre partículas en px: mayor = más sueltas. */
  @Input() gap?: number;

  @ViewChild('cv', { static: true }) cvRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private particles: Particle[] = [];

  private raf = 0;
  private running = false;
  private destroyed = false;
  private reduced = false;

  private w = 0;
  private h = 0;
  private dpr = 1;
  private t0 = 0;

  private mouse = { x: -9999, y: -9999, active: false };
  private ro?: ResizeObserver;
  private io?: IntersectionObserver;
  private themeObserver?: MutationObserver;
  private resizeTimer: any = 0;

  private boundMove = (e: PointerEvent) => this.onPointerMove(e);
  private boundLeave = () => { this.mouse.active = false; };
  private boundLoop = (t: number) => this.loop(t);

  constructor(
    private host: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const ctx = this.cvRef.nativeElement.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;

    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.addEventListener('pointermove', this.boundMove, { passive: true });
    window.addEventListener('blur', this.boundLeave);

    const el = this.host.nativeElement;

    this.ro = new ResizeObserver(() => {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => this.resize(), 150);
    });
    this.ro.observe(el);

    this.io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) this.start();
      else this.stop();
    }, { threshold: 0 });
    this.io.observe(el);

    // Recolorea al cambiar el tema (si se usa el token 'theme').
    if (this.usesThemeColor()) {
      this.themeObserver = new MutationObserver(() => this.recolor());
      this.themeObserver.observe(document.documentElement, {
        attributes: true, attributeFilter: ['data-theme']
      });
    }

    this.resize();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.stop();
    clearTimeout(this.resizeTimer);
    this.ro?.disconnect();
    this.io?.disconnect();
    this.themeObserver?.disconnect();
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('pointermove', this.boundMove);
      window.removeEventListener('blur', this.boundLeave);
    }
  }

  // ---- ciclo de vida del render -------------------------------------------

  private start(): void {
    if (this.running || this.destroyed || !this.ctx) return;
    if (this.reduced) { this.drawStatic(); return; }
    this.running = true;
    this.t0 = performance.now();
    this.raf = requestAnimationFrame(this.boundLoop);
  }

  private stop(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  // ---- color --------------------------------------------------------------

  private usesThemeColor(): boolean {
    if (this.colors) return this.colors.some(c => c === 'theme');
    return this.color === 'theme';
  }

  private palette(): string[] {
    const list = (this.colors && this.colors.length)
      ? this.colors
      : (this.color ? [this.color] : DEFAULT_PALETTE);
    return list.map(c => (c === 'theme' ? this.themeColor() : c));
  }

  private themeColor(): string {
    try {
      const v = getComputedStyle(this.host.nativeElement).getPropertyValue('--color-text').trim();
      return v || '#f4f4f5';
    } catch { return '#f4f4f5'; }
  }

  private recolor(): void {
    const pal = this.palette();
    for (const p of this.particles) p.color = pal[(Math.random() * pal.length) | 0];
    if (this.reduced) this.drawStatic();
  }

  // ---- tamaño y muestreo de la figura -------------------------------------

  private async resize(): Promise<void> {
    if (this.destroyed || !this.ctx) return;
    const rect = this.host.nativeElement.getBoundingClientRect();
    this.w = Math.max(1, Math.round(rect.width));
    this.h = Math.max(1, Math.round(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    const canvas = this.cvRef.nativeElement;
    canvas.width = Math.round(this.w * this.dpr);
    canvas.height = Math.round(this.h * this.dpr);
    canvas.style.width = this.w + 'px';
    canvas.style.height = this.h + 'px';
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const pts = await this.sampleTargets();
    if (this.destroyed) return;
    this.setTargets(pts);
    if (this.reduced) this.drawStatic();
  }

  private async sampleTargets(): Promise<{ x: number; y: number }[]> {
    const off = document.createElement('canvas');
    off.width = this.w;
    off.height = this.h;
    const octx = off.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D | null;
    if (!octx) return [];

    const cx = this.w / 2;
    const cy = this.h / 2;
    const size = Math.min(this.w, this.h) * this.fill;

    octx.clearRect(0, 0, this.w, this.h);
    octx.fillStyle = '#fff';

    let isImage = false;
    let imgRect: { dx: number; dy: number; dw: number; dh: number } | null = null;
    try {
      if (this.image) {
        isImage = true;
        const img = await this.loadImage(this.image);
        const r = Math.min(size / img.width, size / img.height);
        const dw = img.width * r;
        const dh = img.height * r;
        const dx = cx - dw / 2;
        const dy = cy - dh / 2;
        octx.drawImage(img, dx, dy, dw, dh);
        imgRect = { dx, dy, dw, dh };
      } else {
        await this.ensureFont(size);
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.font = `${Math.floor(size)}px "bootstrap-icons"`;
        octx.fillText(String.fromCharCode(this.resolveGlyph()), cx, cy);
      }
    } catch {
      return [];
    }

    let data: Uint8ClampedArray;
    try {
      data = octx.getImageData(0, 0, this.w, this.h).data;
    } catch {
      return [];
    }

    const accept = (isImage && imgRect)
      ? this.imageAcceptor(data, imgRect)
      : (i: number) => data[i + 3] > 128;

    const step = this.gap ?? (this.w < 640 ? 6 : 5);
    const jitter = step * 0.4;
    const pts: { x: number; y: number }[] = [];
    for (let y = 0; y < this.h; y += step) {
      for (let x = 0; x < this.w; x += step) {
        if (accept((y * this.w + x) * 4)) {
          pts.push({
            x: x + (Math.random() - 0.5) * jitter,
            y: y + (Math.random() - 0.5) * jitter
          });
        }
      }
    }

    // Recentrar la figura por su bounding-box → centrada en el canvas.
    if (pts.length) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const p of pts) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      }
      const ox = cx - (minX + maxX) / 2;
      const oy = cy - (minY + maxY) / 2;
      if (Math.abs(ox) > 0.5 || Math.abs(oy) > 0.5) {
        for (const p of pts) { p.x += ox; p.y += oy; }
      }
    }
    return pts;
  }

  /**
   * Decide qué píxeles forman la figura para una imagen, analizando SÓLO el
   * rectángulo donde se dibujó (fuera de él el canvas es transparente).
   * - PNG con transparencia real → píxeles opacos.
   * - Imagen opaca (ej. silueta negra sobre fondo claro) → por luminancia,
   *   detectando el color de fondo desde las esquinas de la imagen.
   */
  private imageAcceptor(
    data: Uint8ClampedArray,
    rect: { dx: number; dy: number; dw: number; dh: number }
  ): (i: number) => boolean {
    const lum = (i: number) => 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const idx = (x: number, y: number) => (y * this.w + x) * 4;

    const x0 = Math.max(0, Math.floor(rect.dx));
    const y0 = Math.max(0, Math.floor(rect.dy));
    const x1 = Math.min(this.w - 1, Math.ceil(rect.dx + rect.dw));
    const y1 = Math.min(this.h - 1, Math.ceil(rect.dy + rect.dh));

    // ¿transparencia real DENTRO de la imagen?
    let transparent = 0, count = 0;
    const sx = Math.max(1, Math.floor((x1 - x0) / 60));
    const sy = Math.max(1, Math.floor((y1 - y0) / 60));
    for (let y = y0; y <= y1; y += sy) {
      for (let x = x0; x <= x1; x += sx) {
        count++;
        if (data[idx(x, y) + 3] < 250) transparent++;
      }
    }
    const hasAlpha = count > 0 && transparent / count > 0.08;
    if (hasAlpha) return (i: number) => data[i + 3] > 128;

    // imagen opaca → usar luminancia. Fondo = promedio de las 4 esquinas.
    const corners = [
      idx(x0 + 2, y0 + 2), idx(x1 - 2, y0 + 2),
      idx(x0 + 2, y1 - 2), idx(x1 - 2, y1 - 2)
    ];
    const bg = corners.reduce((s, c) => s + lum(c), 0) / corners.length;

    if (bg > 128) {
      const th = bg * 0.6;                                   // fondo claro → figura oscura
      return (i: number) => data[i + 3] > 200 && lum(i) < th;
    }
    const th = bg + 70;                                      // fondo oscuro → figura clara
    return (i: number) => data[i + 3] > 200 && lum(i) > th;
  }

  private setTargets(pts: { x: number; y: number }[]): void {
    if (!pts.length) { this.particles = []; return; }

    for (let i = pts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pts[i], pts[j]] = [pts[j], pts[i]];
    }

    const max = this.w < 640 ? 900 : 1900;
    if (pts.length > max) pts = pts.slice(0, max);

    const pal = this.palette();
    const prev = this.particles;
    const next: Particle[] = new Array(pts.length);
    for (let i = 0; i < pts.length; i++) {
      const p = prev[i];
      next[i] = {
        x: p ? p.x : Math.random() * this.w,
        y: p ? p.y : Math.random() * this.h,
        tx: pts[i].x,
        ty: pts[i].y,
        vx: p ? p.vx : 0,
        vy: p ? p.vy : 0,
        r: 1.1 + Math.random() * 1.3,
        color: pal[(Math.random() * pal.length) | 0],
        alpha: 0.6 + Math.random() * 0.4,
        fx: 0.3 + Math.random() * 0.7,
        fy: 0.3 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2
      };
    }
    this.particles = next;
  }

  // ---- animación ----------------------------------------------------------

  private loop(now: number): void {
    if (this.destroyed) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    const time = (now - this.t0) / 1000;
    const k = 0.04;
    const damp = 0.84;
    const amp = 2.2;       // deriva idle suave
    const repelR = 105;
    const repelR2 = repelR * repelR;
    const m = this.mouse;
    const TWO_PI = Math.PI * 2;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      const tx = p.tx + Math.cos(time * p.fx + p.phase) * amp;
      const ty = p.ty + Math.sin(time * p.fy + p.phase) * amp;

      let ax = (tx - p.x) * k;
      let ay = (ty - p.y) * k;

      if (m.active) {
        const dx = p.x - m.x;
        const dy = p.y - m.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < repelR2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const force = (1 - d / repelR) * 8;
          ax += (dx / d) * force;
          ay += (dy / d) * force;
        }
      }

      p.vx = (p.vx + ax) * damp;
      p.vy = (p.vy + ay) * damp;
      p.x += p.vx;
      p.y += p.vy;

      const a = p.alpha * (0.78 + 0.22 * Math.sin(time * 1.5 + p.phase));
      ctx.globalAlpha = a < 0 ? 0 : a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, TWO_PI);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    this.raf = requestAnimationFrame(this.boundLoop);
  }

  private drawStatic(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const TWO_PI = Math.PI * 2;
    ctx.clearRect(0, 0, this.w, this.h);
    for (const p of this.particles) {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.tx, p.ty, p.r, 0, TWO_PI);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // ---- helpers ------------------------------------------------------------

  private onPointerMove(e: PointerEvent): void {
    const rect = this.host.nativeElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
      this.mouse.x = x;
      this.mouse.y = y;
      this.mouse.active = true;
    } else {
      this.mouse.active = false;
    }
  }

  private resolveGlyph(): number {
    return ICON_CODEPOINTS[this.icon || 'bi-cpu'] ?? ICON_CODEPOINTS['bi-cpu'];
  }

  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  private async ensureFont(px: number): Promise<void> {
    const f: any = (document as any).fonts;
    if (!f?.load) return;
    try {
      await f.load(`${Math.floor(px)}px "bootstrap-icons"`);
      await f.ready;
    } catch { /* fallback al render por defecto */ }
  }
}
