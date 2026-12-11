import { PxFragment } from './px-fragment';

/**
 * pxHome (WP2): textos nuevos de la portada (PLAN §2.3 y apéndice A).
 * Archivo de WP2: solo WP2 lo edita. Una sola raíz (pxHome), mismas claves en ES y EN.
 * Uso: {{ 'pxHome.<clave>' | translate }}
 *
 * - hero: titular, bajada y línea de confianza del hero, los de la página final (web/index.html, hero
 *   "Recorrido guiado"). El host los usa con o sin concepto; pxHero (px-hero.i18n.ts) trae solo los
 *   textos del concepto (nota, pausa, resumen y avisos).
 * - work.items: las cuatro vistas del tablero de proyectos, en el mismo orden que BOARD en
 *   home/sections/px-work.component.ts (tomadas de WORK en fonttech-pixeles/web/index.html).
 * - Los títulos de los 12 servicios no están aquí: son serviceItems.<slug>.title (translations.ts).
 * - Los títulos de los 5 grupos de servicios están en pxCommon.groups.
 */
export const PX_HOME = {
  es: {
    pxHome: {
      hero: {
        title: 'Sistemas <em>a medida</em> para tu empresa.',
        lead: 'RR.HH., turnos, planta 24/7, pagos, ventas: todo\u00a0en un sistema.',
        trust: 'Ingeniería senior, acelerada con IA.',
      },
      facts: {
        f1: 'años construyendo software',
        f2: 'simuladores 3D publicados para Cat\u00a0Black',
        f3: 'primera respuesta en horario hábil',
        f3sr: 'menos de 1 hora:',
      },
      clients: {
        title: 'Proyectos propios y colaboraciones',
        built: 'Desarrollados por FontTech',
        collab: 'Colaboraciones',
      },
      who: {
        title: 'Para empresas y startups con procesos complejos.',
        p1t: 'Empresas cuya operación creció.',
        p1: 'Unimos ventas, bodega, despacho y facturación en un solo sistema.',
        p2t: 'Gerencias frente a una decisión de tecnología.',
        p2: 'Un diagnóstico con prioridades, riesgos y hoja de ruta, antes de invertir.',
        p3t: 'Startups que van a producción.',
        p3: 'Una base sólida desde el inicio, con la IA acelerando el desarrollo.',
        startTitle: 'Dos formas de empezar',
        s1t: 'Contrata el desarrollo.',
        s1: 'Tras una reunión corta, recibes una propuesta con alcance, etapas y fechas.',
        s2t: 'Pide un diagnóstico.',
        s2: 'Prioridades, riesgos y una hoja de ruta. No te obliga a desarrollar con nosotros.',
      },
      svc: {
        title: 'Software, integraciones, IA y 3D, hechos para tu operación.',
        line: {
          'desarrollo-web': 'Portales, plataformas y paneles de administración.',
          'desarrollo-movil': 'iOS y Android con un solo desarrollo.',
          'software-escritorio': 'Punto de venta, inventario y facturación.',
          'desarrollo-apis': 'Ventas, inventario y contabilidad, conectados.',
          'devops-servidores': 'Publicación automática, respaldos y monitoreo.',
          'web-scraping': 'Precios, competencia y mercado, al día.',
          'agentes-ia': 'Atienden clientes y automatizan tareas.',
          'ia-aplicada': 'Lectura de documentos, imágenes y predicciones.',
          'desarrollo-3d': 'Simuladores y espacios 3D en el navegador.',
          'consultoria-tecnologica': 'Prioridades, riesgos y una hoja de ruta.',
          'pentesting': 'Pruebas de seguridad con informe ejecutivo.',
          'seo-posicionamiento': 'Auditoría técnica, contenidos y medición.',
        },
        sims: 'Ver los 13 simuladores ↗',
        all: 'Ver todos los servicios',
      },
      proc: {
        title: 'Ingeniería senior, acelerada con IA.',
        lead: 'Programamos con un asistente de IA para avanzar más rápido, y una persona del equipo revisa cada entrega.',
        st1t: 'Conversamos',
        st1: 'Una reunión corta para entender tu operación.',
        st2t: 'Propuesta',
        st2: 'Alcance, etapas y fechas, por escrito.',
        st3t: 'Desarrollo',
        st3: 'La IA acelera y una persona revisa cada entrega.',
        st4t: 'Entrega',
        st4: 'Lo publicamos y te lo entregamos funcionando.',
        reqLabel: 'Requerimiento de ejemplo',
        another: 'Otro ejemplo',
        stagesAria: 'Cómo avanza un requerimiento en la etapa de desarrollo',
        stages: [
          { t: 'Requerimiento', d: 'lo planteas tú' },
          { t: 'Arquitectura', d: 'la define el equipo' },
          { t: 'Construcción', d: 'acelera la IA' },
          { t: 'Revisión', d: 'la aprueba una persona' },
          { t: 'Producción', d: 'llega a tus usuarios' },
        ],
        examples: [
          'Nuestros técnicos en terreno necesitan registrar órdenes con fotos y firma.',
          'Queremos que las facturas de proveedores lleguen solas al ERP, sin digitarlas a mano.',
          'Necesitamos que nuestros clientes sigan sus pedidos en línea, sin tener que llamarnos.',
        ],
      },
      work: {
        lead: 'Todo está publicado y puedes visitarlo.',
        items: [
          {
            name: 'Cat Black Academia',
            type: 'Simuladores 3D',
            desc: 'Mantención y diagnóstico de un VRF de 12 HP en la azotea de un edificio: uno de los 13 simuladores 3D publicados, con modos Estudiar, Practicar y Evaluar y seis casos ocultos.',
          },
          {
            name: 'Cat Black Academia',
            type: 'Herramientas en 3D',
            desc: 'Herramientas de refrigeración en 3D: se giran, se abren por dentro y cada pieza explica qué es y qué mide. Aquí, el manómetro analógico con sus tubos Bourdon a la vista.',
          },
          {
            name: 'Cat Black',
            type: 'Tienda online',
            desc: 'Tienda online de insumos de refrigeración y aire acondicionado, con catálogo por categorías y marcas, carrito y cuentas de usuario. La portada abre con una escena 3D animada.',
          },
          {
            name: 'CodeStore',
            type: 'Plataforma',
            desc: 'Plataforma donde empresas y desarrolladores publican su software y reciben consultas de clientes que ya están buscando.',
          },
        ],
        shot: 'captura del sitio publicado',
        case: 'Ver caso',
        collabT: 'Colaboraciones',
        c: {
          'promo-castrol': 'Sitio de campaña promocional',
          ushop: 'Catálogo y cotizador de merchandising',
          worklite: 'Software de prevención de riesgos',
          kursos: 'Plataforma e-learning',
          aerotest: 'Preparación para exámenes DGAC',
          nauticatest: 'Preparación para exámenes náuticos',
        },
        all: 'Ver todos los proyectos',
      },
      why: {
        title: 'Por qué FontTech.',
        w1t: 'Hecho para tu operación',
        w1: 'Partimos de cómo trabaja tu empresa, no de una plantilla.',
        w2t: 'Todo por escrito antes de empezar',
        w2: 'Alcance, etapas y fechas en la propuesta.',
        w3t: 'Respuesta rápida',
        w3: 'Primera respuesta en menos de 1\u00a0hora hábil, de lunes a viernes de 9:00\u00a0a\u00a019:00 (hora de\u00a0Chile).',
        w4t: 'Tus cuentas, a tu nombre',
        w4: 'Hosting, dominio y cuentas de las tiendas de apps quedan a tu nombre.',
      },
      cta: {
        title: '¿Tu operación ya no cabe en una planilla?',
        text: 'Cuéntanos cómo trabaja tu equipo hoy. Te respondemos en menos de 1\u00a0hora hábil.',
        wa: 'Agenda una reunión',
        mail: 'Escríbenos por correo',
      },
    },
  },
  en: {
    pxHome: {
      hero: {
        title: '<em>Custom systems</em> built for your\u00a0company.',
        lead: 'HR, shifts, 24/7 production, payments, sales: all\u00a0in one system.',
        trust: 'Senior engineering, accelerated by AI.',
      },
      facts: {
        f1: 'years building software',
        f2: '3D simulators published for Cat\u00a0Black',
        f3: 'first reply during business hours (Chile\u00a0time)',
        f3sr: 'under 1 hour:',
      },
      clients: {
        title: 'Our own projects and collaborations',
        built: 'Built by FontTech',
        collab: 'Collaborations',
      },
      who: {
        title: 'Built for companies and startups with complex operations.',
        p1t: 'Companies whose operations have grown.',
        p1: 'We bring sales, warehouse, dispatch and billing into one system.',
        p2t: 'Executives facing a technology decision.',
        p2: 'An assessment with priorities, risks and a roadmap, before you invest.',
        p3t: 'Startups heading to production.',
        p3: 'Solid foundations from day one, with AI speeding up the build.',
        startTitle: 'Two ways to start',
        s1t: 'Hire us to build it.',
        s1: 'After a short call, you get a proposal with scope, stages and dates.',
        s2t: 'Request an assessment.',
        s2: 'Priorities, risks and a roadmap. No obligation to build with us.',
      },
      svc: {
        title: 'Software, integrations, AI and 3D, built around your operation.',
        line: {
          'desarrollo-web': 'Portals, platforms and admin dashboards.',
          'desarrollo-movil': 'iOS and Android from a single build.',
          'software-escritorio': 'Point of sale, inventory and invoicing.',
          'desarrollo-apis': 'Sales, inventory and accounting, connected.',
          'devops-servidores': 'Automated releases, backups and monitoring.',
          'web-scraping': 'Prices, competitors and market data, up to date.',
          'agentes-ia': 'They serve customers and automate tasks.',
          'ia-aplicada': 'Document reading, image classification and predictions.',
          'desarrollo-3d': 'Simulators and 3D spaces in the browser.',
          'consultoria-tecnologica': 'Priorities, risks and a clear roadmap.',
          'pentesting': 'Security tests with an executive report.',
          'seo-posicionamiento': 'Technical audit, content and tracking.',
        },
        sims: 'See the 13 simulators ↗',
        all: 'See all services',
      },
      proc: {
        title: 'Senior engineering, accelerated by AI.',
        lead: 'We code with an AI assistant to move faster, and a person on our team reviews every delivery.',
        st1t: 'We talk',
        st1: 'A short call to understand your operation.',
        st2t: 'Proposal',
        st2: 'Scope, stages and dates, in writing.',
        st3t: 'Build',
        st3: 'AI speeds things up and a person reviews every delivery.',
        st4t: 'Launch',
        st4: 'We launch it and hand it over up and running.',
        reqLabel: 'Example requirement',
        another: 'Another example',
        stagesAria: 'How a requirement moves through the build stage',
        stages: [
          { t: 'Requirement', d: 'you bring it' },
          { t: 'Architecture', d: 'our team defines it' },
          { t: 'Build', d: 'AI accelerates' },
          { t: 'Review', d: 'a person signs off' },
          { t: 'Production', d: 'reaches your users' },
        ],
        examples: [
          'Our field technicians need to log work orders with photos and signatures.',
          'We want supplier invoices to land in our ERP with no manual data entry.',
          'We need customers to track their orders online without having to call us.',
        ],
      },
      work: {
        lead: 'Everything here is live and you can visit it.',
        items: [
          {
            name: 'Cat Black Academy',
            type: '3D simulators',
            desc: 'Maintenance and diagnosis of a 12 HP VRF system on an office rooftop: one of the 13 published 3D simulators, with Study, Practice and Assess modes and six hidden cases.',
          },
          {
            name: 'Cat Black Academy',
            type: '3D tools',
            desc: 'Refrigeration tools in 3D: rotate them, open them up, and each part explains what it is and what it measures. Here, the analog manifold gauge with its Bourdon tubes exposed.',
          },
          {
            name: 'Cat Black',
            type: 'Online store',
            desc: 'Online store for refrigeration and air-conditioning supplies, with a catalog by category and brand, cart and user accounts. The home page opens with an animated 3D scene.',
          },
          {
            name: 'CodeStore',
            type: 'Platform',
            desc: 'A platform where companies and developers list their software and get inquiries from customers who are already searching.',
          },
        ],
        shot: 'screenshot of the live site',
        case: 'See the case',
        collabT: 'Collaborations',
        c: {
          'promo-castrol': 'Promotional campaign website',
          ushop: 'Merchandising catalog and quote tool',
          worklite: 'Health and safety (HSE) software',
          kursos: 'E-learning platform',
          aerotest: "Exam prep for Chile's civil aviation authority (DGAC)",
          nauticatest: 'Boating license exam prep',
        },
        all: 'See all projects',
      },
      why: {
        title: 'Why FontTech.',
        w1t: 'Built around your operation',
        w1: 'We start from how your company works, not from a template.',
        w2t: 'Everything in writing before we start',
        w2: 'Scope, stages and dates in the proposal.',
        w3t: 'Fast answers',
        w3: 'First reply within 1\u00a0business hour, Monday to Friday, 9\u00a0a.m. to 7\u00a0p.m. Chile\u00a0time.',
        w4t: 'Your accounts, in your name',
        w4: 'Hosting, domain and app store accounts stay in your name.',
      },
      cta: {
        title: 'Has your operation outgrown spreadsheets?',
        text: 'Tell us how your team works today. We reply within 1\u00a0business hour (Chile\u00a0time).',
        wa: 'Message us on WhatsApp',
        mail: 'Email us',
      },
    },
  },
} satisfies PxFragment<'pxHome'>;
