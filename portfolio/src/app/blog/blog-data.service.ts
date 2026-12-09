import { Injectable } from '@angular/core';
import { SITE_URL } from '../site.config';
import { AppLang } from '../i18n/translations';
import { BlogPost } from './blog-post.model';
import { BLOG_POSTS_EN } from './blog-posts.en';

export type { BlogPost } from './blog-post.model';

@Injectable({
  providedIn: 'root'
})
export class BlogDataService {

  private posts: BlogPost[] = [
    {
      id: '13',
      slug: 'simuladores-3d-capacitacion-tecnica',
      title: 'Simuladores 3D para capacitación técnica: qué son, cuándo convienen y qué aprendimos con Cat Black',
      excerpt: 'Hicimos 13 simuladores 3D de refrigeración y aire acondicionado que funcionan en el navegador. Te contamos qué es un simulador de capacitación, cuándo vale la pena y qué necesitas para empezar el tuyo.',
      category: 'Desarrollo 3D',
      categoryColor: '#34d399',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Full Stack Developer',
      date: '26 de septiembre de 2026',
      dateISO: '2026-09-26',
      readTime: '7 min',
      image: `${SITE_URL}/assets/images/proyectos/cb-3d-banco-automotriz.jpg`,
      tags: ['Simuladores 3D', 'Capacitación', 'Desarrollo 3D', 'Refrigeración', 'Chile'],
      featured: true,
      content: `
<p>Hay oficios que no se aprenden mirando. Cargar gas refrigerante, hacer vacío o diagnosticar un equipo que no enfría son procedimientos donde el orden de los pasos importa y donde un error con el equipo real sale caro, o es peligroso. Por eso, cuando Cat Black nos pidió una academia para técnicos, los videos no eran suficiente: hacía falta un lugar para practicar.</p>

<h2>Qué es un simulador 3D de capacitación</h2>
<p>Es una recreación interactiva de un equipo o de un lugar de trabajo donde la persona practica el procedimiento completo: conecta, mide, decide y corrige, sin riesgo de romper nada ni de accidentarse. Los que hacemos funcionan en el navegador, así que se abren desde un link en el computador o el celular, sin instalar nada.</p>

<h2>Lo que aprendimos haciendo 13 simuladores para Cat Black</h2>
<p>Para Cat Black Academia desarrollamos 13 simuladores publicados de refrigeración y aire acondicionado: desde un banco didáctico de A/C automotriz hasta la instalación de un split y la mantención de un sistema VRF en un edificio de oficinas. Estas fueron las decisiones que más pesaron:</p>
<ul>
  <li><strong>Tres modos por práctica.</strong> En Estudiar, el simulador guía paso a paso; en Practicar, deja equivocarse y reparar; en Evaluar, pone nota sin ayudas. Separar los modos permite usar el mismo escenario para aprender y para evaluar.</li>
  <li><strong>Fallas ocultas.</strong> Cada intento puede traer una falla distinta. Así nadie aprueba memorizando la secuencia: hay que leer los instrumentos y decidir.</li>
  <li><strong>Equipos a tamaño real.</strong> Autos, splits, compresores y edificios modelados con sus piezas en el lugar correcto, para que lo practicado se parezca a lo que el técnico verá en terreno.</li>
  <li><strong>Sin instalación.</strong> Todo corre en el navegador. En una academia en línea esto es clave: el alumno entra con su cuenta y practica.</li>
</ul>

<h2>Cuándo conviene un simulador 3D (y cuándo no)</h2>
<p>Conviene cuando:</p>
<ul>
  <li>El procedimiento tiene pasos que se pueden hacer mal y equivocarse con el equipo real es caro o peligroso.</li>
  <li>Necesitas capacitar a muchas personas y no tienes equipos o instructores para todos.</li>
  <li>Quieres evaluar de forma pareja: el mismo escenario, las mismas reglas y un registro de cómo le fue a cada persona.</li>
  <li>Vendes un producto técnico y a tus clientes les cuesta entender cómo se instala o se usa.</li>
</ul>
<p>No conviene cuando el contenido cambia todas las semanas, cuando basta con una guía con fotos, o cuando el objetivo es solo mostrar algo de forma atractiva: para eso un video o un visualizador 3D simple es más rápido de hacer y cumple.</p>

<h2>Qué necesitas para empezar</h2>
<ol>
  <li><strong>El procedimiento escrito</strong>, aunque sea en borrador: los pasos, los errores típicos y cómo se detectan.</li>
  <li><strong>Referencias del equipo</strong>: fotos, medidas, planos o acceso al equipo real para modelarlo con fidelidad.</li>
  <li><strong>Una persona que domine el oficio</strong> y revise que cada paso y cada falla se comporten como en la realidad.</li>
  <li><strong>Dónde va a vivir</strong>: tu sitio web, tu tienda o tu plataforma de cursos.</li>
</ol>

<h2>Cómo lo trabajamos</h2>
<p>Partimos con un solo escenario, el más importante, y lo llevamos hasta el final: modelado, interacción, modos de práctica y evaluación. Con ese primer simulador funcionando, tu equipo lo prueba, ajustamos y recién entonces sumamos los siguientes. Es la forma de avanzar rápido sin apostar todo de una vez.</p>
<p>Si quieres ver un ejemplo real, los simuladores de Cat Black están publicados en <a href="https://catblackcl.cl/catblack-academia/simuladores" target="_blank" rel="noopener">catblackcl.cl</a>, y en nuestro <a href="/proyectos/catblack">caso de estudio</a> contamos cómo se armó el proyecto completo.</p>
<p><strong>¿Tienes un procedimiento que se aprendería mejor practicando? <a href="/servicios/desarrollo-3d">Conversemos sobre tu proyecto 3D</a>.</strong></p>

<h2>Preguntas frecuentes</h2>
<h3>¿Un simulador 3D necesita lentes de realidad virtual?</h3>
<p>No. Los que hacemos funcionan en el navegador del computador o del celular, con mouse o con el dedo.</p>
<h3>¿Cuánto tarda hacer un simulador?</h3>
<p>Depende de cuántos equipos haya que modelar y de cuántos pasos y fallas tenga el procedimiento. Por eso partimos con un escenario: te da una referencia concreta de tiempos antes de comprometer el resto.</p>
<h3>¿Se puede conectar con mi plataforma de cursos?</h3>
<p>Sí. En Cat Black los simuladores viven dentro de la academia, con las cuentas de los alumnos, y el modo Evaluar entrega una nota.</p>
      `
    },
    {
      id: '1',
      slug: 'como-desarrollar-negocio-online-chile-2026',
      title: 'Cómo Desarrollar un Negocio Online en Chile 2026',
      excerpt: 'Guía práctica para lanzar y escalar tu empresa digital en Chile: estrategias, herramientas y consideraciones legales clave en el ecosistema chileno de 2026.',
      category: 'Negocios Digitales',
      categoryColor: '#00bcd4',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Full Stack Developer',
      date: '15 de enero de 2026',
      dateISO: '2026-01-15',
      readTime: '12 min',
      image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&q=80',
      tags: ['Negocios', 'Chile', 'E-commerce', 'Emprendimiento', 'Digital'],
      featured: true,
      content: `
<h2>El Ecosistema Digital en Chile 2026</h2>
<p>Chile se ha consolidado como uno de los mercados digitales más maduros de Latinoamérica. Con una penetración de internet superior al 92% y un ecosistema de pagos digitales en plena expansión gracias a la Ley Fintech y Open Finance, las oportunidades para crear un negocio online nunca han sido tan grandes.</p>

<h2>1. Define tu Propuesta de Valor</h2>
<p>Antes de escribir una sola línea de código o registrar un dominio, necesitas tener claridad absoluta sobre qué problema resuelves y para quién. Usa el método Jobs-to-be-Done para entender qué "trabajo" contrata tu cliente cuando compra tu producto.</p>
<ul>
  <li><strong>Investiga el mercado:</strong> Usa Google Trends, herramientas de SEO y grupos de Facebook/LinkedIn para validar la demanda.</li>
  <li><strong>Analiza tu competencia:</strong> ¿Qué están haciendo bien? ¿Dónde están fallando?</li>
  <li><strong>Define tu nicho:</strong> El nicho correcto no es el más grande, es aquel en el que puedes ser el mejor.</li>
</ul>

<h2>2. Constitución Legal y Aspectos Tributarios en Chile</h2>
<p>En 2026, iniciar una empresa en Chile es más sencillo que nunca gracias al registro en línea del SII y el Registro de Empresas y Sociedades (RES):</p>
<ul>
  <li><strong>Empresa Individual de Responsabilidad Limitada (EIRL):</strong> Ideal para comenzar solo. Puedes crearla 100% en línea en menos de 20 minutos.</li>
  <li><strong>SpA (Sociedad por Acciones):</strong> Recomendada si planeas tener inversionistas o socios. Más flexible y moderna.</li>
  <li><strong>RUT y Actividad Económica:</strong> Registra correctamente tu actividad en el SII (código 6201 para Programación y consultoría informática).</li>
  <li><strong>Boleta de Honorarios vs Factura:</strong> Con empresa constituida emites facturas que te dan credibilidad ante clientes corporativos.</li>
</ul>

<h2>3. Elige la Plataforma Tecnológica Correcta</h2>
<p>La tecnología que elijas debe escalar con tu negocio, no limitarlo. Al respecto:</p>
<ul>
  <li><strong>E-commerce B2C (Tienda Online):</strong> Considera una solución custom con Angular/React + backend en Node.js o Laravel. Evita plataformas que cobran comisión por venta si tienes volumen considerable.</li>
  <li><strong>Marketplace:</strong> Necesitarás una arquitectura <strong>multitenant</strong> robusta que permita a múltiples vendedores operar bajo tu plataforma.</li>
  <li><strong>SaaS:</strong> El modelo más escalable en 2026. Cobra mensualidad y crece de forma predecible.</li>
  <li><strong>App Móvil:</strong> Considera lanzar en iOS y Android desde el primer día. Las apps con notificaciones push tienen tasas de retención hasta 3 veces superiores.</li>
</ul>

<h2>4. Medios de Pago en Chile 2026</h2>
<p>El ecosistema de pagos en Chile ha evolucionado significativamente:</p>
<ul>
  <li><strong>Transbank WebPay:</strong> Estándar en el mercado chileno. Aún siendo el más utilizado.</li>
  <li><strong>Mercado Pago:</strong> Excelente para tickets bajos y pagos en cuotas.</li>
  <li><strong>Khipu:</strong> Transferencia inmediata, sin tarjeta. Muy usado en B2B.</li>
  <li><strong>Flow.cl:</strong> API moderna, ideal para developers. Soporta múltiples métodos.</li>
  <li><strong>Open Finance (Ley 21.521):</strong> Permite integración directa con bancos para pagos sin intermediarios.</li>
</ul>

<h2>5. Estrategia de Marketing Digital</h2>
<p>Sin visibilidad, el mejor producto del mundo fracasa:</p>
<ul>
  <li><strong>SEO Local:</strong> Optimiza para búsquedas como "servicio + ciudad" en Chile. Google Business Profile es obligatorio.</li>
  <li><strong>Content Marketing:</strong> Los blogs bien escritos siguen siendo el canal de mayor ROI a largo plazo. Este artículo es un ejemplo.</li>
  <li><strong>Google Ads:</strong> Para resultados inmediatos. Presupuesta mínimo $300.000 CLP/mes para resultados significativos.</li>
  <li><strong>Redes Sociales:</strong> Instagram y TikTok para B2C. LinkedIn para B2B.</li>
  <li><strong>Email Marketing:</strong> ROI de hasta $42 USD por cada $1 invertido. Usa Mailchimp o Brevo.</li>
</ul>

<h2>6. Automatización y Escalabilidad con IA</h2>
<p>En 2026, los negocios que no incorporan Inteligencia Artificial están en desventaja competitiva:</p>
<ul>
  <li><strong>Agentes IA de Atención al Cliente:</strong> Resuelven hasta el 80% de consultas sin intervención humana, reduciendo costos operativos.</li>
  <li><strong>Automatización de Marketing:</strong> Flujos automáticos basados en comportamiento del usuario.</li>
  <li><strong>Análisis Predictivo:</strong> Anticipa qué clientes están a punto de abandonarte (churn prediction).</li>
  <li><strong>Generación de Contenido:</strong> IA para escalar tu estrategia de contenidos de forma consistente.</li>
</ul>

<h2>7. Métricas Clave para Monitorear</h2>
<p>Mide lo que importa, no lo que es fácil de medir:</p>
<ul>
  <li><strong>CAC (Costo de Adquisición de Cliente):</strong> ¿Cuánto te cuesta conseguir un nuevo cliente?</li>
  <li><strong>LTV (Lifetime Value):</strong> ¿Cuánto ingreso genera un cliente durante toda su relación contigo?</li>
  <li><strong>Churn Rate:</strong> Porcentaje de clientes que te abandonan mensualmente.</li>
  <li><strong>MRR/ARR:</strong> Ingresos recurrentes mensuales/anuales. El indicador king en SaaS.</li>
  <li><strong>NPS (Net Promoter Score):</strong> ¿Cuánto recomendarían tus clientes tu negocio?</li>
</ul>

<h2>Conclusión</h2>
<p>Desarrollar un negocio online exitoso en Chile en 2026 requiere una combinación de tecnología sólida, estrategia digital inteligente y metodología ágil. En <strong>FontTech</strong> ayudamos a emprendedores y empresas a convertir sus ideas en productos digitales rentables y escalables. Desde el desarrollo hasta el lanzamiento y el crecimiento.</p>
<p><strong>¿Listo para comenzar? Contáctanos y cotiza tu proyecto hoy mismo.</strong></p>
      `
    },
    {
      id: '2',
      slug: 'beneficios-agente-ia-en-tu-sistema-2026',
      title: 'Beneficios de un Agente IA en tu Sistema 2026',
      excerpt: 'En 2026 los agentes de IA son una ventaja competitiva concreta: atienden clientes 24/7, automatizan procesos repetitivos y reducen costos operativos. Te contamos cómo funcionan y cuánto puedes ahorrar, con cifras reales.',
      category: 'Inteligencia Artificial',
      categoryColor: '#00e676',
      author: 'Kevin Fontt',
      authorRole: 'CEO & AI Solutions Architect',
      date: '8 de febrero de 2026',
      dateISO: '2026-02-08',
      readTime: '10 min',
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
      tags: ['Inteligencia Artificial', 'Automatización', 'Agentes IA', 'Productividad', 'Tecnología'],
      featured: true,
      content: `
<h2>¿Qué es un Agente IA?</h2>
<p>Un Agente de Inteligencia Artificial es un sistema de software que puede percibir su entorno, tomar decisiones autónomas y ejecutar acciones para alcanzar objetivos específicos. A diferencia de un chatbot simple que solo responde preguntas, un Agente IA puede:</p>
<ul>
  <li>Navegar sistemas y buscar información automáticamente</li>
  <li>Tomar decisiones complejas basadas en múltiples variables</li>
  <li>Aprender y mejorar con el tiempo</li>
  <li>Integrarse con tus sistemas existentes (CRM, ERP, APIs)</li>
  <li>Ejecutar tareas de forma completamente autónoma</li>
</ul>

<h2>1. Atención al Cliente 24/7 Sin Costos Extras</h2>
<p>El beneficio más inmediato y medible. Un Agente IA de soporte puede:</p>
<ul>
  <li><strong>Resolver el 70-85% de consultas</strong> sin intervención humana</li>
  <li>Atender en múltiples idiomas simultáneamente (español, inglés, etc.)</li>
  <li>Manejar picos de demanda sin contratar más personal</li>
  <li>Escalar automáticamente casos complejos a agentes humanos</li>
  <li>Recordar el historial completo de cada cliente</li>
</ul>
<p><strong>Impacto real:</strong> Empresas que han implementado Agentes IA reportan reducciones de hasta 60% en costos de soporte al cliente en el primer año.</p>

<h2>2. Automatización de Procesos Empresariales (BPA)</h2>
<p>Los procesos repetitivos consumen tiempo valioso de tu equipo. Un Agente IA puede automatizar:</p>
<ul>
  <li><strong>Procesamiento de facturas y documentos:</strong> Extracción automática de datos con OCR inteligente</li>
  <li><strong>Calificación de leads:</strong> Analiza leads entrantes y prioriza por probabilidad de cierre</li>
  <li><strong>Generación de reportes:</strong> Informes ejecutivos automatizados con insights accionables</li>
  <li><strong>Onboarding de clientes:</strong> Proceso guiado e inteligente que reduce tiempo de activación</li>
  <li><strong>Gestión de inventario:</strong> Órdenes automáticas basadas en patrones de consumo</li>
</ul>

<h2>3. Personalización a Escala</h2>
<p>En 2026, los clientes esperan experiencias personalizadas. Los Agentes IA lo hacen posible a escala:</p>
<ul>
  <li>Recomendaciones de productos/servicios basadas en comportamiento individual</li>
  <li>Comunicaciones personalizadas en el momento correcto</li>
  <li>Precios dinámicos según perfil del cliente y demanda</li>
  <li>Contenido adaptado a cada segmento de usuario</li>
</ul>

<h2>4. Análisis Predictivo y Toma de Decisiones</h2>
<p>Los Agentes IA no solo reaccionan, anticipan:</p>
<ul>
  <li><strong>Predicción de churn:</strong> Identifica clientes en riesgo de abandonarte antes de que lo hagan</li>
  <li><strong>Forecasting de ventas:</strong> Predicciones de demanda con precisión superior al 90%</li>
  <li><strong>Detección de fraude:</strong> Identifica patrones anómalos en tiempo real</li>
  <li><strong>Mantenimiento predictivo:</strong> Para empresas con activos físicos o tecnológicos</li>
</ul>

<h2>5. Integración con tus Sistemas Actuales</h2>
<p>Un Agente IA moderno se integra con todo tu stack tecnológico:</p>
<ul>
  <li>CRM (Salesforce, HubSpot, Zoho)</li>
  <li>ERP (SAP, Odoo, Oracle)</li>
  <li>Plataformas de e-commerce (Shopify, WooCommerce, soluciones custom)</li>
  <li>Herramientas de comunicación (Slack, Teams, WhatsApp Business API)</li>
  <li>Bases de datos propietarias y APIs internas</li>
</ul>

<h2>6. ROI Real: ¿Cuánto Puedes Ahorrar?</h2>
<p>Ejemplo ilustrativo: lo que puede lograr una PYME de 15 empleados con un Agente IA bien implementado:</p>
<ul>
  <li>Reducción en costos de soporte: <strong>$2.400.000 CLP/mes</strong></li>
  <li>Tiempo ahorrado en tareas manuales: <strong>320 horas/mes</strong></li>
  <li>Incremento en conversión de leads: <strong>+34%</strong></li>
  <li>Satisfacción del cliente (NPS): mejoró de 42 a <strong>71 puntos</strong></li>
</ul>
<p>Inversión en implementación: <strong>recuperada en 4 meses</strong>.</p>

<h2>7. Cómo Implementar un Agente IA en tu Negocio</h2>
<p>El proceso que seguimos en FontTech:</p>
<ol>
  <li><strong>Diagnóstico:</strong> Identificamos los procesos con mayor potencial de automatización en tu empresa</li>
  <li><strong>Diseño:</strong> Definimos la arquitectura del agente, flujos de conversación y casos de uso</li>
  <li><strong>Desarrollo:</strong> Construimos el agente con modelos de OpenAI, Anthropic o Google, según lo que tu caso y tu presupuesto necesiten</li>
  <li><strong>Integración:</strong> Conectamos con tus sistemas via APIs</li>
  <li><strong>Entrenamiento:</strong> Personalizamos con tu base de conocimiento empresarial</li>
  <li><strong>Lanzamiento y Monitoreo:</strong> Medimos resultados y optimizamos continuamente</li>
</ol>

<h2>Conclusión</h2>
<p>Los Agentes IA ya no son un lujo exclusivo de las grandes corporaciones. En 2026, son una herramienta accesible que puede transformar fundamentalmente cómo opera tu negocio. Las empresas que los adopten ahora tendrán una ventaja competitiva difícil de alcanzar para quienes lleguen tarde.</p>
<p><strong>¿Quieres un Agente IA para tu empresa? Contáctanos y te hacemos una demo personalizada.</strong></p>
      `
    },
    {
      id: '3',
      slug: 'como-evitar-estafas-con-desarrolladores',
      title: 'Cómo Evitar Estafas con Desarrolladores de Software',
      excerpt: 'El mercado del desarrollo de software está lleno de oportunidades, pero también de riesgos. Aprende a identificar red flags, pedir las garantías correctas y elegir un partner tecnológico confiable.',
      category: 'Guías & Consejos',
      categoryColor: '#ff5722',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Software Consultant',
      date: '22 de enero de 2026',
      dateISO: '2026-01-22',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
      tags: ['Consejos', 'Seguridad', 'Desarrollo de Software', 'Contratos', 'Due Diligence'],
      featured: false,
      content: `
<h2>La Realidad del Mercado</h2>
<p>En 2026, miles de personas y empresas en Latinoamérica pierden millones de pesos contratando desarrolladores que no entregan lo prometido, entregan software defectuoso, o simplemente desaparecen con el dinero. Esta guía te ayudará a protegerte.</p>

<h2>Red Flags: Señales de Alerta que Debes Reconocer</h2>
<ul>
  <li><strong>🚩 Precios demasiado bajos:</strong> Un sistema web completo no puede costar $150.000 CLP. Si alguien te cotiza así, está mintiendo sobre lo que entregará o lo que puede hacer.</li>
  <li><strong>🚩 Sin contrato o contrato vago:</strong> "Lo hacemos de palabra" es una señal de peligro enorme. Sin un contrato detallado, no tienes protección alguna.</li>
  <li><strong>🚩 No muestran trabajo previo:</strong> Todo developer profesional tiene un portafolio, repositorios en GitHub, o referencias verificables. Si no los tienen, desconfía.</li>
  <li><strong>🚩 Presionan para pago total anticipado:</strong> Un profesional serio acepta pagos por hitos. Si exigen el 100% por adelantado, es una bandera roja enorme.</li>
  <li><strong>🚩 No tienen RUT de empresa ni boleta:</strong> Si no pueden emitir documentación tributaria, no son un proveedor formal.</li>
  <li><strong>🚩 Promesas irreales de tiempos:</strong> "Tu app completa en 1 semana" es una mentira. Los proyectos de calidad llevan tiempo.</li>
  <li><strong>🚩 Comunicación deficiente:</strong> Si tardan días en responder antes de que seas cliente, imagina después.</li>
</ul>

<h2>Qué Debes Exigir ANTES de Contratar</h2>
<ol>
  <li><strong>Portafolio verificable:</strong> Pide URLs de proyectos en producción. Verifica que los sitios funcionen y sean de calidad real.</li>
  <li><strong>Referencias de clientes anteriores:</strong> Habla directamente con al menos 2 clientes previos. Pregunta: ¿entregaron a tiempo? ¿El código es de calidad? ¿Te recomendarían contratarlos?</li>
  <li><strong>Propuesta técnica detallada:</strong> Debe incluir tecnologías a usar, arquitectura propuesta, y criterios de aceptación claros.</li>
  <li><strong>Cronograma con hitos medibles:</strong> Cada hito debe tener una fecha y un entregable específico y verificable.</li>
  <li><strong>Contrato formal bien redactado:</strong> Que incluya: alcance del proyecto, propiedad del código, SLAs, penalizaciones por incumplimiento, y proceso de resolución de disputas.</li>
</ol>

<h2>La Estructura de Pago Correcta</h2>
<p>Una estructura de pago profesional sana:</p>
<ul>
  <li><strong>30% al inicio</strong> (para cubrir costo de diseño y estructura inicial)</li>
  <li><strong>30% al completar hito 1</strong> (generalmente el 50% del desarrollo)</li>
  <li><strong>30% al completar hito 2</strong> (producto terminado, listo para lanzamiento)</li>
  <li><strong>10% al mes después del lanzamiento</strong> (cuando se confirma que todo funciona correctamente en producción)</li>
</ul>

<h2>Due Diligence: Cómo Verificar que son Legítimos</h2>
<ul>
  <li><strong>Busca el RUT en el SII:</strong> Verifica que la empresa existe legalmente</li>
  <li><strong>Googlea el nombre de la empresa y el developer:</strong> Busca reviews, menciones, redes sociales</li>
  <li><strong>LinkedIn:</strong> Verifica el perfil profesional y la trayectoria</li>
  <li><strong>GitHub:</strong> Revisa su actividad. Un developer activo tiene commits frecuentes y proyectos públicos</li>
  <li><strong>Pide una reunión por videollamada:</strong> Ver al equipo en persona (virtual) da más confianza que solo chatear</li>
</ul>

<h2>El Contrato: Qué No Puede Faltar</h2>
<ul>
  <li>Descripción detallada del software a desarrollar (scope)</li>
  <li>Especificación de que el <strong>código fuente es de tu propiedad</strong> al finalizar</li>
  <li>Acceso al repositorio desde el primer día (no al final)</li>
  <li>Garantía de funcionamiento mínima (recomendamos 90 días)</li>
  <li>Cláusula de confidencialidad (NDA)</li>
  <li>Proceso de entrega y criterios de aceptación</li>
  <li>Qué pasa si el proyecto se cancela a mitad</li>
</ul>

<h2>Una Empresa Seria: Cómo la Reconoces</h2>
<p>En <strong>FontTech</strong>, operamos con total transparencia:</p>
<ul>
  <li>✅ Empresa constituida en Chile con RUT propio</li>
  <li>✅ Portafolio completo y referencias disponibles</li>
  <li>✅ Contrato formal antes de iniciar cualquier proyecto</li>
  <li>✅ Acceso a repositorio desde el primer commit</li>
  <li>✅ Código limpio, documentado y de tu propiedad</li>
</ul>

<h2>Conclusión</h2>
<p>Contratar desarrollo de software es una inversión importante. No la gastes mal. Con los criterios de esta guía puedes reducir dramáticamente el riesgo de ser estafado y asegurarte de contratar a un partner tecnológico que realmente cumpla.</p>
<p><strong>¿Tienes un proyecto en mente? <a href="/contacto">Escríbenos y lo cotizamos</a>.</strong></p>
      `
    },
    {
      id: '4',
      slug: 'como-crear-tienda-online-profesional',
      title: 'Cómo Crear una Tienda Online Profesional en 2026',
      excerpt: 'No toda tienda online convierte igual. Aprende qué diferencia una tienda amateur de una profesional que vende 24/7. Tecnología, UX, pasarelas de pago y más.',
      category: 'E-Commerce',
      categoryColor: '#9c27b0',
      author: 'Kevin Fontt',
      authorRole: 'Full Stack Developer & E-commerce Specialist',
      date: '3 de febrero de 2026',
      dateISO: '2026-02-03',
      readTime: '11 min',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      tags: ['E-commerce', 'Tienda Online', 'Ventas', 'UX/UI', 'Pagos Digitales'],
      featured: false,
      content: `
<h2>¿Por Qué Importa "Hacerlo Profesional"?</h2>
<p>El 68% de los usuarios abandona una tienda online en los primeros 15 segundos si no genera confianza. En 2026, los consumidores chilenos y latinoamericanos son más exigentes que nunca. Una tienda amateur no solo no vende, daña tu marca.</p>

<h2>Los 8 Pilares de una Tienda Profesional</h2>

<h2>1. Velocidad de Carga (Core Web Vitals)</h2>
<p>Google y los usuarios penalizan las webs lentas. Tu tienda debe:</p>
<ul>
  <li>Cargar en menos de <strong>2.5 segundos</strong> (LCP)</li>
  <li>Tener un INP inferior a <strong>200ms</strong> (la métrica que reemplazó al FID)</li>
  <li>CLS menor a <strong>0.1</strong> (sin saltos visuales)</li>
  <li>Imágenes en formato WebP o AVIF</li>
  <li>CDN para entregar assets desde servidores cercanos al usuario</li>
</ul>

<h2>2. Diseño Centrado en la Conversión</h2>
<ul>
  <li><strong>Jerarquía visual clara:</strong> El usuario debe saber qué hacer en cada momento</li>
  <li><strong>CTAs visibles y persuasivos:</strong> "Comprar ahora", "Añadir al carrito" deben ser imposibles de ignorar</li>
  <li><strong>Imágenes de producto de calidad:</strong> Al menos 4 ángulos, zoom, y video si es posible</li>
  <li><strong>Precio + Beneficios cerca del botón:</strong> No obligues al usuario a buscar información</li>
  <li><strong>Prueba social visible:</strong> Reviews, ratings, número de ventas</li>
</ul>

<h2>3. Mobile-First (No Opcional)</h2>
<p>En Chile, el 74% de las compras online se inician desde dispositivos móviles en 2026:</p>
<ul>
  <li>Diseño completamente responsive</li>
  <li>Botones táctiles de al menos 48x48px</li>
  <li>Checkout simplificado para móvil (máximo 3 pasos)</li>
  <li>Pago con 1 clic (Apple Pay, Google Pay)</li>
  <li>App móvil nativa si tienes volumen alto de usuarios recurrentes</li>
</ul>

<h2>4. Pasarelas de Pago Confiables</h2>
<ul>
  <li><strong>WebPay Plus (Transbank):</strong> El estándar en Chile. Necesario para muchos clientes corporativos</li>
  <li><strong>Mercado Pago:</strong> Cuotas sin interés, muy popular en B2C</li>
  <li><strong>Khipu:</strong> Transferencia directa, excelente conversión en usuarios que no tienen tarjeta</li>
  <li><strong>Crypto (opcional):</strong> Para negocios con clientes tech-savvy o internacionales</li>
</ul>

<h2>5. SEO Técnico desde el Inicio</h2>
<ul>
  <li>URLs amigables: <code>/productos/nombre-del-producto</code></li>
  <li>Meta titles y descriptions únicas por producto</li>
  <li>Schema markup para rich snippets en Google</li>
  <li>Sitemap XML automático</li>
  <li>Datos estructurados Product/Offer para Google Shopping</li>
</ul>

<h2>6. Seguridad y Confianza</h2>
<ul>
  <li><strong>SSL/HTTPS:</strong> Obligatorio. Sin esto nadie comprará.</li>
  <li><strong>Política de privacidad y devoluciones visibles</strong></li>
  <li><strong>Sellos de seguridad:</strong> Transbank, Mercado Pago tienen sellos que aumentan la confianza</li>
  <li><strong>Información de contacto real:</strong> Teléfono, dirección, RUT de empresa</li>
  <li><strong>PCI DSS Compliance:</strong> Para manejo seguro de datos de tarjetas</li>
</ul>

<h2>7. Gestión de Inventario y Logística</h2>
<ul>
  <li>Sistema de stock en tiempo real</li>
  <li>Alertas de bajo inventario automatizadas</li>
  <li>Integración con Correos de Chile, Starken, Chilexpress o Blue Express para cálculo automático de envíos</li>
  <li>Tracking de envíos visible para el cliente</li>
  <li>Política de devoluciones clara y fácil de ejecutar</li>
</ul>

<h2>8. Analytics y Optimización Continua</h2>
<ul>
  <li><strong>Google Analytics 4:</strong> Comprende el comportamiento de tus usuarios</li>
  <li><strong>Heatmaps (Hotjar o Microsoft Clarity):</strong> Ve dónde hacen clic tus usuarios</li>
  <li><strong>A/B Testing:</strong> Prueba variantes de tu checkout para mejorar conversión</li>
  <li><strong>Funnel de compra:</strong> Identifica exactamente dónde se pierden los clientes</li>
</ul>

<h2>Tecnología Recomendada para Tu Tienda</h2>
<table>
  <tr><th>Necesidad</th><th>Solución Recomendada</th></tr>
  <tr><td>PYME, presupuesto moderado</td><td>Custom e-commerce en Angular/React + Laravel API</td></tr>
  <tr><td>Empresa mediana, escala rápida</td><td>Arquitectura multitenant con microservicios</td></tr>
  <tr><td>Marketplace multi-vendor</td><td>Plataforma custom con panel de vendors y comisiones</td></tr>
</table>

<h2>Conclusión</h2>
<p>Una tienda profesional no es cara, es una inversión que se paga sola. La diferencia entre una tienda que convierte al 1% y una que convierte al 3% puede significar triplicar tus ventas con el mismo tráfico.</p>
<p><strong>¿Quieres una tienda que convierta de verdad? Cotiza con nosotros.</strong></p>
      `
    },
    {
      id: '5',
      slug: 'como-crear-aplicacion-movil-profesional',
      title: 'Cómo Crear una Aplicación Móvil Profesional en 2026',
      excerpt: 'De la idea a la App Store y Google Play. Todo lo que necesitas saber para desarrollar una aplicación móvil de calidad que usuarios descarguen, usen y recomienden.',
      category: 'Desarrollo Móvil',
      categoryColor: '#2979ff',
      author: 'Kevin Fontt',
      authorRole: 'Mobile Developer & Tech Lead',
      date: '10 de febrero de 2026',
      dateISO: '2026-02-10',
      readTime: '13 min',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
      tags: ['Apps Móviles', 'Android', 'iOS', 'React Native', 'Flutter', 'UX Mobile'],
      featured: false,
      content: `
<h2>El Mercado Móvil en 2026</h2>
<p>Las apps móviles representan el 62% del tráfico web global en 2026. En Chile, el smartphone es el dispositivo principal para el 89% de los menores de 45 años. Si tu negocio no tiene presencia móvil de calidad, estás perdiendo clientes todos los días.</p>

<h2>Fase 1: Estrategia y Validación</h2>
<p>Antes de invertir en desarrollo, valida tu idea:</p>
<ul>
  <li><strong>Define el problema core:</strong> ¿Qué problema específico resuelve tu app? Sé brutal con el foco.</li>
  <li><strong>Investiga competidores:</strong> Descarga y usa las apps de tu competencia. Identifica sus fortalezas y debilidades.</li>
  <li><strong>MVP primero:</strong> Lanza una versión mínima viable con las 2-3 funcionalidades más importantes. Mejor iterar rápido que tardar 2 años en lanzar algo perfecto.</li>
  <li><strong>Valida con usuarios reales:</strong> Consigue 10-20 personas de tu target que prueben prototipos antes de escribir código.</li>
</ul>

<h2>Fase 2: Diseño UX/UI</h2>
<p>El diseño es lo primero que toca el usuario. En apps, la experiencia lo es todo:</p>
<ul>
  <li><strong>User Journey Mapping:</strong> Define cada pantalla y el flujo entre ellas</li>
  <li><strong>Wireframes primero:</strong> Esqueletos de baja fidelidad para validar flujos</li>
  <li><strong>Design System:</strong> Componentes consistentes, paleta de colores, tipografía</li>
  <li><strong>Prototipo interactivo:</strong> En Figma antes de codificar. Ahorra semanas de desarrollo</li>
  <li><strong>Guidelines de plataforma:</strong> Human Interface Guidelines (iOS) y Material Design 3 (Android)</li>
</ul>

<h2>Fase 3: Tecnología - ¿Nativa o Multiplataforma?</h2>

<h3>Apps Nativas (Swift/Kotlin)</h3>
<p><strong>Cuándo usarlas:</strong> Cuando necesitas máximo rendimiento, acceso completo al hardware, o una experiencia muy diferenciada por plataforma.</p>
<ul>
  <li>✅ Mejor rendimiento y fluidez</li>
  <li>✅ Acceso completo a APIs del dispositivo</li>
  <li>❌ Mayor costo (desarrollar dos apps separadas)</li>
  <li>❌ Mayor tiempo de desarrollo</li>
</ul>

<h3>React Native</h3>
<p><strong>Cuándo usarlo:</strong> Equipo web existente, presupuesto moderado, lanzamiento rápido.</p>
<ul>
  <li>✅ Un equipo desarrolla para iOS y Android</li>
  <li>✅ Comparte código con app web</li>
  <li>✅ Gran ecosistema de librerías</li>
  <li>❌ Menor rendimiento en animaciones pesadas</li>
</ul>

<h3>Flutter (Recomendado en 2026)</h3>
<p><strong>Nuestra recomendación para la mayoría de proyectos:</strong></p>
<ul>
  <li>✅ Rendimiento cercano al nativo (compilado a código nativo)</li>
  <li>✅ UI consistente y personalizable en ambas plataformas</li>
  <li>✅ También corre en Web y Desktop</li>
  <li>✅ Hot reload para desarrollo rápido</li>
  <li>✅ Excelente para apps con UI rica y animaciones</li>
</ul>

<h2>Fase 4: Backend y APIs</h2>
<p>Una app móvil sin backend robusto es una cáscara vacía:</p>
<ul>
  <li><strong>API REST o GraphQL:</strong> El corazón que alimenta tu app</li>
  <li><strong>Autenticación segura:</strong> JWT, OAuth 2.0, biometría</li>
  <li><strong>Push Notifications:</strong> Firebase Cloud Messaging (FCM) para Android, APNs para iOS. Las notificaciones push aumentan el engagement en hasta un 88%</li>
  <li><strong>Sincronización offline:</strong> La app debe funcionar sin internet y sincronizar al reconectarse</li>
  <li><strong>WebSockets:</strong> Para funcionalidades en tiempo real (chat, actualizaciones live)</li>
</ul>

<h2>Notificaciones Push: El Canal Más Poderoso</h2>
<p>Las notificaciones push, bien usadas, son el canal de mayor ROI en marketing móvil:</p>
<ul>
  <li>Tasa de apertura promedio: <strong>7.8%</strong> (vs 2.1% de email)</li>
  <li>Las notificaciones personalizadas convierten <strong>4x más</strong> que las generales</li>
  <li>Usar notificaciones rich (con imagen, botones de acción)</li>
  <li>Respetar la privacidad: permitir al usuario configurar sus preferencias</li>
  <li>Momento correcto: testeado, no a las 3am</li>
</ul>

<h2>Fase 5: Publicación en Stores</h2>
<ul>
  <li><strong>App Store (iOS):</strong> Requiere cuenta de developer Apple ($99 USD/año). Proceso de review 1-7 días. Estricto con guidelines.</li>
  <li><strong>Google Play:</strong> Cuenta de developer Google ($25 USD único). Review más rápido (1-3 días). Más permisivo.</li>
  <li><strong>ASO (App Store Optimization):</strong> El SEO de las apps. Keywords en título, descripción, screenshots de calidad, rating alto.</li>
</ul>

<h2>Fase 6: Analytics y Growth</h2>
<ul>
  <li><strong>Firebase Analytics:</strong> Comportamiento de usuarios en la app</li>
  <li><strong>A/B Testing:</strong> Firebase Remote Config para testear features</li>
  <li><strong>Crash Reporting:</strong> Sentry o Firebase Crashlytics para bugs en producción</li>
  <li><strong>Retention Cohorts:</strong> ¿Cuántos usuarios siguen usando la app al mes 1, 3, 6?</li>
</ul>

<h2>Presupuesto Referencial 2026</h2>
<ul>
  <li><strong>App MVP básica:</strong> desde $3.500.000 CLP</li>
  <li><strong>App con backend completo + integraciones:</strong> desde $7.000.000 CLP</li>
  <li><strong>App marketplace compleja:</strong> desde $16.000.000 CLP</li>
</ul>

<h2>Conclusión</h2>
<p>Crear una app profesional requiere proceso, no solo código. En FontTech desarrollamos apps móviles nativas y multiplataforma con foco en conversión, retención y escalabilidad. Desde el diseño UX/UI hasta la publicación y growth.</p>
<p><strong>¿Tienes una idea para una app? <a href="/contacto">Cuéntanosla</a>. Respondemos en menos de 1 hora hábil.</strong></p>
      `
    },
    {
      id: '6',
      slug: 'como-hacer-real-una-idea-de-negocio',
      title: 'Cómo Hacer Real tu Idea de Negocio en 2026',
      excerpt: 'Tienes la idea, pero ¿cómo pasas del "se me ocurrió" al negocio real funcionando? Esta guía paso a paso te lleva desde la chispa hasta el lanzamiento y las primeras ventas.',
      category: 'Emprendimiento',
      categoryColor: '#ff9800',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Product Strategist',
      date: '28 de enero de 2026',
      dateISO: '2026-01-28',
      readTime: '9 min',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
      tags: ['Emprendimiento', 'Startups', 'MVP', 'Lean', 'Validación', 'Negocios'],
      featured: false,
      content: `
<h2>El Gap entre la Idea y la Realidad</h2>
<p>Todos tenemos ideas. La diferencia entre un emprendedor y alguien que "algún día va a hacer algo" es la ejecución. Este proceso probado te lleva desde la idea hasta el negocio real, minimizando el riesgo y maximizando la velocidad.</p>

<h2>Paso 1: Reformula tu Idea como un Problema</h2>
<p>Las ideas nacen como soluciones, pero deben validarse como problemas:</p>
<ul>
  <li><strong>Malo:</strong> "Quiero crear una app de delivery de comida"</li>
  <li><strong>Bueno:</strong> "Los trabajadores en el centro de Santiago no tienen opciones rápidas y económicas de almuerzo entre las 12-2pm"</li>
</ul>
<p>El problema es lo que validas. La solución puede cambiar mil veces.</p>

<h2>Paso 2: Validación Antes de Invertir</h2>
<p>La validación debe ser económica y rápida. No gastes en desarrollo antes de validar:</p>
<ul>
  <li><strong>Entrevistas a clientes potenciales:</strong> 15-20 conversaciones de 30 minutos. Escucha, no vendas.</li>
  <li><strong>Landing page + Google Ads:</strong> $50.000 CLP en ads pueden validar la demanda real</li>
  <li><strong>Grupo en Redes Sociales:</strong> Construye una comunidad alrededor del problema</li>
  <li><strong>Pre-ventas:</strong> Si alguien paga antes de que exista, tienes validación real</li>
  <li><strong>Prototipos en papel o Figma:</strong> Muestra mockups a potenciales clientes antes de construir</li>
</ul>

<h2>Paso 3: Define tu Modelo de Negocio</h2>
<p>Usa el Business Model Canvas para estructurar:</p>
<ul>
  <li><strong>Segmento de clientes:</strong> ¿A quién específicamente sirves?</li>
  <li><strong>Propuesta de valor:</strong> ¿Qué problema resuelves y cómo?</li>
  <li><strong>Canales:</strong> ¿Cómo llegas a tus clientes?</li>
  <li><strong>Flujos de ingresos:</strong> ¿Cómo ganas dinero? (Suscripción, por uso, comisión)</li>
  <li><strong>Estructura de costos:</strong> ¿Cuáles son tus costos principales?</li>
</ul>

<h2>Paso 4: Construye el MVP (Mínimo Producto Viable)</h2>
<p>El MVP no es el producto más pequeño posible. Es el producto más pequeño que valida tu hipótesis principal:</p>
<ul>
  <li>Lista las 20 features que quieres tener</li>
  <li>Tacha 15 de ellas. Las 5 restantes son tu MVP</li>
  <li>Lanza en 4-8 semanas, no en 1 año</li>
  <li>Busca 10 clientes beta que paguen (aunque sea poco)</li>
  <li>Itera semanalmente basado en feedback real</li>
</ul>

<h2>Paso 5: El Equipo Correcto</h2>
<p>La startup se cae sin equipo correcto. Para un negocio tech necesitas:</p>
<ul>
  <li><strong>Hustler:</strong> El vendedor, quien consigue clientes y tracción</li>
  <li><strong>Hacker:</strong> El developer que construye el producto</li>
  <li><strong>Designer:</strong> El que crea experiencias que la gente ama</li>
</ul>
<p>Si no tienes equipo completo, considera un partner de desarrollo como FontTech para el componente tecnológico mientras tú te concentras en ventas y clientes.</p>

<h2>Paso 6: Financiamiento</h2>
<p>Opciones para el mercado chileno en 2026:</p>
<ul>
  <li><strong>Bootstrapping:</strong> Crecer con tus propios recursos. Más lento, pero mantienes el control total.</li>
  <li><strong>CORFO:</strong> Capital Semilla, subsidios y programas de apoyo a emprendedores</li>
  <li><strong>Incubadoras y aceleradoras:</strong> Start-Up Chile (CORFO), 3IE de la UTFSM, Incuba UC</li>
  <li><strong>Inversionistas ángeles:</strong> Redes como ChileGlobal Angels conectan startups en etapa temprana con inversionistas</li>
  <li><strong>Venture Capital:</strong> Para cuando ya tienes tracción probada</li>
</ul>

<h2>Paso 7: Lanzamiento y Primeras Ventas</h2>
<p>El lanzamiento no es un evento, es un proceso:</p>
<ul>
  <li><strong>Soft Launch:</strong> Lanza a un grupo pequeño y controlado primero</li>
  <li><strong>Product Hunt:</strong> Si es una app o SaaS, lanza en Product Hunt</li>
  <li><strong>LinkedIn y redes:</strong> Tu red personal es tu primer canal de ventas</li>
  <li><strong>PR / Medios:</strong> Una nota de prensa en El Mercurio o Pulso puede dar tracción inicial</li>
  <li><strong>Cold outreach:</strong> Contacta directamente a potenciales clientes. El email frío bien hecho funciona.</li>
</ul>

<h2>Paso 8: Mide, Aprende, Itera</h2>
<p>El ciclo Build-Measure-Learn (Lean Startup) es tu mejor aliado:</p>
<ul>
  <li>Define métricas de éxito antes de lanzar</li>
  <li>Mide religiosamente</li>
  <li>Aprende de los datos (no de las opiniones)</li>
  <li>Pivota si los datos lo indican, persiste si funcionan</li>
</ul>

<h2>El Error Más Común</h2>
<p>Esperar demasiado para lanzar. La perfección es enemiga del lanzamiento. Tu MVP va a tener bugs. Tu producto va a mejorar. Pero sin usuarios reales, nunca sabrás qué mejorar.</p>
<blockquote><em>"Si no te da vergüenza la primera versión de tu producto, es que lanzaste demasiado tarde."</em> — Reid Hoffman, co-founder de LinkedIn</blockquote>

<h2>Conclusión</h2>
<p>Hacer real tu idea de negocio es un proceso iterativo que combina validación rápida, construcción ágil y ventas proactivas. En FontTech hemos acompañado a múltiples emprendedores desde la idea hasta el producto en producción. Somos tu equipo de tecnología.</p>
<p><strong>¿Tienes una idea? <a href="/contacto">Cuéntanosla</a>.</strong></p>
      `
    },
    {
      id: '7',
      slug: 'freelance-vs-agencia-desarrollo-software-chile-2026',
      title: 'Desarrollador Freelance Experto vs. Agencia de Software en Chile (2026): Precios y Cuál Elegir',
      excerpt: 'La pregunta no es qué opción es más barata, sino qué nivel de riesgo y velocidad soporta tu negocio hoy. Analizamos precios reales, ventajas y casos de uso para que tomes la decisión correcta.',
      category: 'Consultoría Tech',
      categoryColor: '#ff9800',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Software Consultant',
      date: '3 de marzo de 2026',
      dateISO: '2026-03-03',
      readTime: '9 min',
      image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=800&q=80',
      tags: ['Consultoría', 'Freelance', 'Agencia', 'Precios', 'Chile'],
      featured: true,
      content: `
<p>Cada semana recibimos la misma pregunta de gerentes generales y dueños de Pymes en Chile: <strong>"¿Me conviene contratar a un freelance o a una agencia de desarrollo de software?"</strong></p>
<p>La respuesta honesta es: <em>depende.</em> La pregunta correcta no es cuál opción es más barata, sino <strong>qué nivel de riesgo y velocidad soporta tu negocio hoy</strong>.</p>
<p>En FontTech ofrecemos ambos modelos. Por eso podemos hablar con total transparencia — sin conflicto de interés — sobre cuándo cada uno tiene sentido.</p>

<h2>El Desarrollador Freelance (Arquitecto Consultor Senior)</h2>
<p>Olvídate del estereotipo del freelance que desaparece después del primer pago. Estamos hablando de un perfil completamente distinto: un <strong>consultor fullstack senior o arquitecto de software</strong> con 8 o más años de experiencia, que trabaja con pocos clientes simultáneamente y se involucra profundamente en tu proyecto.</p>
<p>Este profesional puede diseñar la arquitectura de tu sistema, revisar seguridad, construir un MVP funcional o auditar el código de tu equipo interno.</p>

<h3>¿Cuándo tiene sentido contratar un Freelance Senior?</h3>
<ul>
  <li><strong>Estás creando un MVP</strong> y necesitas velocidad sin la estructura de costos de una agencia</li>
  <li><strong>Tienes un equipo interno</strong> pero necesitas una auditoría técnica o de ciberseguridad</li>
  <li><strong>El proyecto no tiene plazo crítico</strong> pero sí presupuesto acotado</li>
  <li><strong>Necesitas un consultor de confianza</strong> para evaluar propuestas de terceros antes de firmar</li>
</ul>

<h3>Precios de Consultoría Freelance Senior en Chile 2026</h3>
<ul>
  <li><strong>Tarifa por hora:</strong> entre <strong>$40.000 y $80.000 CLP/hora</strong> para perfiles senior o arquitectos con especialización en ciberseguridad o IA</li>
  <li><strong>Retainer mensual:</strong> entre <strong>$2.500.000 y $4.000.000 CLP/mes</strong> para dedicación parcial estructurada (típicamente 80-100 horas al mes)</li>
  <li><strong>Proyecto cerrado MVP:</strong> entre $3.500.000 y $8.000.000 CLP dependiendo del alcance</li>
</ul>
<p>El valor no está en el tiempo, está en la experiencia acumulada. Un consultor senior resuelve en 2 horas lo que un junior demoraría 2 semanas.</p>

<h2>La Agencia de Desarrollo (El Equipo Multidisciplinario)</h2>
<p>Una agencia seria no es simplemente "un grupo de freelances bajo el mismo techo". Es una <strong>estructura organizada con roles paralelos especializados</strong>: diseñador UX/UI, desarrolladores frontend y backend, ingeniero DevOps, tester QA, especialista en seguridad, y un Project Manager que coordina todo.</p>
<p>Esto significa que mientras un rol avanza, otro puede estar ejecutando en paralelo — entregando velocity real que un solo profesional no puede igualar.</p>

<h3>¿Cuándo tiene sentido contratar una Agencia?</h3>
<ul>
  <li><strong>Tienes una fecha límite agresiva</strong> (lanzamiento en 3 meses, presentación a directorio, evento clave)</li>
  <li><strong>El proyecto requiere múltiples disciplinas simultáneas</strong>: diseño, backend, móvil, QA y seguridad en paralelo</li>
  <li><strong>Necesitas un producto "llave en mano"</strong> corporativo: documentado, probado y con garantía</li>
  <li><strong>El presupuesto lo permite</strong> y el riesgo de fallo operativo es alto (migración de sistema crítico, e-commerce de alto volumen)</li>
  <li>Quieres un partner tecnológico que te acompañe en crecimiento, no solo que "entregue y se vaya"</li>
</ul>

<h3>Precios de una Agencia de Desarrollo de Software en Chile 2026</h3>
<ul>
  <li><strong>Proyecto cerrado básico</strong> (web app o app móvil MVP): desde <strong>$8.000.000 CLP</strong></li>
  <li><strong>Plataforma media con integraciones</strong> (pagos, APIs, panel admin): entre <strong>$15.000.000 y $22.000.000 CLP</strong></li>
  <li><strong>Producto complejo</strong> (marketplace, SaaS multitenant, sistema empresarial): <strong>$25.000.000 a $50.000.000+ CLP</strong></li>
  <li><strong>Retainer de mantenimiento y crecimiento:</strong> desde $2.800.000 CLP/mes</li>
</ul>
<p>El precio mayor se justifica por la suma de roles especializados, la garantía post-entrega, los procesos QA y la infraestructura de gestión de proyecto.</p>

<h2>Tabla Comparativa Definitiva</h2>
<table>
  <tr>
    <th>Criterio</th>
    <th>Freelance Senior / Consultor</th>
    <th>Agencia de Desarrollo</th>
  </tr>
  <tr>
    <td><strong>Inversión Inicial</strong></td>
    <td>$2.500.000 – $8.000.000 CLP</td>
    <td>$8.000.000 – $50.000.000+ CLP</td>
  </tr>
  <tr>
    <td><strong>Velocidad de Ejecución</strong></td>
    <td>Media – depende de disponibilidad y alcance</td>
    <td>Alta – múltiples roles trabajando en paralelo</td>
  </tr>
  <tr>
    <td><strong>Comunicación</strong></td>
    <td>Directa, fluida, sin intermediarios</td>
    <td>Estructurada con PM, más formal y documentada</td>
  </tr>
  <tr>
    <td><strong>Roles Incluidos</strong></td>
    <td>1 experto (puede subcontratar puntualmente)</td>
    <td>UX/UI, Dev, QA, DevOps, Seguridad, PM</td>
  </tr>
  <tr>
    <td><strong>Riesgo (Bus Factor)</strong></td>
    <td>Alto – si el consultor cae, el proyecto para</td>
    <td>Bajo – equipo cubre ausencias individuales</td>
  </tr>
  <tr>
    <td><strong>Ideal para</strong></td>
    <td>MVP, auditorías, presupuesto acotado</td>
    <td>Producto crítico, fecha límite, escala corporativa</td>
  </tr>
  <tr>
    <td><strong>Garantía Post-Entrega</strong></td>
    <td>Variable, acordar en contrato</td>
    <td>Incluida, generalmente 60-90 días</td>
  </tr>
</table>

<h2>No Hay Opción Incorrecta, Solo Mala Alineación</h2>
<p>Un freelance senior entregando un MVP en 6 semanas puede tener mejor retorno de inversión que una agencia cobrando $20 millones por el mismo alcance. Y una agencia con equipo completo puede salvar un proyecto crítico que un solo developer nunca terminaría a tiempo.</p>
<p>El error fatal es elegir por precio sin considerar el <strong>costo total del riesgo</strong>: ¿cuánto le cuesta a tu empresa llegar tarde al mercado? ¿Cuánto vale perder un cliente corporativo por un sistema que falló?</p>
<p>En <strong>FontTech</strong> ofrecemos ambos modelos. Podemos ser tu consultor senior de confianza para un MVP lean, o desplegar nuestro equipo completo para un producto de misión crítica.</p>

<h2>¿No sabes cuál modelo te conviene? Hablemos.</h2>
<p>Escríbenos y coordinamos una reunión corta para revisar tu idea, tus objetivos y tu plazo, y cotizar tu proyecto.</p>
<p>Porque preferimos ganarte como cliente en el proyecto correcto, que perderte en el proyecto equivocado.</p>
<p><strong>→ <a href="/contacto">Cotizar mi proyecto</a></strong></p>
      `
    },
    {
      id: '8',
      slug: 'pagina-web-vs-aplicacion-web-diferencias',
      title: 'Página Web vs. Aplicación Web: ¿Cuál necesita realmente tu empresa en Chile? (Precios y Tiempos 2026)',
      excerpt: 'Todos los días recibimos cotizaciones que dicen: "Necesito una página web como Uber". Eso no es una página, es un software complejo. Te explicamos la diferencia, los precios reales y cómo saber qué necesitas.',
      category: 'Consultoría Tech',
      categoryColor: '#ff9800',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Software Architect',
      date: '17 de marzo de 2026',
      dateISO: '2026-03-17',
      readTime: '10 min',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      tags: ['Consultoría', 'Página Web', 'App Web', 'Precios', 'Chile', 'UX'],
      featured: false,
      content: `
<p>Todos los días recibimos correos con peticiones como estas:</p>
<ul>
  <li><em>"Necesito una página web como Uber"</em></li>
  <li><em>"Quiero una web como MercadoLibre pero para mi rubro"</em></li>
  <li><em>"¿Cuánto cuesta una página web con login, pagos y gestión de inventario?"</em></li>
</ul>
<p>Lo que describe cada uno de esos mensajes <strong>no es una página web. Es un software complejo</strong>. Y cotizarlos como si fueran lo mismo es el error más caro que puede cometer una empresa.</p>
<p>En esta guía te explicamos — sin tecnicismos — qué es cada cosa, cuánto cuesta realmente en Chile en 2026 y cómo saber cuál necesita tu negocio antes de gastar un peso.</p>

<h2>¿Qué es una Página Web? (Tu Vitrina Digital)</h2>
<p>Una página web es principalmente un <strong>canal de marketing digital</strong>. Su objetivo es que te encuentren en Google, presentar tus servicios con profesionalismo y captar leads (formularios de contacto, llamadas, WhatsApp).</p>
<p>Es estática o semi-dinámica: el contenido cambia poco y los visitantes solo <strong>leen o consultan información</strong>. Puede estar gestionada por un CMS como WordPress, o ser un sitio profesional a medida con código limpio y optimizado para SEO.</p>

<h3>Ejemplos claros de páginas web:</h3>
<ul>
  <li>Web corporativa de un estudio de abogados, clínica o constructora</li>
  <li>Landing page para lanzar un nuevo producto o servicio</li>
  <li>Blog de contenidos para posicionamiento orgánico</li>
  <li>Sitio de presentación de una startup antes de tener producto</li>
  <li>Portal institucional sin área privada de usuarios</li>
</ul>
<p>Una página web bien construida puede tener formularios de contacto, integración con Google Analytics, un chat básico de WhatsApp y un diseño moderno y responsive. Pero el usuario nunca <em>hace</em> nada dentro del sistema: solo <em>lee</em>.</p>

<h2>¿Qué es una Aplicación Web? (El Motor de tu Negocio)</h2>
<p>Una aplicación web es <strong>un software interactivo que vive en la nube</strong>. Aquí los usuarios no solo leen — <strong>hacen cosas</strong>: crean cuentas, suben archivos, realizan pagos, gestionan inventario, emiten documentos, se comunican en tiempo real.</p>
<p>La aplicación web <em>es</em> el servicio que ofreces, o es el sistema interno que hace funcionar tu empresa. Sin ella, el negocio no opera.</p>

<h3>Ejemplos claros de aplicaciones web:</h3>
<ul>
  <li><strong>Portal de pacientes</strong> para una clínica: agenda de horas, historial clínico, pagos en línea</li>
  <li><strong>Sistema de inventario a medida</strong> con reportes, alertas y acceso por roles</li>
  <li><strong>CRM propio</strong> para gestión de vendedores, clientes y pipeline comercial</li>
  <li><strong>E-commerce complejo</strong> con múltiples vendedores, comisiones, facturación automática y SII</li>
  <li><strong>SaaS B2B</strong> que cobras mensualmente a tus propios clientes</li>
  <li><strong>Marketplace</strong> con sistema de matchmaking, votaciones y pagos escrow</li>
</ul>
<p>La diferencia clave: en una página web el servidor <em>muestra</em> información. En una aplicación web el servidor <em>procesa lógica de negocio</em> y protege datos sensibles en tiempo real.</p>

<h2>Diferencias en Ciberseguridad (Aquí No Hay Atajos)</h2>
<p>Este es el punto que más se subvalora al momento de cotizar. Y donde la diferencia de presupuesto se justifica completamente.</p>

<h3>Seguridad en una Página Web:</h3>
<ul>
  <li>Certificado SSL/HTTPS — obligatorio</li>
  <li>Firewall básico de aplicación web (WAF)</li>
  <li>Actualizaciones del CMS si aplica (WordPress, etc.)</li>
  <li>Validación básica de formularios contra spam y XSS</li>
</ul>

<h3>Seguridad en una Aplicación Web:</h3>
<ul>
  <li><strong>Arquitectura segura desde el diseño</strong> (Secure by Design): autenticación, autorización, manejo de sesiones</li>
  <li><strong>Protección de datos sensibles</strong>: RUTs, tarjetas bancarias, historial médico, contraseñas cifradas (bcrypt, Argon2)</li>
  <li><strong>Cumplimiento normativo chileno</strong>: Ley 21.719 de Protección de Datos Personales (moderniza el régimen de la Ley 19.628; plena vigencia en diciembre de 2026) y Ley Marco de Ciberseguridad (Ley 21.663)</li>
  <li><strong>Pentesting y análisis OWASP Top 10</strong> antes del lanzamiento</li>
  <li><strong>Cifrado en tránsito y en reposo</strong> para datos críticos</li>
  <li><strong>Logging y monitoreo de anomalías</strong> en tiempo real</li>
  <li><strong>Rate limiting y protección contra fuerza bruta</strong> en endpoints de autenticación</li>
</ul>
<p>Una aplicación web sin seguridad adecuada no es solo un riesgo técnico. Es una <strong>responsabilidad legal</strong>. Las multas y el daño reputacional por una filtración de datos en Chile en 2026 pueden destruir empresas.</p>

<h2>Tabla de Precios y Tiempos: La Realidad del Mercado 2026</h2>
<table>
  <tr>
    <th>Tipo de Proyecto</th>
    <th>Costo Estimado (CLP)</th>
    <th>Tiempo de Desarrollo</th>
    <th>Qué incluye</th>
  </tr>
  <tr>
    <td><strong>Página Web Profesional</strong></td>
    <td>$500.000 – $1.500.000</td>
    <td>2 a 4 semanas</td>
    <td>Diseño custom, SEO on-page, formularios, SSL, hosting básico</td>
  </tr>
  <tr>
    <td><strong>Web App MVP (funcional básico)</strong></td>
    <td>$5.000.000 – $10.000.000</td>
    <td>6 a 10 semanas</td>
    <td>Login, CRUD principal, 1 integración de pago, panel admin básico</td>
  </tr>
  <tr>
    <td><strong>Web App Media (producto real)</strong></td>
    <td>$10.000.000 – $18.000.000</td>
    <td>3 a 5 meses</td>
    <td>Múltiples roles, integraciones API, reportería, notificaciones</td>
  </tr>
  <tr>
    <td><strong>Web App Compleja (SaaS / Marketplace)</strong></td>
    <td>$20.000.000 – $50.000.000+</td>
    <td>5 a 8 meses</td>
    <td>Multitenant, pasarelas múltiples, IA integrada, pentesting, DevOps</td>
  </tr>
</table>
<p><em>Importante: estos rangos corresponden a agencias serias con procesos de calidad en Santiago y Chile. Cotizaciones por debajo de estos valores para proyectos complejos son señal de alerta que debe investigarse.</em></p>

<h2>El Test de 3 Preguntas: ¿Qué Camino Tomar?</h2>
<p>Antes de cotizar con cualquier proveedor, respóndete estas tres preguntas con honestidad:</p>

<h3>Pregunta 1: ¿El usuario solo va a leer o necesita interactuar?</h3>
<ul>
  <li>Solo leer (ver servicios, leer blog, contactar) → <strong>Página Web</strong></li>
  <li>Crear cuenta, comprar, subir archivos, ver su historial → <strong>Aplicación Web</strong></li>
</ul>

<h3>Pregunta 2: ¿Necesitas integrarse con otros sistemas?</h3>
<ul>
  <li>Sin integraciones (o solo Google Analytics) → puede ser una <strong>Página Web avanzada</strong></li>
  <li>Necesitas conectar con SII, Transbank, Khipu, tu ERP, WhatsApp API o sistemas bancarios → definitivamente <strong>Aplicación Web</strong></li>
</ul>

<h3>Pregunta 3: ¿Es para vender un servicio o el software ES el servicio?</h3>
<ul>
  <li>El sitio web <em>promociona</em> tu negocio real → <strong>Página Web</strong></li>
  <li>El sistema <em>es</em> la herramienta que tus clientes usan (o la que opera tu empresa por dentro) → <strong>Aplicación Web</strong></li>
</ul>
<p>Si respondiste "aplicación web" en las tres preguntas, cualquier proveedor que te cotice eso como "una página web con formulario" te está vendiendo un camino directo al fracaso.</p>

<h2>Conclusión: Invertir en lo Equivocado Siempre Sale Caro</h2>
<p>Contratar una página web cuando necesitas una aplicación significa que en 6 meses tendrás que tirar todo y empezar de cero. Y contratar una aplicación web compleja cuando solo necesitas una vitrina digital significa desperdiciar presupuesto valioso que tu empresa necesita en otra parte.</p>
<p>La diferencia la hace un diagnóstico técnico honesto <strong>antes</strong> de escribir la primera línea de código.</p>
<p>En <strong>FontTech</strong>, antes de cualquier cotización hacemos exactamente eso: un análisis de tu caso real, con preguntas concretas sobre tus usuarios, tus integraciones y tu modelo de negocio. Sin asumir, sin adivinar.</p>

<h2>No Adivines la Tecnología que Necesitas</h2>
<p><strong>Escríbenos y coordinamos una reunión corta para revisar tu proyecto y cotizarlo.</strong></p>
<p>Te diremos si necesitas una página web ágil o una aplicación web robusta, qué conviene según tu caso y en cuánto tiempo la tendrías funcionando.</p>
<p><strong>→ <a href="/contacto">Cotizar mi proyecto</a></strong></p>
      `
    },
    {
      id: '9',
      slug: 'cuanto-cuesta-app-movil-chile-2026',
      title: '¿Cuánto Cuesta Hacer una App Móvil en Chile 2026?',
      excerpt: 'Precios reales, tiempos de desarrollo y qué factores cambian radicalmente el presupuesto. La guía más directa del mercado chileno para que llegues a cotizar con los números correctos.',
      category: 'Precios & Presupuestos',
      pricing: true,
      categoryColor: '#2979ff',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Mobile Architect',
      date: '7 de abril de 2026',
      dateISO: '2026-04-07',
      readTime: '10 min',
      image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&q=80',
      tags: ['App Móvil', 'Precios', 'iOS', 'Android', 'Chile', 'Flutter'],
      featured: false,
      content: `
<p>Una pregunta, dos universos de respuesta. "¿Cuánto cuesta una app?" puede tener respuestas que van desde <strong>$3.000.000 CLP hasta $80.000.000 CLP</strong>. Y ambas pueden ser correctas.</p>
<p>El precio de una app móvil en Chile en 2026 depende de cuatro variables críticas: plataforma, complejidad funcional, integración con sistemas externos y el tipo de proveedor que contrates. En esta guía vas a entender cada una.</p>

<h2>Los 4 Factores que Determinan el Precio de tu App</h2>

<h3>1. Plataforma: ¿iOS, Android o ambas?</h3>
<p>Esta decisión por sí sola puede duplicar el presupuesto si no se toma bien:</p>
<ul>
  <li><strong>Solo Android:</strong> Cubre el 72% del mercado móvil chileno. Recomendado para B2C masivo.</li>
  <li><strong>Solo iOS:</strong> Menor volumen, pero usuario con mayor poder adquisitivo. Ideal para servicios premium B2C o apps internas corporativas.</li>
  <li><strong>Ambas plataformas (multiplataforma):</strong> Con tecnologías como Flutter o React Native, puedes cubrir ambas con un solo equipo de desarrollo, reduciendo el costo entre un 35% y 50% versus desarrollo nativo separado.</li>
</ul>

<h3>2. Complejidad Funcional</h3>
<p>La complejidad no es cuántas pantallas tiene la app. Es cuánta <em>lógica de negocio</em> procesa:</p>
<ul>
  <li><strong>Baja:</strong> Catálogo de productos, formularios, lectura de contenido, notificaciones push básicas.</li>
  <li><strong>Media:</strong> Login, perfil de usuario, carrito de compras, pagos, historial, sincronización offline.</li>
  <li><strong>Alta:</strong> Marketplace, geolocalización en tiempo real, videollamadas, IA integrada, integración con SII o ERPs empresariales.</li>
</ul>

<h3>3. Integraciones Externas</h3>
<p>Cada integración suma tiempo y costo real. Las más comunes en Chile:</p>
<ul>
  <li><strong>Transbank WebPay / Mercado Pago / Khipu:</strong> $300.000–$800.000 CLP adicionales</li>
  <li><strong>Firebase (notificaciones, analytics, auth):</strong> incluido en la mayoría de presupuestos modernos</li>
  <li><strong>APIs del SII o Previred:</strong> $500.000–$1.500.000 CLP adicionales según parsing requerido</li>
  <li><strong>Integración con ERP (SAP, Odoo):</strong> desde $1.200.000 CLP adicionales</li>
</ul>

<h3>4. Proveedor: Freelance Senior, Equipo Externo o Agencia Fullstack</h3>
<p>El mismo proyecto puede tener tres precios radicalmente distintos según quién lo desarrolle y bajo qué proceso de calidad.</p>

<h2>Tabla de Precios Reales: App Móvil en Chile 2026</h2>
<table>
  <tr>
    <th>Tipo de App</th>
    <th>Plataformas</th>
    <th>Tiempo</th>
    <th>Precio (CLP)</th>
  </tr>
  <tr>
    <td><strong>MVP Básico</strong> (catálogo, login, notificaciones)</td>
    <td>Android o iOS</td>
    <td>6–8 semanas</td>
    <td>$3.500.000 – $6.000.000</td>
  </tr>
  <tr>
    <td><strong>App Media</strong> (pagos, perfil, historial, offline)</td>
    <td>Android + iOS (Flutter)</td>
    <td>10–14 semanas</td>
    <td>$7.000.000 – $14.000.000</td>
  </tr>
  <tr>
    <td><strong>App Compleja</strong> (marketplace, geoloc., IA, ERP)</td>
    <td>Android + iOS + Web</td>
    <td>4–6 meses</td>
    <td>$16.000.000 – $40.000.000</td>
  </tr>
  <tr>
    <td><strong>App Empresarial Crítica</strong> (multitenant, seguridad, SLA)</td>
    <td>Android + iOS + Web</td>
    <td>5–8 meses</td>
    <td>$35.000.000 – $80.000.000+</td>
  </tr>
</table>
<p><em>Precios de referencia para proyectos contratados con agencias o equipos con procesos QA en Santiago, Chile. No incluyen mantenimiento post-lanzamiento.</em></p>

<h2>Costos Ocultos que Nadie te Cuenta</h2>
<p>El presupuesto de desarrollo es solo el inicio. Planifica también:</p>
<ul>
  <li><strong>Cuenta de desarrollador Apple:</strong> USD $99/año (obligatorio para publicar en App Store)</li>
  <li><strong>Cuenta Google Play:</strong> USD $25 pago único</li>
  <li><strong>Hosting del backend/API:</strong> desde $40.000 CLP/mes (puede llegar a $400.000+ con escala)</li>
  <li><strong>Mantenimiento correctivo y evolutivo:</strong> entre el 15% y 20% del valor del proyecto por año</li>
  <li><strong>Actualizaciones por cambios en iOS/Android:</strong> cada nueva versión del SO puede requerir ajustes</li>
</ul>

<h2>¿Flutter o Nativo? La Decisión de Tecnología que Más Impacta en el Precio</h2>
<p>En 2026, <strong>Flutter es nuestra recomendación para el 85% de los proyectos</strong> nuevos en Chile. ¿Por qué?</p>
<ul>
  <li>Un solo codebase para iOS, Android y Web → reduce tiempo de desarrollo hasta 45%</li>
  <li>Rendimiento muy cercano al nativo (compila a código nativo Dart)</li>
  <li>Ecosistema maduro con soporte oficial de Google</li>
  <li>UI altamente personalizable sin dependencia de componentes nativos de cada plataforma</li>
</ul>
<p>Desarrollo <strong>nativo (Swift + Kotlin separados)</strong> solo recomendamos cuando la app requiere acceso muy profundo al hardware del dispositivo o una experiencia de usuario ultra-específica de plataforma que Flutter no puede reproducir.</p>

<h2>Las Notificaciones Push: El ROI Más Alto por Peso Invertido</h2>
<p>Si tu app no tiene notificaciones push configuradas correctamente desde el día 1, estás dejando dinero sobre la mesa. Los datos en 2026 son contundentes:</p>
<ul>
  <li>Apps con onboarding de push notifications tienen <strong>+43% de retención a 30 días</strong></li>
  <li>Las notificaciones personalizadas (basadas en comportamiento) convierten <strong>4.9x más</strong> que las generales</li>
  <li>Configurar Firebase Cloud Messaging correctamente tarda entre 2 y 5 días de desarrollo, y puede ser la diferencia entre una app activa y una app olvidada</li>
</ul>

<h2>Señales de Alerta al Cotizar una App en Chile</h2>
<ul>
  <li><strong>🚩 Propuesta de app iOS + Android completa por menos de $2.000.000 CLP:</strong> imposible con calidad.</li>
  <li><strong>🚩 Sin mencionar tecnología ni arquitectura:</strong> si no saben responder en qué van a construir, no tienen el equipo.</li>
  <li><strong>🚩 Sin proceso de QA ni testing:</strong> una app sin tests lanzada a producción es una bomba de tiempo.</li>
  <li><strong>🚩 Pago 100% anticipado:</strong> estructura de hitos o no firmes.</li>
</ul>

<h2>¿Cuánto Costaría tu App Específica?</h2>
<p>No existe una calculadora que reemplace una conversación técnica real. El precio justo de tu app depende de tus usuarios, tu modelo de negocio, tus integraciones y tu fecha límite real.</p>
<p>En <strong>FontTech</strong> desarrollamos apps móviles para empresas chilenas de todos los tamaños. Antes de cualquier propuesta, revisamos tu caso en una reunión corta.</p>
<p><strong>→ <a href="/contacto">Cotizar mi app</a></strong></p>
      `
    },
    {
      id: '10',
      slug: 'cuanto-cuesta-pagina-web-profesional-chile-2026',
      title: '¿Cuánto Cuesta una Página Web Profesional en Chile 2026?',
      excerpt: 'Los precios reales del mercado chileno, qué incluye cada rango, por qué las cotizaciones varían tanto y cómo no pagar de más ni de menos por tu sitio web corporativo.',
      category: 'Precios & Presupuestos',
      pricing: true,
      categoryColor: '#2979ff',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Full Stack Developer',
      date: '28 de abril de 2026',
      dateISO: '2026-04-28',
      readTime: '9 min',
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
      tags: ['Página Web', 'Precios', 'SEO', 'Chile', 'WordPress', 'Custom'],
      featured: false,
      content: `
<p>Si pediste cotizaciones para tu página web en Chile y te llegaron propuestas de $200.000 CLP y de $3.000.000 CLP para "lo mismo", no estás loco. El mercado tiene rangos extremadamente amplios, y entender por qué es la diferencia entre tomar una buena decisión o arrepentirte en 6 meses.</p>
<p>Esta guía te explica qué hay detrás de cada rango de precio, qué deberías exigir y cuándo gastar más vale realmente la pena.</p>

<h2>¿Por Qué Existe Tanta Diferencia de Precios?</h2>
<p>No todas las páginas web son lo mismo aunque se parezcan superficialmente. La diferencia real está en:</p>
<ul>
  <li><strong>La calidad del código y la arquitectura:</strong> Una web construida con un page builder de arrastrar y soltar no es lo mismo que una desarrollada con código limpio y optimizado.</li>
  <li><strong>El SEO técnico desde la base:</strong> Velocidad de carga, estructura semántica, Core Web Vitals — factores que determinan si Google te encuentra o no.</li>
  <li><strong>El proceso UX/UI:</strong> Diseño que convierte visitantes en clientes versus una plantilla adaptada a tu logo.</li>
  <li><strong>El soporte post-lanzamiento:</strong> ¿Qué pasa cuando algo falla a las 2am antes de tu campaña de Black Friday?</li>
  <li><strong>La experiencia y estructura del proveedor:</strong> Freelance junior, freelance senior, o agencia con equipo completo.</li>
</ul>

<h2>Tabla de Precios Reales: Página Web en Chile 2026</h2>
<table>
  <tr>
    <th>Tipo de Proyecto Web</th>
    <th>Tiempo</th>
    <th>Precio (CLP)</th>
    <th>Qué Incluye</th>
  </tr>
  <tr>
    <td><strong>Landing Page de Conversión</strong></td>
    <td>1–2 semanas</td>
    <td>$350.000 – $800.000</td>
    <td>1 página + SEO básico + formulario + SSL</td>
  </tr>
  <tr>
    <td><strong>Sitio Corporativo Básico</strong> (3–5 secciones)</td>
    <td>2–3 semanas</td>
    <td>$600.000 – $1.400.000</td>
    <td>Diseño custom, responsive, SEO on-page, Google Analytics</td>
  </tr>
  <tr>
    <td><strong>Sitio Profesional con Blog</strong> (5–8 páginas)</td>
    <td>3–5 semanas</td>
    <td>$1.200.000 – $2.500.000</td>
    <td>CMS editable, blog, SEO avanzado, integración WhatsApp/CRM</td>
  </tr>
  <tr>
    <td><strong>Web Corporativa de Alto Impacto</strong></td>
    <td>4–7 semanas</td>
    <td>$2.500.000 – $5.000.000</td>
    <td>Diseño UX/UI premium, animaciones, multiidioma, integración API, estrategia SEO completa</td>
  </tr>
  <tr>
    <td><strong>E-commerce con Pasarela de Pago</strong></td>
    <td>5–10 semanas</td>
    <td>$3.500.000 – $9.000.000</td>
    <td>Tienda online, WebPay/MercadoPago, gestión de inventario, panel admin</td>
  </tr>
</table>
<p><em>Nota: valores para proyectos realizados por agencias o desarrolladores senior en Chile. Los rangos bajos corresponden a proyectos bien delimitados, los altos a proyectos con diseño personalizado y mayor complejidad.</em></p>

<h2>¿WordPress o Desarrollo a Medida? El Debate Real</h2>
<p>Esta es la pregunta más frecuente y merece una respuesta honesta:</p>

<h3>WordPress tiene sentido cuando:</h3>
<ul>
  <li>Necesitas un sitio que tu equipo pueda editar sin conocimientos técnicos</li>
  <li>El presupuesto es acotado y el plazo es corto</li>
  <li>Es un sitio informativo o blog, sin lógica de negocio compleja</li>
  <li>No necesitas integraciones profundas con sistemas externos</li>
</ul>

<h3>Desarrollo a medida (Angular, React, Next.js) tiene sentido cuando:</h3>
<ul>
  <li>La velocidad de carga es crítica para tu estrategia SEO (WordPress mal configurado es lento)</li>
  <li>Necesitas rendimiento en dispositivos móviles nivel lighthouse 95+</li>
  <li>Tendrás integraciones con APIs, CRMs o sistemas propios</li>
  <li>Planeas escalar el contenido o convertirlo en una app web más adelante</li>
  <li>La seguridad es prioritaria (WordPress representa el 90% de los CMS hackeados a nivel mundial)</li>
</ul>

<h2>El Costo Oculto de la Web Barata</h2>
<p>Una página web de $150.000 CLP hecha en Wix o por un junior sin proceso puede parecer atractiva. Pero considera el costo real:</p>
<ul>
  <li><strong>Rediseño completo en 12–18 meses</strong> porque la plataforma no escala: entre $800.000 y $2.000.000 CLP</li>
  <li><strong>Pérdida de posicionamiento SEO</strong> acumulado al migrar mal</li>
  <li><strong>Tiempo de tu equipo</strong> resolviendo problemas técnicos que no deberían existir</li>
  <li><strong>Oportunidades de venta perdidas</strong> por una web lenta o poco profesional que no convierte</li>
</ul>
<p>El verdadero ROI de una página web no está en lo que pagas, sino en cuántos prospectos convierte mensualmente.</p>

<h2>Qué Debe Incluir Siempre una Cotización Seria</h2>
<ul>
  <li>Propuesta de diseño o moodboard antes del desarrollo</li>
  <li>SSL/HTTPS incluido desde el primer día</li>
  <li>Optimización SEO técnica inicial (meta tags, sitemap, Google Search Console)</li>
  <li>Diseño responsive probado en móvil, tablet y desktop</li>
  <li>Al menos 30 días de soporte post-lanzamiento</li>
  <li>Entrega del código fuente o acceso al panel de administración</li>
  <li>Capacitación básica si tiene CMS</li>
</ul>

<h2>Preguntas que Debes Hacer Antes de Contratar</h2>
<ol>
  <li>¿Puedo ver ejemplos de webs similares que hayan hecho?</li>
  <li>¿El diseño es 100% a medida o una plantilla pagada?</li>
  <li>¿Qué puntaje de Google PageSpeed tendrá el sitio al lanzar?</li>
  <li>¿Qué pasa si necesito hacer cambios después de la entrega?</li>
  <li>¿Quién es el dueño del dominio y el hosting?</li>
</ol>

<h2>El Precio Correcto es el que Devuelve la Inversión</h2>
<p>Una web de $2.000.000 CLP que genera 5 nuevos clientes al mes con ticket promedio de $500.000 CLP se paga en su primer mes. Una web de $400.000 CLP que nadie encuentra en Google no se paga nunca.</p>
<p>En <strong>FontTech</strong> desarrollamos páginas web corporativas y e-commerce con foco en rendimiento, SEO técnico y diseño orientado a conversión. Antes de cotizarte, entendemos tu negocio, tu competencia y tus objetivos.</p>
<p><strong>→ <a href="/contacto">Cuéntanos tu proyecto →</a></strong></p>
      `
    },
    {
      id: '11',
      slug: 'freelance-vs-agencia-desarrollador-web-chile',
      title: '¿Cuánto Cobra un Desarrollador Web Freelance vs una Agencia en Chile 2026?',
      excerpt: 'Las tarifas reales del mercado chileno, qué incluye cada modelo, cuándo un freelance te sale más caro que una agencia y cómo comparar cotizaciones que parecen incomparables.',
      category: 'Precios & Presupuestos',
      pricing: true,
      categoryColor: '#2979ff',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Software Consultant',
      date: '19 de mayo de 2026',
      dateISO: '2026-05-19',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
      tags: ['Freelance', 'Agencia', 'Precios', 'Desarrollador Web', 'Chile'],
      featured: false,
      content: `
<p>Pediste dos cotizaciones. Una dice $800.000 CLP. Otra dice $8.000.000 CLP. Ambas son para "el mismo proyecto". ¿Qué está pasando?</p>
<p>En el mercado chileno de desarrollo web de 2026, la dispersión de precios es real y tiene explicaciones concretas. Esta guía te las da todas, con números.</p>

<h2>Las Tarifas Reales del Mercado Chileno en 2026</h2>

<h3>Desarrollador Web Freelance: Rangos por Nivel</h3>
<table>
  <tr>
    <th>Perfil</th>
    <th>Tarifa por Hora (CLP)</th>
    <th>Retainer Mensual (CLP)</th>
    <th>Ideal Para</th>
  </tr>
  <tr>
    <td><strong>Junior</strong> (1–3 años)</td>
    <td>$8.000 – $20.000</td>
    <td>$400.000 – $900.000</td>
    <td>Webs simples, tareas de mantenimiento, CVs digitales</td>
  </tr>
  <tr>
    <td><strong>Semi-Senior</strong> (3–5 años)</td>
    <td>$20.000 – $40.000</td>
    <td>$1.000.000 – $2.200.000</td>
    <td>Proyectos medianos, webs corporativas, integraciones básicas</td>
  </tr>
  <tr>
    <td><strong>Senior / Fullstack</strong> (5–8 años)</td>
    <td>$40.000 – $65.000</td>
    <td>$2.500.000 – $3.800.000</td>
    <td>MVPs, auditorías, proyectos de media complejidad</td>
  </tr>
  <tr>
    <td><strong>Arquitecto / Consultor</strong> (8+ años)</td>
    <td>$65.000 – $100.000</td>
    <td>$3.500.000 – $5.500.000</td>
    <td>Sistemas críticos, consultoría técnica, liderazgo de equipo</td>
  </tr>
</table>

<h3>Agencia de Desarrollo de Software: Rangos de Proyecto</h3>
<table>
  <tr>
    <th>Tipo de Proyecto</th>
    <th>Rango de Precio (CLP)</th>
    <th>Tiempo Promedio</th>
  </tr>
  <tr>
    <td>Sitio web corporativo</td>
    <td>$1.500.000 – $4.500.000</td>
    <td>3–6 semanas</td>
  </tr>
  <tr>
    <td>E-commerce o tienda online</td>
    <td>$4.000.000 – $10.000.000</td>
    <td>6–12 semanas</td>
  </tr>
  <tr>
    <td>Web app o sistema a medida</td>
    <td>$8.000.000 – $25.000.000</td>
    <td>3–6 meses</td>
  </tr>
  <tr>
    <td>Plataforma SaaS o Marketplace</td>
    <td>$20.000.000 – $60.000.000+</td>
    <td>5–10 meses</td>
  </tr>
</table>

<h2>El Error de Comparar Solo el Precio</h2>
<p>Un freelance junior cotiza tu sistema en $1.200.000 CLP. Una agencia lo cotiza en $12.000.000 CLP. ¿El freelance es la opción racional?</p>
<p>Solo si el proyecto se completa. La realidad del mercado:</p>
<ul>
  <li>Una parte importante de los proyectos contratados con freelancers junior no se entrega en el plazo pactado, o simplemente no se entrega nunca. Lo vemos seguido: buena parte de los clientes que nos llegan traen proyectos a medio construir.</li>
  <li>El costo de retomar un proyecto sin terminar y entregárselo a otro proveedor es entre el 60% y 120% del costo original.</li>
  <li>El daño reputacional, las oportunidades de negocio perdidas y el estrés del equipo interno no aparecen en ninguna cotización.</li>
</ul>

<h2>¿Cuándo el Freelance Senior es Mejor que una Agencia?</h2>
<ul>
  <li>Tu proyecto tiene alcance claro y acotado (no "un sistema completo")</li>
  <li>Tienes equipo técnico interno que puede coordinar y revisar</li>
  <li>No hay fecha límite empresarialmente crítica</li>
  <li>El presupuesto es real y no alcanza para una agencia full</li>
  <li>Ya conoces al developer por trabajo previo o referencia directa comprobada</li>
</ul>

<h2>¿Cuándo la Agencia Siempre Gana al Freelance?</h2>
<ul>
  <li>El proyecto requiere diseño UX, desarrollo y QA en paralelo</li>
  <li>Hay una fecha límite con consecuencias reales (lanzamiento público, presentación a directorio)</li>
  <li>El sistema manejará datos sensibles que requieren pentesting y arquitectura segura</li>
  <li>Necesitas garantía formal, contrato corporativo y factura empresa</li>
  <li>El proyecto seguirá evolucionando y necesita mantenimiento estructurado</li>
</ul>

<h2>Cómo Leer una Cotización de Desarrollo Web</h2>
<p>Antes de elegir por precio, verifica que la propuesta responda:</p>
<ol>
  <li><strong>¿Qué tecnología usarán y por qué?</strong> Si no pueden explicarlo, es mala señal.</li>
  <li><strong>¿Cuántas horas de trabajo implica?</strong> El precio dividido por horas te da la tarifa real que están cobrando.</li>
  <li><strong>¿Qué no incluye la propuesta?</strong> El hosting, el dominio, las licencias y el mantenimiento suelen ser adicionales.</li>
  <li><strong>¿Cuál es la estructura de pagos?</strong> Nunca el 100% por adelantado.</li>
  <li><strong>¿Qué sucede si el proyecto demora más de lo estipulado?</strong> Debe estar en el contrato.</li>
</ol>

<h2>El Modelo Híbrido: Lo Mejor de Ambos Mundos</h2>
<p>En FontTech operamos con un modelo flexible que muchos clientes en Chile encuentran ideal:</p>
<ul>
  <li>Para proyectos medianos: <strong>un consultor senior responsable + equipo de apoyo según demanda</strong></li>
  <li>Para proyectos grandes: <strong>equipo multidisciplinario completo con PM dedicado</strong></li>
  <li>Para consultoría puntual: <strong>retainer de horas mensual, sin compromiso de largo plazo</strong></li>
</ul>
<p>El resultado es la calidad de una agencia con la agilidad y comunicación directa de un desarrollador web freelance senior.</p>

<h2>¿Cuánto Costaría tu Proyecto Específico?</h2>
<p>No hay atajos. El precio justo requiere entender tu caso real: qué construir, para quién, cuándo y bajo qué restricciones técnicas. Por eso, antes de cotizar, revisamos tu proyecto en una reunión corta.</p>
<p><strong>→ <a href="/contacto">Cuéntanos tu proyecto →</a></strong></p>
      `
    },
    {
      id: '12',
      slug: 'de-excel-a-web-app-cuando-dar-el-salto-chile',
      title: 'De Excel a una Web App: Cuándo tu Empresa en Chile Necesita Dar el Salto',
      excerpt: 'Si tu empresa opera con planillas Excel compartidas, carpetas en Google Drive o procesos que "le funcionan a una sola persona", ya llegaste al techo. Esta guía te dice cuándo y cómo dar el salto a una web app real.',
      category: 'Transformación Digital',
      categoryColor: '#00e676',
      author: 'Kevin Fontt',
      authorRole: 'CEO & Software Architect',
      date: '9 de junio de 2026',
      dateISO: '2026-06-09',
      readTime: '11 min',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      tags: ['Transformación Digital', 'Web App', 'Excel', 'PYME', 'Automatización', 'Chile'],
      featured: false,
      content: `
<p>Hay un momento en la vida de toda empresa chilena que crece bien. Un momento donde los procesos que funcionaban con 3 personas ya no escalan con 15, y donde la planilla Excel que "nadie más que Juli sabe usar" se convierte en un riesgo operacional real.</p>
<p>Ese es el momento del salto. Y saber cuándo darlo — ni muy temprano ni demasiado tarde — puede significar la diferencia entre crecer ordenadamente o caerse con todo el peso del desorden acumulado.</p>

<h2>Las 7 Señales de que ya Superaste Excel</h2>
<p>Reconoce cuántas de estas le aplican a tu empresa hoy:</p>
<ul>
  <li><strong>🔴 El archivo Excel tiene contraseña y solo una persona sabe modificarlo.</strong> Si esa persona renuncia o enferma, el proceso se detiene.</li>
  <li><strong>🔴 Tienes varias versiones del mismo archivo</strong> con nombres como "cotizaciones_FINAL_v3_nuevo_REAL.xlsx".</li>
  <li><strong>🔴 Los datos de clientes, pedidos o inventario están en distintos sistemas</strong> que alguien cruza manualmente cada semana o mes.</li>
  <li><strong>🔴 No puedes saber en tiempo real cuánto inventario tienes o cuánto debes cobrar</strong> sin pedirle a alguien que "revise la planilla".</li>
  <li><strong>🔴 Los procesos críticos dependen de que emails con adjuntos lleguen a tiempo</strong> y al correo correcto.</li>
  <li><strong>🔴 Tienes errores de digitación recurrentes</strong> que generan descuadres contables o entregas incorrectas.</li>
  <li><strong>🔴 No puedes escalar sin contratar proporcionalmente más personas</strong> para hacer lo mismo.</li>
</ul>
<p>Si marcaste 3 o más, ya llevas varios meses atrasado en esta decisión.</p>

<h2>¿Qué Problema Resuelve Concretamente una Web App?</h2>
<p>Una web app no es magia. Es un sistema a medida que digitaliza, automatiza y centraliza los procesos que hoy corren en planillas, emails o la cabeza de tu equipo.</p>

<h3>Casos Reales de Empresas Chilenas que Hicieron el Salto</h3>

<h3>Empresa de Servicios (8 empleados)</h3>
<p><strong>Antes:</strong> Cotizaciones en Word, aprobaciones por email, seguimiento en Excel compartido. El gerente dedicaba 6 horas semanales solo a consolidar información.</p>
<p><strong>Después:</strong> Sistema web con CRM simple, generación automática de cotizaciones PDF, estados visibles en tiempo real, notificaciones automáticas al cliente. Tiempo de gestión: 45 minutos semanales.</p>

<h3>Distribuidora (22 empleados)</h3>
<p><strong>Antes:</strong> Inventario en Excel, pedidos por WhatsApp, facturación manual, errores de despacho semanales.</p>
<p><strong>Después:</strong> Sistema web con gestión de stock en tiempo real, portal de pedidos para clientes B2B, integración SII para emisión automática de DTE, alertas de reposición automáticas. Errores de despacho: 0 en los primeros 3 meses.</p>

<h2>El Costo Real de No Hacer Nada</h2>
<p>Muchas empresas postergan la decisión porque "por ahora funciona". Pero hay un costo real que no aparece en ningún balance:</p>
<ul>
  <li><strong>Costo de errores humanos recurrentes:</strong> descuadres, clientes mal facturados, inventario incorrecto.</li>
  <li><strong>Costo de tiempo improductivo:</strong> horas de trabajo humano en tareas que un sistema haría en milisegundos.</li>
  <li><strong>Costo de decisiones sin datos:</strong> sin sistema, las decisiones gerenciales se basan en intuición, no en métricas reales.</li>
  <li><strong>Costo de oportunidad:</strong> no puedes crecer más rápido que la capacidad de tu equipo de procesar información manualmente.</li>
</ul>
<p>Una empresa que factura $30.000.000 CLP/mes y pierde un 3% en ineficiencias operativas está regalando $900.000 CLP cada mes. Un sistema web bien construido puede pagarse en su primer trimestre.</p>

<h2>¿Qué Tipo de Web App Necesitas?</h2>
<table>
  <tr>
    <th>Problema a Resolver</th>
    <th>Tipo de Sistema</th>
    <th>Inversión Estimada (CLP)</th>
    <th>Tiempo</th>
  </tr>
  <tr>
    <td>Gestión de clientes y pipeline de ventas</td>
    <td>CRM a medida</td>
    <td>$5.000.000 – $9.000.000</td>
    <td>8–12 semanas</td>
  </tr>
  <tr>
    <td>Control de inventario y despacho</td>
    <td>Sistema ERP liviano</td>
    <td>$6.000.000 – $12.000.000</td>
    <td>10–16 semanas</td>
  </tr>
  <tr>
    <td>Portal de clientes B2B con pedidos</td>
    <td>Web App con roles</td>
    <td>$7.000.000 – $14.000.000</td>
    <td>12–18 semanas</td>
  </tr>
  <tr>
    <td>Automatización de cotizaciones y contratos</td>
    <td>Módulo de documentos digital</td>
    <td>$3.500.000 – $7.000.000</td>
    <td>6–10 semanas</td>
  </tr>
  <tr>
    <td>Sistema interno multimódulo total</td>
    <td>Plataforma empresarial completa</td>
    <td>$15.000.000 – $40.000.000</td>
    <td>4–8 meses</td>
  </tr>
</table>

<h2>El Proceso de Digitalización que Recomendamos</h2>
<p>No hagas el error de intentar digitalizar todo de una vez. El proceso correcto:</p>
<ol>
  <li><strong>Diagnóstico:</strong> Identifica el proceso con mayor impacto y mayor dolor. Empieza por ahí.</li>
  <li><strong>MVP interno:</strong> Construye el módulo más crítico primero. Lanza, mide, aprende.</li>
  <li><strong>Adopción del equipo:</strong> Un sistema que nadie usa es un fracaso. El cambio de cultura es tan importante como el sistema.</li>
  <li><strong>Expansión modular:</strong> Una vez que el primer módulo está estabilizado, expande al siguiente proceso crítico.</li>
  <li><strong>Integración:</strong> Conecta los módulos entre sí y con sistemas externos (SII, bancos, contabilidad).</li>
</ol>

<h2>Preguntas que Todo Gerente Debe Responder Antes de Iniciar</h2>
<ul>
  <li>¿Cuáles son los 3 procesos que más te quitan el sueño operacionalmente?</li>
  <li>¿Cuántos usuarios internos tendrá el sistema y con qué roles?</li>
  <li>¿Necesita integrarse con algún sistema externo (SII, contabilidad, ERP)?</li>
  <li>¿Tienes equipo técnico interno que pueda gestionar e iterar el sistema, o necesitas soporte externo continuo?</li>
</ul>

<h2>El Salto No Tiene que Ser un Salto al Vacío</h2>
<p>La transformación digital no es una decisión de una sola vez. Es un proceso incremental que, bien guiado, transforma cómo opera tu empresa sin interrumpir lo que ya funciona.</p>
<p>En <strong>FontTech</strong> acompañamos a Pymes y empresas medianas chilenas en este proceso desde el diagnóstico hasta el sistema en producción, con metodología ágil por módulos.</p>
<p>Si tienes 3 o más de las señales de alerta que listamos al inicio, el momento es ahora.</p>
<p><strong>→ <a href="/servicios/consultoria-tecnologica">Conoce nuestra consultoría tecnológica →</a></strong></p>

<h2>FAQS</h2>
<h3>¿Cuánto demora migrar todo nuestro proceso de Excel a un sistema web?</h3>
<p>Depende de la complejidad de tus procesos actuales y cuántos módulos priorizas. Un primer módulo funcional (el más crítico) puede estar listo en 6–10 semanas. El sistema completo puede tomar entre 4 y 8 meses en fases.</p>
<h3>¿El equipo necesita capacitación especial para usar el sistema?</h3>
<p>Un sistema bien diseñado tiene una curva de aprendizaje baja. Incluimos capacitación y documentación en todos nuestros proyectos. El objetivo es que cualquier persona de tu equipo pueda operarlo sin depender del proveedor tecnológico.</p>
<h3>¿Podemos empezar por un solo proceso antes de comprometernos con todo?</h3>
<p>Absolutamente. De hecho, eso es lo que recomendamos. Construir por módulos permite validar el valor real del sistema antes de invertir en el siguiente, y reduce el riesgo total del proyecto significativamente.</p>
      `
    }
  ];

  /** Artículos en inglés: adaptaciones de los que sirven a un público global. */
  private postsEn: BlogPost[] = BLOG_POSTS_EN;

  private list(lang: AppLang): BlogPost[] {
    return lang === 'en' ? this.postsEn : this.posts;
  }

  getAllPosts(lang: AppLang = 'es'): BlogPost[] {
    return this.list(lang);
  }

  getFeaturedPosts(lang: AppLang = 'es'): BlogPost[] {
    return this.list(lang).filter(p => p.featured);
  }

  getPostBySlug(slug: string, lang: AppLang = 'es'): BlogPost | undefined {
    return this.list(lang).find(p => p.slug === slug);
  }

  /** Los más recientes por fecha de publicación. */
  getRecentByDate(limit: number = 3, lang: AppLang = 'es'): BlogPost[] {
    return [...this.list(lang)].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, limit);
  }

  getRecentPosts(limit: number = 3, lang: AppLang = 'es'): BlogPost[] {
    return this.list(lang).slice(0, limit);
  }

  getPostsByCategory(category: string, lang: AppLang = 'es'): BlogPost[] {
    return this.list(lang).filter(p => p.category === category);
  }
}
