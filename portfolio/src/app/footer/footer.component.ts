import { Component } from '@angular/core';
import { EMAIL, WA_DISPLAY, mailLink, waLink } from '../shared/contact';
import { MascotService } from '../mascot/mascot.service';

/**
 * Pie del sitio (Píxeles). Mantiene los mismos enlaces internos que antes del rediseño
 * (servicios, proyectos, recursos y contacto), que aparecen en todas las páginas.
 * El gorro del logo lo pone AppComponent (sigue a la capa de Navidad).
 * Abajo, el crédito de Claude con el botón que oculta o muestra al personaje que pasea por el sitio.
 */
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly email = EMAIL;
  readonly mail = mailLink();
  readonly waDisplay = WA_DISPLAY;
  /** Enlace de WhatsApp con el mensaje prellenado (el texto llega ya traducido desde la plantilla). */
  readonly wa = waLink;

  constructor(public mascot: MascotService) {}

  /** Un solo botón que cambia de texto: así el foco no se pierde al pulsarlo. */
  toggleClaude(): void {
    if (this.mascot.enabled) this.mascot.hide();
    else this.mascot.show();
  }
}
