import { Component, Input, ViewEncapsulation } from '@angular/core';
import { SERVICES_DATA, ServiceItem } from './services.data';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ServicesComponent {
  @Input() limit?: number;
  get services(): ServiceItem[] {
    return this.limit ? SERVICES_DATA.slice(0, this.limit) : SERVICES_DATA;
  }
}
