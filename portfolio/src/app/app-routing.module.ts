import { NgModule, inject } from '@angular/core';
import { CanMatchFn, Routes, RouterModule, UrlSegment } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { ContactComponent } from './contact/contact.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { ProjectsPageComponent } from './projects-page/projects-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { BlogDataService } from './blog/blog-data.service';
import { SERVICES_DATA } from './services/services.data';
import { projectBySlug } from './projects/projects.data';
import { AppLang } from './i18n/translations';

/**
 * Español en la raíz; inglés bajo /en con slugs traducidos (ver i18n/i18n-routes.ts).
 * Los componentes son los mismos: el idioma lo pone LanguageService a partir de la URL.
 * Al agregar una página, súmala también a routes.txt para que se prerenderice.
 */
/**
 * Un slug que no existe no calza con la ruta de detalle y cae en '**': la 404 se queda en
 * su URL, sin redirigir al listado. El idioma sale de la ruta (raíz = es, hijos de 'en' = en),
 * porque LanguageService todavía no lo actualiza cuando se evalúan estas condiciones.
 */
const slugOf = (segments: UrlSegment[]): string => segments[1]?.path || '';
const postExists = (lang: AppLang): CanMatchFn => (_route, segments) =>
  !!inject(BlogDataService).getPostBySlug(slugOf(segments), lang);
const serviceExists = (lang: AppLang): CanMatchFn => (_route, segments) =>
  SERVICES_DATA.some(s => (lang === 'en' ? s.en.slug : s.slug) === slugOf(segments));
// solo los proyectos propios tienen página de caso
const caseExists: CanMatchFn = (_route, segments) => projectBySlug(slugOf(segments))?.role === 'built';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'proyectos', component: ProjectsPageComponent },
  { path: 'proyectos/:slug', component: ProjectDetailComponent, canMatch: [caseExists] },
  { path: 'servicios', component: ServicesPageComponent },
  { path: 'servicios/:slug', component: ServiceDetailComponent, canMatch: [serviceExists('es')] },
  { path: 'blog', component: BlogComponent },
  { path: 'blog/:slug', component: BlogPostComponent, canMatch: [postExists('es')] },
  { path: 'contacto', component: ContactComponent },
  { path: '404', component: NotFoundComponent },
  {
    path: 'en',
    children: [
      { path: '', component: HomeComponent, pathMatch: 'full' },
      { path: 'projects', component: ProjectsPageComponent },
      { path: 'projects/:slug', component: ProjectDetailComponent, canMatch: [caseExists] },
      { path: 'services', component: ServicesPageComponent },
      { path: 'services/:slug', component: ServiceDetailComponent, canMatch: [serviceExists('en')] },
      { path: 'blog', component: BlogComponent },
      { path: 'blog/:slug', component: BlogPostComponent, canMatch: [postExists('en')] },
      { path: 'contact', component: ContactComponent },
      { path: '404', component: NotFoundComponent },
      { path: '**', component: NotFoundComponent }
    ]
  },
  { path: '**', component: NotFoundComponent }
];

/**
 * Alto del header en el navegador, para que los #anclas no queden debajo. Mide <app-header>
 * (sticky en el rediseño) y, si mide 0 (header fijo dentro), su <header>. 72 px por defecto.
 * El router solo lo llama en el navegador; en el servidor devuelve el valor por defecto.
 */
function headerHeight(): number {
  if (typeof document === 'undefined') return 72;
  const host = document.querySelector('app-header');
  let h = host ? host.getBoundingClientRect().height : 0;
  if (!h && host) {
    const inner = host.querySelector('header');
    h = inner ? inner.getBoundingClientRect().height : 0;
  }
  return h > 0 ? Math.round(h) : 72;
}

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled',
    // la sección queda 12 px bajo el header (igual que scroll-padding-top en index.html)
    scrollOffset: () => [0, headerHeight() + 12],
    initialNavigation: 'enabledBlocking'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
