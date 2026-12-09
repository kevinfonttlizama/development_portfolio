import { TranslateLoader } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { TRANSLATIONS } from './translations';

/**
 * Carga las traducciones desde el bundle (sin HTTP). Funciona igual en browser
 * y en SSR/prerender, y resuelve de forma síncrona (of), evitando peticiones
 * de red que romperían el render del servidor.
 */
export class StaticTranslateLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<any> {
    return of(TRANSLATIONS[lang as 'es' | 'en'] || TRANSLATIONS.es);
  }
}
