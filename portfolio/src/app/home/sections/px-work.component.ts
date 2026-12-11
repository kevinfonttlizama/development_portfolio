import {
  AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, NgZone,
  OnDestroy, PLATFORM_ID, QueryList, ViewChild, ViewChildren
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BoardItem, LedBoard } from './px-work-board';

const SHOTS = 'assets/images/proyectos/v2/';
const LOGOS = 'assets/images/clientes/v2/';

/**
 * Las cuatro vistas del tablero, en el orden del diseño (WORK en fonttech-pixeles/web/index.html).
 * Los textos (nombre, tipo, descripción) están en pxHome.work.items, en el mismo orden.
 * Capturas: web/assets/proyectos → src/assets/images/proyectos/v2 (1200 px de ancho).
 */
const BOARD: readonly BoardItem[] = [
  {
    img: SHOTS + 'cb-3d-vrf-mantencion.webp', w: 1200, h: 675,
    url: 'https://catblackcl.cl/catblack-academia/simuladores/mantencion-vrf',
    link: 'catblackcl.cl/catblack-academia/simuladores/mantencion-vrf',
    caseSlug: 'catblack', tune: { b: .78, c: 1.7 },
  },
  {
    img: SHOTS + 'cb-3d-manometro-por-dentro.webp', w: 1200, h: 750,
    url: 'https://catblackcl.cl/catblack-academia/herramientas/manometro-analogico',
    link: 'catblackcl.cl/catblack-academia/herramientas/manometro-analogico',
    caseSlug: 'catblack', tune: { b: 1.45, c: 1.5 },
  },
  {
    img: SHOTS + 'catblack-inicio-3d.webp', w: 1200, h: 750,
    url: 'https://catblackcl.cl', link: 'catblackcl.cl',
    caseSlug: 'catblack', tune: { b: 1, c: 1.6 },
  },
  {
    img: SHOTS + 'codestore-home.webp', w: 1200, h: 750,
    url: 'https://codestore.cl', link: 'codestore.cl',
    caseSlug: 'codestore', tune: { b: 1.3, c: 1.55 }, roi: 632,
  },
];

interface Collab {
  /** Clave de la línea en pxHome.work.c (el slug del proyecto en projects.data.ts). */
  readonly key: string;
  readonly name: string;
  readonly url: string;
  readonly src: string;
  readonly w: number;
  readonly h: number;
  /** Alto máximo en pantalla (px): el --h del diseño. */
  readonly show: number;
}

/**
 * Portada · Proyectos (PLAN §2.3 punto 6): tablero con las capturas de los proyectos propios y
 * la lista de colaboraciones.
 *
 * El servidor entrega las cuatro capturas como <img> (solo la primera a la vista), las filas como
 * <button aria-pressed> y los cuatro textos con sus enlaces al caso y al sitio. En el navegador,
 * el efecto de puntos (LedBoard, canvas) es una capa opcional encima: si no hay canvas, si una
 * captura no carga o si se pidió menos movimiento, el tablero funciona igual con las <img>.
 */
@Component({
  selector: 'app-px-work',
  templateUrl: './px-work.component.html',
  styleUrls: ['./px-work.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxWorkComponent implements AfterViewInit, OnDestroy {
  @ViewChild('board', { static: true }) private boardEl!: ElementRef<HTMLElement>;
  @ViewChild('screen', { static: true }) private screenEl!: ElementRef<HTMLElement>;
  @ViewChild('canvas', { static: true }) private canvasEl!: ElementRef<HTMLCanvasElement>;
  @ViewChildren('bar') private barEls!: QueryList<ElementRef<HTMLElement>>;

  readonly items = BOARD;

  readonly collab: readonly Collab[] = [
    { key: 'promo-castrol', name: 'Promo Castrol', url: 'https://promocastrol.cl', src: LOGOS + 'castrol.png', w: 300, h: 72, show: 26 },
    { key: 'ushop', name: 'Ushop', url: 'https://cotizador.ushop.cl', src: LOGOS + 'ushop.png', w: 222, h: 108, show: 36 },
    { key: 'worklite', name: 'Worklite', url: 'https://worklite.cl', src: LOGOS + 'worklite.png', w: 342, h: 63, show: 20 },
    { key: 'kursos', name: 'Kursos', url: 'https://kursos.cl', src: LOGOS + 'kursos.png', w: 288, h: 75, show: 26 },
    { key: 'aerotest', name: 'AeroTest', url: 'https://aerotest.cl', src: LOGOS + 'aerotest.png', w: 369, h: 51, show: 14 },
    { key: 'nauticatest', name: 'NáuticaTest', url: 'https://nauticatest.cl', src: LOGOS + 'nauticatest.png', w: 402, h: 45, show: 12 },
  ];

  /** Fila marcada (aria-pressed). */
  cur = 0;
  /** Proyecto cuyo texto y captura se muestran. */
  shown = 0;
  /** El texto está saliendo (cambio de proyecto en curso). */
  capOut = false;

  private engine: LedBoard | null = null;

  constructor(
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    // Con menos movimiento no hay efecto ni cambio automático: quedan las capturas y las filas.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.zone.runOutsideAngular(() => {
      const screen = this.screenEl.nativeElement;
      const engine = new LedBoard({
        board: this.boardEl.nativeElement,
        screen,
        canvas: this.canvasEl.nativeElement,
        bars: this.barEls.map(b => b.nativeElement),
        items: BOARD,
        timingClass: 'is-timing',
        onRow: i => this.set(() => { this.cur = i; }),
        onCaption: (i, out) => this.set(() => { this.capOut = out; if (!out) this.shown = i; }),
        // La clase se pone directo en el elemento: no depende de la detección de cambios.
        onCanvas: active => {
          screen.classList.toggle('has-canvas', active);
          if (!active) this.dropEngine();
        },
      });
      this.engine = engine;
      if (!engine.start()) this.dropEngine();
    });
  }

  ngOnDestroy(): void {
    this.engine?.destroy();
    this.engine = null;
  }

  /** Clic en una fila. */
  pick(i: number): void {
    if (this.engine) { this.engine.go(i, true); return; }
    this.cur = i;
    this.shown = i;
    this.capOut = false;
  }

  trackIndex(i: number): number { return i; }

  /** Sin efecto: el tablero sigue con las <img> del servidor. */
  private dropEngine(): void {
    const engine = this.engine;
    if (!engine) return;
    this.engine = null;
    engine.destroy();
    this.screenEl.nativeElement.classList.remove('has-canvas');
    this.set(() => { this.shown = this.cur; this.capOut = false; });
  }

  /** Cambia el estado de la plantilla desde los eventos del tablero (corren fuera de la zona). */
  private set(change: () => void): void {
    if (NgZone.isInAngularZone()) { change(); this.cdr.markForCheck(); return; }
    this.zone.run(() => { change(); this.cdr.markForCheck(); });
  }
}
