import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { SeoService } from '../seo.service';
import { AnalyticsService } from '../analytics.service';
import { LanguageService } from '../language.service';
import { SEO_COPY } from '../i18n/seo-copy';
import { localizePath } from '../i18n/i18n-routes';
import { contactTypeFromQuery } from '../services/services.data';

const TYPE_KEYS: Record<string, string> = {
  web: 'contact.typeWeb',
  app: 'contact.typeApp',
  ia: 'contact.typeIa',
  '3d': 'contact.type3d',
  consultoria: 'contact.typeConsult',
  seo: 'contact.typeSeo',
  otro: 'contact.typeOther'
};

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  types = Object.keys(TYPE_KEYS).map(value => ({ value, key: TYPE_KEYS[value] }));
  form = {
    nombre: '', email: '', telefono: '',
    tipo: 'web', mensaje: ''
  };
  enviado = false;

  constructor(
    private seo: SeoService,
    private route: ActivatedRoute,
    private translate: TranslateService,
    private analytics: AnalyticsService,
    private language: LanguageService
  ) {}

  ngOnInit(): void {
    const lang = this.language.current;
    this.seo.update({ ...SEO_COPY[lang].pages.contact, url: localizePath('/contacto', lang) });

    // ?tipo=3d (o ?type=3d en las páginas en inglés), desde los botones de cada servicio,
    // preselecciona el tipo de proyecto
    const query = this.route.snapshot.queryParamMap;
    const tipo = contactTypeFromQuery(query.get('tipo') || query.get('type'));
    if (Object.prototype.hasOwnProperty.call(TYPE_KEYS, tipo)) this.form.tipo = tipo;
  }

  private tipoTraducido(): string {
    return this.translate.instant(TYPE_KEYS[this.form.tipo] || 'contact.typeOther');
  }

  private mensajeCompleto(): string {
    const greeting = this.translate.instant('contact.waMessage');
    const typeLabel = this.translate.instant('contact.typeLabel');
    return `${greeting} ${this.form.nombre} (${this.form.email}).\n` +
           `${typeLabel}: ${this.tipoTraducido()}\n\n${this.form.mensaje}`;
  }

  enviarWhatsapp(): void {
    const msg = encodeURIComponent(this.mensajeCompleto());
    this.analytics.lead('contact_form', { project_type: this.form.tipo, lang: this.language.current });
    // 'noopener': la pestaña de WhatsApp no recibe acceso a esta página (window.opener)
    window.open(`https://wa.me/56979624710?text=${msg}`, '_blank', 'noopener');
    this.enviado = true;
  }

  enviarEmail(): void {
    const subject = encodeURIComponent(`${this.translate.instant('contact.mailSubject')}: ${this.tipoTraducido()}`);
    const body = encodeURIComponent(this.mensajeCompleto());
    this.analytics.lead('email_form', { project_type: this.form.tipo, lang: this.language.current });
    window.location.href = `mailto:contacto@fonttech.dev?subject=${subject}&body=${body}`;
    this.enviado = true;
  }
}
