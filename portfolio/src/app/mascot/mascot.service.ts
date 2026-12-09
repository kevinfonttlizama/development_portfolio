import { Inject, Injectable, NgZone, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { MASCOT_STYLES, MascotStyle } from './mascot-renderer';

const HIDDEN_KEY = 'fonttech-claude-hidden';

/**
 * Estado compartido del personaje: estilo actual (el que pasea por el sitio y
 * el de la sección "Programamos junto a Claude" van sincronizados) y si el
 * visitante lo ocultó durante esta sesión.
 */
@Injectable({ providedIn: 'root' })
export class MascotService {
  private styleSubject = new BehaviorSubject<MascotStyle>('pixel');
  readonly style$ = this.styleSubject.asObservable();

  private enabledSubject = new BehaviorSubject<boolean>(true);
  readonly enabled$ = this.enabledSubject.asObservable();

  constructor(private zone: NgZone, @Inject(PLATFORM_ID) private platformId: object) {
    if (isPlatformBrowser(this.platformId)) {
      try {
        if (sessionStorage.getItem(HIDDEN_KEY) === '1') this.enabledSubject.next(false);
      } catch { /* almacenamiento bloqueado: se muestra */ }
    }
  }

  get style(): MascotStyle { return this.styleSubject.value; }
  get enabled(): boolean { return this.enabledSubject.value; }

  setStyle(style: MascotStyle): void {
    if (style === this.style) return;
    // puede llamarse desde loops fuera de Angular: emitimos dentro de la zona
    this.zone.run(() => this.styleSubject.next(style));
  }

  nextStyle(): MascotStyle {
    const i = MASCOT_STYLES.indexOf(this.style);
    const next = MASCOT_STYLES[(i + 1) % MASCOT_STYLES.length];
    this.setStyle(next);
    return next;
  }

  hide(): void {
    try { sessionStorage.setItem(HIDDEN_KEY, '1'); } catch { /* ignore */ }
    this.zone.run(() => this.enabledSubject.next(false));
  }

  show(): void {
    try { sessionStorage.removeItem(HIDDEN_KEY); } catch { /* ignore */ }
    this.zone.run(() => this.enabledSubject.next(true));
  }
}
