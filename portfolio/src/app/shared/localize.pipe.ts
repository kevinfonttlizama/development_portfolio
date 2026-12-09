import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '../language.service';
import { blogPostPath, localizePath } from '../i18n/i18n-routes';
import { BlogPost } from '../blog/blog-post.model';

/**
 * Enlace interno en el idioma de la página. Las rutas se escriben en español:
 *   [routerLink]="'/contacto' | loc"              → /contacto  ó  /en/contact
 *   [routerLink]="['/servicios', s.slug] | loc"   → /servicios/desarrollo-web  ó  /en/services/web-development
 * Impuro: el header y el footer no se recrean al cambiar de idioma y deben actualizarse.
 */
@Pipe({ name: 'loc', pure: false })
export class LocalizePipe implements PipeTransform {
  constructor(private language: LanguageService) {}

  transform(path: string | ReadonlyArray<string | number>): string {
    const url = typeof path === 'string' ? path : path.join('/').replace(/\/{2,}/g, '/');
    return localizePath(url, this.language.current);
  }
}

/** Ruta de un artículo según su idioma: /blog/<slug> ó /en/blog/<slug>. */
@Pipe({ name: 'postPath' })
export class PostPathPipe implements PipeTransform {
  transform(post: Pick<BlogPost, 'slug' | 'lang'>): string {
    return blogPostPath(post);
  }
}
