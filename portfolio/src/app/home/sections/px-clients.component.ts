import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ClientLogo {
  readonly name: string;
  readonly url: string;
  readonly src: string;
  readonly w: number;
  readonly h: number;
  /** Alto en pantalla (px): el --h del diseño. */
  readonly show: number;
  /** Logo oscuro: se aclara para el fondo de tinta (.lg-cb del diseño). */
  readonly bright?: boolean;
}

const IMG = 'assets/images/clientes/v2/';

/**
 * Portada · Franja de logos bajo el hero (proyectos propios y colaboraciones) y datos en
 * números de píxeles (8+ · 13 · <1h). PLAN §2.3 punto 2; marcado y medidas del diseño
 * (web/index.html, sección .clients). Los PNG vienen de web/assets/clientes (3× su tamaño en pantalla).
 */
@Component({
  selector: 'app-px-clients',
  templateUrl: './px-clients.component.html',
  styleUrls: ['./px-clients.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxClientsComponent {
  readonly built: readonly ClientLogo[] = [
    { name: 'Cat Black', url: 'https://catblackcl.cl', src: IMG + 'catblack.png', w: 167, h: 133, show: 44, bright: true },
    { name: 'CodeStore', url: 'https://codestore.cl', src: IMG + 'codestore.png', w: 258, h: 90, show: 30 },
  ];

  readonly collab: readonly ClientLogo[] = [
    { name: 'Promo Castrol', url: 'https://promocastrol.cl', src: IMG + 'castrol.png', w: 300, h: 72, show: 24 },
    { name: 'AeroTest', url: 'https://aerotest.cl', src: IMG + 'aerotest.png', w: 369, h: 51, show: 17 },
    { name: 'NáuticaTest', url: 'https://nauticatest.cl', src: IMG + 'nauticatest.png', w: 402, h: 45, show: 15 },
    { name: 'Worklite', url: 'https://worklite.cl', src: IMG + 'worklite.png', w: 342, h: 63, show: 21 },
    { name: 'Kursos', url: 'https://kursos.cl', src: IMG + 'kursos.png', w: 288, h: 75, show: 24 },
    { name: 'Ushop', url: 'https://cotizador.ushop.cl', src: IMG + 'ushop.png', w: 222, h: 108, show: 30 },
  ];
}
