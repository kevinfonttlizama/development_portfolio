import { Component, OnInit } from '@angular/core';
import { SeoService } from '../seo.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  form = {
    nombre: '', email: '', telefono: '',
    tipo: 'web', presupuesto: '5-10M', mensaje: ''
  };
  enviado = false;

  ngOnInit(): void {
    this.seo.update({
      title: 'Contacto — Cotiza tu proyecto de software',
      description: 'Cuéntanos sobre tu proyecto de desarrollo web, app móvil o IA. Respondemos en menos de 24 horas con una propuesta clara.',
      url: '/contacto',
      keywords: 'contacto fonttech, cotizar pagina web chile, cotizar app movil chile'
    });
  }

  constructor(private seo: SeoService) {}

  enviarWhatsapp(): void {
    const msg = encodeURIComponent(
      `Hola Fonttech, soy ${this.form.nombre} (${this.form.email}).\n` +
      `Proyecto: ${this.form.tipo}\n` +
      `Presupuesto: ${this.form.presupuesto}\n\n${this.form.mensaje}`
    );
    window.open(`https://wa.me/56979624710?text=${msg}`, '_blank');
    this.enviado = true;
  }
}
