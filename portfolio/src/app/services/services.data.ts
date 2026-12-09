/**
 * Catálogo de servicios, agrupado en cuatro pilares.
 *
 * Aquí va solo la estructura y el SEO de cada página. Los textos visibles
 * (título, problema, solución, funcionalidades, FAQ) viven en
 * i18n/translations.ts → serviceItems.<slug>, en ES y EN; el JSON-LD usa la
 * versión en español de esas mismas claves para no duplicar contenido.
 */

export type Pillar = 'dev' | 'ai' | '3d' | 'consult';

export interface ServiceItem {
  slug: string;
  icon: string;
  pillar: Pillar;
  color: string;
  /** Proyectos del portafolio que demuestran el servicio. */
  projects?: string[];
  /** Servicio nuevo (se marca con una etiqueta). */
  isNew?: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  /** Versión en inglés: slug de /en/services/<slug> y su SEO. */
  en: ServiceSeoEn;
}

export interface ServiceSeoEn {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}

export interface PillarInfo {
  key: Pillar;
  icon: string;
  color: string;
  /** Página a la que lleva la tarjeta del pilar. */
  route: string;
}

export const PILLARS: PillarInfo[] = [
  { key: 'dev',     icon: 'bi-code-slash',     color: 'var(--c-dev)',     route: '/servicios/desarrollo-web' },
  { key: 'ai',      icon: 'bi-cpu',            color: 'var(--c-ai)',      route: '/servicios/agentes-ia' },
  { key: '3d',      icon: 'bi-box',            color: 'var(--c-3d)',      route: '/servicios/desarrollo-3d' },
  { key: 'consult', icon: 'bi-lightbulb',      color: 'var(--c-consult)', route: '/servicios/consultoria-tecnologica' }
];

export const SERVICES_DATA: ServiceItem[] = [
  // ---- Desarrollo de software ----
  {
    slug: 'desarrollo-web',
    icon: 'bi-globe-americas',
    pillar: 'dev',
    color: '#38bdf8',
    projects: ['catblack', 'codestore', 'patagonia-integral-fix'],
    metaTitle: 'Desarrollo web a medida en Chile: sitios, tiendas online y plataformas',
    metaDescription: 'Desarrollo web profesional en Chile: sitios corporativos, tiendas online y plataformas a medida, rápidas y preparadas para Google. Mira proyectos reales en producción.',
    keywords: 'desarrollo web chile, paginas web profesionales, tienda online chile, ecommerce a medida, plataforma web a medida, programador web chile',
    en: {
      slug: 'web-development',
      metaTitle: 'Custom Web Development: Websites, Stores and Platforms',
      metaDescription: 'We design and build company websites, online stores and custom web platforms that load fast, show up on Google and are easy to manage. See our live work.',
      keywords: 'custom web development, web development company, ecommerce website development, custom web application development, business website design, online store development, web platform development'
    }
  },
  {
    slug: 'desarrollo-movil',
    icon: 'bi-phone',
    pillar: 'dev',
    color: '#7dd3fc',
    metaTitle: 'Desarrollo de apps móviles para iOS y Android en Chile',
    metaDescription: 'Apps móviles para iOS y Android hechas a medida en Chile: notificaciones, pagos, modo sin conexión y publicación en App Store y Google Play.',
    keywords: 'desarrollo apps moviles chile, crear app android, crear app ios, aplicaciones moviles empresas chile',
    en: {
      slug: 'mobile-app-development',
      metaTitle: 'Custom Mobile App Development for iOS and Android',
      metaDescription: 'Custom iOS and Android apps with push notifications, in-app payments and offline mode, published to the App Store and Google Play. Tell us about your app.',
      keywords: 'mobile app development, custom mobile app development, ios app development, android app development, cross-platform app development, app store publishing'
    }
  },
  {
    slug: 'desarrollo-apis',
    icon: 'bi-diagram-3-fill',
    pillar: 'dev',
    color: '#f59e0b',
    metaTitle: 'Integraciones y desarrollo de APIs en Chile',
    metaDescription: 'Conectamos tus sistemas de ventas, inventario y contabilidad, y creamos APIs documentadas para que otros se integren con tu plataforma. Integraciones a medida en Chile.',
    keywords: 'integracion de sistemas chile, desarrollo api chile, conectar sistemas empresa, integraciones a medida',
    en: {
      slug: 'api-integrations',
      metaTitle: 'API Integrations and Development: Connect Your Systems',
      metaDescription: 'We connect your sales, inventory and accounting systems and build documented APIs so partners can integrate with you. No more copying data by hand. Let\'s talk.',
      keywords: 'api integration services, api development, system integration services, custom api development, connect business systems, inventory and accounting integration'
    }
  },
  {
    slug: 'software-escritorio',
    icon: 'bi-laptop',
    pillar: 'dev',
    color: '#94a3b8',
    metaTitle: 'Software de escritorio a medida: POS, inventario y facturación',
    metaDescription: 'Software de escritorio a medida en Chile: punto de venta, inventario y facturación, con modo sin conexión y sincronización en la nube.',
    keywords: 'software a medida chile, sistema punto de venta, software inventario, software facturacion chile',
    en: {
      slug: 'desktop-software',
      metaTitle: 'Custom Desktop Software: POS, Inventory and Invoicing',
      metaDescription: 'Custom desktop software for point of sale, inventory and invoicing. Works offline, syncs to the cloud and ends double data entry. Tell us how you work.',
      keywords: 'custom desktop software, desktop application development, point of sale software, inventory management software, invoicing software, offline desktop app'
    }
  },
  {
    slug: 'devops-servidores',
    icon: 'bi-server',
    pillar: 'dev',
    color: '#fb923c',
    metaTitle: 'Administración de servidores y DevOps en Chile',
    metaDescription: 'Servidores ordenados y seguros: despliegues automáticos, respaldos, monitoreo con alertas y un plan claro para cuando algo falla. DevOps en Chile.',
    keywords: 'administracion de servidores chile, devops chile, respaldos servidores, monitoreo sitios web',
    en: {
      slug: 'devops',
      metaTitle: 'DevOps and Server Management: Backups and Monitoring',
      metaDescription: 'Organized, secure servers: automated deployments, backups you can restore, monitoring with alerts and a clear plan for when something fails. Let\'s talk.',
      keywords: 'devops services, server management services, server administration, automated deployments, server backup and recovery, website monitoring and alerts'
    }
  },
  {
    slug: 'web-scraping',
    icon: 'bi-database',
    pillar: 'dev',
    color: '#8b5cf6',
    metaTitle: 'Extracción de datos y web scraping en Chile',
    metaDescription: 'Recolección automática de datos públicos para monitorear precios, competencia y mercado. Datos limpios, reportes y alertas. Web scraping en Chile.',
    keywords: 'web scraping chile, extraccion de datos, monitoreo de precios, monitoreo competencia',
    en: {
      slug: 'web-scraping',
      metaTitle: 'Web Scraping Services: Price and Competitor Monitoring',
      metaDescription: 'We collect public web data automatically to track prices, competitors and your market, and deliver clean data, reports and alerts. Tell us what to track.',
      keywords: 'web scraping services, data extraction services, price monitoring, competitor price tracking, market data collection, automated data collection'
    }
  },

  // ---- Inteligencia artificial ----
  {
    slug: 'agentes-ia',
    icon: 'bi-cpu',
    pillar: 'ai',
    color: '#a78bfa',
    metaTitle: 'Agentes de IA para empresas en Chile',
    metaDescription: 'Agentes de IA a medida para empresas en Chile: atienden clientes, automatizan tareas repetitivas y trabajan conectados a tu CRM, ERP o planillas.',
    keywords: 'agentes de ia chile, inteligencia artificial para empresas, automatizacion con ia, chatbot empresas chile, asistente virtual empresa',
    en: {
      slug: 'ai-agents',
      metaTitle: 'AI Agent Development: Customer Service and Automation',
      metaDescription: 'AI agents that answer customers, automate repetitive tasks and work inside your CRM, ERP or spreadsheets. You decide when a person takes over. Let\'s talk.',
      keywords: 'ai agent development, custom ai agents, ai agents for business, ai customer service agent, ai automation, ai chatbot for business, crm and erp ai integration'
    }
  },
  {
    slug: 'ia-aplicada',
    icon: 'bi-robot',
    pillar: 'ai',
    color: '#c084fc',
    metaTitle: 'IA aplicada a procesos: lectura de documentos, imágenes y predicciones',
    metaDescription: 'Inteligencia artificial aplicada a procesos reales: lectura automática de documentos y facturas, clasificación de imágenes y predicciones con tus datos.',
    keywords: 'ia aplicada empresas, ocr facturas chile, lectura automatica documentos, vision computacional chile',
    en: {
      slug: 'applied-ai',
      metaTitle: 'Applied AI: Document Processing, Images and Predictions',
      metaDescription: 'Put AI to work on real processes: reading documents and invoices, classifying images and making predictions from your data. Start with a quick prototype.',
      keywords: 'applied ai for business, ai document processing, invoice data extraction, image classification, predictive analytics, internal ai assistant'
    }
  },

  // ---- 3D ----
  {
    slug: 'desarrollo-3d',
    icon: 'bi-box-fill',
    pillar: '3d',
    color: '#34d399',
    projects: ['catblack'],
    isNew: true,
    metaTitle: 'Desarrollo 3D y simuladores web en Chile',
    metaDescription: 'Modelado y desarrollo 3D para la web en Chile: simuladores de entrenamiento, visualizadores de productos y experiencias interactivas que funcionan en el navegador. Mira los 13 simuladores que hicimos para Cat Black.',
    keywords: 'desarrollo 3d chile, simuladores 3d, simulador de entrenamiento, modelado 3d chile, visualizador 3d de productos, experiencias 3d web, simulador refrigeracion',
    en: {
      slug: '3d-development',
      metaTitle: 'Web-Based 3D Training Simulators and Product Viewers',
      metaDescription: '3D training simulators, product viewers and interactive spaces that run in the browser, with nothing to install. See the 13 simulators we built for Cat Black.',
      keywords: '3d training simulator, web-based 3d simulator, browser-based training simulation, 3d product viewer, 3d development services, 3d modeling services, interactive 3d for the web, hvac training simulator'
    }
  },

  // ---- Consultoría ----
  {
    slug: 'consultoria-tecnologica',
    icon: 'bi-lightbulb-fill',
    pillar: 'consult',
    color: '#fbbf24',
    isNew: true,
    metaTitle: 'Consultoría tecnológica para empresas en Chile',
    metaDescription: 'Consultoría tecnológica en Chile: diagnóstico de procesos y sistemas, hoja de ruta de digitalización, evaluación de proveedores y adopción de IA. Decisiones claras, sin jerga.',
    keywords: 'consultoria tecnologica chile, consultoria transformacion digital, asesoria tecnologica empresas, consultoria inteligencia artificial chile, digitalizacion pymes chile',
    en: {
      slug: 'technology-consulting',
      metaTitle: 'Technology Consulting: Digital Roadmaps and AI Adoption',
      metaDescription: 'Get a clear plan: what to build, what to buy and in what order. We review your processes, systems, vendors and where AI fits. No obligation to build with us.',
      keywords: 'technology consulting, it consulting, digital transformation consulting, ai adoption consulting, technology roadmap, software vendor evaluation, it consulting for small business'
    }
  },
  {
    slug: 'seo-posicionamiento',
    icon: 'bi-bar-chart-line-fill',
    pillar: 'consult',
    color: '#f472b6',
    projects: ['catblack', 'codestore'],
    metaTitle: 'SEO y posicionamiento en Google para empresas en Chile',
    metaDescription: 'SEO en Chile: auditoría técnica, contenidos, SEO local y medición en Google Analytics y Search Console para atraer clientes que ya te están buscando.',
    keywords: 'seo chile, posicionamiento web chile, posicionamiento en google, consultor seo chile, seo local',
    en: {
      slug: 'seo',
      metaTitle: 'SEO Services: Technical SEO, Content and Local SEO',
      metaDescription: 'Get found by customers already searching for you: technical SEO audit, keyword and content plan, local SEO and tracking in Google Analytics and Search Console.',
      keywords: 'seo services, technical seo audit, local seo, seo consultant, seo content strategy, google business profile optimization'
    }
  },
  {
    slug: 'pentesting',
    icon: 'bi-shield-shaded',
    pillar: 'consult',
    color: '#f87171',
    metaTitle: 'Seguridad informática y pentesting en Chile',
    metaDescription: 'Pruebas de seguridad a sitios web, aplicaciones y APIs en Chile. Informe ejecutivo para gerencia y plan técnico de corrección priorizado.',
    keywords: 'pentesting chile, hacking etico, seguridad informatica empresas, auditoria de seguridad web',
    en: {
      slug: 'penetration-testing',
      metaTitle: 'Penetration Testing for Websites, Apps and APIs',
      metaDescription: 'Find vulnerabilities before an attacker does. We test your websites, apps and APIs and deliver an executive report plus a prioritized remediation plan.',
      keywords: 'penetration testing services, web application penetration testing, api security testing, pentesting, owasp top 10 testing, security audit, vulnerability assessment'
    }
  }
];

/** Tipo de proyecto que se preselecciona en /contacto?tipo=… desde cada servicio. */
export function contactTypeFor(s: ServiceItem): string {
  if (s.slug === 'desarrollo-movil') return 'app';
  if (s.slug === 'seo-posicionamiento') return 'seo';
  switch (s.pillar) {
    case 'ai': return 'ia';
    case '3d': return '3d';
    case 'consult': return 'consultoria';
    default: return 'web';
  }
}

/** Los mismos valores para las páginas en inglés: /en/contact?type=consulting. */
const CONTACT_TYPE_EN: Record<string, string> = { ia: 'ai', consultoria: 'consulting', otro: 'other' };

/** Parámetro del botón "Cotizar" de un servicio: ?tipo=ia en español, ?type=ai en inglés. */
export function contactQueryFor(s: ServiceItem, lang: 'es' | 'en'): Record<string, string> {
  const type = contactTypeFor(s);
  return lang === 'en' ? { type: CONTACT_TYPE_EN[type] || type } : { tipo: type };
}

/**
 * Tipo de proyecto a partir de lo que venga en la URL: acepta los valores en español
 * (?tipo=consultoria) y en inglés (?type=consulting), sin importar el idioma de la página.
 */
export function contactTypeFromQuery(value: string | null | undefined): string {
  const v = (value || '').trim().toLowerCase();
  return Object.keys(CONTACT_TYPE_EN).find(es => CONTACT_TYPE_EN[es] === v) || v;
}

export function servicesByPillar(p: Pillar): ServiceItem[] {
  return SERVICES_DATA.filter(s => s.pillar === p);
}
