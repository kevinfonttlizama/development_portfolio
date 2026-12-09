import { Component } from '@angular/core';
import { MascotService } from '../mascot/mascot.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  year = new Date().getFullYear();

  constructor(public mascot: MascotService) {}

  showClaude(): void {
    this.mascot.show();
  }

  hideClaude(): void {
    this.mascot.hide();
  }
}
