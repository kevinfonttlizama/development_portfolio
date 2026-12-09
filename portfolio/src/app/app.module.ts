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
import { ParticleFieldComponent } from './particle-field/particle-field.component';
import { HeroIdeaComponent } from './hero-visuals/hero-idea.component';
import { ServicesComponent } from './services/services.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { ProjectsPageComponent } from './projects-page/projects-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ContactComponent } from './contact/contact.component';
import { BlogComponent } from './blog/blog.component';
import { BlogPostComponent } from './blog-post/blog-post.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ClaudeMascotComponent } from './mascot/claude-mascot.component';
import { ClaudeShowcaseComponent } from './mascot/claude-showcase.component';
import { RevealDirective } from './shared/reveal.directive';
import { TiltDirective } from './shared/tilt.directive';
import { LocalizePipe, PostPathPipe } from './shared/localize.pipe';
import { LangSuggestComponent } from './lang-suggest/lang-suggest.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    ParticleFieldComponent,
    HeroIdeaComponent,
    ServicesComponent,
    ServicesPageComponent,
    ServiceDetailComponent,
    ProjectsPageComponent,
    ProjectDetailComponent,
    ContactComponent,
    BlogComponent,
    BlogPostComponent,
    NotFoundComponent,
    ClaudeMascotComponent,
    ClaudeShowcaseComponent,
    RevealDirective,
    TiltDirective,
    LocalizePipe,
    PostPathPipe,
    LangSuggestComponent,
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
