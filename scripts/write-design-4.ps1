$ErrorActionPreference = 'Stop'
$root = "C:\Users\kevin\Desktop\development_portfolio\portfolio"
$app = "$root\src\app"

# ============ APP COMPONENT SHELL ============
@'
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  constructor(@Inject(PLATFORM_ID) private platformId: object, private router: Router) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  }
}
'@ | Set-Content -Encoding UTF8 "$app\app.component.ts"

@'
<app-header></app-header>
<router-outlet></router-outlet>
<app-footer></app-footer>
'@ | Set-Content -Encoding UTF8 "$app\app.component.html"

@'
:host { display: block; min-height: 100vh; }
'@ | Set-Content -Encoding UTF8 "$app\app.component.scss"

# ============ APP MODULE ============
@'
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';
import { ServicesComponent } from './services/services.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { ContactComponent } from './contact/contact.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { NotFoundComponent } from './not-found/not-found.component';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/', '.json');
}

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    ServicesComponent,
    ServicesPageComponent,
    ServiceDetailComponent,
    ContactComponent,
    BlogComponent,
    BlogPostComponent,
    NotFoundComponent,
  ],
  imports: [
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    TranslateModule.forRoot({
      loader: { provide: TranslateLoader, useFactory: HttpLoaderFactory, deps: [HttpClient] }
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
'@ | Set-Content -Encoding UTF8 "$app\app.module.ts"

# ============ ROUTING ============
@'
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { ContactComponent } from './contact/contact.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { NotFoundComponent } from './not-found/not-found.component';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'servicios', component: ServicesPageComponent },
  { path: 'servicios/:slug', component: ServiceDetailComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'blog/:slug', component: BlogPostComponent },
  { path: 'contacto', component: ContactComponent },
  { path: '404', component: NotFoundComponent },
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled',
    initialNavigation: 'enabledBlocking'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
'@ | Set-Content -Encoding UTF8 "$app\app-routing.module.ts"

# ============ ROUTES.TXT (para prerender) ============
@'
/
/servicios
/servicios/desarrollo-web
/servicios/desarrollo-movil
/servicios/agentes-ia
/servicios/desarrollo-apis
/servicios/pentesting
/servicios/seo-posicionamiento
/servicios/ia-aplicada
/servicios/web-scraping
/servicios/devops-servidores
/servicios/software-escritorio
/contacto
/blog
/blog/como-desarrollar-negocio-online-chile-2026
/blog/beneficios-agente-ia-en-tu-sistema-2026
/blog/como-evitar-estafas-con-desarrolladores
/blog/como-crear-tienda-online-profesional
/blog/como-crear-aplicacion-movil-profesional
/blog/como-hacer-real-una-idea-de-negocio
/blog/freelance-vs-agencia-desarrollo-software-chile-2026
/blog/pagina-web-vs-aplicacion-web-diferencias
/blog/cuanto-cuesta-app-movil-chile-2026
/blog/cuanto-cuesta-pagina-web-profesional-chile-2026
/blog/freelance-vs-agencia-desarrollador-web-chile
/blog/de-excel-a-web-app-cuando-dar-el-salto-chile
/404
'@ | Set-Content -Encoding UTF8 "$root\routes.txt"

# ============ INDEX.HTML ============
@'
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Fonttech — Desarrollo web, apps y software a medida en Chile</title>
  <meta name="description" content="Diseñamos y desarrollamos páginas web, apps móviles y agentes de IA para empresas chilenas. Software a medida, SEO y soporte continuo.">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#0a0a0b">
  <link rel="canonical" href="https://fonttech.cl/">

  <meta property="og:type" content="website">
  <meta property="og:url" content="https://fonttech.cl/">
  <meta property="og:site_name" content="Fonttech">
  <meta property="og:title" content="Fonttech — Desarrollo web, apps y software a medida en Chile">
  <meta property="og:description" content="Software a medida para empresas chilenas. Webs, apps móviles, IA, SEO.">
  <meta property="og:image" content="https://fonttech.cl/assets/og-image.jpg">
  <meta property="og:locale" content="es_CL">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@fonttech_cl">
  <meta name="twitter:title" content="Fonttech — Desarrollo web, apps y software a medida en Chile">
  <meta name="twitter:description" content="Software a medida para empresas chilenas. Webs, apps móviles, IA, SEO.">
  <meta name="twitter:image" content="https://fonttech.cl/assets/og-image.jpg">

  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

  <script async src="https://www.googletagmanager.com/gtag/js?id=G-S96P7V1S84"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    const analyticsIds = ['G-S96P7V1S84', 'AW-17663418153'];
    gtag('js', new Date());
    analyticsIds.forEach(id => gtag('config', id));
  </script>
</head>
<body>
  <app-root></app-root>
</body>
</html>
'@ | Set-Content -Encoding UTF8 "$root\src\index.html"

# ============ ROBOTS.TXT ============
@'
User-agent: *
Allow: /
Disallow: /404

Sitemap: https://fonttech.cl/sitemap.xml
'@ | Set-Content -Encoding UTF8 "$root\src\robots.txt"

Write-Host "OK: Shell, module, routing, routes.txt, index.html y robots.txt actualizados"
