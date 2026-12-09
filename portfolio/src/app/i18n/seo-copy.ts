import { AppLang } from './translations';

/**
 * Textos SEO por idioma: título, descripción y keywords de cada página, nombres
 * para los datos estructurados (JSON-LD) y la descripción de la organización.
 * El SEO de cada servicio vive en services/services.data.ts (metaTitle… y `en`).
 *
 * El título va sin " | FontTech": SeoService lo agrega.
 */

export interface PageSeo { title: string; description: string; keywords?: string; }

export type SeoPage = 'home' | 'services' | 'projects' | 'blog' | 'contact' | 'notFound';

export interface SeoCopy {
  pages: Record<SeoPage, PageSeo>;
  /** Nombres de las migas de pan (BreadcrumbList). */
  crumbs: { home: string; services: string; projects: string; blog: string };
  /** Nombres de las listas en JSON-LD. */
  names: { servicesList: string; projectsCollection: string; blog: string; offerCatalog: string };
  org: { description: string; knowsAbout: string[] };
  /** Títulos SEO de los casos de estudio (/proyectos/<slug>). */
  projectTitles: Record<string, string>;
  /** Descripción SEO de un caso (máx. ~160 caracteres); si no hay, se usa su resumen visible. */
  projectDescriptions?: Record<string, string>;
  /** Keywords de cada caso; si no hay, se usa projectKeywordsFallback. */
  projectKeywords: Record<string, string>;
  projectKeywordsFallback: (projectName: string) => string;
  /** Valor de inLanguage en JSON-LD. */
  inLanguage: string;
  ogLocale: string;
  /** Imágenes para compartir (en /assets), con el texto en el idioma de la página. */
  ogImages: { home: string; threeD: string };
  /** Texto alternativo (og:image:alt) de esas imágenes. */
  ogAlt: { home: string; threeD: string };
}

export const SEO_COPY: Record<AppLang, SeoCopy> = {
  es: {
    pages: {
      home: {
        title: 'Desarrollo de software, IA y simuladores 3D en Chile',
        description: 'Estudio chileno de desarrollo: sitios web, tiendas online, plataformas a medida, agentes de IA, simuladores 3D y consultoría tecnológica. Mira nuestros proyectos reales.',
        keywords: 'desarrollo de software chile, desarrollo web chile, simuladores 3d, desarrollo 3d chile, agentes de ia chile, consultoria tecnologica chile, tienda online chile, fonttech'
      },
      services: {
        title: 'Servicios: desarrollo de software, IA, 3D y consultoría',
        description: 'Desarrollo web y de apps, agentes de inteligencia artificial, modelado y simuladores 3D, consultoría tecnológica, SEO y seguridad. Servicios para empresas en Chile, con proyectos reales que lo respaldan.',
        keywords: 'servicios desarrollo de software chile, desarrollo web chile, agentes de ia, desarrollo 3d chile, consultoria tecnologica chile, seo chile'
      },
      projects: {
        title: 'Proyectos: tiendas online, plataformas y simuladores 3D',
        description: 'Portafolio de FontTech: tienda y academia con 13 simuladores 3D para Cat Black, el catálogo de software CodeStore, sitios corporativos y colaboraciones con marcas chilenas. Todos en línea.',
        keywords: 'portafolio desarrollo web chile, proyectos fonttech, simuladores 3d, tienda online chile, casos de exito desarrollo software'
      },
      blog: {
        title: 'Blog: guías de desarrollo web, IA, 3D y negocio digital',
        description: 'Artículos prácticos sobre desarrollo web, apps, inteligencia artificial, simuladores 3D y negocio digital en Chile. Escritos por quienes construyen los proyectos.',
        keywords: 'blog desarrollo web chile, guias tecnologia empresas, simuladores 3d capacitacion, inteligencia artificial empresas chile'
      },
      contact: {
        title: 'Contacto: cotiza tu proyecto de software, IA o 3D',
        description: 'Cuéntanos tu proyecto de desarrollo web, inteligencia artificial, simuladores 3D o consultoría. Respondemos en menos de 1 hora hábil.',
        keywords: 'contacto fonttech, cotizar pagina web chile, cotizar simulador 3d, consultoria tecnologica chile, desarrollo de software chile'
      },
      notFound: {
        title: 'Página no encontrada',
        description: 'La página que buscas no existe. Vuelve al inicio o mira nuestros proyectos.'
      }
    },
    crumbs: { home: 'Inicio', services: 'Servicios', projects: 'Proyectos', blog: 'Blog' },
    names: {
      servicesList: 'Servicios de FontTech',
      projectsCollection: 'Proyectos de FontTech',
      blog: 'Blog de FontTech',
      offerCatalog: 'Servicios'
    },
    org: {
      description: 'Estudio chileno de desarrollo de software, inteligencia artificial y modelado 3D. Sitios web, tiendas online, plataformas, agentes de IA, simuladores 3D y consultoría tecnológica.',
      knowsAbout: [
        'Desarrollo web',
        'Tiendas online',
        'Desarrollo de software a medida',
        'Aplicaciones móviles',
        'Inteligencia artificial',
        'Agentes de IA',
        'Modelado 3D',
        'Simuladores 3D de capacitación',
        'Experiencias 3D en el navegador',
        'Consultoría tecnológica',
        'Transformación digital',
        'SEO',
        'Seguridad informática'
      ]
    },
    projectTitles: {
      'catblack': 'Cat Black: tienda online y simuladores 3D de refrigeración',
      'codestore': 'CodeStore: plataforma para publicar software',
      'patagonia-integral-fix': 'Patagonia Integral Fix: sitio web corporativo'
    },
    projectKeywords: {
      'catblack': 'simuladores 3d refrigeracion, simulador aire acondicionado, e-commerce refrigeracion chile, academia refrigeracion online, cat black'
    },
    projectKeywordsFallback: name => `${name.toLowerCase()}, proyecto desarrollo web, portafolio fonttech`,
    inLanguage: 'es-CL',
    ogLocale: 'es_CL',
    ogImages: { home: 'og-lupa.jpg', threeD: 'og-3d.jpg' },
    ogAlt: {
      home: 'FontTech: le encontramos la vuelta a tu negocio. Software, IA y 3D hechos en Chile. Un gato detective con sombrero mira con una lupa un sitio web con asistente de IA.',
      threeD: 'Modelado y desarrollo 3D de FontTech: simuladores 3D que funcionan en el navegador. 13 publicados para Cat Black, sin instalar nada. En la imagen: el banco didáctico de A/C automotriz OT-01.'
    }
  },

  en: {
    pages: {
      home: {
        title: 'Custom Software, AI and 3D Development Studio in Chile',
        description: 'We build custom software, AI agents and 3D simulators that run in the browser. Based in Chile, working with clients worldwide. See our live projects.',
        keywords: 'custom software development, software development company chile, nearshore software development latin america, ai agent development, 3d training simulators, web-based 3d simulator, 3d product viewer, fonttech'
      },
      services: {
        title: 'Software Development, AI, 3D and Consulting Services',
        description: 'Web and mobile development, AI agents, 3D simulators, consulting, SEO and security testing from a nearshore studio in Chile. Pick a service or write to us.',
        keywords: 'software development services, ai development services, 3d development services, technology consulting services, seo services, penetration testing services, nearshore software development'
      },
      projects: {
        title: 'Portfolio: Online Stores, Platforms and 3D Simulators',
        description: 'See our work: an online store and academy with 13 browser-based 3D simulators for Cat Black, the CodeStore software catalog and company websites. All live.',
        keywords: 'software development portfolio, web development case studies, 3d training simulator case study, online store development, custom web platform, fonttech projects'
      },
      blog: {
        title: 'Blog: Guides on Web Apps, AI Agents and 3D Simulators',
        description: 'Practical guides on web apps, mobile apps, online stores, AI agents and 3D training simulators, written by the team that builds them. Start reading.',
        keywords: 'software development guides, ai agents for business, 3d training simulators, website vs web app, how to build an online store, how to build a mobile app, software developer scams'
      },
      contact: {
        title: 'Contact: Get a Quote for Software, AI or 3D Projects',
        description: 'Tell us about your software, AI or 3D project. Based in Chile, we work remotely in English or Spanish and reply within 1 business hour (Chile time).',
        keywords: 'contact fonttech, software development quote, ai project quote, 3d simulator quote, hire a software development studio, nearshore software development chile'
      },
      notFound: {
        title: 'Page Not Found',
        description: 'The link may be mistyped or the page may have moved. Go back to the FontTech home page or browse our software, AI and 3D projects to find what you need.'
      }
    },
    crumbs: { home: 'Home', services: 'Services', projects: 'Projects', blog: 'Blog' },
    names: {
      servicesList: 'FontTech Services',
      projectsCollection: 'FontTech Projects',
      blog: 'FontTech Blog',
      offerCatalog: 'Services'
    },
    org: {
      description: 'Software development, artificial intelligence and 3D modeling studio based in Chile, working remotely with clients worldwide in English and Spanish. Websites, online stores, custom platforms, mobile apps, AI agents, browser-based 3D simulators and technology consulting.',
      knowsAbout: [
        'Web development',
        'E-commerce',
        'Custom software development',
        'Mobile app development',
        'Artificial intelligence',
        'AI agents',
        '3D modeling',
        '3D training simulators',
        'Browser-based 3D experiences',
        'Technology consulting',
        'Digital transformation',
        'SEO',
        'Cybersecurity'
      ]
    },
    projectTitles: {
      'catblack': '3D HVAC Training Simulators in the Browser: Cat Black',
      'codestore': 'Software Catalog Platform Built for SEO: CodeStore',
      'patagonia-integral-fix': 'Electrical Services Website: Patagonia Integral Fix'
    },
    projectDescriptions: {
      'catblack': 'Online store for refrigeration and A/C supplies with a course academy and a 3D workshop where technicians practice real procedures before going on site.',
      'codestore': 'A platform where companies and developers publish their software, organize it by category and industry, and get inquiries from customers already searching.'
    },
    projectKeywords: {
      'catblack': 'hvac training simulator, 3d refrigeration training simulator, air conditioning training simulator, web-based 3d simulator, 3d training simulator case study, refrigeration online store, cat black',
      'codestore': 'codestore, software catalog platform, software directory website, listing platform development, custom web platform, seo-friendly website, web development case study',
      'patagonia-integral-fix': 'patagonia integral fix, electrical services website, company website design, mobile-first website, contractor website design, small business website, web development case study'
    },
    projectKeywordsFallback: name => `${name.toLowerCase()}, web development case study, fonttech portfolio`,
    inLanguage: 'en',
    ogLocale: 'en_US',
    ogImages: { home: 'og-lupa-en.jpg', threeD: 'og-3d-en.jpg' },
    ogAlt: {
      home: 'FontTech: we crack the case for your business. Software, AI and 3D, made in Chile. A detective cat in a fedora holds a magnifying glass over a website with an AI assistant.',
      threeD: 'FontTech 3D modeling and development: 3D simulators that run in the browser. 13 published for Cat Black, nothing to install. Pictured: the OT-01 automotive A/C training bench.'
    }
  }
};
