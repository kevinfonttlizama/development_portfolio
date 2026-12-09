import {
  AfterViewInit, Component, ElementRef, EventEmitter, Inject, Input, NgZone,
  OnChanges, OnDestroy, Output, PLATFORM_ID, SimpleChanges, ViewChild, ViewEncapsulation
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Una figura del campo: imagen (logo) o ícono de Bootstrap, con color propio. */
export interface ParticleShape {
  image?: string;
  icon?: string;
  color?: string;
  colors?: string[];
}

interface RGB { r: number; g: number; b: number; }

interface Particle {
  x: number; y: number;      // posición actual (px CSS)
  sx: number; sy: number;    // posición al inicio del morph
  tx: number; ty: number;    // objetivo (forma)
  vx: number; vy: number;    // velocidad (modo idle)
  r: number;                 // radio del punto
  color: string;             // color actual (string para pintar)
  cf: RGB; ct: RGB;          // color inicial / objetivo (para interpolar en el morph)
  alpha: number;
  fx: number; fy: number;    // frecuencias de deriva
  phase: number;
  delay: number;             // 0..1, desfase para el efecto de oleada
}

/**
 * Codepoints de Bootstrap Icons 1.11.3 (la misma fuente que ya cargamos por CDN).
 * Permiten dibujar el glifo del ícono en un canvas y muestrear sus píxeles
 * para que las partículas formen ese dibujo según la sección.
 */
const ICON_CODEPOINTS: Record<string, number> = {
  'bi-globe-americas': 63618,      // desarrollo web (se lee mejor que globe2)
  'bi-globe2': 63447,              // desarrollo web (alt)
  'bi-phone': 62695,               // apps móviles → teléfono
  'bi-cpu': 62166,                 // agentes IA → chip
  'bi-diagram-3-fill': 62189,      // APIs
  'bi-shield-shaded': 62779,       // pentesting → escudo
  'bi-bar-chart-line-fill': 61819, // SEO
  'bi-robot': 63153,               // IA aplicada → robot
  'bi-database': 63684,            // scraping
  'bi-server': 62764,              // devops
  'bi-laptop': 62550,              // software escritorio
  'bi-box-fill': 63442,            // desarrollo 3D → cubo
  'bi-box': 61896,
  'bi-badge-3d-fill': 61786,
  'bi-lightbulb-fill': 62568,      // consultoría → ampolleta
  'bi-compass-fill': 62160,
  'bi-cpu-fill': 62165,
  'bi-code-slash': 62150,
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
export class ParticleFieldComponent implements AfterViewInit, OnChanges, OnDestroy {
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
  /** Secuencia de figuras: si tiene 2+ entradas, el campo va morfeando entre ellas en loop. */
  @Input() shapes?: ParticleShape[];
  /** Tiempo (ms) entre transiciones cuando hay secuencia. */
  @Input() interval = 4000;
  /** Duración (ms) del morfismo de una figura a la siguiente. */
  @Input() morphDuration = 2200;
  /** Índice de la figura hacia la que empieza a morfear la secuencia. */
  @Output() shapeChange = new EventEmitter<number>();

  private shapeIndex = 0;
  private cycleTimer: any = 0;
  private ready = false;

  // estado del morfismo
  private morphActive = false;
  private morphT0 = 0;
  private targetCount = 0;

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
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    // rAF, timers y listeners fuera de Angular: pintar un frame no debe
    // disparar la detección de cambios de toda la app.
    this.zone.runOutsideAngular(() => this.setup());
  }

  private setup(): void {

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

    // Recolorea al cambiar el tema (afecta al token 'theme' y al contraste
    // de los acentos en modo claro).
    this.themeObserver = new MutationObserver(() => this.recolor());
    this.themeObserver.observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-theme']
    });

    this.resize().then(() => { this.ready = true; });
  }

  /**
   * Reacciona a cambios de inputs (ej. navegar de un servicio a otro reusa el
   * mismo componente y cambia `icon`/`colors`): re-muestrea o recolorea.
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (!this.ready || !this.ctx || this.destroyed) return;
    const shapeChanged = changes['image'] || changes['icon'] || changes['shapes'] ||
                         changes['fill'] || changes['gap'];
    const colorChanged = changes['color'] || changes['colors'];
    this.zone.runOutsideAngular(() => {
      if (shapeChanged) {
        this.shapeIndex = 0;
        this.remorph();   // morfismo suave a la nueva figura (ej. al cambiar de servicio)
      } else if (colorChanged) {
        this.recolor();
      }
    });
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
    this.startCycle();
  }

  private stop(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.stopCycle();
  }

  // ---- secuencia de figuras (morph en loop) -------------------------------

  private startCycle(): void {
    if (this.reduced || this.cycleTimer) return;
    if (!this.shapes || this.shapes.length < 2) return;
    this.cycleTimer = setInterval(() => this.advance(), Math.max(1200, this.interval));
  }

  private stopCycle(): void {
    if (this.cycleTimer) { clearInterval(this.cycleTimer); this.cycleTimer = 0; }
  }

  private async advance(): Promise<void> {
    if (this.destroyed || !this.shapes || !this.shapes.length) return;
    this.shapeIndex = (this.shapeIndex + 1) % this.shapes.length;
    const idx = this.shapeIndex;
    if (this.shapeChange.observed) this.zone.run(() => this.shapeChange.emit(idx));
    await this.remorph();
  }

  /** Salta a una figura concreta de la secuencia (ej. al hacer clic en la leyenda). */
  goTo(index: number): void {
    if (!this.shapes || !this.shapes.length || this.destroyed) return;
    const i = ((index % this.shapes.length) + this.shapes.length) % this.shapes.length;
    if (i === this.shapeIndex && !this.morphActive) return;
    this.shapeIndex = i;
    this.shapeChange.emit(i);
    this.zone.runOutsideAngular(() => {
      // reinicia el temporizador para que la figura elegida se quede su tiempo completo
      this.stopCycle();
      if (this.running) this.startCycle();
      this.remorph();
    });
  }

  /** Re-muestrea la figura actual y arranca el morfismo hacia ella. */
  private async remorph(): Promise<void> {
    if (this.destroyed || !this.ctx) return;
    const pts = await this.sampleTargets();
    if (this.destroyed) return;
    this.setTargets(pts, true);
  }

  private currentShape(): ParticleShape {
    if (this.shapes && this.shapes.length) {
      return this.shapes[this.shapeIndex % this.shapes.length] || {};
    }
    return { image: this.image, icon: this.icon, color: this.color, colors: this.colors };
  }

  // ---- color --------------------------------------------------------------

  private palette(): string[] {
    const s = this.currentShape();
    const list = (s.colors && s.colors.length)
      ? s.colors
      : (s.color ? [s.color] : (this.colors && this.colors.length ? this.colors : (this.color ? [this.color] : DEFAULT_PALETTE)));
    const light = this.bgIsLight();
    return list.map(c => {
      if (c === 'theme') return this.themeColor();
      // En tema claro, los acentos brillantes casi no se ven sobre blanco:
      // los oscurecemos para asegurar contraste.
      return light ? this.darken(c, 0.4) : c;
    });
  }

  private themeColor(): string {
    return this.cssVar('--color-text') || '#f4f4f5';
  }

  /** ¿El fondo del sitio es claro? (para ajustar el contraste de los puntos). */
  private bgIsLight(): boolean {
    const rgb = this.parseColor(this.cssVar('--color-bg'));
    if (!rgb) return false;
    const lum = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
    return lum > 140;
  }

  private cssVar(name: string): string {
    try {
      return getComputedStyle(this.host.nativeElement).getPropertyValue(name).trim();
    } catch { return ''; }
  }

  private parseColor(str: string): { r: number; g: number; b: number } | null {
    if (!str) return null;
    let s = str.trim();
    if (s[0] === '#') {
      let h = s.slice(1);
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      const n = parseInt(h, 16);
      if (isNaN(n)) return null;
      return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }
    const m = s.match(/rgba?\(([^)]+)\)/i);
    if (m) {
      const [r, g, b] = m[1].split(',').map(v => parseFloat(v));
      return { r, g, b };
    }
    return null;
  }

  private darken(color: string, amount: number): string {
    const rgb = this.parseColor(color);
    if (!rgb) return color;
    const f = 1 - amount;
    return `rgb(${Math.round(rgb.r * f)}, ${Math.round(rgb.g * f)}, ${Math.round(rgb.b * f)})`;
  }

  private recolor(): void {
    const pal = this.palette();
    for (const p of this.particles) {
      const c = this.parseColor(pal[(Math.random() * pal.length) | 0]) || p.ct;
      p.ct = c;
      p.cf = c;
      p.color = this.rgbStr(c);
    }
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

    // Primera vez → ensamblaje animado; redimensiones posteriores → ajuste directo.
    const animate = !this.ready;
    const pts = await this.sampleTargets();
    if (this.destroyed) return;
    this.setTargets(pts, animate);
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

    const shape = this.currentShape();
    let isImage = false;
    let imgRect: { dx: number; dy: number; dw: number; dh: number } | null = null;
    try {
      if (shape.image) {
        isImage = true;
        const img = await this.loadImage(shape.image);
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

  /**
   * Fija los objetivos de la figura. Mantiene un nº FIJO de partículas para que
   * el morfismo no haga aparecer/desaparecer puntos: cada punto simplemente
   * viaja de su sitio actual al nuevo (con color que se interpola).
   */
  private setTargets(pts: { x: number; y: number }[], animate: boolean): void {
    if (!pts.length) return;

    if (!this.targetCount) {
      const max = this.w < 640 ? 760 : 1400;
      this.targetCount = Math.min(pts.length, max);
    }
    const n = this.targetCount;
    const targets = this.resample(pts, n);

    const pal = this.palette();
    const prev = this.particles;
    const exists = prev.length === n;
    const white: RGB = { r: 245, g: 245, b: 245 };
    const next: Particle[] = new Array(n);

    for (let i = 0; i < n; i++) {
      const p = exists ? prev[i] : undefined;
      const ct = this.parseColor(pal[(Math.random() * pal.length) | 0]) || white;
      const cf = p ? (this.parseColor(p.color) || ct) : ct;
      const sx = p ? p.x : Math.random() * this.w;
      const sy = p ? p.y : Math.random() * this.h;
      next[i] = {
        x: sx, y: sy, sx, sy,
        tx: targets[i].x, ty: targets[i].y,
        vx: 0, vy: 0,
        r: p ? p.r : 1.1 + Math.random() * 1.3,
        cf, ct, color: this.rgbStr(cf),
        alpha: p ? p.alpha : 0.6 + Math.random() * 0.4,
        fx: p ? p.fx : 0.3 + Math.random() * 0.7,
        fy: p ? p.fy : 0.3 + Math.random() * 0.7,
        phase: p ? p.phase : Math.random() * Math.PI * 2,
        delay: Math.random()
      };
    }
    this.particles = next;

    if (animate && !this.reduced) {
      this.morphActive = true;
      this.morphT0 = performance.now();
    } else {
      this.morphActive = false;
      for (const p of next) { p.x = p.tx; p.y = p.ty; p.color = this.rgbStr(p.ct); }
      if (this.reduced) this.drawStatic();
    }
  }

  /** Lleva una lista de puntos a exactamente n elementos (mezcla + repite si faltan). */
  private resample(pts: { x: number; y: number }[], n: number): { x: number; y: number }[] {
    for (let i = pts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pts[i], pts[j]] = [pts[j], pts[i]];
    }
    const out: { x: number; y: number }[] = new Array(n);
    for (let i = 0; i < n; i++) {
      const src = pts[i % pts.length];
      out[i] = i < pts.length
        ? src
        : { x: src.x + (Math.random() - 0.5) * 7, y: src.y + (Math.random() - 0.5) * 7 };
    }
    return out;
  }

  private rgbStr(c: RGB): string {
    return `rgb(${c.r | 0}, ${c.g | 0}, ${c.b | 0})`;
  }

  // ---- animación ----------------------------------------------------------

  private loop(now: number): void {
    if (this.destroyed) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    const time = (now - this.t0) / 1000;
    const amp = 2.2;       // deriva idle suave
    const TWO_PI = Math.PI * 2;

    if (this.morphActive) {
      // ---- MORFISMO: tween con easing + oleada (stagger) + color interpolado ----
      const STAGGER = 0.45;
      let mp = (now - this.morphT0) / Math.max(300, this.morphDuration);
      if (mp >= 1) mp = 1;

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const local = this.clamp01((mp - p.delay * STAGGER) / (1 - STAGGER));
        const e = this.easeInOut(local);

        // posición: del punto de inicio al objetivo, con deriva que entra al asentarse
        const driftX = Math.cos(time * p.fx + p.phase) * amp * e;
        const driftY = Math.sin(time * p.fy + p.phase) * amp * e;
        p.x = p.sx + (p.tx - p.sx) * e + driftX;
        p.y = p.sy + (p.ty - p.sy) * e + driftY;

        // color: interpolación gradual
        p.color = this.lerpColor(p.cf, p.ct, e);

        const a = p.alpha * (0.78 + 0.22 * Math.sin(time * 1.5 + p.phase));
        ctx.globalAlpha = a < 0 ? 0 : a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TWO_PI);
        ctx.fill();
      }

      if (mp >= 1) {
        this.morphActive = false;
        for (const p of this.particles) { p.color = this.rgbStr(p.ct); p.vx = 0; p.vy = 0; }
      }
    } else {
      // ---- IDLE: deriva suave alrededor del objetivo + repulsión del puntero ----
      const k = 0.04;
      const damp = 0.84;
      const repelR = 105;
      const repelR2 = repelR * repelR;
      const m = this.mouse;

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
    }

    ctx.globalAlpha = 1;
    this.raf = requestAnimationFrame(this.boundLoop);
  }

  private clamp01(v: number): number { return v < 0 ? 0 : v > 1 ? 1 : v; }

  private easeInOut(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  private lerpColor(a: RGB, b: RGB, t: number): string {
    return `rgb(${Math.round(a.r + (b.r - a.r) * t)}, ${Math.round(a.g + (b.g - a.g) * t)}, ${Math.round(a.b + (b.b - a.b) * t)})`;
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
    const icon = this.currentShape().icon || 'bi-cpu';
    return ICON_CODEPOINTS[icon] ?? ICON_CODEPOINTS['bi-cpu'];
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
