import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Portada · Por qué FontTech: cuatro razones (PLAN §2.3 punto 7).
 * Textos en pxHome.why (w1…w4, cada una con su título w1t…w4t).
 */
@Component({
  selector: 'app-px-why',
  templateUrl: './px-why.component.html',
  styleUrls: ['./px-why.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PxWhyComponent {
  readonly items = ['w1', 'w2', 'w3', 'w4'] as const;
}
