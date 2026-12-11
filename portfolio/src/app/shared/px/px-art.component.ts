import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ART_ICONS, PX_GAP, PxArtName, PxColorPath, gapPathsByColumn, gradAt, pxViewBox, rowsToCells } from './px-glyphs';

/**
 * Dibujo de píxeles en el degradado de marca (cian → lavanda → lila, por columna).
 *
 *   <app-px-art name="portal"></app-px-art>              celda de 4 px (como .gico del diseño)
 *   <app-px-art name="sim" [cell]="6"></app-px-art>      celda de 6 px
 *
 * Decorativo (aria-hidden). El host expone --cols y --rows para que el padre calcule tamaños:
 * ancho = (cols − 0.14) × celda, igual que `.profile .gico` del diseño.
 * Nombres: ver ART_ICONS en px-glyphs.ts (wh, route, launch, portal, erp, agent, sim, shield).
 */
@Component({
  selector: 'app-px-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg [attr.viewBox]="viewBox" aria-hidden="true" focusable="false"><path *ngFor="let p of paths; trackBy: trackFill" [attr.d]="p.d" [attr.fill]="p.fill"/></svg>`,
  styles: [`
    :host { display: inline-block; flex: none; line-height: 0; vertical-align: middle;
            width: calc((var(--cols, 7) - .14) * var(--px-cell, 4px)); }
    svg { display: block; width: 100%; height: auto; }
  `],
  host: {
    '[style.--cols]': 'cols',
    '[style.--rows]': 'rows',
    '[style.--px-cell.px]': 'cell || null',
  },
})
export class PxArtComponent {
  /** Nombre del dibujo (ART_ICONS). */
  @Input({ required: true }) set name(value: PxArtName) {
    const grid = ART_ICONS[value] ?? [];
    const { cells, cols, rows } = rowsToCells(grid);
    this.cols = cols;
    this.rows = rows;
    this.viewBox = pxViewBox(cols, rows, PX_GAP);
    this.paths = gapPathsByColumn(cells, c => gradAt(c / Math.max(1, cols - 1)));
  }
  /** Lado de cada celda en px (por defecto 4, o --px-cell del padre). */
  @Input() cell?: number;

  cols = 0;
  rows = 0;
  viewBox = '0 0 0 0';
  paths: PxColorPath[] = [];

  trackFill(_i: number, p: PxColorPath): string { return p.fill; }
}
