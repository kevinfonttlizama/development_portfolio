import { Component, ElementRef, Inject, NgZone, OnDestroy, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { MascotService } from './mascot.service';
import {
  MASCOT_ASPECT, MascotAction, MascotPose, MascotRenderer, MascotStyle, RenderOpts, applyAction, basePose
} from './mascot-renderer';
import { AnalyticsService } from '../analytics.service';

type ActKind = 'run' | 'stroll' | 'peek' | 'pop' | 'fly' | 'code' | 'dance' | 'nap' | 'idea' | 'juggle' | 'cheer';

/**
 * Espacio disponible abajo a la izquierda: libre, con el aviso de idioma pero con sitio
 * a su derecha para detenerse ('beside'), o sin sitio para detenerse ('pass').
 */
type Room = 'free' | 'beside' | 'pass';

/** Acciones "en el lugar": aparece con un puf, hace su acción y se va. */
const IN_PLACE: Partial<Record<ActKind, { action: MascotAction; hold: number }>> = {
  code: { action: 'code', hold: 5.2 },
  dance: { action: 'dance', hold: 4.2 },
  nap: { action: 'sleep', hold: 4.6 },
  idea: { action: 'idea', hold: 4.6 },
  juggle: { action: 'juggle', hold: 4.2 },
  cheer: { action: 'cheer', hold: 3.6 }
};

/**
 * false: nunca se queda quieto sobre un texto. Si no hay un lugar libre solo pasa (corre o vuela)
 * y, si un texto llega bajo él mientras está detenido (al hacer scroll), se va.
 * true: como en el sitio anterior, se detiene aunque quede sobre un texto.
 */
const STOP_OVER_TEXT = true; // integración (decisión del dueño, 2026-12-10): como en el sitio anterior

interface Act {
  kind: ActKind;
  /** Segundos transcurridos (se congela mientras el mouse está encima). */
  t: number;
  dir: 1 | -1;
  from: number;
  to: number;
  /** x donde se detiene (stroll/peek) o donde aparece (acciones en el lugar). */
  stop: number;
  speed: number;
  /** Segundos quieto; un clic lo alarga para lucir el estilo nuevo. */
  hold: number;
  /** Altura de vuelo (px sobre el borde inferior). */
  alt: number;
  outPoof: boolean;
  /** Ya se está yendo: un clic no lo trae de vuelta. */
  leaving?: boolean;
}

/**
 * Claude paseando por el sitio: aparece cada cierto rato (corre, camina, se
 * asoma, vuela con jetpack, baila, duerme una siesta, tiene una idea, hace
 * malabares con código, celebra o se sienta a programar), cambia de estilo en
 * cada aparición y, al hacerle clic, salta y cambia de estilo. Sin textos: solo
 * el clic. Se oculta desde el pie de página y no se muestra con "reducir movimiento".
 *
 * En el diseño Píxeles: pasa por detrás del encabezado, del botón de WhatsApp, del aviso de
 * idioma y de la nieve de Navidad (z-index en el .scss); no se detiene bajo el botón de WhatsApp
 * ni bajo el aviso; se detiene también sobre texto, como antes (STOP_OVER_TEXT); y en teléfonos no aparece
 * mientras el hero de la portada está en pantalla (taparía sus botones).
 *
 * Todo el loop corre fuera de Angular.
 */
@Component({
  selector: 'app-claude-mascot',
  templateUrl: './claude-mascot.component.html',
  styleUrls: ['./claude-mascot.component.scss']
})
export class ClaudeMascotComponent implements OnInit, OnDestroy {
  enabled = false;

  private actor?: HTMLElement;
  private canvas?: HTMLCanvasElement;
  private ctx?: CanvasRenderingContext2D;

  @ViewChild('actor') set actorRef(ref: ElementRef<HTMLElement> | undefined) {
    this.actor = ref?.nativeElement;
    if (this.actor) this.applySize();
  }

  @ViewChild('cv') set cvRef(ref: ElementRef<HTMLCanvasElement> | undefined) {
    this.canvas = ref?.nativeElement;
    this.ctx = this.canvas?.getContext('2d') || undefined;
    if (this.canvas) this.applySize();
  }

  private renderer = new MascotRenderer();
  private style: MascotStyle = 'pixel';
  private act: Act | null = null;
  private pose: MascotPose = basePose(0);

  private w = 96;
  private h = 96;
  private dpr = 1;
  private x = -200;
  private y = 0;
  private scale = 1;
  private phase = 0;
  private gait = 0;
  private clock = 0;
  private last = 0;
  private raf = 0;
  private timer: any = 0;
  private hovering = false;
  private jumpT = -1;
  private poofT = -1;
  private acts = 0;
  private lastKind: ActKind | '' = '';
  private dark = true;
  private bg = '#0B0D12';
  private themeCheck = 0;
  private bannerT = 0;
  private heroT = 0;
  /** Teléfono: mismo corte que el .scss. */
  private phone?: MediaQueryList;

  private subs = new Subscription();
  private onVisibility = () => { if (document.hidden && this.act) this.endAct(); };

  constructor(
    private mascot: MascotService,
    private zone: NgZone,
    private analytics: AnalyticsService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.phone = window.matchMedia('(max-width: 560px)');

    this.subs.add(this.mascot.style$.subscribe(s => {
      const changed = s !== this.style;
      this.style = s;
      if (changed && this.act) this.poofT = 0;
    }));
    this.subs.add(this.mascot.enabled$.subscribe(on => {
      this.enabled = on;
      if (on) this.schedule(this.acts === 0 ? 3200 : 1200);
      else this.endAct(false);
    }));
    this.zone.runOutsideAngular(() => document.addEventListener('visibilitychange', this.onVisibility));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    if (!isPlatformBrowser(this.platformId)) return;
    clearTimeout(this.timer);
    cancelAnimationFrame(this.raf);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  // ---- interacción -----------------------------------------------------------

  onClick(ev: MouseEvent): void {
    ev.preventDefault();
    ev.stopPropagation();
    if (!this.act) return;
    this.jumpT = 0;
    if (this.act.kind !== 'run' && this.act.kind !== 'fly' && !this.act.leaving) this.act.hold += 1.4;
    this.zone.runOutsideAngular(() => setTimeout(() => {
      const next = this.mascot.nextStyle();
      this.analytics.event('claude_click', { style: next, place: 'roaming' });
    }, 200));
  }

  onHover(on: boolean): void {
    this.hovering = on;
  }

  // ---- ciclo de apariciones ------------------------------------------------

  private schedule(ms: number): void {
    clearTimeout(this.timer);
    this.zone.runOutsideAngular(() => { this.timer = setTimeout(() => this.startAct(), ms); });
  }

  private startAct(): void {
    if (!this.enabled) return;
    if (!this.ctx || !this.actor || document.hidden || this.blocked()) {
      this.schedule(5000);
      return;
    }
    this.applySize();
    this.refreshTheme();
    // El aviso de idioma (abajo a la izquierda) queda por encima de Claude. Si está visible,
    // Claude se detiene a su derecha; si ahí no cabe, solo pasa corriendo o volando.
    const vw = window.innerWidth;
    const banner = this.bannerRect();
    const minX = banner ? banner.right + 12 : 16;
    // lugares donde puede detenerse sin quedar sobre un texto; si no hay ninguno, solo pasa
    const free = STOP_OVER_TEXT ? null : this.freeSpots(vw, minX);
    const room: Room = free && !free.length ? 'pass'
      : minX === 16 ? 'free' : this.maxStop(vw) - minX >= 24 ? 'beside' : 'pass';
    const kind = this.pickKind(room);
    if (this.acts > 0) this.mascot.nextStyle();   // estilo nuevo en cada aparición
    this.acts++;
    this.act = this.buildAct(kind, vw, minX, free);
    this.phase = 0;
    this.gait = kind === 'run' ? 1 : 0;
    this.jumpT = -1;
    this.poofT = kind === 'pop' || IN_PLACE[kind] ? 0 : -1;
    this.x = this.act.from;
    this.y = kind === 'fly' ? this.act.alt : 0;
    this.actor.classList.add('on');
    this.last = performance.now();
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(this.frame);
  }

  private endAct(reschedule = true): void {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.act = null;
    this.y = 0;
    this.actor?.classList.remove('on');
    clearTimeout(this.timer);
    if (reschedule && this.enabled) {
      const mobile = window.innerWidth < 640;
      this.schedule((mobile ? 16000 : 10000) + Math.random() * (mobile ? 10000 : 8000));
    }
  }

  private pickKind(room: Room): ActKind {
    // la primera aparición es el paseo con saludo, salvo que no haya dónde detenerse
    if (this.acts === 0 && room !== 'pass') { this.lastKind = 'stroll'; return 'stroll'; }
    const all: Array<[ActKind, number]> = [
      ['run', 2.5], ['stroll', 2.5], ['fly', 2.2], ['pop', 1.4], ['code', 1.6], ['idea', 1.6],
      ['dance', 1.5], ['juggle', 1.2], ['cheer', 1.1], ['nap', 1], ['peek', 1]
    ];
    // 'peek' se asoma por la izquierda, justo detrás del aviso de idioma
    const pool = room === 'pass' ? all.filter(([k]) => k === 'run' || k === 'fly')
      : room === 'beside' ? all.filter(([k]) => k !== 'peek')
      : all;
    let opts = pool.filter(([k]) => k !== this.lastKind);
    if (!opts.length) opts = pool;
    let r = Math.random() * opts.reduce((s, [, w]) => s + w, 0);
    for (const [k, w] of opts) {
      r -= w;
      if (r <= 0) { this.lastKind = k; return k; }
    }
    this.lastKind = opts[0][0];
    return opts[0][0];
  }

  /**
   * El aviso de idioma puede aparecer con Claude ya detenido (al pasar de una página sin
   * versión en el otro idioma a una que sí la tiene). Se revisa unas 3 veces por segundo.
   */
  private coveredByBanner(dt: number, x: number): boolean {
    if ((this.bannerT += dt) < 0.3) return false;
    this.bannerT = 0;
    const b = this.bannerRect();
    // lo mismo si, al hacer scroll, un texto quedó debajo de Claude
    return (!!b && x < b.right && x + this.w > b.left) || (!STOP_OVER_TEXT && this.overText(x));
  }

  /**
   * El aviso de idioma, solo si está abajo, en la franja por la que pasa Claude (en teléfonos el
   * aviso va arriba, bajo el encabezado, y no estorba).
   */
  private bannerRect(): DOMRect | null {
    const b = document.querySelector('.lang-suggest')?.getBoundingClientRect();
    return b && b.width > 0 && b.bottom > window.innerHeight - this.h - 170 ? b : null;
  }

  /**
   * No puede aparecer: el menú está abierto o, en teléfonos, el hero de la portada está en
   * pantalla. El hero avisa con la clase nv-fuera en <html> (HeroComponent la quita mientras se
   * ve y la pone al salir; fuera de la portada está siempre, desde index.html).
   */
  private blocked(): boolean {
    return document.body.classList.contains('no-scroll')
      || (!!this.phone?.matches && !document.documentElement.classList.contains('nv-fuera'));
  }

  /**
   * Tramos horizontales [izquierda, derecha] con texto de la página en la franja de abajo (la que
   * ocupa Claude cuando está detenido), entre x0 y x1. Se mira qué hay en una grilla de puntos, sin
   * contar al propio Claude, y se toman las líneas de texto de cada elemento encontrado.
   */
  private textSpans(x0: number, x1: number): Array<[number, number]> {
    const top = window.innerHeight - 4 - this.h;
    const bottom = window.innerHeight;
    const seen = new Set<Element>();
    const spans: Array<[number, number]> = [];
    for (let px = x0; px <= x1; px += 18) {
      for (const fy of [0.1, 0.35, 0.6, 0.85]) {
        const el = document.elementsFromPoint(px, top + this.h * fy).find(e => !this.actor?.contains(e));
        if (!el || seen.has(el)) continue;
        seen.add(el);
        for (const node of Array.from(el.childNodes)) {
          if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of Array.from(range.getClientRects())) {
            if (r.width > 0 && r.bottom > top + 8 && r.top < bottom) spans.push([r.left, r.right]);
          }
        }
      }
    }
    return spans;
  }

  /** ¿Hay texto donde está (o estaría) detenido? Se descuenta el borde vacío del dibujo. */
  private overText(x: number, spans = this.textSpans(x, x + this.w)): boolean {
    const edge = this.w * 0.08;
    return spans.some(([left, right]) => right > x + edge && left < x + this.w - edge);
  }

  /** Posiciones (cada 24 px, entre el 6% y el 50% del ancho) donde detenerse no tapa ningún texto. */
  private freeSpots(vw: number, minX: number): number[] {
    const lo = Math.max(minX, vw * 0.06);
    const hi = Math.min(this.maxStop(vw), vw * 0.5);
    const spans = this.textSpans(lo, hi + this.w);
    const spots: number[] = [];
    for (let x = lo; x <= hi; x += 24) {
      if (!this.overText(x, spans)) spots.push(x);
    }
    return spots;
  }

  /** x máximo donde Claude puede detenerse sin tapar el botón de WhatsApp. */
  private maxStop(vw: number): number {
    return Math.max(16, vw - this.w - 110);
  }

  private buildAct(kind: ActKind, vw: number, minX = 16, free: number[] | null = null): Act {
    const W = this.w;
    const maxX = this.maxStop(vw);
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    // dónde se detiene: entre a y b (fracciones del ancho), sin tapar el botón de WhatsApp
    // (maxX) ni quedar detrás del aviso de idioma (minX). Con la lista de lugares sin texto
    // (free), elige uno de ellos: primero dentro de ese tramo y, si no hay, cualquiera.
    const spot = (a: number, b: number) => {
      const lo = Math.min(maxX, Math.max(minX, a * vw));
      const hi = Math.min(maxX, Math.max(lo, b * vw));
      if (free?.length) {
        const near = free.filter(x => x >= lo && x <= hi);
        const from = near.length ? near : free;
        return from[Math.floor(Math.random() * from.length)];
      }
      return rand(lo, hi);
    };
    const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
    const mobile = vw < 640;
    const base: Act = { kind, t: 0, dir, from: 0, to: 0, stop: 0, speed: 0, hold: 0, alt: 0, outPoof: false };

    const inPlace = IN_PLACE[kind];
    if (inPlace) {
      const x = spot(0.06, 0.45);
      return { ...base, dir: 1, from: x, to: x, stop: x, hold: inPlace.hold };
    }
    switch (kind) {
      case 'run':
        return { ...base, from: dir > 0 ? -W : vw, to: dir > 0 ? vw : -W, speed: Math.min(420, Math.max(230, vw * 0.3)) };
      case 'fly':
        return { ...base, from: dir > 0 ? -W : vw, to: dir > 0 ? vw : -W, speed: Math.min(300, Math.max(170, vw * 0.2)),
          alt: mobile ? rand(40, 90) : rand(60, 150) };
      case 'stroll':
        return { ...base, from: dir > 0 ? -W : vw, to: dir > 0 ? vw : -W, stop: spot(0.14, 0.5), speed: 105, hold: 3.8 };
      case 'peek':
        return { ...base, dir: 1, from: -W, to: -W, stop: -W * 0.36, hold: 2.8 };
      default: {
        const x = spot(0.1, 0.5);
        return { ...base, from: x, to: x, stop: x, hold: 3.4 };
      }
    }
  }

  // ---- animación -------------------------------------------------------------

  private frame = (now: number): void => {
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    this.clock += dt;
    if (!this.act) return;
    if ((this.themeCheck += dt) > 1) { this.themeCheck = 0; this.refreshTheme(); }
    // se abrió el menú o, en teléfonos, volvió el hero a la pantalla: se va
    if ((this.heroT += dt) > 0.3) {
      this.heroT = 0;
      if (this.blocked()) { this.endAct(); return; }
    }
    const done = this.update(this.act, dt);
    this.render();
    if (done) { this.endAct(); return; }
    this.raf = requestAnimationFrame(this.frame);
  };

  private update(a: Act, dt: number): boolean {
    const hover = this.hovering;
    if (!hover) a.t += dt;
    const t = a.t;
    const p = basePose(this.clock);
    let x = this.x;
    let y = this.y;
    let scale = 1;
    let gaitTarget = 0;
    let done = false;
    let action: MascotAction | null = null;
    let actionK = 0;
    let actionLt = 0;
    p.happy = 0.35;

    const inPlace = IN_PLACE[a.kind];
    if (inPlace || a.kind === 'pop') {
      const tIn = 0.35, tOut = 0.3;
      x = a.stop;
      if (t < tIn) {
        scale = this.easeOutBack(t / tIn);
      } else if (t < tIn + a.hold) {
        const h = t - tIn;
        if (this.coveredByBanner(dt, a.stop)) a.hold = h;   // quedó detrás del aviso: se va
        if (inPlace) {
          action = inPlace.action;
          actionK = Math.min(1, h / 0.35, Math.max(0, (a.hold - h) / 0.35));
          actionLt = h;
        } else {
          p.happy = 0.6;
          p.wave = this.envelope(h, 0.2, 1.8);
        }
      } else {
        a.leaving = true;
        if (!a.outPoof) { a.outPoof = true; this.poofT = 0; }
        const k = Math.min(1, (t - tIn - a.hold) / tOut);
        scale = 1 - this.easeIn(k);
        done = k >= 1;
      }
    } else {
      switch (a.kind) {
        case 'run': {
          const dur = Math.abs(a.to - a.from) / a.speed;
          const k = Math.min(1, t / dur);
          x = a.from + (a.to - a.from) * k;
          gaitTarget = 1;
          p.look = a.dir * 0.9;
          p.happy = 0.6;
          if (!hover) this.phase += dt * a.speed * 0.055;
          done = k >= 1;
          break;
        }
        case 'fly': {
          const dur = Math.abs(a.to - a.from) / a.speed;
          const k = Math.min(1, t / dur);
          x = a.from + (a.to - a.from) * k;
          y = a.alt + Math.sin(t * 2.2) * 10;
          action = 'fly';
          actionK = 1;
          actionLt = t;
          done = k >= 1;
          break;
        }
        case 'stroll': {
          const tIn = Math.abs(a.stop - a.from) / a.speed;
          const tOut = Math.abs(a.to - a.stop) / a.speed;
          if (t < tIn) {
            x = a.from + (a.stop - a.from) * (t / tIn);
            gaitTarget = 0.6;
            p.look = a.dir * 0.7;
            if (!hover) this.phase += dt * 8.5;
          } else if (t < tIn + a.hold) {
            const h = t - tIn;
            // quedó detrás del aviso: desaparece ahí mismo (salir caminando lo dejaría
            // varios segundos bajo el aviso); el cuadro siguiente sigue por la rama de 'pop'
            if (this.coveredByBanner(dt, a.stop)) { a.kind = 'pop'; a.t = 0.35; a.hold = 0; }
            x = a.stop;
            p.look = Math.sin(h * 1.3) * 0.25;
            p.happy = 0.55;
            p.wave = this.envelope(h, 0.3, 1.9);
          } else {
            a.leaving = true;
            const k = Math.min(1, (t - tIn - a.hold) / tOut);
            x = a.stop + (a.to - a.stop) * k;
            gaitTarget = 0.6;
            p.look = a.dir * 0.7;
            if (!hover) this.phase += dt * 8.5;
            done = k >= 1;
          }
          break;
        }
        case 'peek': {
          const tIn = 0.55, tOut = 0.45;
          if (t < tIn) {
            x = a.from + (a.stop - a.from) * this.easeOut(t / tIn);
          } else if (t < tIn + a.hold) {
            if (this.coveredByBanner(dt, a.stop)) a.hold = t - tIn;
            x = a.stop;
            p.look = 0.9;
            p.happy = 0.5;
          } else {
            a.leaving = true;
            const k = Math.min(1, (t - tIn - a.hold) / tOut);
            x = a.stop + (a.from - a.stop) * this.easeIn(k);
            done = k >= 1;
          }
          break;
        }
      }
    }

    this.gait += (gaitTarget - this.gait) * Math.min(1, dt * 8);
    p.gait = this.gait;
    p.phase = this.phase;
    if (action) applyAction(p, action, actionK, actionLt);
    if (hover && a.kind !== 'nap') { p.look = 0; p.happy = Math.max(p.happy, 0.8); }

    // salto al hacer clic
    if (this.jumpT >= 0) {
      this.jumpT += dt;
      const J = 0.55;
      if (this.jumpT < J) {
        const k = this.jumpT / J;
        p.lift = Math.max(p.lift, Math.sin(k * Math.PI) * 20);
        p.squash = k < 0.12 ? 0.45 * (1 - k / 0.12) : -0.2 * Math.sin(k * Math.PI);
        p.happy = 1;
      } else if (this.jumpT < J + 0.18) {
        p.squash = Math.sin(((this.jumpT - J) / 0.18) * Math.PI) * 0.6;
        p.happy = 1;
      } else {
        this.jumpT = -1;
      }
    }
    if (this.poofT >= 0) {
      this.poofT += dt / 0.55;
      if (this.poofT >= 1) this.poofT = -1;
    }

    this.pose = p;
    this.x = x;
    this.y = y;
    this.scale = scale;

    if (this.actor) {
      this.actor.style.transform = `translate3d(${x.toFixed(1)}px,${(-y).toFixed(1)}px,0) scale(${scale.toFixed(3)})`;
    }
    return done;
  }

  private render(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    const o: RenderOpts = { style: this.style, dark: this.dark, bg: this.bg };
    this.renderer.draw(ctx, this.w, this.h, this.pose, o);
    if (this.poofT >= 0) this.renderer.drawPoof(ctx, this.w, this.h, this.poofT, o);
  }

  // ---- utilidades --------------------------------------------------------------

  private applySize(): void {
    const mobile = window.innerWidth < 640;
    this.w = mobile ? 72 : 96;
    this.h = Math.round(this.w * MASCOT_ASPECT);
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    if (this.actor) {
      this.actor.style.width = `${this.w}px`;
      this.actor.style.height = `${this.h}px`;
    }
    if (this.canvas) {
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
    }
  }

  private refreshTheme(): void {
    // El sitio es solo oscuro; el fondo de la página es --ink.
    this.bg = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#0B0D12';
  }

  /** 0 → 1 → 0 entre a y b, con rampas suaves. */
  private envelope(h: number, a: number, b: number, fade = 0.25): number {
    if (h <= a || h >= b) return 0;
    return Math.min(1, (h - a) / fade, (b - h) / fade);
  }

  private easeOut(k: number): number { return 1 - Math.pow(1 - k, 3); }
  private easeIn(k: number): number { return k * k * k; }
  private easeOutBack(k: number): number {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
  }
}
