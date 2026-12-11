import { PxFragment } from './px-fragment';

/**
 * pxHero (WP4): textos del concepto de hero activo, "Recorrido guiado" (ACTIVE_HERO en
 * hero/concept/active-hero.ts; PLAN §2.4). Archivo de WP4: solo WP4 lo edita.
 * Una sola raíz (pxHero), mismas claves en ES y EN. Fuente: el diccionario I18N.<lang>.hero
 * de fonttech-pixeles/web/index.html (la página final, aprobada).
 *
 * Los usa el host (hero.component):
 *   summary  texto para lectores de pantalla que describe la animación (va oculto bajo el marco)
 *   note     la nota bajo el marco ("Vistas de ejemplo": todo lo de la ventana es inventado)
 *   pause    etiqueta del botón de pausa mientras la animación corre
 *   play     etiqueta del mismo botón cuando está en pausa
 *   live     lo que se anuncia (aria-live) cuando el visitante elige la vista i del menú
 *
 * El titular, la bajada y la línea "Ingeniería senior, acelerada con IA." no van aquí: son el texto
 * de la portada, en pxHome.hero (px-home.i18n.ts), y el host los usa con o sin concepto.
 * Los textos de dentro de la ventana (menú, tablas, cifras de ejemplo) viajan con el módulo
 * (src/assets/hero/1-recorrido-v1/hero.js, TEXTOS), porque el host solo le pasa el idioma.
 */
export const PX_HERO = {
  es: {
    pxHero: {
      summary: 'Ejemplo animado de un sistema a medida para una empresa, con datos de ejemplo. Un cursor recorre ocho vistas: panel de indicadores, personal, contratación, desvinculaciones, turnos 24/7, planta 24/7, pagos y ventas. Los botones de cada vista la muestran.',
      note: 'Vistas de ejemplo',
      pause: 'Pausar la animación',
      play: 'Reanudar la animación',
      live: [
        'Panel: personal activo, personal en turno, producción de las últimas 24 horas y pedidos de hoy.',
        'Personal: la lista se filtra para mostrar a quienes están en turno.',
        'Contratación: una candidata pasa de Oferta a Contratada.',
        'Desvinculaciones: se completan los cinco pasos del proceso.',
        'Turnos: una persona se asigna al turno de noche y la cobertura 24/7 llega al 100 %.',
        'Planta 24/7: se resuelve la alerta de la línea 3 y la línea vuelve a operar.',
        'Pagos: se aprueba la nómina de diciembre y queda pagada.',
        'Ventas: llegan ventas nuevas y se actualiza el total del día.',
      ],
    },
  },
  en: {
    pxHero: {
      summary: 'Animated example of a custom company system, with sample data. A cursor tours eight views: dashboard, people, hiring, offboarding, 24/7 shifts, 24/7 plant, payments and sales. The buttons show each view.',
      note: 'Sample views',
      pause: 'Pause the animation',
      play: 'Play the animation',
      live: [
        'Dashboard: active staff, staff on shift, units produced in the last 24 hours and orders today.',
        'People: the list is filtered to show who is on shift.',
        'Hiring: a candidate moves from Offer to Hired.',
        'Offboarding: all five steps of the process are completed.',
        'Shifts: a person is assigned to the night shift and 24/7 coverage reaches 100%.',
        'Plant 24/7: the line 3 alert is resolved and the line runs again.',
        'Payments: the December payroll is approved and paid.',
        'Sales: new sales come in and the daily total updates.',
      ],
    },
  },
} satisfies PxFragment<'pxHero'>;
