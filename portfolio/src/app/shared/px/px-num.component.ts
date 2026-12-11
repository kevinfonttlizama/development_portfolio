import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PX_GAP, PxColorPath, gapPathsByColumn, gradAt, pxViewBox, textToCells } from './px-glyphs';

/**
 * Número de píxeles en el degradado de marca, con una copia en texto para lectores de pantalla.
 *
 *   <app-px-num value="13"></app-px-num>                         lee "13"
 *   <app-px-num value="<1h" [label]="'menos de 1 hora:'"></app-px-num>
 *   <app-px-num value="1" label=""></app-px-num>                 sin texto (el padre ya lo pone)
 *
 * Caracteres disponibles: 0-9, +, < y h (GLYPHS en px-glyphs.ts); otro carácter deja un espacio.
 * Alto por defecto 24 px (`.px-num svg` del diseño); cambiarlo con [height] o con --px-num-h.
 */
@Component({
  selector: 'app-px-num',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg [attr.viewBox]="viewBox" aria-hidden="true" focusable="false"><path *ngFor="let p of paths; trackBy: trackFill" [attr.d]="p.d" [attr.fill]="p.fill"/></svg><span *ngIf="srText" class="px-num-sr">{{ srText }}</span>`,
  styles: [`
    :host { display: inline-flex; align-items: flex-end; line-height: 0; flex: none; }
    svg { display: block; height: var(--px-num-h, 24px); width: auto; }
    .px-num-sr { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px;
                 overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  `],
  host: { '[style.--px-num-h.px]': 'height || null' },
})
export class PxNumComponent {
  /** Lo que se dibuja, p. ej. "13", "8+" o "<1h". */
  @Input({ required: true }) set value(text: string) {
    this.text = text ?? '';
    const { cells, cols } = textToCells(this.text);
    this.viewBox = pxViewBox(cols, 7, PX_GAP);
    this.paths = gapPathsByColumn(cells, c => gradAt(c / Math.max(1, cols - 1)));
  }
  /** Texto para lectores de pantalla. Sin valor: el mismo `value`. Vacío (''): no se agrega. */
  @Input() label?: string;
  /** Alto en px (por defecto 24). */
  @Input() height?: number;

  text = '';
  viewBox = '0 0 0 0';
  paths: PxColorPath[] = [];

  get srText(): string { return this.label ?? this.text; }

  trackFill(_i: number, p: PxColorPath): string { return p.fill; }
}
