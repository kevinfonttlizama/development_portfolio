/**
 * Datos de contacto y enlaces de WhatsApp y correo para los CTA del rediseño.
 *
 * El correo sigue siendo contacto@fonttech.cl (decisión del dueño) aunque el diseño muestre
 * el de fonttech.dev. Los textos de los mensajes están en pxCommon.wa y pxCommon.mail.
 *
 *   [href]="waLink('pxCommon.wa.meet' | translate)"     → https://wa.me/56979624710?text=…
 *   [href]="mailLink(subject, body)"                     → mailto:contacto@fonttech.cl?subject=…&body=…
 *
 * Los enlaces siguen siendo <a href> reales: AnalyticsService los clasifica por su href
 * (wa.me = generate_lead, mailto: = contacto).
 */
export const WA_NUMBER = '56979624710';
export const WA_DISPLAY = '+56 9 7962 4710';
export const EMAIL = 'contacto@fonttech.cl';

export function waLink(text?: string | null): string {
  const base = `https://wa.me/${WA_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailLink(subject?: string | null, body?: string | null): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${EMAIL}${params.length ? '?' + params.join('&') : ''}`;
}
