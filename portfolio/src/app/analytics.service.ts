import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const GA_ID = 'G-S96P7V1S84';

/**
 * Etiqueta de conversión de Google Ads para "lead/contacto".
 * Pégala desde: Google Ads → Objetivos → Conversiones → (tu acción) →
 * "Configurar con etiqueta" → valor `send_to`. Formato: 'AW-17663418153/XXXXXXXX'.
 * Mientras esté vacío, se registran los eventos en GA4 (que igual puedes
 * importar como conversiones en Ads).
 */
const ADS_LEAD_CONVERSION = '';

/**
 * Capa de analítica sobre gtag (GA4 + Google Ads). SSR-safe.
 * - pageView(): vistas por ruta en la SPA.
 * - lead(): acción de contacto (WhatsApp / formulario / email / teléfono) →
 *   evento `generate_lead` en GA4 + conversión en Ads (si hay etiqueta).
 * Un listener global captura clics a WhatsApp/mailto/tel sin tocar cada botón.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private started = false;
  /** El PageView de Meta de la carga inicial lo envía el snippet de index.html. */
  private firstPixelView = true;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  private get gtag(): ((...args: any[]) => void) | undefined {
    return typeof window !== 'undefined' ? (window as any).gtag : undefined;
  }

  /** Meta Pixel (fbq). Solo existe si META_PIXEL_ID está configurado en index.html. */
  private get fbq(): ((...args: any[]) => void) | undefined {
    return typeof window !== 'undefined' ? (window as any).fbq : undefined;
  }

  /** Activa el listener global de clics. Llamar una vez en el browser. */
  init(): void {
    if (this.started || !isPlatformBrowser(this.platformId)) return;
    this.started = true;
    document.addEventListener('click', (e) => this.onClick(e), { capture: true });
  }

  pageView(path: string, title?: string): void {
    const g = this.gtag;
    if (g) {
      g('event', 'page_view', {
        page_path: path,
        page_location: window.location.origin + path,
        page_title: title || document.title,
        send_to: GA_ID
      });
    }
    // Meta Pixel: el snippet de index.html ya envió el PageView de la carga inicial,
    // así que aquí solo van las navegaciones siguientes dentro de la SPA. Sin esto,
    // cada visita contaba dos PageView en Meta (Meta no los deduplica).
    if (this.firstPixelView) { this.firstPixelView = false; return; }
    this.fbq?.('track', 'PageView');
  }

  event(name: string, params: Record<string, any> = {}): void {
    const g = this.gtag;
    if (g) g('event', name, params);
  }

  /** Registra un lead (acción de contacto) en GA4, Meta Pixel y, si hay etiqueta, en Ads. */
  lead(method: string, params: Record<string, any> = {}): void {
    const g = this.gtag;
    if (g) {
      g('event', 'generate_lead', { method, ...params });
      if (ADS_LEAD_CONVERSION) {
        g('event', 'conversion', { send_to: ADS_LEAD_CONVERSION, ...params });
      }
    }
    // Evento estándar de Meta → permite optimizar campañas a "Leads" y crear lookalikes.
    this.fbq?.('track', 'Lead', { content_name: method, content_category: params['project_type'] || params['page'] || '' });
  }

  private onClick(e: MouseEvent): void {
    const target = e.target as HTMLElement | null;
    const a = target?.closest?.('a') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    // "Saltar al contenido" (<ruta actual>#main) es un salto dentro de la página, no una intención de contacto
    // (en /contacto y /en/contact su href termina en la ruta de contacto)
    if (href.endsWith('#main')) return;
    const page = window.location.pathname;

    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(href) || href.toLowerCase().includes('whatsapp')) {
      this.lead('whatsapp', { link_url: href, page });
    } else if (href.startsWith('mailto:')) {
      this.lead('email', { page });
    } else if (href.startsWith('tel:')) {
      this.lead('phone', { page });
    } else if (/\/(contacto|contact)$/.test(href.split(/[?#]/)[0]) || /#(contacto|contact)$/.test(href)) {
      this.event('contact_intent', { page });
    }
  }
}
