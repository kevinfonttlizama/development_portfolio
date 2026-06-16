export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  faq: { q: string; a: string }[];
  color: string;
  metaDescription: string;
  keywords: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'desarrollo-web',
    icon: 'bi-globe2',
    title: 'Desarrollo web a medida',
    subtitle: 'Webs y plataformas que cargan rápido y convierten',
    description: 'Diseñamos y programamos sitios y aplicaciones web profesionales con foco en rendimiento, SEO y conversión. Desde landing pages hasta plataformas SaaS multitenant.',
    problem: 'Las plantillas genéricas no posicionan, son lentas y no representan tu marca. Tu negocio merece una web hecha a su medida.',
    solution: 'Construimos cada pieza pensando en tres pilares: velocidad (Core Web Vitals en verde), SEO técnico desde el día 1 y un diseño que refuerce tu marca.',
    features: [
      'Arquitectura multitenant cuando se necesita',
      'Paneles de administración a medida',
      'APIs REST y GraphQL',
      'E-commerce con WebPay, Mercado Pago, Flow',
      'Autenticación OAuth2, JWT, SSO'
    ],
    technologies: ['Angular', 'React', 'Node.js', 'Laravel', 'PostgreSQL', 'Redis'],
    faq: [
      { q: '¿Cuánto tarda un proyecto web?', a: 'Una landing profesional: 2–3 semanas. Una plataforma compleja: 2–4 meses. Te damos un plan claro desde la cotización.' },
      { q: '¿Trabajan con WordPress?', a: 'Solo cuando es la mejor herramienta para el caso. Para proyectos que necesitan escalar, recomendamos stacks modernos a medida.' },
      { q: '¿Incluye hosting y dominio?', a: 'Sí, gestionamos toda la infraestructura inicial. Tú quedas como dueño de todas las credenciales.' }
    ],
    color: '#38bdf8',
    metaDescription: 'Desarrollo web profesional en Chile: páginas web a medida, e-commerce y plataformas SaaS con foco en SEO, velocidad y conversión.',
    keywords: 'desarrollo web chile, programador web, paginas web profesionales, desarrollador angular chile'
  },
  {
    slug: 'desarrollo-movil',
    icon: 'bi-phone',
    title: 'Aplicaciones móviles',
    subtitle: 'Apps nativas y multiplataforma con notificaciones push',
    description: 'Construimos apps profesionales para iOS y Android: experiencia nativa, modo offline, integración con pagos y publicación en stores.',
    problem: 'Una app mal hecha pierde usuarios en los primeros 7 días. La diferencia entre el éxito y el fracaso suele estar en la performance y el onboarding.',
    solution: 'Diseñamos la app pensando en retención: arquitectura sólida, UX nativa, push notifications inteligentes y métricas integradas desde el primer build.',
    features: [
      'iOS y Android con un solo código base',
      'Notificaciones push (FCM y APNs)',
      'Modo offline con sincronización',
      'Apple Pay, Google Pay, WebPay',
      'Publicación en App Store y Google Play'
    ],
    technologies: ['Flutter', 'React Native', 'Firebase', 'Swift', 'Kotlin'],
    faq: [
      { q: '¿Hacen apps nativas o híbridas?', a: 'Ambas. Recomendamos Flutter o React Native cuando se quiere optimizar costo y tiempo manteniendo experiencia casi nativa.' },
      { q: '¿Cuánto cuesta publicar en las stores?', a: 'Apple cobra USD 99/año, Google cobra USD 25 (pago único). Gestionamos las cuentas en tu nombre.' },
      { q: '¿Mantención posterior?', a: 'Sí, ofrecemos planes mensuales para mantener la app actualizada con las últimas versiones de iOS y Android.' }
    ],
    color: '#7dd3fc',
    metaDescription: 'Desarrollo de apps móviles en Chile para iOS y Android. Flutter, React Native y nativas. Cotización sin costo.',
    keywords: 'desarrollo apps moviles chile, app android, app ios, flutter chile, react native chile'
  },
  {
    slug: 'agentes-ia',
    icon: 'bi-cpu',
    title: 'Agentes de Inteligencia Artificial',
    subtitle: 'Automatización inteligente para tu operación',
    description: 'Desarrollamos agentes IA que perciben, razonan y actúan dentro de tus sistemas: atención al cliente, automatización de procesos y toma de decisiones.',
    problem: 'Tu equipo gasta horas en tareas repetitivas: responder consultas, mover datos entre sistemas, generar reportes. Eso es trabajo que un agente puede hacer mejor.',
    solution: 'Diseñamos agentes a medida con LLMs de última generación, integrados directamente a tu CRM, ERP o herramientas internas. Funcionan 24/7.',
    features: [
      'Atención al cliente 24/7 con tono de tu marca',
      'Integración con CRM, ERP y herramientas internas',
      'Procesamiento de lenguaje natural avanzado',
      'Análisis predictivo y toma de decisiones',
      'Logs y métricas de cada interacción'
    ],
    technologies: ['OpenAI GPT', 'Claude', 'LangChain', 'Python', 'FastAPI'],
    faq: [
      { q: '¿La IA reemplaza a mi equipo?', a: 'No. Los agentes IA absorben las tareas repetitivas para que tu equipo se enfoque en lo estratégico.' },
      { q: '¿Es seguro? ¿Mis datos quedan expuestos?', a: 'Diseñamos cada agente con privacidad por defecto: datos cifrados, sin entrenamiento sobre tu información y opción de despliegue en tu propia infraestructura.' },
      { q: '¿Funciona en español?', a: 'Sí, los modelos actuales entienden español de Chile a nivel profesional, incluyendo modismos y formalidad empresarial.' }
    ],
    color: '#22c55e',
    metaDescription: 'Agentes de IA personalizados para empresas en Chile. Automatización con GPT, Claude y LangChain integrados a tus sistemas.',
    keywords: 'agente ia chile, inteligencia artificial empresas, automatizacion ia, chatbot empresarial chile'
  },
  {
    slug: 'desarrollo-apis',
    icon: 'bi-diagram-3-fill',
    title: 'Desarrollo de APIs',
    subtitle: 'Integraciones robustas y bien documentadas',
    description: 'Diseñamos APIs profesionales que conectan tus sistemas, automatizan flujos y permiten que terceros se integren con tu plataforma.',
    problem: 'Las integraciones mal hechas son fuente constante de bugs, costos imprevistos y deuda técnica que frena tu crecimiento.',
    solution: 'Construimos APIs con documentación auto-generada, versionado, autenticación robusta y métricas de uso desde el primer endpoint.',
    features: [
      'APIs REST y GraphQL escalables',
      'Documentación con Swagger/OpenAPI',
      'OAuth2, API Keys, JWT',
      'Rate limiting, caché y observabilidad',
      'Webhooks y eventos en tiempo real'
    ],
    technologies: ['Node.js', 'Laravel', 'FastAPI', 'PostgreSQL', 'Docker'],
    faq: [
      { q: '¿REST o GraphQL?', a: 'Depende del caso. REST para integraciones simples, GraphQL cuando hay múltiples clientes (web + móvil) con necesidades distintas de datos.' },
      { q: '¿Mantienen la API después del lanzamiento?', a: 'Sí, ofrecemos SLA con tiempos de respuesta garantizados y monitoreo 24/7.' }
    ],
    color: '#f59e0b',
    metaDescription: 'Diseño y desarrollo de APIs REST y GraphQL en Chile. Documentadas, seguras y escalables.',
    keywords: 'desarrollo api chile, api rest, graphql, integraciones software chile'
  },
  {
    slug: 'pentesting',
    icon: 'bi-shield-shaded',
    title: 'Hacking ético y pentesting',
    subtitle: 'Encuentra las vulnerabilidades antes que un atacante',
    description: 'Evaluamos la seguridad de tus sistemas con técnicas profesionales de pentesting y entregamos un plan de remediación accionable.',
    problem: 'Un solo incidente de seguridad puede costar más que años de inversión en marketing. La mayoría de las empresas chilenas no testea su seguridad nunca.',
    solution: 'Realizamos pentesting completo siguiendo metodologías OWASP y entregamos un informe ejecutivo con prioridades y soluciones técnicas.',
    features: [
      'Pentesting de aplicaciones web y APIs',
      'Análisis OWASP Top 10',
      'Pruebas de ingeniería social',
      'Auditoría de infraestructura',
      'Informe ejecutivo + plan técnico'
    ],
    technologies: ['Burp Suite', 'Metasploit', 'Nmap', 'OWASP ZAP', 'Kali Linux'],
    faq: [
      { q: '¿Cuánto dura un pentesting?', a: 'Entre 1 y 3 semanas según el alcance. Empezamos con una reunión para definir el scope.' },
      { q: '¿Pueden afectar mi sistema productivo?', a: 'No. Las pruebas se diseñan para ser no destructivas. Si es necesario, usamos entornos espejo.' }
    ],
    color: '#ef4444',
    metaDescription: 'Pentesting profesional en Chile: detectamos vulnerabilidades en tus sistemas antes que un atacante. Informes accionables.',
    keywords: 'pentesting chile, hacking etico, ciberseguridad empresas chile, auditoria seguridad'
  },
  {
    slug: 'seo-posicionamiento',
    icon: 'bi-bar-chart-line-fill',
    title: 'SEO y posicionamiento',
    subtitle: 'Atrae clientes que ya te están buscando',
    description: 'Estrategia SEO integral: técnica, contenidos, autoridad y conversión. Posicionamos tu negocio para que aparezca cuando tu cliente busca.',
    problem: 'Tu cliente ideal está en Google buscando soluciones a su problema. Si no apareces en los primeros resultados, no existes para él.',
    solution: 'Trabajamos los tres pilares del SEO: técnico (velocidad, Core Web Vitals), contenido (artículos que respondan intenciones reales) y autoridad (link building ético).',
    features: [
      'Auditoría SEO técnica completa',
      'Estrategia de keywords y contenidos',
      'Link building ético',
      'Google Ads y campañas SEM',
      'Reportes mensuales con KPIs'
    ],
    technologies: ['Search Console', 'SEMrush', 'Ahrefs', 'GA4', 'Screaming Frog'],
    faq: [
      { q: '¿En cuánto tiempo veo resultados?', a: 'SEO requiere paciencia. Los primeros movimientos se ven en 2–3 meses, los resultados significativos entre 6–9 meses.' },
      { q: '¿Garantizan el primer lugar?', a: 'Nadie puede garantizar eso seriamente. Lo que sí garantizamos es seguir las mejores prácticas y darte transparencia total con métricas.' }
    ],
    color: '#a855f7',
    metaDescription: 'SEO profesional en Chile: posicionamiento orgánico, contenido y link building para atraer clientes desde Google.',
    keywords: 'seo chile, posicionamiento web chile, consultor seo, agencia seo chile'
  },
  {
    slug: 'ia-aplicada',
    icon: 'bi-robot',
    title: 'IA aplicada a tu negocio',
    subtitle: 'Modelos de IA integrados a procesos reales',
    description: 'Implementamos IA práctica: OCR de documentos, generación de contenido, visión computacional y modelos predictivos.',
    problem: 'La IA promete mucho pero la mayoría de empresas no sabe por dónde empezar. El riesgo es invertir en soluciones que no generan retorno.',
    solution: 'Identificamos primero el caso de uso con mayor ROI, validamos rápido con un prototipo y luego escalamos a producción.',
    features: [
      'OCR de documentos y facturas',
      'Reconocimiento de imágenes',
      'Generación de contenido',
      'Chatbots con LLMs personalizados',
      'Modelos predictivos por industria'
    ],
    technologies: ['OpenAI', 'Gemini', 'TensorFlow', 'Vision AI', 'Hugging Face'],
    faq: [
      { q: '¿Cuánto cuesta entrenar un modelo?', a: 'Depende. En la mayoría de los casos no entrenamos desde cero: usamos modelos pre-entrenados y los adaptamos, lo que reduce el costo 90%.' }
    ],
    color: '#0ea5e9',
    metaDescription: 'IA aplicada a empresas chilenas: OCR, visión computacional, modelos predictivos y automatización de procesos.',
    keywords: 'ia empresas chile, ocr inteligente, vision computacional, modelos predictivos'
  },
  {
    slug: 'web-scraping',
    icon: 'bi-database',
    title: 'Extracción de datos y scraping',
    subtitle: 'Datos del mercado en tiempo real',
    description: 'Automatizamos la extracción de información pública de la web para alimentar decisiones estratégicas y monitorear tu mercado.',
    problem: 'Tomar decisiones sin datos es jugar a la lotería. Los datos están ahí afuera, pero recolectarlos manualmente no escala.',
    solution: 'Construimos scrapers robustos que extraen, normalizan y entregan los datos en el formato que tu equipo necesita.',
    features: [
      'Extracción automática a escala',
      'Monitoreo de competencia y precios',
      'Procesamiento y normalización',
      'Dashboards interactivos',
      'Alertas automáticas'
    ],
    technologies: ['Python', 'Selenium', 'Playwright', 'BeautifulSoup', 'PostgreSQL'],
    faq: [
      { q: '¿Es legal hacer scraping?', a: 'Sí, cuando se hace sobre información pública y respetando los términos de uso. Asesoramos legalmente cada proyecto.' }
    ],
    color: '#8b5cf6',
    metaDescription: 'Web scraping y extracción de datos a escala en Chile. Monitorea competencia, precios y mercado en tiempo real.',
    keywords: 'web scraping chile, extraccion datos, monitoreo precios, scraping python'
  },
  {
    slug: 'devops-servidores',
    icon: 'bi-server',
    title: 'DevOps y servidores',
    subtitle: 'Infraestructura que no te despierta de noche',
    description: 'Administramos tu infraestructura cloud y on-premise: despliegues, monitoreo, seguridad y disaster recovery.',
    problem: 'Cuando el servidor se cae a las 2 AM y tu equipo no responde, pierdes dinero y reputación cada minuto.',
    solution: 'Implementamos CI/CD, monitoreo 24/7 y backups automáticos. Tu app vuelve sola cuando algo falla.',
    features: [
      'Administración de servidores Linux',
      'Docker y orquestación',
      'CI/CD automatizado',
      'Backups y disaster recovery',
      'Monitoreo 24/7'
    ],
    technologies: ['Linux', 'Docker', 'AWS', 'GCP', 'Nginx', 'Terraform'],
    faq: [
      { q: '¿AWS, GCP o Azure?', a: 'Elegimos según tu caso: GCP suele ser más barato para startups, AWS gana en madurez de servicios, Azure si ya usas Microsoft 365.' }
    ],
    color: '#fb923c',
    metaDescription: 'Administración de servidores y DevOps en Chile. AWS, GCP, Docker, CI/CD y monitoreo profesional.',
    keywords: 'devops chile, administracion servidores, aws chile, docker, ci cd'
  },
  {
    slug: 'software-escritorio',
    icon: 'bi-laptop',
    title: 'Software de escritorio',
    subtitle: 'Sistemas empresariales que tu equipo usa todos los días',
    description: 'Desarrollamos aplicaciones de escritorio para gestión empresarial: POS, inventario, facturación, con sincronización cloud.',
    problem: 'Tu negocio funciona con Excel y planillas dispersas. Cada nuevo empleado tarda semanas en aprender a operar.',
    solution: 'Construimos software a medida que tu equipo aprende en una tarde y elimina los errores de doble digitación.',
    features: [
      'Sistemas POS',
      'Inventario y facturación',
      'Windows, Mac y Linux',
      'Sincronización cloud en tiempo real',
      'Modo offline con reconciliación'
    ],
    technologies: ['Electron', 'Angular', 'PostgreSQL', 'SQLite', 'Node.js'],
    faq: [
      { q: '¿Funciona sin internet?', a: 'Sí. Diseñamos el software para que opere offline y sincronice cuando recupera conexión.' }
    ],
    color: '#94a3b8',
    metaDescription: 'Software de escritorio a medida en Chile: POS, inventario, facturación. Multiplataforma con sincronización cloud.',
    keywords: 'software empresarial chile, sistema pos chile, inventario, facturacion electronica'
  }
];
