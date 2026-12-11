import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CATBLACK_SIMULATORS_URL } from '../../projects/projects.data';
import { SERVICE_GROUPS } from '../../shared/service-groups';

/**
 * Portada · Servicios: los 12 servicios en cinco grupos (PLAN §2.3 punto 4).
 * Grupos, dibujos y orden: shared/service-groups.ts. El título de cada servicio es el de
 * siempre (serviceItems.<slug>.title) y enlaza a su página; la línea corta está en pxHome.svc.line.
 */
@Component({
  selector: 'app-px-services',
  templateUrl: './px-services.component.html',
  styleUrls: ['./px-services.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxServicesComponent {
  readonly groups = SERVICE_GROUPS;
  /** Los 13 simuladores publicados de Cat Black Academia. */
  readonly simsUrl = CATBLACK_SIMULATORS_URL;
  /** El servicio 3D lleva el enlace a los simuladores y ocupa dos columnas. */
  readonly simsSlug = 'desarrollo-3d';
}
