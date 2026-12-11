import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../language.service';
import { EMAIL, WA_DISPLAY, mailLink, waLink } from '../../shared/contact';

/**
 * Portada · Contacto: tarjeta final con los dos botones, la línea de WhatsApp y correo, y el
 * horario (PLAN §2.3 punto 9; diseño: web/index.html, sección .contact).
 * En español el botón principal es WhatsApp; en inglés, el correo (como en el diseño).
 * Son <a href> reales: la analítica los clasifica por su href (wa.me y mailto:).
 */
@Component({
  selector: 'app-px-cta',
  templateUrl: './px-cta.component.html',
  styleUrls: ['./px-cta.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxCtaComponent {
  readonly es: boolean;
  /** WhatsApp con el mensaje prellenado de "reunión". */
  readonly wa: string;
  /** Correo con asunto y cuerpo prellenados. */
  readonly mail: string;
  /** Correo sin asunto (el de la línea de datos). */
  readonly mailPlain = mailLink();
  readonly email = EMAIL;
  /** "+56 9 7962 4710" con espacios que no cortan la línea. */
  readonly waDisplay = WA_DISPLAY.replace(/ /g, '\u00a0');

  constructor(language: LanguageService, translate: TranslateService) {
    this.es = language.current === 'es';
    const text = (key: string): string => {
      const v: unknown = translate.instant(key);
      return typeof v === 'string' && v !== key ? v : '';
    };
    this.wa = waLink(text('pxCommon.wa.meet'));
    this.mail = mailLink(text('pxCommon.mail.subject'), text('pxCommon.mail.body'));
  }
}
