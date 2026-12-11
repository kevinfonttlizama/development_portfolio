import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LanguageService } from '../../language.service';
import { waLink } from '../../shared/contact';
import type { PxArtName } from '../../shared/px/px-glyphs';

/**
 * Portada · Para quién trabajamos: tres perfiles y "Dos formas de empezar" (PLAN §2.3 punto 3).
 * En español los botones abren WhatsApp con un mensaje prellenado; en inglés van a /en/contact.
 */
@Component({
  selector: 'app-px-who',
  templateUrl: './px-who.component.html',
  styleUrls: ['./px-who.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxWhoComponent {
  /** Página en español: los botones abren WhatsApp. En inglés van a la página de contacto. */
  readonly es: boolean;
  readonly waLink = waLink;
  readonly profiles: ReadonlyArray<{ art: PxArtName; title: string; text: string }> = [
    { art: 'wh', title: 'pxHome.who.p1t', text: 'pxHome.who.p1' },
    { art: 'route', title: 'pxHome.who.p2t', text: 'pxHome.who.p2' },
    { art: 'launch', title: 'pxHome.who.p3t', text: 'pxHome.who.p3' },
  ];

  constructor(language: LanguageService) {
    this.es = language.current === 'es';
  }
}
