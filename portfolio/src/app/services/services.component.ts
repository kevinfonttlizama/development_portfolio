import { Component, Input } from '@angular/core';
import { PILLARS, Pillar, PillarInfo, SERVICES_DATA, ServiceItem, servicesByPillar } from './services.data';

/**
 * Sección "Qué hacemos": los cuatro pilares con sus servicios.
 * Se usa en el inicio y en la página de servicios.
 */
@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  /** Oculta el encabezado (cuando la página ya tiene su propio título). */
  @Input() showHead = true;

  pillars: PillarInfo[] = PILLARS;
  byPillar: Record<Pillar, ServiceItem[]> = {
    dev: servicesByPillar('dev'),
    ai: servicesByPillar('ai'),
    '3d': servicesByPillar('3d'),
    consult: servicesByPillar('consult')
  };
  total = SERVICES_DATA.length;
}
