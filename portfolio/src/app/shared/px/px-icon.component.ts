import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PX_SOLID, PxIconName, UI_ICONS, pxViewBox, rowsToCells, solidPath } from './px-glyphs';

/**
 * Ícono de píxeles de un color (toma el color del texto: currentColor).
 *
 *   <app-px-icon name="arrow-right"></app-px-icon>            ancho 1em (por defecto)
 *   <app-px-icon name="chat" [size]="22"></app-px-icon>        ancho fijo en px
 *
 * Siempre decorativo (aria-hidden): el nombre accesible lo pone el enlace o botón que lo contiene.
 * El tamaño también se puede fijar desde el CSS del padre: `app-px-icon { width: 16px; }`.
 * Nombres: ver UI_ICONS en px-glyphs.ts.
 */
@Component({
  selector: 'app-px-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg [attr.viewBox]="viewBox" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path [attr.d]="d" fill="currentColor"/></svg>`,
  styles: [`
    :host { display: inline-block; width: 1em; flex: none; line-height: 0; vertical-align: middle; }
    svg { display: block; width: 100%; height: auto; overflow: visible; }
  `],
  host: { '[style.width.px]': 'size || null' },
})
export class PxIconComponent {
  /** Nombre del ícono (UI_ICONS). */
  @Input({ required: true }) set name(value: PxIconName) {
    const rows = UI_ICONS[value] ?? [];
    const { cols } = rowsToCells(rows);
    this.viewBox = pxViewBox(cols, rows.length, PX_SOLID);
    this.d = solidPath(rows);
  }
  /** Ancho en px. Sin valor: 1em, o lo que diga el CSS del padre. */
  @Input() size?: number;

  viewBox = '0 0 0 0';
  d = '';
}
