import { Pipe, PipeTransform } from '@angular/core';

/**
 * Une las palabras de una letra (y, a, o, e, u) con la palabra siguiente usando un espacio
 * que no corta línea (U+00A0), para que no queden solas al final de una línea.
 * Es el `pegarCortas` del diseño (web/index.html L2364), más `>` como borde, para textos con HTML.
 *
 *   {{ 'pxHome.who.lead' | translate | nbsp }}
 *   <p [innerHTML]="html | nbsp"></p>
 *
 * Pura y sin estado: da lo mismo en el servidor y en el navegador.
 */
const SHORT_WORD = /(^|[\s(¿¡>])([yaoeuAYOEU])\s+(?=\S)/g;

export function joinShortWords(text: string): string {
  return text.replace(SHORT_WORD, '$1$2\u00a0');
}

@Pipe({ name: 'nbsp' })
export class NbspPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return value ? joinShortWords(value) : '';
  }
}
