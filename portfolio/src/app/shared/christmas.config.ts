/**
 * Navidad en el logo del header (PLAN §2.6 y §2.7).
 *
 * hat: true → AppComponent (watchChristmasHat) pone data-variante="gorro" en los logos del header
 * y del footer mientras <html> tiene la clase nv-activa (capa de Navidad encendida) y "normal" el
 * resto del tiempo. false → siempre "normal".
 * Los campos from/to no los usa el shell: las fechas salen de window.FONTTECH_NAVIDAD en index.html.
 *
 * La capa de nieve, guirnalda y favicon se configura aparte, en src/index.html
 * (window.FONTTECH_NAVIDAD) y en /assets/navidad/2026-1/. Para apagarla entera: borrar de
 * index.html ese script, el enlace a navidad.css y el script que carga navidad.js (al final del
 * body), y poner hat en false.
 */
export const CHRISTMAS = { hat: true, from: '12-01', to: '01-06' } as const;
