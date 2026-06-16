import { Component } from '@angular/core';

type LogoTone = 'dark' | 'light' | 'color';
interface Logo { src: string; alt: string; tone: LogoTone; url: string; }

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  stats = [
    { value: '+50', label: 'Proyectos entregados' },
    { value: '8+',  label: 'Años de experiencia' },
    { value: '60 min', label: 'Respuesta promedio' }
  ];

  // tone:
  //   'dark'  -> el logo es oscuro sobre transparente: invertir en tema oscuro
  //   'light' -> el logo es claro sobre transparente: invertir en tema claro
  //   'color' -> mantiene colores corporativos
  logos: Logo[] = [
    { src: 'assets/FONTTECH_LOGO.jpg',                                        alt: 'Fonttech',               tone: 'color', url: 'https://fonttech.cl' },
    { src: 'assets/images/clientes/Castrol_logo_2023.svg.png',                alt: 'Castrol',                tone: 'color', url: 'https://promocastrol.cl' },
    { src: 'assets/images/clientes/aerotest.webp',                            alt: 'Aerotest',               tone: 'color', url: 'https://aerotest.cl' },
    { src: 'assets/images/clientes/practicatest.svg',                         alt: 'Practicatest',           tone: 'color', url: 'https://practicatest.cl' },
    { src: 'assets/images/clientes/FONTTECH_LOGO__1_-removebg-preview.png',   alt: 'Nauticatest',            tone: 'dark',  url: 'https://nauticatest.cl' },
    { src: 'assets/images/clientes/worklite.png',                             alt: 'Worklite',               tone: 'dark',  url: 'https://worklite.cl' },
    { src: 'assets/images/clientes/cat-black-original_con_nombre_en_logo.png', alt: 'CAT',                   tone: 'dark',  url: 'https://catblackcl.cl' },
    { src: 'assets/images/clientes/697aaa6918ff5.webp',                       alt: 'Kursos',                 tone: 'color', url: 'https://kursos.cl' },
    { src: 'assets/images/clientes/images.png',                               alt: 'UShop',                  tone: 'color', url: 'https://cotizador.ushop.cl' },
    { src: 'assets/images/clientes/patagonia_fix.jpeg',                       alt: 'Patagonia Integral Fix', tone: 'light', url: 'https://patagoniaintegralfix.com' }
  ];

  /**
   * Nº de copias de la lista en la pista. Con N copias y un desplazamiento de
   * una copia, el bucle es continuo siempre que el viewport ≤ (N-1)·anchoCopia.
   * 4 cubre holgadamente pantallas grandes (2K/4K/ultrawide).
   */
  repeats = 4;

  /** Lista repetida para el carrusel infinito sin saltos. */
  get marqueeLogos(): Logo[] {
    return Array.from({ length: this.repeats }, () => this.logos).flat();
  }
}
