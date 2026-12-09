import { Component, ViewChild } from '@angular/core';
import { HeroIdeaComponent } from '../hero-visuals/hero-idea.component';

type LogoTone = 'dark' | 'light' | 'color' | 'mixed';
interface Logo { src: string; alt: string; tone: LogoTone; url: string; }

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  @ViewChild(HeroIdeaComponent) visual?: HeroIdeaComponent;

  // tone:
  //   'dark'  -> el logo es oscuro sobre transparente: invertir en tema oscuro
  //   'light' -> el logo es claro sobre transparente: invertir en tema claro
  //   'color' -> mantiene colores corporativos
  //   'mixed' -> texto oscuro + icono a color: invierte la luminosidad en tema
  //              oscuro conservando el matiz de la marca
  logos: Logo[] = [
    { src: 'assets/images/clientes/cat-black-original_con_nombre_en_logo.png', alt: 'Cat Black',              tone: 'dark',  url: 'https://catblackcl.cl' },
    { src: 'assets/images/clientes/codestore.png',                            alt: 'CodeStore',              tone: 'mixed', url: 'https://codestore.cl' },
    { src: 'assets/images/clientes/patagonia_fix.jpeg',                       alt: 'Patagonia Integral Fix', tone: 'light', url: 'https://patagoniaintegralfix.com' },
    { src: 'assets/images/clientes/Castrol_logo_2023.svg.png',                alt: 'Castrol',                tone: 'color', url: 'https://promocastrol.cl' },
    { src: 'assets/images/clientes/aerotest.webp',                            alt: 'AeroTest',               tone: 'color', url: 'https://aerotest.cl' },
    { src: 'assets/images/clientes/FONTTECH_LOGO__1_-removebg-preview.png',   alt: 'NáuticaTest',            tone: 'dark',  url: 'https://nauticatest.cl' },
    { src: 'assets/images/clientes/worklite.png',                             alt: 'Worklite',               tone: 'dark',  url: 'https://worklite.cl' },
    { src: 'assets/images/clientes/697aaa6918ff5.webp',                       alt: 'Kursos',                 tone: 'color', url: 'https://kursos.cl' },
    { src: 'assets/images/clientes/images.png',                               alt: 'Ushop',                  tone: 'color', url: 'https://cotizador.ushop.cl' }
  ];

  /**
   * Fase activa de la animación: 1 boceto ("Innovación de primera"),
   * 2 la tienda ("Ideas que venden"), 3 el asistente ("IA que acelera tus procesos").
   */
  activePhase = 0;

  /** Degradado de cada línea del titular (los mismos colores de cada fase). */
  lineGradients = [
    'linear-gradient(115deg, #38bdf8, #6366f1)',
    'linear-gradient(115deg, #fbbf24, #f97316)',
    'linear-gradient(115deg, #a78bfa, #38bdf8)'
  ];

  /**
   * Nº de copias de la lista en la pista. Con N copias y un desplazamiento de
   * una copia, el bucle es continuo siempre que el viewport ≤ (N-1)·anchoCopia.
   */
  repeats = 4;

  get marqueeLogos(): Logo[] {
    return Array.from({ length: this.repeats }, () => this.logos).flat();
  }

  onPhase(i: number): void {
    this.activePhase = i;
  }

  /** Clic en una línea del titular: la animación salta a esa fase. */
  show(i: number): void {
    this.visual?.goTo(i);
  }
}
