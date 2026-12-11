/**
 * Tablero LED de la sección Proyectos (el BOARD del diseño, web/index.html, bloque
 * "Proyectos: tablero LED"). La captura real se arma desde puntos de la marca y se resuelve en
 * la imagen nítida; cambia sola cada 5,4 s mientras el tablero está en pantalla.
 *
 * Es una capa opcional, solo del navegador, sobre las <img> que entrega el servidor: si el
 * canvas no está disponible o una captura no carga, se siguen viendo las imágenes.
 * No guarda estado a nivel de módulo: todo vive en la instancia y se libera con destroy().
 */
export interface BoardItem {
  /** Captura (assets/images/proyectos/v2/…), 1200 px de ancho. */
  readonly img: string;
  readonly w: number;
  readonly h: number;
  /** Página publicada que muestra la captura. */
  readonly url: string;
  /** Texto del enlace (la dirección sin https://). */
  readonly link: string;
  /** Página de caso del proyecto (/proyectos/<slug>). */
  readonly caseSlug: string;
  /** Brillo y contraste de la fase en puntos. */
  readonly tune: { readonly b: number; readonly c: number };
  /** Alto útil de la captura (px de la imagen) si no se usa entera. */
  readonly roi?: number;
}

export interface LedBoardOptions {
  readonly board: HTMLElement;
  readonly screen: HTMLElement;
  readonly canvas: HTMLCanvasElement;
  /** La barra punteada de cada fila (marca el tiempo de la captura nítida). */
  readonly bars: readonly HTMLElement[];
  readonly items: readonly BoardItem[];
  /** Clase que arranca la animación CSS de la barra (definida en el SCSS del componente). */
  readonly timingClass: string;
  /** La fila activa cambió (también en los avances automáticos). */
  onRow(index: number): void;
  /** El texto del proyecto sale (true) o entra el de `index` (false). */
  onCaption(index: number, out: boolean): void;
  /** El canvas ya pinta (true) o se vuelve a las <img> (false). */
  onCanvas(active: boolean): void;
}

type Rgb = readonly [number, number, number];
interface Geo { x: number; y: number; w: number; h: number; cols: number; rows: number; Wc: number; Hc: number; }
interface Seg { from: number; to: number; t: number; tm0: number; tm1: number; tr0: number; tr1: number; }

const BAY = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
];
const C1: Rgb = [34, 211, 238], C2: Rgb = [129, 140, 248], C3: Rgb = [192, 132, 252], WHITE: Rgb = [244, 245, 247];
const HOLD_S = 5.4;

const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);
const sstep = (t: number): number => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const hash = (a: number, b: number): number => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const bay = (x: number, y: number): number => (BAY[y & 7][x & 7] + .5) / 64;
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const grad = (t: number): Rgb => { t = clamp(t, 0, 1); return t < .5 ? mix(C1, C2, t * 2) : mix(C2, C3, (t - .5) * 2); };
const rgba = (c: Rgb, a: number): string => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;

export class LedBoard {
  private readonly cx: CanvasRenderingContext2D | null;
  private readonly n: number;
  private readonly imgs: (HTMLImageElement | null)[];
  private readonly ok: boolean[];
  private readonly ht: (HTMLCanvasElement | null)[];
  private readonly flashCache = new Map<number, string>();
  private readonly undo: (() => void)[] = [];

  private cur = 0;
  private shown = -1;
  private started = false;
  private inView = false;
  private hovering = false;
  private focusIn = false;
  private dead = false;
  /** El visitante eligió una fila: el tablero deja de avanzar solo. */
  private userPicked = false;

  private S = 6;
  private SD = 5;
  private geo: Geo | null = null;
  private ordD = new Float32Array(0);
  private ordS = new Float32Array(0);
  private mask: HTMLCanvasElement | null = null;
  private mctx: CanvasRenderingContext2D | null = null;
  private mimg: ImageData | null = null;
  private tmp: HTMLCanvasElement | null = null;
  private tctx: CanvasRenderingContext2D | null = null;
  private blank: HTMLCanvasElement | null = null;

  private seg: Seg = { from: -1, to: 0, t: 0, tm0: 0, tm1: .7, tr0: .95, tr1: 1.75 };
  private raf = 0;
  private rz = 0;
  private last = 0;
  private capSet = 0;
  private capOut = false;
  private waitTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly o: LedBoardOptions) {
    this.n = o.items.length;
    this.imgs = o.items.map(() => null);
    this.ok = o.items.map(() => false);
    this.ht = o.items.map(() => null);
    this.cx = o.canvas.getContext ? o.canvas.getContext('2d') : null;
  }

  /** Engancha observadores y eventos. Devuelve false si no hay canvas 2D (quedan las <img>). */
  start(): boolean {
    const { board, screen, bars } = this.o;
    if (!this.cx || typeof IntersectionObserver === 'undefined') return false;

    // las capturas se piden cuando el tablero se acerca a la pantalla
    const near = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { near.disconnect(); this.loadImages(); } }, { rootMargin: '800px 0px' });
    near.observe(board);
    const seen = new IntersectionObserver(es => {
      this.inView = es[es.length - 1].isIntersecting;
      if (this.inView) this.begin();
      this.syncPause();
    }, { threshold: .25 });
    seen.observe(screen);
    this.undo.push(() => near.disconnect(), () => seen.disconnect());

    const on = (el: EventTarget, type: string, fn: (e: any) => void) => {
      el.addEventListener(type, fn);
      this.undo.push(() => el.removeEventListener(type, fn));
    };
    on(board, 'pointerenter', (e: PointerEvent) => { if (e.pointerType === 'mouse') { this.hovering = true; this.syncPause(); } });
    on(board, 'pointerleave', (e: PointerEvent) => { if (e.pointerType === 'mouse') { this.hovering = false; this.syncPause(); } });
    on(board, 'focusin', () => { this.focusIn = true; this.syncPause(); });
    on(board, 'focusout', (e: FocusEvent) => { if (!board.contains(e.relatedTarget as Node | null)) { this.focusIn = false; this.syncPause(); } });
    on(document, 'visibilitychange', () => this.syncPause());
    // la barra de la fila activa marca el tiempo; al terminar, pasa al proyecto siguiente
    bars.forEach(b => on(b, 'animationend', () => { if (!this.userPicked) this.go((this.cur + 1) % this.n, false); }));

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(this.rz);
        this.rz = requestAnimationFrame(() => { if (!this.started || this.dead) return; this.layout(); if (!this.raf) this.paintRest(); });
      });
      ro.observe(screen);
      this.undo.push(() => ro.disconnect());
    }
    // Como en el diseño: si el tablero todavía no se ve, parte apagado y se enciende al llegar a él.
    if (screen.getBoundingClientRect().top >= window.innerHeight) this.o.onCanvas(true);
    return true;
  }

  /** Muestra el proyecto `i`. byUser: lo eligió el visitante (el avance automático se detiene). */
  go(i: number, byUser: boolean): void {
    if (this.dead) return;
    if (byUser) this.userPicked = true;
    if (!this.cx || !this.geo || !this.started) {
      this.cur = i;
      this.o.onRow(i);
      this.setCaption(i);
      return;
    }
    const from = this.raf ? this.seg.to : this.shown;
    this.cur = i;
    this.o.onRow(i);
    this.stopBars();
    if (from === i) {
      cancelAnimationFrame(this.raf); this.raf = 0;
      this.shown = i; this.setCaption(i); this.paintRest(); this.hold();
      return;
    }
    this.capOut = true;
    this.o.onCaption(this.capSet, true);
    this.seg = from >= 0
      ? { from, to: i, t: 0, tm0: .5, tm1: 1.2, tr0: 1.45, tr1: 2.25 }
      : { from: -1, to: i, t: 0, tm0: 0, tm1: .7, tr0: .95, tr1: 1.75 };
    if (!this.raf) { this.last = 0; this.raf = requestAnimationFrame(ts => this.loop(ts)); }
  }

  destroy(): void {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    cancelAnimationFrame(this.rz);
    if (this.waitTimer !== null) clearTimeout(this.waitTimer);
    this.undo.forEach(fn => fn());
    this.undo.length = 0;
    this.imgs.forEach(im => { if (im) { im.onload = null; im.onerror = null; } });
  }

  // ------------------------------------------------------------------ imágenes

  private loadImages(): void {
    this.o.items.forEach((w, i) => {
      if (this.imgs[i]) return;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => {
        if (this.dead) return;
        this.ok[i] = true;
        if (this.geo) this.ht[i] = this.buildHT(i);
        if (i === this.cur && this.started && !this.raf) this.paintRest();
      };
      // sin la captura no hay nada que pintar: se vuelve a las <img> del servidor
      im.onerror = () => { if (!this.dead) this.fail(); };
      im.src = w.img;
      this.imgs[i] = im;
    });
  }

  /** Una captura no cargó: se apaga la capa y quedan las <img> del servidor. */
  private fail(): void {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.waitTimer !== null) clearTimeout(this.waitTimer);
    this.stopBars();
    this.o.onCanvas(false);
  }

  // ------------------------------------------------------------------ geometría (píxeles del dispositivo)

  private mk(w: number, h: number): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    return c;
  }

  private layout(): boolean {
    const cx = this.cx;
    if (!cx) return false;
    const r = this.o.screen.getBoundingClientRect();
    if (r.width < 40 || r.height < 40) return false;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const Wc = Math.round(r.width * DPR), Hc = Math.round(r.height * DPR);
    this.o.canvas.width = Wc;
    this.o.canvas.height = Hc;
    const pitch = r.width < 520 ? 3 : 4;
    this.S = Math.max(3, Math.round(pitch * DPR));
    this.SD = Math.max(2, this.S - Math.max(1, Math.round(DPR)));
    const S = this.S;
    const cols = Math.floor(Wc / S), rws = Math.floor(Hc / S);
    const geo: Geo = { x: Math.floor((Wc - cols * S) / 2), y: Math.floor((Hc - rws * S) / 2), w: cols * S, h: rws * S, cols, rows: rws, Wc, Hc };
    this.geo = geo;
    const n = cols * rws;
    this.ordD = new Float32Array(n);
    this.ordS = new Float32Array(n);
    for (let y = 0; y < rws; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x, u = x / Math.max(1, cols - 1), v = y / Math.max(1, rws - 1);
      this.ordD[i] = .6 * (v * .74 + u * .26) + .4 * bay(x, y);
      this.ordS[i] = .92 * u + .08 * hash(x, y);
    }
    this.mask = this.mk(cols, rws);
    this.mctx = this.mask.getContext('2d');
    this.mimg = this.mctx ? this.mctx.createImageData(cols, rws) : null;
    this.tmp = this.mk(geo.w, geo.h);
    this.tctx = this.tmp.getContext('2d');
    this.blank = this.mk(geo.w, geo.h);
    const o = this.blank.getContext('2d');
    if (!o || !this.mctx || !this.mimg || !this.tctx) return false;
    o.fillStyle = '#090B10';
    o.fillRect(0, 0, geo.w, geo.h);
    const dots = this.dotPattern(o, 'rgba(244,245,247,.06)');
    if (dots) { o.fillStyle = dots; o.fillRect(0, 0, geo.w, geo.h); }
    this.flashCache.clear();
    for (let i = 0; i < this.n; i++) this.ht[i] = this.ok[i] ? this.buildHT(i) : null;
    return true;
  }

  private dotPattern(c: CanvasRenderingContext2D, col: string): CanvasPattern | null {
    const p = this.mk(this.S, this.S), q = p.getContext('2d');
    if (!q) return null;
    q.fillStyle = col;
    q.fillRect(0, 0, this.SD, this.SD);
    return c.createPattern(p, 'repeat');
  }

  /** Recorte de la captura para llenar w×h (como object-fit: cover, alineado arriba). */
  private cover(im: HTMLImageElement, w: number, h: number, roi?: number): [number, number, number, number] {
    const iw = im.naturalWidth, ih = Math.min(im.naturalHeight, roi || 1e9), ia = iw / ih, sa = w / h;
    if (ia > sa) { const cw = ih * sa; return [(iw - cw) / 2, 0, cw, ih]; }
    return [0, 0, iw, iw / sa];
  }

  /** La captura en puntos de la marca (medio tono con el degradado). */
  private buildHT(i: number): HTMLCanvasElement | null {
    const geo = this.geo, im = this.imgs[i], blank = this.blank;
    if (!geo || !im || !blank) return null;
    const { cols, rows: rws, w, h } = geo, item = this.o.items[i];
    const sm = this.mk(cols, rws), s = sm.getContext('2d');
    const lit = this.mk(w, h), o = lit.getContext('2d');
    const out = this.mk(w, h), q = out.getContext('2d');
    if (!s || !o || !q) return null;
    s.imageSmoothingEnabled = true;
    s.imageSmoothingQuality = 'high';
    s.filter = `grayscale(1) brightness(${item.tune.b}) contrast(${item.tune.c})`;
    const [a, b, c, d] = this.cover(im, w, h, item.roi);
    s.drawImage(im, a, b, c, d, 0, 0, cols, rws);
    o.imageSmoothingEnabled = false;
    o.drawImage(sm, 0, 0, w, h);
    o.globalCompositeOperation = 'multiply';
    const gr = o.createLinearGradient(0, 0, w, h * .45);
    gr.addColorStop(0, '#22D3EE'); gr.addColorStop(.55, '#818CF8'); gr.addColorStop(1, '#C084FC');
    o.fillStyle = gr;
    o.fillRect(0, 0, w, h);
    o.globalCompositeOperation = 'destination-in';
    const dots = this.dotPattern(o, '#fff');
    if (dots) { o.fillStyle = dots; o.fillRect(0, 0, w, h); }
    q.drawImage(blank, 0, 0);
    q.drawImage(lit, 0, 0);
    q.globalCompositeOperation = 'lighter';
    q.filter = `blur(${Math.max(2, this.S * .8)}px)`;
    q.globalAlpha = .5;
    q.drawImage(lit, 0, 0);
    q.filter = 'none'; q.globalAlpha = 1; q.globalCompositeOperation = 'source-over';
    return out;
  }

  // ------------------------------------------------------------------ pintado

  private overlay(src: HTMLCanvasElement, pred: (i: number) => boolean): void {
    const { cx, mimg, mctx, tctx, tmp, mask, geo } = this;
    if (!cx || !mimg || !mctx || !tctx || !tmp || !mask || !geo) return;
    const d = mimg.data, n = this.ordD.length;
    for (let i = 0; i < n; i++) d[i * 4 + 3] = pred(i) ? 255 : 0;
    mctx.putImageData(mimg, 0, 0);
    tctx.globalCompositeOperation = 'copy';
    tctx.drawImage(src, 0, 0);
    tctx.globalCompositeOperation = 'destination-in';
    tctx.imageSmoothingEnabled = false;
    tctx.drawImage(mask, 0, 0, tmp.width, tmp.height);
    cx.drawImage(tmp, geo.x, geo.y);
  }

  private flash(ord: Float32Array, p: number, band: number): void {
    const { cx, geo } = this;
    if (!cx || !geo) return;
    const { x, y, cols } = geo, n = ord.length, S = this.S, SD = this.SD;
    for (let i = 0; i < n; i++) {
      const dd = ord[i] - p;
      if (dd < 0 || dd >= band) continue;
      const c = i % cols, r = (i / cols) | 0, k = ((1 - dd / band) * 6) | 0, b = ((c / cols) * 12) | 0;
      const key = b * 8 + k;
      let st = this.flashCache.get(key);
      if (!st) { st = rgba(mix(grad(b / 11), WHITE, .3 + k * .1), .2 + k * k * .022); this.flashCache.set(key, st); }
      cx.fillStyle = st;
      cx.fillRect(x + c * S, y + r * S, SD, SD);
    }
  }

  private crisp(i: number): void {
    const { cx, geo } = this, im = this.imgs[i];
    if (!cx || !geo || !im) return;
    const { x, y, w, h } = geo, [a, b, c, d] = this.cover(im, w, h, this.o.items[i].roi);
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(im, a, b, c, d, x, y, w, h);
  }

  private dots(i: number): void {
    const { cx, geo, blank } = this;
    if (!cx || !geo || !blank) return;
    cx.drawImage((i >= 0 && this.ht[i]) || blank, geo.x, geo.y);
  }

  private clear(): void {
    const { cx, geo } = this;
    if (!cx || !geo) return;
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.fillStyle = '#090B10';
    cx.fillRect(0, 0, geo.Wc, geo.Hc);
  }

  /** Un cambio de proyecto: la captura anterior vuelve a puntos, barrido de color, y los puntos se resuelven en la nueva. */
  private drawSeg(): void {
    const { from: A, to: B, t } = this.seg, seg = this.seg;
    const htA = A >= 0 ? this.ht[A] : null, htB = this.ht[B];
    this.clear();
    if (!this.ok[B] || !htB) { this.dots(-1); return; }
    if (htA && t < seg.tm0) {
      const p = sstep(t / seg.tm0) * 1.08;
      this.crisp(A); this.overlay(htA, i => this.ordD[i] >= 1 - p); this.flash(this.ordD, 1 - p - .06, .06);
      return;
    }
    if (t < seg.tm1) {
      const p = clamp((t - seg.tm0) / (seg.tm1 - seg.tm0), 0, 1) * 1.1 - .05;
      this.dots(htA ? A : -1); this.overlay(htB, i => this.ordS[i] < p); this.flash(this.ordS, p, .05);
      return;
    }
    if (t < seg.tr0) { this.dots(B); return; }
    if (t < seg.tr1) {
      const p = sstep((t - seg.tr0) / (seg.tr1 - seg.tr0)) * 1.1 - .05;
      this.crisp(B); this.overlay(htB, i => this.ordD[i] >= p); this.flash(this.ordD, p, .07);
      return;
    }
    this.crisp(B);
  }

  private paintRest(): void {
    if (!this.geo && !this.layout()) return;
    this.clear();
    if (this.ok[this.cur]) this.crisp(this.cur); else this.dots(-1);
  }

  private setCaption(i: number): void {
    if (this.capSet === i && !this.capOut) return;
    this.capSet = i;
    this.capOut = false;
    this.o.onCaption(i, false);
  }

  private loop(ts: number): void {
    this.raf = 0;
    if (this.dead) return;
    const seg = this.seg;
    const dt = this.last ? Math.min(.05, (ts - this.last) / 1000) : 0;
    this.last = ts;
    seg.t += dt;
    if (seg.t >= seg.tm1) this.setCaption(seg.to);
    this.drawSeg();
    if (seg.t < seg.tr1) this.raf = requestAnimationFrame(t => this.loop(t));
    else { this.shown = seg.to; this.setCaption(seg.to); this.hold(); }
  }

  // ------------------------------------------------------------------ tiempo de cada captura

  private stopBars(): void {
    this.o.bars.forEach(b => b.classList.remove(this.o.timingClass));
  }

  /** La barra de la fila activa avanza mientras la captura está nítida (animación CSS, se pausa sola). */
  private hold(): void {
    this.stopBars();
    if (this.userPicked) return;
    const b = this.o.bars[this.cur];
    if (!b) return;
    void b.offsetWidth;   // reinicia la animación
    b.classList.add(this.o.timingClass);
    this.syncPause();
  }

  private syncPause(): void {
    const paused = !this.inView || this.hovering || this.focusIn || document.hidden;
    this.o.bars.forEach(b => { b.style.animationPlayState = paused ? 'paused' : 'running'; });
  }

  private begin(): void {
    if (this.started || this.dead) return;
    if (!this.layout()) { this.o.onCanvas(false); return; }
    this.started = true;
    const first = () => {
      this.waitTimer = null;
      if (this.dead) return;
      if (this.ok[this.cur]) { this.o.onCanvas(true); this.go(this.cur, false); }
      else this.waitTimer = setTimeout(first, 120);
    };
    first();
  }
}
