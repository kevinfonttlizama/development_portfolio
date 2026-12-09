/**
 * Traducciones del sitio (ES/EN) empaquetadas en el bundle.
 * Se cargan vía StaticTranslateLoader → sin HTTP, seguro para SSR/prerender.
 *
 * Claves con HTML (titulares con <em>) se renderizan con [innerHTML].
 * Las listas (features, faq, stats, steps) se iteran directamente con el pipe
 * `| translate`, que devuelve el arreglo y reacciona al cambio de idioma.
 *
 * Reglas de contenido: sin precios, sin listar tecnologías internas, sin
 * promesas que no podamos cumplir. Todo lo que se afirma se puede verificar
 * en los sitios publicados.
 */

export const TRANSLATIONS: Record<'es' | 'en', any> = {
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      services: 'Servicios',
      threeD: '3D',
      consulting: 'Consultoría',
      blog: 'Blog',
      contact: 'Contacto',
      cta: 'Hablemos',
      themeLight: 'Tema claro',
      themeDark: 'Tema oscuro',
      menu: 'Menú',
      langLabel: 'Cambiar idioma',
      mainLabel: 'Principal',
      mobileLabel: 'Menú móvil'
    },

    langSuggest: {
      label: 'Idioma',
      text: 'Esta página también está en español.',
      action: 'Ver en español',
      dismiss: 'Cerrar'
    },

    common: {
      whatsapp: 'WhatsApp',
      visitSite: 'Visitar sitio',
      viewCase: 'Ver caso',
      isNew: 'Nuevo',
      built: 'Desarrollado por FontTech',
      collab: 'Colaboración',
      quote: 'Cotizar proyecto',
      newTab: '(se abre en otra pestaña)'
    },

    hero: {
      eyebrow: 'Desarrollo de software, IA y 3D en Chile',
      lines: ['Innovación de primera.', 'Ideas que venden.', 'IA que acelera tus procesos.'],
      lead: 'Aplicamos inteligencia artificial a los procesos de tu empresa de forma profesional y construimos el software y las experiencias 3D que tus clientes van a usar. Mira lo que ya hicimos.',
      ctaWork: 'Ver proyectos',
      ctaWhatsapp: 'Escríbenos por WhatsApp',
      trust: 'Respondemos en menos de 1 hora hábil',
      stats: [
        { value: '8+', label: 'años construyendo software' },
        { value: '13', label: 'simuladores 3D publicados' },
        { value: '< 1 h', label: 'primera respuesta en horario hábil' }
      ],
      logosCaption: 'Marcas y proyectos con los que hemos trabajado'
    },

    heroIdea: {
      url: 'tu-negocio.cl',
      buy: 'Comprar',
      assistant: 'Asistente IA',
      question: '¿Hacen despacho a regiones?',
      answer: 'Sí, despachamos a todo Chile. ¿Te ayudo a terminar tu compra?'
    },

    featured: {
      renderAlt: 'Simulador 3D de Cat Black: banco didáctico de aire acondicionado automotriz con manómetros, compresor y condensador',
      eyebrow: 'Proyecto destacado',
      title: 'Cat Black: tienda, academia y <em>13 simuladores 3D</em>',
      lead: 'Una tienda de insumos de refrigeración que además enseña el oficio. Los técnicos practican en talleres 3D a tamaño real, con fallas ocultas, antes de tocar un equipo de verdad.',
      renderCaption: 'Simulador OT-01 · banco de A/C automotriz',
      stats: [
        { value: '13', label: 'simuladores 3D publicados' },
        { value: '3', label: 'modos: estudiar, practicar y evaluar' },
        { value: '0', label: 'instalaciones: funciona en el navegador' }
      ],
      ctaCase: 'Ver el caso completo',
      ctaTry: 'Probar los simuladores'
    },

    work: {
      eyebrow: 'Trabajo real',
      title: 'Proyectos en línea, <em>no maquetas</em>.',
      lead: 'Todo lo que ves aquí está publicado y puedes visitarlo. Distinguimos lo que desarrollamos nosotros de los proyectos en los que colaboramos.',
      collabTitle: 'También hemos colaborado con',
      viewAll: 'Ver todos los proyectos'
    },

    pillars: {
      eyebrow: 'Qué hacemos',
      title: 'Cuatro frentes, <em>un mismo equipo</em>.',
      lead: 'Desarrollo, inteligencia artificial, 3D y consultoría. Puedes contratar uno o combinarlos: el equipo que te asesora es el mismo que construye.',
      proofLabel: 'En la práctica:',
      explore: 'Ver servicio',
      roadmap: ['Diagnóstico', 'Hoja de ruta', 'Ejecución'],
      items: {
        dev: {
          title: 'Desarrollo de software',
          desc: 'Sitios, tiendas online, plataformas y apps hechas a medida: rápidas, seguras y fáciles de administrar.',
          proof: 'Cat Black, CodeStore y Patagonia Integral Fix'
        },
        ai: {
          title: 'Inteligencia artificial',
          desc: 'Agentes y automatizaciones que responden, ordenan y resumen dentro de tus sistemas, con reglas claras.',
          proof: 'La usamos a diario en nuestro propio trabajo'
        },
        '3d': {
          title: 'Modelado y desarrollo 3D',
          desc: 'Simuladores, visualizadores y espacios 3D que se abren desde un link, sin instalar nada.',
          proof: '13 simuladores publicados para Cat Black'
        },
        consult: {
          title: 'Consultoría',
          desc: 'Diagnóstico, hoja de ruta, seguridad y SEO para que inviertas en tecnología con información, no a ciegas.',
          proof: 'No te obliga a desarrollar con nosotros'
        }
      }
    },

    sims: {
      next: 'Siguiente',
      prev: 'Anterior',
      altPrefix: 'Simulador 3D',
      eyebrow: 'Modelado y desarrollo 3D',
      title: 'Del taller <em>al navegador</em>.',
      lead: 'Autos, splits, compresores y edificios con sistemas VRF, modelados a tamaño real. Estos son algunos de los simuladores que hicimos para Cat Black Academia.',
      cta: 'Quiero un proyecto 3D',
      tryCta: 'Probarlos en catblackcl.cl',
      dragHint: 'Desliza para ver más',
      names: {
        ot01: 'Conectar, leer y decidir',
        ot02: 'Recuperar y hacer vacío',
        ot03: 'Carga por peso',
        ot04: 'Carga de A/C en un auto con R-134a',
        ot05: 'Carga de A/C en un auto moderno con R-1234yf',
        ot10: 'Instalación de un split precargado',
        ot11: 'Instalación de un split sin carga',
        ot12: 'Mantención y limpieza de split muro',
        ot14: 'Instalación de un split con R-32',
        ot20: 'Cambio de compresor de refrigerador',
        ot40: 'Mantención y diagnóstico de un VRF',
        ot41: 'Instalación y puesta en marcha de un VRF'
      }
    },

    how: {
      eyebrow: 'Cómo trabajamos',
      title: 'Un proceso <em>simple</em>.',
      lead: 'De la cotización a la entrega, sin vueltas.',
      stepsTitle: 'El proceso',
      steps: [
        { title: 'Conversamos', desc: 'Una reunión corta para revisar tu proyecto y cotizarlo.' },
        { title: 'Propuesta', desc: 'Alcance, etapas y fechas por escrito, hechos a la medida de tu proyecto.' },
        { title: 'Desarrollo', desc: 'Construimos lo acordado en la propuesta.' },
        { title: 'Entrega', desc: 'Publicamos el proyecto y te lo entregamos funcionando.' }
      ]
    },

    claude: {
      eyebrow: 'Hecho con IA',
      title: 'Programamos <em>junto a Claude</em>.',
      body: 'Nos ayuda a avanzar más rápido. Cada entrega la revisa una persona del equipo.',
      disclaimer: 'Claude y su personaje pertenecen a Anthropic. Esta animación es un homenaje y no implica patrocinio ni alianza comercial.',
      aria: 'Claude, personaje animado. Haz clic para cambiar su estilo.'
    },

    home: {
      faqSection: {
        eyebrow: 'Preguntas frecuentes',
        heading: 'Lo que suelen <em>preguntarnos</em>.'
      },
      faqs: [
        { q: '¿Cuánto tarda un proyecto?', a: 'Depende del alcance. Los plazos te los damos por escrito junto con la cotización.' },
        { q: '¿Usan inteligencia artificial para programar?', a: 'Sí. Programamos con Claude, un asistente de IA, para avanzar más rápido. Cada entrega la revisa una persona del equipo.' },
        { q: '¿Qué tipo de proyectos 3D hacen?', a: 'Simuladores de entrenamiento, visualizadores de productos y espacios interactivos que funcionan en el navegador, sin instalar nada. Nuestro caso principal son los 13 simuladores de refrigeración y aire acondicionado de Cat Black.' },
        { q: '¿La consultoría me obliga a desarrollar con ustedes?', a: 'No. La consultoría es un servicio aparte: te entregamos un diagnóstico y un plan que puedes ejecutar con quien quieras.' },
        { q: '¿Qué pasa después del lanzamiento?', a: 'Si quieres, seguimos con un plan mensual de soporte y mejoras, que se cotiza aparte.' },
        { q: '¿Trabajan con clientes fuera de Chile?', a: 'Sí. Trabajamos de forma remota, así que podemos tomar proyectos de otros países.' }
      ],
      blog: {
        eyebrow: 'Blog',
        heading: 'Guías escritas por <em>quienes construyen</em>.',
        viewAll: 'Ver todos los artículos'
      },
      cta: {
        heading: '¿Tienes un proyecto en mente?',
        lead: 'Cuéntanos qué necesitas. Respondemos en menos de 1 hora en horario hábil.',
        quoteBtn: 'Cotizar proyecto',
        whatsappBtn: 'Escribir por WhatsApp'
      }
    },

    projectsPage: {
      eyebrow: 'Proyectos',
      title: 'Lo que <em>ya construimos</em>.',
      lead: 'Proyectos reales y en línea. Separamos lo que desarrollamos nosotros de los proyectos en los que colaboramos, para que sepas exactamente qué hicimos.',
      filterLabel: 'Filtrar por tipo',
      filterAll: 'Todos',
      builtTitle: 'Desarrollados por FontTech',
      builtLead: 'Diseño, desarrollo y puesta en marcha a cargo de nuestro equipo.',
      collabTitle: 'Colaboraciones',
      collabLead: 'Proyectos en los que hemos participado junto a otros equipos. Te llevamos directo al sitio.',
      empty: 'Todavía no hay proyectos en esta categoría.'
    },

    categories: {
      ecommerce: 'E-commerce',
      '3d': '3D',
      education: 'Educación',
      platform: 'Plataformas',
      corporate: 'Sitios corporativos',
      marketing: 'Campañas'
    },

    projectDetail: {
      onMobile: 'en el celular',
      back: '← Todos los proyectos',
      visit: 'Visitar el sitio',
      want: 'Quiero algo así',
      challenge: 'El desafío',
      solution: 'Lo que hicimos',
      highlights: 'Lo más destacado',
      gallery: 'Capturas del sitio',
      screenshotNote: 'Capturas tomadas del sitio publicado.',
      simsTitle: 'Los simuladores 3D',
      simsLead: 'Cada simulador es una orden de trabajo con equipos a tamaño real. Se estudia con guía, se practica con fallas ocultas y se evalúa sin ayudas.',
      simsMore: 'Y hay más en camino.',
      simsCta: 'Probar los simuladores en catblackcl.cl',
      servicesTitle: 'Servicios de este proyecto',
      next: 'Siguiente proyecto',
      ctaTitle: '¿Quieres algo parecido para tu empresa?',
      ctaLead: 'Cuéntanos tu idea. Respondemos en menos de 1 hora hábil.'
    },

    projects: {
      items: {
        catblack: {
          tagline: 'Tienda online de refrigeración con academia y simuladores 3D',
          summary: 'Tienda de insumos de refrigeración y aire acondicionado con una academia de cursos y un taller 3D donde los técnicos practican procedimientos reales antes de hacerlos en terreno.',
          challenge: 'Cat Black necesitaba vender en línea y, al mismo tiempo, enseñar el oficio. Un curso en video no basta para aprender a cargar gas o hacer vacío: hay que practicar, y equivocarse con equipos reales es caro y peligroso.',
          solution: 'Construimos la tienda (catálogo por categorías y marcas, carrito y cuentas con correo o Google) y una academia con cursos, evaluaciones y certificados. El corazón del proyecto son los simuladores 3D: órdenes de trabajo con equipos a tamaño real que se estudian, se practican y se evalúan en el navegador.',
          highlights: [
            '13 simuladores 3D publicados, que funcionan en el navegador sin instalar nada',
            'Tres modos por práctica: Estudiar, Practicar y Evaluar',
            'Fallas ocultas que cambian en cada intento',
            'Tienda con catálogo por categorías y marcas, carrito y cuentas de usuario',
            'Cursos con evaluación y certificado, planes y convenios para empresas'
          ],
          stats: [
            { value: '13', label: 'simuladores 3D publicados' },
            { value: '3', label: 'modos por práctica' },
            { value: '0', label: 'instalaciones: funciona en el navegador' }
          ],
          gallery: [
            'Tienda: categorías y productos destacados',
            'Academia: cursos con simulador 3D',
            'Catálogo de simuladores por área'
          ]
        },
        codestore: {
          tagline: 'Catálogo para publicar software y recibir consultas',
          summary: 'Plataforma donde empresas y desarrolladores publican su software, lo ordenan por categorías y rubros, y reciben consultas de clientes que ya están buscando.',
          challenge: 'Quien desarrolla software suele tener un buen producto y poca vitrina. Faltaba un lugar donde publicarlo, que apareciera en Google y que convirtiera visitas en consultas.',
          solution: 'Diseñamos y programamos el catálogo completo: fichas de software, categorías, rubros, perfiles de empresa, blog, búsqueda rápida y cuentas para publicar. Todo pensado desde el inicio para posicionar en buscadores.',
          highlights: [
            'Ficha propia para cada software publicado',
            'Búsqueda rápida y navegación por categorías y rubros',
            'Perfiles de empresa y blog',
            'Cuentas para publicar y administrar',
            'Estructura preparada para SEO'
          ],
          gallery: ['Portada: publica tu software y recibe consultas']
        },
        'patagonia-integral-fix': {
          tagline: 'Sitio corporativo para una empresa de soluciones eléctricas',
          summary: 'Sitio web de una empresa de soluciones eléctricas en la Patagonia: servicios, proyectos, galería de trabajos y contacto directo.',
          challenge: 'Una empresa técnica con buen trabajo en terreno y sin una presencia digital que lo mostrara. Sus clientes necesitan encontrarla rápido, entender qué hace y contactarla sin vueltas, incluso en una emergencia.',
          solution: 'Hicimos un sitio rápido y claro: servicios explicados en simple, proyectos y galería de trabajos reales, y botones de WhatsApp e Instagram siempre a mano. Diseñado primero para celular.',
          highlights: [
            'Servicios, proyectos y galería de trabajos reales',
            'Contacto directo por WhatsApp e Instagram',
            'Diseño pensado primero para celular',
            'Carga rápida y SEO base'
          ],
          gallery: ['Portada: soluciones eléctricas para la Patagonia']
        },
        'promo-castrol': {
          tagline: 'Sitio de campaña promocional',
          summary: 'Campaña «Escanea y gana» de Castrol: los clientes registran su tarjeta de cambio de aceite y participan en sorteos semanales.'
        },
        ushop: {
          tagline: 'Catálogo y cotizador de merchandising',
          summary: 'Cotizador en línea de productos promocionales y merchandising corporativo, con miles de productos por categoría.'
        },
        worklite: {
          tagline: 'Software de prevención de riesgos',
          summary: 'Plataforma para gestionar la prevención de riesgos laborales (HSE) en empresas chilenas.'
        },
        kursos: {
          tagline: 'Plataforma e-learning',
          summary: 'Plataforma para que instituciones y empresas creen, gestionen y certifiquen sus cursos en línea.'
        },
        aerotest: {
          tagline: 'Preparación para exámenes DGAC',
          summary: 'Tests y material de estudio en línea para los exámenes teóricos de la Dirección General de Aeronáutica Civil.'
        },
        nauticatest: {
          tagline: 'Preparación para exámenes náuticos',
          summary: 'Pruebas simuladas con preguntas oficiales de DIRECTEMAR para obtener la licencia deportiva náutica.'
        }
      }
    },

    servicesPage: {
      jumpLabel: 'Pilares',
      eyebrow: 'Servicios',
      heading: 'Todo lo que <em>podemos construir</em> contigo.',
      lead: 'Ordenamos nuestros servicios en cuatro frentes. Elige el que se parece a lo que necesitas o escríbenos.'
    },

    serviceDetail: {
      simsImageAlt: 'Simulador 3D de Cat Black: banco didáctico de aire acondicionado automotriz',
      back: '← Todos los servicios',
      quoteBtn: 'Cotizar este servicio',
      whatsappBtn: 'Hablar por WhatsApp',
      problemEyebrow: 'El problema',
      solutionEyebrow: 'Cómo lo resolvemos',
      includesEyebrow: 'Qué incluye',
      featuresHeading: 'Lo que puedes pedirnos',
      proofEyebrow: 'Trabajo real',
      proofHeading: 'Proyectos donde lo aplicamos',
      simsHeading: '13 simuladores 3D publicados para Cat Black',
      simsLead: 'Equipos a tamaño real, fallas ocultas y tres modos de práctica. Todo en el navegador.',
      faqEyebrow: 'Preguntas frecuentes',
      faqHeading: 'Lo que suelen preguntarnos',
      ctaHeading: '¿Conversamos sobre tu proyecto?',
      ctaLead: 'Cuéntanos tu caso. Respondemos en menos de 1 hora hábil.',
      ctaBtn: 'Cotizar proyecto',
      relatedHeading: 'Servicios relacionados'
    },

    contact: {
      eyebrow: 'Contacto',
      heading: 'Cuéntanos <em>tu proyecto</em>.',
      lead: 'Respondemos en menos de 1 hora en horario hábil. Después de una reunión corta para revisar tu proyecto, te enviamos una propuesta con alcance, etapas y fechas.',
      nameLabel: 'Nombre',
      emailLabel: 'Email',
      typeLabel: 'Tipo de proyecto',
      typeWeb: 'Sitio web, tienda o plataforma',
      typeApp: 'App móvil',
      typeIa: 'Inteligencia artificial',
      type3d: 'Proyecto 3D o simulador',
      typeConsult: 'Consultoría tecnológica',
      typeSeo: 'SEO y posicionamiento',
      typeOther: 'Otro',
      messageLabel: 'Cuéntanos sobre tu proyecto',
      messagePlaceholder: 'Qué quieres lograr, para cuándo lo necesitas y cualquier referencia que te guste.',
      submit: 'Enviar por WhatsApp',
      submitEmail: 'Enviar por correo',
      formHint: 'Completa tu nombre, email y mensaje para enviar.',
      sent: 'Abrimos tu mensaje en WhatsApp o en tu correo. Si no se abrió nada, escríbenos a contacto@fonttech.dev o al +56 9 7962 4710 por WhatsApp.',
      channels: 'Canales directos',
      location: 'Ubicación',
      locationVal: 'Chile · Trabajamos de forma remota',
      hours: 'Horario',
      hoursVal: 'Lunes a viernes · 9:00 a 19:00 (hora de Chile)',
      waMessage: 'Hola FontTech, soy',
      mailSubject: 'Cotización',
      whatNext: 'Qué pasa después',
      nextSteps: [
        'Te respondemos en menos de 1 hora hábil.',
        'Coordinamos una reunión corta para revisar tu proyecto y cotizarlo.',
        'Te enviamos una propuesta con alcance, etapas y fechas.'
      ]
    },

    footer: {
      tagline: 'Estudio chileno de software, inteligencia artificial y 3D. Construimos, asesoramos y acompañamos.',
      servicesHeading: 'Servicios',
      fWeb: 'Desarrollo web',
      fApps: 'Apps móviles',
      fIa: 'Agentes de IA',
      f3d: 'Desarrollo 3D',
      fConsult: 'Consultoría tecnológica',
      fSeo: 'SEO',
      fAll: 'Todos los servicios',
      projectsHeading: 'Proyectos',
      pAll: 'Todos los proyectos',
      resourcesHeading: 'Recursos',
      r3d: 'Simuladores 3D para capacitar',
      rStore: 'Cómo crear una tienda online',
      rScams: 'Cómo evitar estafas con desarrolladores',
      contactHeading: 'Contacto',
      cWhatsapp: 'WhatsApp',
      cQuote: 'Cotizar proyecto',
      madeIn: 'Hecho en Chile.',
      claudeCredit: 'Programado junto a Claude',
      hideClaude: 'Ocultar a Claude',
      showClaude: 'Mostrar a Claude'
    },

    notFound: {
      eyebrow: 'Error 404',
      heading: 'Esta página <em>no existe</em>.',
      lead: 'Puede que el enlace esté mal escrito o que la página se haya movido. Claude la buscó por todos lados y tampoco la encontró.',
      homeBtn: 'Volver al inicio',
      projectsBtn: 'Ver proyectos'
    },

    blogPage: {
      eyebrow: 'Blog',
      title: 'Guías para decidir <em>mejor en digital</em>.',
      lead: 'Artículos escritos por nuestro equipo a partir de proyectos reales. Sin relleno.',
      featured: 'Destacado',
      all: 'Todos los artículos',
      read: 'Leer artículo',
      back: '← Volver al blog',
      ctaTitle: '¿Tu proyecto se parece a lo que leíste?',
      ctaLead: 'Conversemos. Respondemos en menos de 1 hora hábil.',
      ctaBtn: 'Cotizar proyecto',
      related: 'Lectura relacionada'
    },

    serviceItems: {
      'desarrollo-web': {
        title: 'Desarrollo web a medida',
        subtitle: 'Sitios, tiendas online y plataformas que cargan rápido y venden',
        description: 'Diseñamos y programamos sitios corporativos, tiendas online y plataformas a medida, pensadas para cargar rápido, aparecer en Google y ser fáciles de administrar.',
        problem: 'Una web lenta o hecha con una plantilla genérica no aparece en Google, no genera confianza y no representa lo que tu empresa hace bien.',
        solution: 'Construimos cada proyecto a partir de tu negocio: qué tiene que lograr la web, quién la va a usar y cómo la vas a administrar. Cuidamos la velocidad, el SEO técnico y el diseño desde el primer día.',
        features: [
          'Sitios corporativos y landing pages',
          'Tiendas online con pagos, despacho y stock',
          'Plataformas y paneles de administración a medida',
          'Cuentas de usuario e inicio de sesión seguro',
          'SEO técnico y velocidad desde el primer día'
        ],
        faq: [
          { q: '¿Cuánto tarda un proyecto web?', a: 'Depende del contenido y las funciones. Un sitio simple puede estar listo entre un día y un par de semanas; una tienda o una plataforma toma más. Te damos un plan con fechas antes de empezar.' },
          { q: '¿Voy a poder editar el contenido yo mismo?', a: 'Sí, si lo necesitas. Definimos contigo qué partes vas a editar y te dejamos un panel simple para hacerlo.' },
          { q: '¿Incluye hosting y dominio?', a: 'Te ayudamos a contratarlos y dejamos todo configurado. Las cuentas quedan a tu nombre.' }
        ]
      },
      'desarrollo-movil': {
        title: 'Aplicaciones móviles',
        subtitle: 'Apps para iOS y Android que tus clientes sí usan',
        description: 'Desarrollamos apps para iOS y Android con notificaciones, pagos y modo sin conexión, y nos encargamos de publicarlas en las tiendas.',
        problem: 'Una app lenta o confusa se desinstala en días. La diferencia entre una app que se usa y una que se olvida está en la experiencia de los primeros minutos.',
        solution: 'Diseñamos la app a partir de lo que tu cliente necesita hacer en ella, la probamos con usuarios reales y medimos su uso desde la primera versión.',
        features: [
          'iOS y Android con un solo desarrollo',
          'Notificaciones push',
          'Funciona sin conexión cuando hace falta',
          'Pagos dentro de la app',
          'Publicación en App Store y Google Play'
        ],
        faq: [
          { q: '¿Hacen apps nativas o multiplataforma?', a: 'Ambas. Elegimos según tu caso: la mayoría de los proyectos funciona muy bien con un solo desarrollo para iOS y Android.' },
          { q: '¿Se encargan de publicarla en las tiendas?', a: 'Sí. Te ayudamos a crear las cuentas y publicamos la app en App Store y Google Play a tu nombre.' },
          { q: '¿Qué pasa cuando salen nuevas versiones de iOS o Android?', a: 'Ofrecemos planes de soporte para mantener la app al día con cada actualización.' }
        ]
      },
      'desarrollo-apis': {
        title: 'Integraciones y APIs',
        subtitle: 'Tus sistemas conectados, sin copiar y pegar datos',
        description: 'Conectamos los sistemas que ya usas (ventas, inventario, contabilidad) y creamos APIs para que otros se integren con tu plataforma de forma segura.',
        problem: 'Cuando los sistemas no se hablan, alguien termina traspasando datos a mano. Eso cuesta horas, genera errores y frena el crecimiento.',
        solution: 'Diseñamos integraciones estables y documentadas, con accesos controlados y avisos cuando algo falla, para que la información fluya sola entre tus sistemas.',
        features: [
          'Conexión entre ventas, inventario y contabilidad',
          'APIs para que clientes y socios se integren contigo',
          'Documentación clara para quien las use',
          'Accesos y permisos seguros',
          'Avisos automáticos cuando algo cambia o falla'
        ],
        faq: [
          { q: '¿Pueden conectar sistemas que ya tengo?', a: 'En la mayoría de los casos sí, si el sistema permite algún tipo de acceso. Lo revisamos antes de cotizar, para no comprometer plazos a ciegas.' },
          { q: '¿Quién mantiene la integración después?', a: 'Podemos hacerlo nosotros con un plan de soporte, o dejar todo documentado para que lo mantenga tu equipo.' }
        ]
      },
      'software-escritorio': {
        title: 'Software de escritorio',
        subtitle: 'Sistemas de gestión que tu equipo usa todos los días',
        description: 'Desarrollamos software de escritorio para la gestión diaria: punto de venta, inventario y facturación, con respaldo y sincronización en la nube.',
        problem: 'Si tu negocio funciona con planillas sueltas, cada error de digitación cuesta plata y cada persona nueva tarda semanas en aprender a operar.',
        solution: 'Construimos un sistema a la medida de tu operación, simple de aprender y que evita la doble digitación.',
        features: [
          'Punto de venta',
          'Inventario y facturación',
          'Funciona en Windows, Mac o Linux',
          'Sincronización en la nube',
          'Modo sin conexión'
        ],
        faq: [
          { q: '¿Funciona sin internet?', a: 'Sí. El sistema opera sin conexión y sincroniza cuando vuelve internet.' }
        ]
      },
      'devops-servidores': {
        title: 'Servidores y DevOps',
        subtitle: 'Infraestructura ordenada, respaldada y vigilada',
        description: 'Administramos servidores y despliegues: publicaciones automáticas, respaldos, monitoreo con alertas y un plan claro para cuando algo falla.',
        problem: 'Cuando el sitio se cae y nadie sabe por qué, pierdes ventas y confianza cada minuto.',
        solution: 'Dejamos tu infraestructura documentada y automatizada: cada cambio se publica de forma segura, hay respaldos que se pueden restaurar y alertas que avisan antes de que el problema llegue a tus clientes.',
        features: [
          'Administración de servidores',
          'Publicación automática de cambios',
          'Respaldos y recuperación',
          'Monitoreo con alertas',
          'Actualizaciones de seguridad'
        ],
        faq: [
          { q: '¿Pueden hacerse cargo de un servidor que ya tengo?', a: 'Sí. Partimos con un diagnóstico del estado actual y te proponemos qué ordenar primero.' }
        ]
      },
      'web-scraping': {
        title: 'Extracción de datos',
        subtitle: 'Datos del mercado, al día y ordenados',
        description: 'Automatizamos la recolección de información pública de la web para monitorear precios, competencia y mercado.',
        problem: 'Los datos para decidir están ahí afuera, pero juntarlos a mano no escala y llegan tarde.',
        solution: 'Construimos recolectores automáticos que extraen, limpian y entregan los datos en el formato que tu equipo ya usa.',
        features: [
          'Recolección automática de datos públicos',
          'Monitoreo de precios y competencia',
          'Datos limpios y ordenados',
          'Reportes y paneles',
          'Alertas cuando algo cambia'
        ],
        faq: [
          { q: '¿Es legal extraer datos de la web?', a: 'Sí, cuando se trata de información pública y se respetan los términos de uso de cada sitio. Antes de partir, evaluamos la viabilidad legal de cada proyecto.' }
        ]
      },
      'agentes-ia': {
        title: 'Agentes de inteligencia artificial',
        subtitle: 'Automatización con IA para tu operación diaria',
        description: 'Desarrollamos agentes de IA que trabajan dentro de tus sistemas: atienden clientes, automatizan procesos y apoyan la toma de decisiones.',
        problem: 'Tu equipo pierde horas en tareas repetitivas: responder las mismas consultas, traspasar datos entre sistemas, armar reportes. Es trabajo que un agente puede hacer bien.',
        solution: 'Diseñamos el agente a partir de tus procesos reales, lo conectamos a tus sistemas y lo probamos con casos reales antes de ponerlo frente a tus clientes. Tú defines qué puede hacer y cuándo debe derivar a una persona.',
        features: [
          'Atención de clientes a cualquier hora, con el tono de tu marca',
          'Conexión con tu CRM, ERP o planillas',
          'Respuestas basadas en la información de tu empresa',
          'Derivación a una persona cuando corresponde',
          'Registro de cada conversación para medir y mejorar'
        ],
        faq: [
          { q: '¿La IA reemplaza a mi equipo?', a: 'No. Los agentes de IA absorben las tareas repetitivas para que tu equipo se enfoque en lo que requiere criterio.' },
          { q: '¿Qué pasa con mis datos?', a: 'Definimos contigo qué información usa el agente y quién puede verla. Trabajamos con proveedores que no entrenan sus modelos con tus datos y, si lo necesitas, se puede instalar en tu propia infraestructura.' },
          { q: '¿Funciona en español?', a: 'Sí. Los modelos actuales entienden y escriben muy bien en español, incluido el de Chile.' }
        ]
      },
      'ia-aplicada': {
        title: 'IA aplicada a procesos',
        subtitle: 'Modelos de IA trabajando en procesos concretos',
        description: 'Aplicamos IA donde ahorra tiempo de verdad: lectura automática de documentos, clasificación de imágenes, generación de textos y predicciones con tus datos.',
        problem: 'La IA promete mucho y cuesta saber por dónde empezar. El riesgo es invertir en algo llamativo que no mueve ningún número del negocio.',
        solution: 'Partimos por el caso de uso con más retorno, lo validamos rápido con un prototipo y solo después lo llevamos a tu operación.',
        features: [
          'Lectura automática de documentos y facturas',
          'Clasificación y revisión de imágenes',
          'Generación de textos y respuestas',
          'Asistentes internos con la información de tu empresa',
          'Predicciones a partir de tus datos'
        ],
        faq: [
          { q: '¿Hay que entrenar un modelo desde cero?', a: 'Casi nunca. Usamos modelos existentes y los adaptamos a tu caso, lo que acelera el proyecto y reduce el esfuerzo.' }
        ]
      },
      'desarrollo-3d': {
        title: 'Modelado y desarrollo 3D',
        subtitle: 'Simuladores y experiencias 3D que funcionan en el navegador',
        description: 'Modelamos y programamos experiencias 3D para la web: simuladores de entrenamiento, visualizadores de productos y espacios interactivos que se abren desde un link, sin instalar nada.',
        problem: 'Hay cosas que no se aprenden con un video ni se venden con una foto. Practicar con equipos reales es caro y riesgoso, y un catálogo plano no muestra cómo funciona un producto.',
        solution: 'Llevamos tu equipo, producto o proceso a 3D para que se pueda girar, abrir, operar y practicar desde el computador o el celular. Ya lo hicimos con 13 simuladores de refrigeración y aire acondicionado para Cat Black.',
        features: [
          'Simuladores de entrenamiento con pasos, errores y evaluación',
          'Visualizadores de productos para girar y explorar',
          'Modelos 3D de equipos, piezas y espacios',
          'Funciona en el navegador, sin instalar nada',
          'Integración con tu web, tienda o plataforma de cursos'
        ],
        faq: [
          { q: '¿Hay que instalar algo para usarlo?', a: 'No. Todo funciona en el navegador del computador o del celular, y se comparte con un link como cualquier página.' },
          { q: '¿Pueden modelar mis equipos o productos?', a: 'Sí. Trabajamos a partir de fotos, medidas, planos o el equipo real. Mientras más referencias tengamos, más fiel queda el modelo.' },
          { q: '¿Qué han hecho en 3D?', a: 'Nuestro proyecto principal es Cat Black: 13 simuladores publicados de refrigeración y aire acondicionado, con autos, splits y sistemas VRF a tamaño real. Puedes probarlos en su sitio.' },
          { q: '¿Sirve para capacitar a mi equipo?', a: 'Sí, es uno de sus mejores usos: tu equipo practica el procedimiento completo, se equivoca sin consecuencias y queda registro de cómo le fue.' }
        ]
      },
      'consultoria-tecnologica': {
        title: 'Consultoría tecnológica',
        subtitle: 'Decisiones de tecnología con alguien que construye software todos los días',
        description: 'Te ayudamos a decidir qué construir, qué comprar y en qué orden. Revisamos tus procesos, sistemas y proveedores, y te entregamos un plan concreto, aunque no nos contrates para ejecutarlo.',
        problem: 'Muchas empresas pagan por software que no usan, dependen de un proveedor que no responde o no saben si conviene digitalizar un proceso. Decidir sin información sale caro.',
        solution: 'Nos sentamos con tu equipo, entendemos cómo trabajan y te entregamos un diagnóstico con prioridades, riesgos y una ruta clara. Si hay que ejecutar, podemos hacerlo nosotros o ayudarte a elegir y supervisar a otro proveedor.',
        features: [
          'Diagnóstico de procesos y sistemas actuales',
          'Hoja de ruta de digitalización por etapas',
          'Evaluación de proveedores y propuestas',
          'Dónde conviene usar IA y dónde todavía no',
          'Acompañamiento durante la ejecución'
        ],
        faq: [
          { q: '¿Qué recibo al final?', a: 'Un documento claro con el diagnóstico, las prioridades y los pasos recomendados, más una reunión para revisarlo juntos. Sin jerga.' },
          { q: '¿Tengo que desarrollar con ustedes después?', a: 'No. La consultoría vale por sí sola. Si después quieres que lo construyamos nosotros, lo conversamos; si prefieres otro proveedor, te ayudamos a evaluarlo.' },
          { q: '¿Sirve si mi empresa es pequeña?', a: 'Sí. Ahí es donde más se nota: una buena decisión a tiempo evita meses de trabajo y gastos que no aportan.' },
          { q: '¿Nos pueden ayudar a incorporar IA?', a: 'Sí. Usamos IA a diario en nuestro trabajo, así que sabemos dónde ahorra tiempo de verdad y dónde todavía no es confiable.' }
        ]
      },
      'seo-posicionamiento': {
        title: 'SEO y posicionamiento',
        subtitle: 'Que te encuentren los clientes que ya te están buscando',
        description: 'Trabajamos el SEO técnico, los contenidos y la presencia local para que tu negocio aparezca cuando tus clientes buscan lo que ofreces.',
        problem: 'Tu cliente ideal está en Google buscando una solución. Si no apareces en los primeros resultados, para él no existes.',
        solution: 'Ordenamos la base técnica del sitio, definimos las búsquedas que valen la pena, creamos contenido que responde a esas búsquedas y medimos todo en Google Analytics y Search Console.',
        features: [
          'Auditoría técnica del sitio',
          'Palabras clave y plan de contenidos',
          'Ficha de Google Business y SEO local',
          'Medición con Google Analytics y Search Console',
          'Informe mensual en simple'
        ],
        faq: [
          { q: '¿En cuánto tiempo veo resultados?', a: 'Los primeros movimientos suelen verse en 2 a 3 meses y los resultados más sólidos entre 6 y 9. Depende de tu rubro y de tu competencia.' },
          { q: '¿Garantizan el primer lugar en Google?', a: 'Nadie puede garantizarlo en serio. Lo que sí hacemos es seguir buenas prácticas y mostrarte con datos cómo avanza tu sitio.' }
        ]
      },
      'pentesting': {
        title: 'Seguridad y pentesting',
        subtitle: 'Encuentra las vulnerabilidades antes que un atacante',
        description: 'Ponemos a prueba la seguridad de tus sitios, aplicaciones y APIs, y te entregamos un plan de corrección priorizado y fácil de seguir.',
        problem: 'Un solo incidente de seguridad puede costar más que años de inversión en marketing. Muchas empresas no ponen a prueba su seguridad hasta que ya es tarde.',
        solution: 'Hacemos pruebas controladas siguiendo metodologías reconocidas y te entregamos dos informes: uno ejecutivo para la gerencia y uno técnico con cada hallazgo y cómo corregirlo.',
        features: [
          'Pruebas a sitios web, aplicaciones y APIs',
          'Revisión de las vulnerabilidades más comunes (OWASP Top 10)',
          'Revisión de configuración de servidores',
          'Informe ejecutivo para la gerencia',
          'Plan técnico de corrección priorizado'
        ],
        faq: [
          { q: '¿Cuánto dura una prueba de seguridad?', a: 'Entre una y tres semanas según el alcance, que definimos contigo antes de cotizar.' },
          { q: '¿Puede afectar mi sistema en producción?', a: 'Las pruebas se planifican para no interrumpir tu operación. Cuando hay riesgo, trabajamos sobre una copia del sistema.' }
        ]
      }
    }
  },

  en: {
    nav: {
      home: 'Home',
      projects: 'Work',
      services: 'Services',
      threeD: '3D',
      consulting: 'Consulting',
      blog: 'Blog',
      contact: 'Contact',
      cta: "Let's talk",
      themeLight: 'Light theme',
      themeDark: 'Dark theme',
      menu: 'Menu',
      langLabel: 'Change language',
      mainLabel: 'Main',
      mobileLabel: 'Mobile menu'
    },

    langSuggest: {
      label: 'Language',
      text: 'This page is also available in English.',
      action: 'View in English',
      dismiss: 'Dismiss'
    },

    common: {
      whatsapp: 'WhatsApp',
      visitSite: 'Visit site',
      viewCase: 'View case study',
      isNew: 'New',
      built: 'Built by FontTech',
      collab: 'Collaboration',
      quote: 'Get a quote',
      newTab: '(opens in a new tab)'
    },

    hero: {
      eyebrow: 'Custom software, AI and 3D development, based in Chile',
      lines: ['Innovation that works.', 'Ideas that sell.', 'AI that speeds up your processes.'],
      lead: "We bring AI into your company's processes the right way and build the software and 3D experiences your customers will use. We work with clients worldwide. See what we've already built.",
      ctaWork: 'See our work',
      ctaWhatsapp: 'Message us on WhatsApp',
      trust: 'We reply within 1 business hour (Chile time)',
      stats: [
        { value: '8+', label: 'years building software' },
        { value: '13', label: '3D simulators published' },
        { value: '< 1 h', label: 'first reply during Chile business hours' }
      ],
      logosCaption: 'Brands and projects we have worked with'
    },

    heroIdea: {
      url: 'your-business.com',
      buy: 'Buy now',
      assistant: 'AI assistant',
      question: 'Do you ship nationwide?',
      answer: 'Yes, we ship nationwide. Want help finishing your order?'
    },

    featured: {
      renderAlt: 'Cat Black 3D simulator: automotive A/C training bench with gauges, compressor and condenser',
      eyebrow: 'Featured project',
      title: 'Cat Black: store, academy and <em>13 3D simulators</em>',
      lead: 'A refrigeration supply store that also teaches the trade. Technicians practice in full-size 3D workshops, with hidden faults, before touching real equipment.',
      renderCaption: 'OT-01 simulator · automotive A/C training bench',
      stats: [
        { value: '13', label: '3D simulators published' },
        { value: '3', label: 'modes: study, practice and assess' },
        { value: '0', label: 'installs: it runs in the browser' }
      ],
      ctaCase: 'Read the full case',
      ctaTry: 'Try the simulators'
    },

    work: {
      eyebrow: 'Real work',
      title: 'Live projects, <em>not mockups</em>.',
      lead: 'Everything here is live and you can visit it. We make a clear distinction between what we built and the projects we collaborated on.',
      collabTitle: 'We have also collaborated with',
      viewAll: 'See all projects'
    },

    pillars: {
      eyebrow: 'What we do',
      title: 'Four areas, <em>one team</em>.',
      lead: 'Development, artificial intelligence, 3D and consulting. Hire one or combine them: the team that advises you is the same one that builds.',
      proofLabel: 'In practice:',
      explore: 'Explore',
      roadmap: ['Assessment', 'Roadmap', 'Execution'],
      items: {
        dev: {
          title: 'Software development',
          desc: 'Custom websites, online stores, platforms and apps: fast, secure and easy to manage.',
          proof: 'Cat Black, CodeStore and Patagonia Integral Fix'
        },
        ai: {
          title: 'Artificial intelligence',
          desc: 'Agents and automations that answer, organize and summarize inside your systems, with clear rules.',
          proof: 'We use it every day in our own work'
        },
        '3d': {
          title: '3D modeling and development',
          desc: 'Simulators, viewers and 3D spaces that open from a link, with nothing to install.',
          proof: '13 simulators published for Cat Black'
        },
        consult: {
          title: 'Consulting',
          desc: 'Assessment, roadmap, security and SEO, so you invest in technology based on facts, not guesswork.',
          proof: "You don't have to build with us afterwards"
        }
      }
    },

    sims: {
      next: 'Next',
      prev: 'Previous',
      altPrefix: '3D simulator',
      eyebrow: '3D modeling and development',
      title: 'From the workshop <em>to the browser</em>.',
      lead: 'Cars, split units, compressors and buildings with VRF systems, modeled at full size. These are some of the simulators we built for Cat Black Academy.',
      cta: 'Start a 3D project',
      tryCta: 'Try them on catblackcl.cl',
      dragHint: 'Swipe to see more',
      names: {
        ot01: 'Connect, read and decide',
        ot02: 'Recover and pull a vacuum',
        ot03: 'Charge by weight',
        ot04: 'A/C recharge on a car with R-134a',
        ot05: 'A/C recharge on a modern car with R-1234yf',
        ot10: 'Installing a pre-charged split unit',
        ot11: 'Installing an uncharged split unit',
        ot12: 'Wall split maintenance and cleaning',
        ot14: 'Installing a split unit with R-32',
        ot20: 'Refrigerator compressor replacement',
        ot40: 'VRF maintenance and diagnostics',
        ot41: 'VRF installation and commissioning'
      }
    },

    how: {
      eyebrow: 'How we work',
      title: 'A <em>simple</em> process.',
      lead: 'From quote to delivery, no detours.',
      stepsTitle: 'The process',
      steps: [
        { title: 'We talk', desc: 'A short call to review your project and quote it.' },
        { title: 'Proposal', desc: 'Scope, stages and dates in writing, tailored to your project.' },
        { title: 'Build', desc: 'We build what was agreed in the proposal.' },
        { title: 'Delivery', desc: 'We launch the project and hand it over up and running.' }
      ]
    },

    claude: {
      eyebrow: 'Made with AI',
      title: 'We code <em>alongside Claude</em>.',
      body: 'It helps us move faster. Every delivery is reviewed by a person on our team.',
      disclaimer: 'Claude and its character belong to Anthropic. This animation is a tribute and does not imply sponsorship or a business partnership.',
      aria: 'Claude, animated character. Click to change its style.'
    },

    home: {
      faqSection: {
        eyebrow: 'FAQ',
        heading: 'What people <em>usually ask</em>.'
      },
      faqs: [
        { q: 'How long does a project take?', a: 'It depends on the scope. We give you the timeline in writing along with the quote.' },
        { q: 'Do you use artificial intelligence to write code?', a: 'Yes. We code with Claude, an AI assistant, to move faster. Every delivery is reviewed by a person on our team.' },
        { q: 'What kind of 3D projects do you do?', a: 'Training simulators, product viewers and interactive spaces that run in the browser, with nothing to install. Our main example is Cat Black: 13 HVAC and refrigeration training simulators.' },
        { q: 'Does consulting commit me to building with you?', a: 'No. Consulting is a separate service: we give you an assessment and a plan you can carry out with whoever you want.' },
        { q: 'What happens after launch?', a: 'If you want, we continue with a monthly support and improvement plan, quoted separately.' },
        { q: 'Can you work with clients in the US or Europe?', a: "Yes. We're based in Chile and work remotely with clients in other countries, in English or Spanish. Our hours (9 a.m. to 7 p.m. Chile time) overlap with the US workday and the European afternoon." }
      ],
      blog: {
        eyebrow: 'Blog',
        heading: 'Guides written by <em>the people who build</em>.',
        viewAll: 'See all articles'
      },
      cta: {
        heading: 'Have a project in mind?',
        lead: 'Tell us what you need. We reply within 1 business hour (Chile time).',
        quoteBtn: 'Get a quote',
        whatsappBtn: 'Message us on WhatsApp'
      }
    },

    projectsPage: {
      eyebrow: 'Work',
      title: 'What we <em>have built</em>.',
      lead: 'Real, live projects. We separate what we built ourselves from the projects we collaborated on, so you know exactly what we did.',
      filterLabel: 'Filter by type',
      filterAll: 'All',
      builtTitle: 'Built by FontTech',
      builtLead: 'Design, development and launch handled by our team.',
      collabTitle: 'Collaborations',
      collabLead: 'Projects we took part in alongside other teams. We link you straight to the site.',
      empty: 'No projects in this category yet.'
    },

    categories: {
      ecommerce: 'E-commerce',
      '3d': '3D',
      education: 'Education',
      platform: 'Platforms',
      corporate: 'Company websites',
      marketing: 'Campaigns'
    },

    projectDetail: {
      onMobile: 'on mobile',
      back: '← All projects',
      visit: 'Visit the site',
      want: 'I want something like this',
      challenge: 'The challenge',
      solution: 'What we did',
      highlights: 'Highlights',
      gallery: 'Screenshots',
      screenshotNote: 'Screenshots taken from the live site.',
      simsTitle: 'The 3D simulators',
      simsLead: 'Each simulator is a work order with full-size equipment. You study it with guidance, practice it with hidden faults and get assessed without help.',
      simsMore: 'And more on the way.',
      simsCta: 'Try the simulators on catblackcl.cl',
      servicesTitle: 'Services in this project',
      next: 'Next project',
      ctaTitle: 'Want something similar for your company?',
      ctaLead: 'Tell us your idea. We reply within 1 business hour (Chile time).'
    },

    projects: {
      items: {
        catblack: {
          tagline: 'Online refrigeration store with an academy and 3D simulators',
          summary: 'An online store for refrigeration and air conditioning supplies, with a course academy and a 3D workshop where technicians practice real procedures before doing them in the field.',
          challenge: 'Cat Black needed to sell online and, at the same time, teach the trade. A video course is not enough to learn how to charge refrigerant or pull a vacuum: you need practice, and making mistakes on real equipment is expensive and dangerous.',
          solution: 'We built the store (catalog by category and brand, cart, and accounts with email or Google) and an academy with courses, assessments and certificates. The heart of the project is the 3D simulators: work orders with full-size equipment that you study, practice and get assessed on in the browser.',
          highlights: [
            '13 published 3D simulators that run in the browser with nothing to install',
            'Three modes per exercise: Study, Practice and Assess',
            'Hidden faults that change on every attempt',
            'Store with catalog by category and brand, cart and user accounts',
            'Courses with assessments and certificates, plans and company agreements'
          ],
          stats: [
            { value: '13', label: '3D simulators published' },
            { value: '3', label: 'modes per exercise' },
            { value: '0', label: 'installs: it runs in the browser' }
          ],
          gallery: [
            'Store: categories and featured products',
            'Academy: courses with a 3D simulator',
            'Simulator catalog by area'
          ]
        },
        codestore: {
          tagline: 'Software catalog where companies list products and get inquiries',
          summary: 'A platform where companies and developers publish their software, organize it by category and industry, and receive inquiries from customers who are already searching.',
          challenge: 'People who build software often have a good product and little visibility. They needed a place to publish it that shows up on Google and turns visits into inquiries.',
          solution: 'We designed and built the entire catalog: software listings, categories, industries, company profiles, a blog, quick search and accounts to publish. All planned from the start to rank in search engines.',
          highlights: [
            'A dedicated page for every published product',
            'Quick search and browsing by category and industry',
            'Company profiles and blog',
            'Accounts to publish and manage listings',
            'Structure built for SEO'
          ],
          gallery: ['Home: publish your software and get inquiries']
        },
        'patagonia-integral-fix': {
          tagline: 'Company website for an electrical services business',
          summary: 'Website for an electrical services company in Patagonia: services, projects, a gallery of their work and direct contact.',
          challenge: 'A technical company doing good work in the field with no online presence to show it. Their customers need to find them quickly, understand what they do and reach them easily, even in an emergency.',
          solution: 'We built a fast, clear site: services explained simply, projects and a gallery of real work, and WhatsApp and Instagram buttons always within reach. Designed mobile-first.',
          highlights: [
            'Services, projects and a gallery of real work',
            'Direct contact via WhatsApp and Instagram',
            'Mobile-first design',
            'Fast loading and SEO basics'
          ],
          gallery: ['Home: electrical solutions for Patagonia']
        },
        'promo-castrol': {
          tagline: 'Promotional campaign website',
          summary: 'Castrol\'s "Scan and win" campaign: customers register their oil change card to enter weekly prize draws.'
        },
        ushop: {
          tagline: 'Merchandising catalog and quote tool',
          summary: 'An online quote tool for promotional products and corporate merchandising, with thousands of products by category.'
        },
        worklite: {
          tagline: 'Risk prevention software',
          summary: 'A platform to manage occupational health and safety (HSE) in Chilean companies.'
        },
        kursos: {
          tagline: 'E-learning platform',
          summary: 'A platform for institutions and companies to create, manage and certify their online courses.'
        },
        aerotest: {
          tagline: 'DGAC exam preparation',
          summary: "Online tests and study material for the theory exams of Chile's civil aviation authority (DGAC)."
        },
        nauticatest: {
          tagline: 'Boating license exam preparation',
          summary: "Practice tests with official questions from DIRECTEMAR, Chile's maritime authority, for the recreational boating license."
        }
      }
    },

    servicesPage: {
      jumpLabel: 'Service areas',
      eyebrow: 'Services',
      heading: 'Everything we <em>can build</em> with you.',
      lead: 'Our services are organized in four areas. Pick the one closest to what you need, or write to us.'
    },

    serviceDetail: {
      simsImageAlt: 'Cat Black 3D simulator: automotive A/C training bench',
      back: '← All services',
      quoteBtn: 'Get a quote for this service',
      whatsappBtn: 'Chat on WhatsApp',
      problemEyebrow: 'The problem',
      solutionEyebrow: 'How we solve it',
      includesEyebrow: "What's included",
      featuresHeading: 'What you can ask us for',
      proofEyebrow: 'Real work',
      proofHeading: "Projects where we've done this",
      simsHeading: '13 3D simulators published for Cat Black',
      simsLead: 'Full-size equipment, hidden faults and three practice modes. All in the browser.',
      faqEyebrow: 'FAQ',
      faqHeading: 'What clients usually ask',
      ctaHeading: 'Want to talk about your project?',
      ctaLead: 'Tell us what you need. We reply within 1 business hour (Chile time).',
      ctaBtn: 'Get a quote',
      relatedHeading: 'Related services'
    },

    contact: {
      eyebrow: 'Contact',
      heading: 'Tell us <em>about your project</em>.',
      lead: 'We reply within 1 business hour (Chile time). After a short call to review your project, we send you a proposal with scope, stages and dates.',
      nameLabel: 'Name',
      emailLabel: 'Email',
      typeLabel: 'Project type',
      typeWeb: 'Website, store or platform',
      typeApp: 'Mobile app',
      typeIa: 'Artificial intelligence',
      type3d: '3D project or simulator',
      typeConsult: 'Technology consulting',
      typeSeo: 'SEO and search rankings',
      typeOther: 'Other',
      messageLabel: 'Tell us about your project',
      messagePlaceholder: 'What you want to achieve, when you need it and any references you like.',
      submit: 'Send via WhatsApp',
      submitEmail: 'Send by email',
      formHint: 'Fill in your name, email and message to send.',
      sent: 'We opened your message in WhatsApp or your email app. If nothing opened, write to contacto@fonttech.dev or message +56 9 7962 4710 on WhatsApp.',
      channels: 'Direct channels',
      location: 'Location',
      locationVal: 'Based in Chile · Working with clients worldwide',
      hours: 'Hours',
      hoursVal: 'Monday to Friday · 9 a.m. to 7 p.m. (Chile time)',
      waMessage: "Hi FontTech, I'm",
      mailSubject: 'Quote request',
      whatNext: 'What happens next',
      nextSteps: [
        'We reply within 1 business hour (Chile time).',
        'We set up a short call to review your project and quote it.',
        'We send you a proposal with scope, stages and dates.'
      ]
    },

    footer: {
      tagline: 'A software, AI and 3D studio based in Chile, working with clients worldwide. We build, advise and stick around.',
      servicesHeading: 'Services',
      fWeb: 'Web development',
      fApps: 'Mobile apps',
      fIa: 'AI agents',
      f3d: '3D development',
      fConsult: 'Technology consulting',
      fSeo: 'SEO',
      fAll: 'All services',
      projectsHeading: 'Work',
      pAll: 'All projects',
      resourcesHeading: 'Resources',
      r3d: '3D training simulators',
      rStore: 'How to build an online store',
      rScams: 'How to avoid software developer scams',
      contactHeading: 'Contact',
      cWhatsapp: 'WhatsApp',
      cQuote: 'Get a quote',
      madeIn: 'Made in Chile.',
      claudeCredit: 'Built alongside Claude',
      hideClaude: 'Hide Claude',
      showClaude: 'Show Claude'
    },

    notFound: {
      eyebrow: 'Error 404',
      heading: 'This page <em>does not exist</em>.',
      lead: 'The link may be mistyped or the page may have moved. Claude looked everywhere and could not find it either.',
      homeBtn: 'Back home',
      projectsBtn: 'See our work'
    },

    blogPage: {
      eyebrow: 'Blog',
      title: 'Guides to make <em>better digital decisions</em>.',
      lead: 'Articles written by our team based on real projects. No filler.',
      featured: 'Featured',
      all: 'All articles',
      read: 'Read article',
      back: '← Back to the blog',
      ctaTitle: 'Does your project sound like what you just read?',
      ctaLead: "Let's talk. We reply within 1 business hour (Chile time).",
      ctaBtn: 'Get a quote',
      related: 'Related reading'
    },

    serviceItems: {
      'desarrollo-web': {
        title: 'Custom web development',
        subtitle: 'Websites, online stores and platforms that load fast and sell',
        description: 'We design and build company websites, online stores and custom platforms that load fast, show up on Google and are easy to manage.',
        problem: "A slow website or a generic template doesn't show up on Google, doesn't build trust and doesn't reflect what your company does well.",
        solution: 'We build every project around your business: what the site needs to achieve, who will use it and how you will manage it. Speed, technical SEO and design are covered from day one.',
        features: [
          'Company websites and landing pages',
          'Online stores with payments, shipping and stock',
          'Custom platforms and admin dashboards',
          'User accounts and secure sign-in',
          'Technical SEO and speed from day one'
        ],
        faq: [
          { q: 'How long does a web project take?', a: 'It depends on the content and features. A simple site can be ready in anywhere from a day to a couple of weeks; a store or a platform takes longer. We give you a plan with dates before we start.' },
          { q: 'Will I be able to edit the content myself?', a: 'Yes, if you need to. We agree on which parts you will edit and set up a simple dashboard for it.' },
          { q: 'Are hosting and domain included?', a: 'We help you sign up for them and leave everything configured. The accounts stay in your name.' }
        ]
      },
      'desarrollo-movil': {
        title: 'Mobile apps',
        subtitle: 'iOS and Android apps your customers actually use',
        description: 'We build iOS and Android apps with notifications, payments and offline mode, and we take care of publishing them to the stores.',
        problem: 'A slow or confusing app gets uninstalled within days. The difference between an app people use and one they forget is the experience in the first few minutes.',
        solution: 'We design the app around what your customers need to do in it, test it with real users and measure usage from the first version.',
        features: [
          'iOS and Android from a single build',
          'Push notifications',
          'Works offline when needed',
          'In-app payments',
          'Publishing to the App Store and Google Play'
        ],
        faq: [
          { q: 'Do you build native or cross-platform apps?', a: 'Both. We choose what fits your project: most apps work very well with a single build for iOS and Android.' },
          { q: 'Do you handle publishing to the stores?', a: 'Yes. We help you create the accounts and publish the app to the App Store and Google Play under your name.' },
          { q: 'What happens when new iOS or Android versions come out?', a: 'We offer support plans to keep the app up to date with every release.' }
        ]
      },
      'desarrollo-apis': {
        title: 'Integrations and APIs',
        subtitle: 'Connected systems, no more copying and pasting data',
        description: 'We connect the systems you already use (sales, inventory, accounting) and build APIs so others can integrate with your platform securely.',
        problem: "When systems don't talk to each other, someone ends up moving data by hand. That costs hours, causes errors and slows growth.",
        solution: 'We design stable, documented integrations with controlled access and alerts when something fails, so information flows on its own between your systems.',
        features: [
          'Connecting sales, inventory and accounting',
          'APIs so customers and partners can integrate with you',
          'Clear documentation for whoever uses them',
          'Secure access and permissions',
          'Automatic alerts when something changes or fails'
        ],
        faq: [
          { q: 'Can you connect systems I already have?', a: 'In most cases, yes, as long as the system allows some kind of access. We check it before quoting, so we never commit to deadlines blindly.' },
          { q: 'Who maintains the integration afterwards?', a: 'We can do it under a support plan, or leave everything documented so your team can maintain it.' }
        ]
      },
      'software-escritorio': {
        title: 'Desktop software',
        subtitle: 'Management systems your team uses every day',
        description: 'We build desktop software for day-to-day operations: point of sale, inventory and invoicing, with cloud backup and sync.',
        problem: 'If your business runs on scattered spreadsheets, every typo costs money and every new hire takes weeks to learn the ropes.',
        solution: 'We build a system tailored to your operation that is easy to learn and removes double data entry.',
        features: [
          'Point of sale',
          'Inventory and invoicing',
          'Runs on Windows, Mac or Linux',
          'Cloud sync',
          'Offline mode'
        ],
        faq: [
          { q: 'Does it work without internet?', a: 'Yes. The system works offline and syncs when the connection is back.' }
        ]
      },
      'devops-servidores': {
        title: 'Servers and DevOps',
        subtitle: 'Infrastructure that is organized, backed up and monitored',
        description: 'We manage servers and deployments: automatic releases, backups, monitoring with alerts and a clear plan for when something fails.',
        problem: 'When your site goes down and nobody knows why, you lose sales and trust every minute.',
        solution: 'We leave your infrastructure documented and automated: every change is released safely, backups can actually be restored, and alerts fire before a problem reaches your customers.',
        features: [
          'Server administration',
          'Automatic releases',
          'Backups and recovery',
          'Monitoring with alerts',
          'Security updates'
        ],
        faq: [
          { q: 'Can you take over a server I already have?', a: 'Yes. We start with an assessment of its current state and propose what to fix first.' }
        ]
      },
      'web-scraping': {
        title: 'Web scraping and data extraction',
        subtitle: 'Market data, up to date and organized',
        description: 'We automate the collection of public web information to monitor prices, competitors and your market.',
        problem: "The data you need to make decisions is out there, but collecting it by hand doesn't scale and arrives too late.",
        solution: 'We build automated collectors that extract, clean and deliver the data in the format your team already uses.',
        features: [
          'Automated collection of public data',
          'Price and competitor monitoring',
          'Clean, organized data',
          'Reports and dashboards',
          'Alerts when something changes'
        ],
        faq: [
          { q: 'Is extracting data from the web legal?', a: "Yes, when it's public information and each site's terms of use are respected. Before we start, we assess the legal viability of every project." }
        ]
      },
      'agentes-ia': {
        title: 'AI agents',
        subtitle: 'AI automation for your day-to-day operations',
        description: 'We build AI agents that work inside your systems: they serve customers, automate processes and support decision-making.',
        problem: 'Your team loses hours on repetitive tasks: answering the same questions, moving data between systems, putting reports together. That is work an agent can do well.',
        solution: 'We design the agent around your real processes, connect it to your systems and test it with real cases before it faces your customers. You decide what it can do and when it must hand over to a person.',
        features: [
          'Customer service at any hour, in your brand voice',
          'Connected to your CRM, ERP or spreadsheets',
          'Answers based on your company information',
          'Hand-off to a person when needed',
          'A log of every conversation to measure and improve'
        ],
        faq: [
          { q: 'Will AI replace my team?', a: 'No. AI agents take over repetitive tasks so your team can focus on work that needs judgment.' },
          { q: 'What happens to my data?', a: 'We agree with you on what information the agent uses and who can see it. We work with providers that do not train their models on your data and, if needed, it can run on your own infrastructure.' },
          { q: 'Does it work in other languages?', a: 'Yes. Current models understand and write many languages very well, including English and Spanish, so your agent can answer customers in their own language.' }
        ]
      },
      'ia-aplicada': {
        title: 'Applied AI',
        subtitle: 'AI models working on concrete processes',
        description: 'We apply AI where it truly saves time: automatic document reading, image classification, text generation and predictions from your data.',
        problem: "AI promises a lot and it's hard to know where to start. The risk is investing in something flashy that doesn't move any business metric.",
        solution: 'We start with the highest-return use case, validate it quickly with a prototype and only then bring it into your operation.',
        features: [
          'Automatic reading of documents and invoices',
          'Image classification and review',
          'Text and reply generation',
          'Internal assistants that know your company',
          'Predictions from your data'
        ],
        faq: [
          { q: 'Do you have to train a model from scratch?', a: 'Almost never. We use existing models and adapt them to your use case, which speeds up the project and reduces effort.' }
        ]
      },
      'desarrollo-3d': {
        title: '3D modeling and development',
        subtitle: '3D simulators and experiences that run in the browser',
        description: 'We model and build 3D experiences for the web: training simulators, product viewers and interactive spaces that open from a link, with nothing to install.',
        problem: "Some things can't be learned from a video or sold with a photo. Practicing on real equipment is expensive and risky, and a flat catalog doesn't show how a product works.",
        solution: "We bring your equipment, product or process into 3D so it can be rotated, opened, operated and practiced from a computer or phone. We've already done this with 13 HVAC and refrigeration simulators for Cat Black.",
        features: [
          'Training simulators with steps, mistakes and scoring',
          'Product viewers to rotate and explore',
          '3D models of equipment, parts and spaces',
          'Runs in the browser, nothing to install',
          'Integrated with your website, store or course platform'
        ],
        faq: [
          { q: 'Do people need to install anything?', a: 'No. Everything runs in the browser on a computer or phone, and it is shared with a link like any web page.' },
          { q: 'Can you model my equipment or products?', a: 'Yes. We work from photos, measurements, drawings or the real thing. The more references we have, the more accurate the model.' },
          { q: 'What have you built in 3D?', a: 'Our main project is Cat Black: 13 published refrigeration and air conditioning simulators, with full-size cars, split units and VRF systems. You can try them on their site.' },
          { q: 'Can it be used to train my team?', a: 'Yes, it is one of the best uses: your team practices the whole procedure, makes mistakes with no consequences and every attempt is recorded.' }
        ]
      },
      'consultoria-tecnologica': {
        title: 'Technology consulting',
        subtitle: 'Technology decisions with people who build software every day',
        description: "We help you decide what to build, what to buy and in what order. We review your processes, systems and vendors, and hand you a concrete plan, even if you don't hire us to carry it out.",
        problem: "Many companies pay for software they don't use, depend on a vendor who doesn't respond, or don't know whether a process is worth digitizing. Deciding without information is expensive.",
        solution: 'We sit down with your team, understand how they work and deliver an assessment with priorities, risks and a clear roadmap. If it needs to be built, we can do it or help you choose and oversee another vendor.',
        features: [
          'Assessment of current processes and systems',
          'Step-by-step digitization roadmap',
          'Vendor and proposal evaluation',
          'Where AI makes sense and where it does not yet',
          'Support during execution'
        ],
        faq: [
          { q: 'What do I get at the end?', a: 'A clear document with the assessment, priorities and recommended steps, plus a meeting to go through it together. No jargon.' },
          { q: 'Do I have to build with you afterwards?', a: 'No. The consulting stands on its own. If you later want us to build it, we can talk; if you prefer another vendor, we help you evaluate them.' },
          { q: 'Is it useful for a small company?', a: 'Yes. That is where it shows the most: a good decision made in time saves months of work and spending that adds nothing.' },
          { q: 'Can you help us adopt AI?', a: 'Yes. We use AI every day in our own work, so we know where it truly saves time and where it is not reliable yet.' }
        ]
      },
      'seo-posicionamiento': {
        title: 'SEO and search rankings',
        subtitle: 'Get found by customers who are already looking for you',
        description: 'We work on technical SEO, content and local presence so your business shows up when customers search for what you offer.',
        problem: "Your ideal customer is on Google looking for a solution. If you don't show up in the top results, you don't exist to them.",
        solution: 'We fix the technical foundation of your site, define the searches worth targeting, create content that answers them and measure everything in Google Analytics and Search Console.',
        features: [
          'Technical site audit',
          'Keywords and content plan',
          'Google Business Profile and local SEO',
          'Measurement with Google Analytics and Search Console',
          'Plain-language monthly report'
        ],
        faq: [
          { q: 'How long until I see results?', a: 'Early movement usually shows in 2 to 3 months and more solid results in 6 to 9. It depends on your industry and competition.' },
          { q: 'Do you guarantee first place on Google?', a: 'No one can seriously guarantee that. What we do is follow good practices and show you with data how your site is progressing.' }
        ]
      },
      'pentesting': {
        title: 'Security and penetration testing',
        subtitle: 'Find the vulnerabilities before an attacker does',
        description: 'We test the security of your websites, apps and APIs and give you a prioritized, easy-to-follow remediation plan.',
        problem: "A single security incident can cost more than years of marketing spend. Many companies don't test their security until it's too late.",
        solution: 'We run controlled tests following recognized methodologies and deliver two reports: an executive one for management and a technical one with every finding and how to fix it.',
        features: [
          'Testing of websites, apps and APIs',
          'Review of the most common vulnerabilities (OWASP Top 10)',
          'Server configuration review',
          'Executive report for management',
          'Prioritized technical remediation plan'
        ],
        faq: [
          { q: 'How long does a security test take?', a: 'Between one and three weeks depending on scope, which we define with you before quoting.' },
          { q: 'Can it affect my production system?', a: 'Tests are planned so they do not disrupt your operation. When there is risk, we work on a copy of the system.' }
        ]
      }
    }
  }
};

export type AppLang = 'es' | 'en';
