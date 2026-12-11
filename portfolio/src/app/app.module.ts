import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { StaticTranslateLoader } from './i18n/static-translate.loader';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { ProjectsPageComponent } from './projects-page/projects-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ContactComponent } from './contact/contact.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { RevealDirective } from './shared/reveal.directive';
import { LocalizePipe, PostPathPipe } from './shared/localize.pipe';
import { LangSuggestComponent } from './lang-suggest/lang-suggest.component';
import { ClaudeMascotComponent } from './mascot/claude-mascot.component';
import { NbspPipe } from './shared/nbsp.pipe';
import { PxIconComponent } from './shared/px/px-icon.component';
import { PxArtComponent } from './shared/px/px-art.component';
import { PxNumComponent } from './shared/px/px-num.component';
// Portada (Píxeles): secciones; WP2 es dueño de su contenido
import { PxClientsComponent } from './home/sections/px-clients.component';
import { PxWhoComponent } from './home/sections/px-who.component';
import { PxServicesComponent } from './home/sections/px-services.component';
import { PxProcessComponent } from './home/sections/px-process.component';
import { PxWorkComponent } from './home/sections/px-work.component';
import { PxWhyComponent } from './home/sections/px-why.component';
import { PxGuidesComponent } from './home/sections/px-guides.component';
import { PxCtaComponent } from './home/sections/px-cta.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    ServicesPageComponent,
    ServiceDetailComponent,
    ProjectsPageComponent,
    ProjectDetailComponent,
    ContactComponent,
    BlogComponent,
    BlogPostComponent,
    NotFoundComponent,
    RevealDirective,
    LocalizePipe,
    PostPathPipe,
    LangSuggestComponent,
    ClaudeMascotComponent,
    NbspPipe,
    PxIconComponent,
    PxArtComponent,
    PxNumComponent,
    PxClientsComponent,
    PxWhoComponent,
    PxServicesComponent,
    PxProcessComponent,
    PxWorkComponent,
    PxWhyComponent,
    PxGuidesComponent,
    PxCtaComponent,
  ],
  imports: [
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    TranslateModule.forRoot({
      loader: { provide: TranslateLoader, useClass: StaticTranslateLoader }
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
