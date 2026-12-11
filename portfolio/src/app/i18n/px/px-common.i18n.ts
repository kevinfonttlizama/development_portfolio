import { PxFragment } from './px-fragment';

/**
 * pxCommon (WP0): textos compartidos por el shell, la portada y las páginas.
 * Fuente: PLAN apéndice A y fonttech-pixeles/web/index.html (diccionarios ES L797-899, EN L911-1013).
 *
 * Uso: {{ 'pxCommon.cta.meet' | translate }} · waLink('pxCommon.wa.meet' | translate) (shared/contact.ts)
 */
export const PX_COMMON = {
  es: {
    pxCommon: {
      cta: {
        meet: 'Agenda una reunión',
        work: 'Ver proyectos',
        diag: 'Pide un diagnóstico',
      },
      wa: {
        meet: 'Hola FontTech, quiero agendar una reunión para conversar sobre los procesos de mi empresa.',
        diag: 'Hola FontTech, quiero pedir un diagnóstico de los procesos y sistemas de mi empresa.',
      },
      mail: {
        subject: 'Reunión',
        body: 'Hola FontTech, quiero agendar una reunión para conversar sobre los procesos de mi empresa. Les cuento un poco:',
      },
      newTab: '(se abre WhatsApp en otra pestaña)',
      newTabSite: '(se abre en otra pestaña)',
      skip: 'Saltar al contenido',
      hero: {
        pause: 'Pausar animación',
        play: 'Reanudar animación',
        modulesLabel: 'Módulos',
        sampleNote: 'Vistas de ejemplo',
      },
      hours: 'Lunes a viernes, 9:00 a 19:00 (hora de Chile)',
      groups: {
        portal: 'Sistemas para operar',
        erp: 'Sistemas conectados',
        agent: 'IA dentro de tus procesos',
        sim: '3D y simuladores',
        shield: 'Decisiones y seguridad',
      },
    },
  },
  en: {
    pxCommon: {
      cta: {
        meet: 'Book a call',
        work: 'See our work',
        diag: 'Request an assessment',
      },
      wa: {
        meet: "Hi FontTech, I'd like to book a call to talk about our operations.",
        // En inglés los CTA van a /en/contact; se repite el de "meet" para mantener la paridad de claves.
        diag: "Hi FontTech, I'd like to book a call to talk about our operations.",
      },
      mail: {
        subject: 'Call request',
        body: "Hi FontTech, I'd like to book a call to talk about our operations. A bit about us:",
      },
      newTab: '(opens WhatsApp in a new tab)',
      newTabSite: '(opens in a new tab)',
      skip: 'Skip to content',
      hero: {
        pause: 'Pause animation',
        play: 'Play animation',
        modulesLabel: 'Modules',
        sampleNote: 'Sample views',
      },
      hours: 'Monday to Friday, 9 a.m. to 7 p.m. Chile time',
      groups: {
        portal: 'Systems to run your operation',
        erp: 'Connected systems',
        agent: 'AI inside your processes',
        sim: '3D and simulators',
        shield: 'Decisions and security',
      },
    },
  },
} as const satisfies PxFragment<'pxCommon'>;
