import { Component, HostListener, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ThemeService, Theme } from '../theme.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  scrolled = false;
  menuOpen = false;
  theme: Theme = 'dark';

  navLinks = [
    { label: 'Servicios', route: '/servicios' },
    { label: 'Blog',      route: '/blog' },
    { label: 'Contacto',  route: '/contacto' }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => { this.menuOpen = false; this.setBodyScroll(false); });

    this.themeService.theme$.subscribe(t => this.theme = t);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.scrolled = window.scrollY > 8;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.setBodyScroll(this.menuOpen);
  }

  private setBodyScroll(lock: boolean): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.body.classList.toggle('no-scroll', lock);
  }
}
