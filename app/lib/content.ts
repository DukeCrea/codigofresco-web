import type { ServiceCategory } from "./site";

export type SolutionHub = {
  slug: ServiceCategory;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  problems: string[];
  method: string[];
};

export const solutionHubs: SolutionHub[] = [
  {
    slug: "dev",
    eyebrow: "Desarrollo web y software",
    title: "Infraestructura web y software para operar con control",
    metaTitle: "Desarrollo web y software a medida en Panamá",
    metaDescription:
      "Desarrollo web, WordPress, Shopify, e-commerce, software a medida y paneles para empresas en Panamá y Venezuela.",
    answer:
      "Diseño y desarrollo sitios corporativos, tiendas, landing pages, sistemas internos y paneles. Elijo Next.js, WordPress, Shopify o una arquitectura a medida según la operación, el tiempo de salida y el nivel de control que necesita la empresa.",
    problems: [
      "La web no genera oportunidades ni explica bien la oferta.",
      "La operación depende de hojas de cálculo y tareas repetitivas.",
      "La tienda no conecta inventario, pagos, pedidos y seguimiento.",
      "La dirección no tiene un panel confiable para tomar decisiones.",
    ],
    method: [
      "Diagnóstico del proceso y del objetivo comercial.",
      "Selección de plataforma y arquitectura con criterios claros.",
      "Implementación por entregas verificables.",
      "Medición, documentación y evolución posterior al lanzamiento.",
    ],
  },
  {
    slug: "automation",
    eyebrow: "Automatización e IA",
    title: "Automatizaciones para responder, ordenar y recuperar leads",
    metaTitle: "Automatización con IA y WhatsApp para empresas",
    metaDescription:
      "Automatización de WhatsApp, redes sociales, CRM, formularios y atención de leads con IA para reducir trabajo manual.",
    answer:
      "Conecto formularios, WhatsApp, redes sociales, CRM, correo, hojas de cálculo y bases de datos para que cada lead quede registrado, reciba una respuesta útil y tenga un siguiente paso visible para el equipo.",
    problems: [
      "Los mensajes se atienden tarde o se pierden entre canales.",
      "El equipo copia datos manualmente entre herramientas.",
      "No existe trazabilidad desde el anuncio hasta la venta.",
      "Las preguntas repetitivas consumen tiempo comercial.",
    ],
    method: [
      "Mapa del flujo actual y puntos de pérdida.",
      "Reglas de negocio, datos y momentos de intervención humana.",
      "Integración progresiva con pruebas de escenarios reales.",
      "Alertas, seguimiento y panel para controlar excepciones.",
    ],
  },
  {
    slug: "marketing",
    eyebrow: "Marketing de precisión",
    title: "Contenido, Ads y analítica conectados con el negocio",
    metaTitle: "Marketing digital, Ads y analítica en Panamá",
    metaDescription:
      "Auditoría de contenido, redes sociales, Google Ads, Meta Ads, video y ROI para empresas que necesitan crecer con medición.",
    answer:
      "Evalúo oferta, contenido, campañas, rutas de conversión y datos para priorizar acciones que puedan medirse. El objetivo es conectar inversión publicitaria, leads, ventas y margen, no producir actividad sin lectura comercial.",
    problems: [
      "Hay publicaciones y campañas, pero no una estrategia conectada.",
      "No se conoce el costo real por oportunidad o por venta.",
      "El contenido atrae atención, pero no conduce a una acción.",
      "Las decisiones de presupuesto dependen de métricas aisladas.",
    ],
    method: [
      "Auditoría de oferta, canales, contenido y medición.",
      "Definición de objetivos y eventos de conversión.",
      "Plan de contenido, campañas y activos de captación.",
      "Lectura periódica de ROI, calidad de leads y oportunidades.",
    ],
  },
];

export function getSolutionHub(slug: string) {
  return solutionHubs.find((hub) => hub.slug === slug);
}

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  metaTitle: string;
  metaDescription: string;
  challenge: string;
  solution: string;
  result: string;
  capabilities: string[];
  stack: string[];
  relatedServices: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "baretec-wordpress-corporativo",
    client: "BARETEC Panamá",
    sector: "Comercio internacional",
    metaTitle: "Caso BARETEC: web corporativa WordPress administrable",
    metaDescription:
      "Sitio WordPress a medida para BARETEC Panamá, con contenido e imágenes editables desde el panel administrativo.",
    challenge:
      "La empresa necesitaba explicar una operación internacional especializada y, al mismo tiempo, conservar autonomía para actualizar textos e imágenes.",
    solution:
      "Construimos un tema WordPress a medida con estructura corporativa, jerarquía de contenido y campos administrables para el equipo.",
    result:
      "BARETEC puede mantener actualizada su presencia digital desde WordPress sin depender del desarrollador para cada cambio editorial.",
    capabilities: ["Arquitectura de contenido", "Tema WordPress a medida", "Panel administrable", "Diseño responsive"],
    stack: ["WordPress", "PHP", "Tema a medida"],
    relatedServices: ["paginas-web-corporativas", "desarrollo-wordpress", "seo-y-geo"],
  },
  {
    slug: "mili-molo-ecommerce-educativo",
    client: "Mili & Molo",
    sector: "E-commerce educativo",
    metaTitle: "Caso Mili & Molo: tienda educativa en WooCommerce",
    metaDescription:
      "E-commerce bilingüe para productos educativos físicos y descargables, con WooCommerce, tema propio y medición.",
    challenge:
      "La marca necesitaba vender libros, materiales descargables y productos físicos en un mismo catálogo bilingüe.",
    solution:
      "Desarrollamos un tema propio sobre WordPress y WooCommerce, preparamos la carga de contenido y configuramos la medición del comercio electrónico.",
    result:
      "La tienda reúne distintos tipos de producto en una experiencia administrable y preparada para analizar el recorrido de compra.",
    capabilities: ["Productos físicos y digitales", "Contenido bilingüe", "Carga estructurada", "Medición de e-commerce"],
    stack: ["WordPress", "WooCommerce", "PHP", "Analítica"],
    relatedServices: ["e-commerce", "desarrollo-wordpress", "gestion-control-ads"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}

type ResourceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ResourceArticle = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  answer: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  sections: ResourceSection[];
  faq: Array<{ q: string; a: string }>;
  relatedServices: string[];
};

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "cuanto-cuesta-chatbot-multicanal-venezuela",
    title: "Cuánto cuesta un chatbot multicanal en Venezuela y qué debes comparar",
    metaTitle: "Costo de un chatbot multicanal en Venezuela",
    metaDescription: "Conoce la oferta de Código Fresco desde US$250 al mes más mensajes: canales, calificación de prospectos, productos y condiciones que debes revisar.",
    excerpt: "La mensualidad y el consumo de mensajes son conceptos distintos. Esta guía explica nuestra oferta y las preguntas que conviene resolver antes de contratar.",
    answer: "En Código Fresco, el chatbot multicanal para Venezuela parte de US$250 mensuales, más consumo variable de mensajes. Los canales, las integraciones y cualquier costo de implementación se detallan en la propuesta. El precio anunciado no implica mensajes ilimitados ni los cinco canales incluidos en todos los planes.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    readingTime: "3 min",
    sections: [
      {
        heading: "Qué compone el costo",
        paragraphs: [
          "Para comparar propuestas, separa la mensualidad del servicio, el consumo de mensajes y los cargos de implementación o integraciones que se hayan acordado. Nuestra referencia inicial es US$250 al mes; el importe variable se calcula según el consumo y las condiciones de la propuesta.",
          "Antes de empezar, pide que quede por escrito qué se considera un mensaje facturable, cómo se informa el consumo y qué ocurre si necesitas ampliar el alcance. No publicamos una tarifa única por mensaje porque depende de la configuración contratada.",
        ],
        bullets: ["Mensualidad del servicio", "Consumo variable de mensajes", "Implementación, si corresponde", "Integraciones o cambios adicionales acordados"],
      },
      {
        heading: "Qué significa multicanal",
        paragraphs: [
          "La oferta contempla WhatsApp, Instagram, TikTok, Telegram y el chat de tu web. Durante el diagnóstico revisamos cuáles necesita tu negocio y qué conexiones están disponibles para tus cuentas. Las funciones y los formatos de productos pueden variar entre canales.",
          "Conviene empezar por los canales que tu equipo puede atender y medir. La propuesta debe identificar los canales contratados, las cuentas necesarias y el momento en que una conversación pasa a una persona.",
        ],
      },
      {
        heading: "Qué debe hacer el chatbot para tu negocio",
        paragraphs: [
          "Además de responder preguntas, puede recoger necesidad, presupuesto o plazo para calificar un prospecto. También puede presentar información y enlaces de productos según el catálogo conectado, y entregar al asesor el contexto de la conversación.",
          "La calidad depende de la información disponible y de las reglas acordadas. Preparamos escenarios de prueba para revisar respuestas, derivaciones y límites antes de activar el flujo. No prometemos ventas automáticas ni sustituir todas las decisiones de tu equipo.",
        ],
      },
      {
        heading: "Cómo evaluar una demostración",
        paragraphs: [
          "Prueba preguntas concretas de tu operación: un producto sin existencias, una consulta fuera del catálogo o una persona que pide hablar con un asesor. Revisa si el sistema reconoce sus límites y entrega la información necesaria al equipo.",
          "Nuestro portafolio incluye una demostración de formulario conversacional de financiamiento con datos ficticios. Sirve para explorar preguntas condicionales y precalificación; no demuestra por sí sola una integración multicanal ni una aprobación de crédito.",
        ],
      },
    ],
    faq: [
      { q: "¿El plan incluye mensajes ilimitados?", a: "No. El consumo de mensajes es variable y se cobra aparte de la mensualidad; sus condiciones se especifican en la propuesta." },
      { q: "¿Los US$250 incluyen implementación?", a: "No debe asumirse. Cualquier cargo de implementación y el alcance de las integraciones se detallan antes de contratar." },
      { q: "¿Puedo contratarlo desde cualquier ciudad de Venezuela?", a: "Sí. Coordinamos el diagnóstico y el proyecto de forma remota. Revisamos tus cuentas, canales y proceso comercial antes de definir el alcance." },
    ],
    relatedServices: ["chatbot-whatsapp-redes-sociales-ia", "control-gestion-atencion-leads", "implementacion-crm-seguimiento-comercial"],
  },
  {
    slug: "chatbot-senales-conversion-meta-google",
    title: "Del clic al prospecto: qué señales puede aportar un chatbot a Meta y Google",
    metaTitle: "Chatbots y señales de conversión para Meta y Google",
    metaDescription: "Distingue clics a WhatsApp, conversaciones, prospectos calificados y ventas. Cómo definir las señales de conversión de un chatbot según tu proceso.",
    excerpt: "Medir un clic es útil, pero no demuestra que exista una conversación o una venta. El proceso comercial debe definir qué representa cada señal.",
    answer: "Un chatbot puede aportar información para registrar eventos de prospectos calificados o ventas cuando las integraciones, los permisos y los datos lo permiten. Primero se definen las condiciones de cada evento. Un clic a WhatsApp mide intención de contacto; una venta necesita un cierre confirmado por el negocio.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    readingTime: "3 min",
    sections: [
      {
        heading: "Cuatro pasos que conviene medir por separado",
        paragraphs: ["Cada paso responde a una pregunta distinta. Mantenerlos separados permite ver dónde se pierden oportunidades y evita presentar todo contacto como una venta."],
        bullets: [
          "Clic a WhatsApp: la persona intentó abrir el canal de contacto.",
          "Conversación: se recibió una consulta; el clic por sí solo no lo confirma.",
          "Prospecto calificado: cumple los criterios que el negocio ha definido.",
          "Venta: el equipo o sistema comercial confirmó el cierre.",
        ],
      },
      {
        heading: "Cómo definir un prospecto calificado",
        paragraphs: [
          "Una tienda puede necesitar saber qué producto busca la persona y en qué ciudad está. Una empresa de servicios puede preguntar por necesidad, presupuesto y fecha. No existe una lista universal: los criterios deben reflejar qué contactos puede atender tu equipo.",
          "El chatbot recoge las respuestas y aplica las reglas acordadas. Si falta información o hay una excepción, la conversación se deriva a una persona. Calificar ayuda a priorizar; no garantiza que el contacto compre.",
        ],
      },
      {
        heading: "Qué acordamos antes de conectar señales",
        paragraphs: [
          "Revisamos las cuentas publicitarias, el canal, el CRM o registro comercial y los permisos disponibles. La propuesta define qué evento se enviará, qué condición lo activa y qué información está autorizada para ese fin.",
          "También acordamos cómo evitar registros duplicados y cómo contrastar los eventos con el negocio. La recepción de una señal por una plataforma y su atribución a una campaña son comprobaciones distintas.",
        ],
      },
      {
        heading: "Un ejemplo de lectura comercial",
        paragraphs: [
          "Si una campaña consigue clics pero no conversaciones, conviene revisar el destino y el mensaje de contacto. Si hay conversaciones pero pocas cumplen los criterios, revisamos la oferta y las preguntas. Si existen prospectos calificados sin cierres, el equipo debe evaluar seguimiento, disponibilidad y propuesta.",
          "En Código Fresco, estas conexiones se implementan según el alcance del chatbot. La mensualidad anunciada no confirma por sí sola que todas las cuentas o señales ya estén conectadas. La puesta en marcha incluye verificar las integraciones contratadas.",
        ],
      },
    ],
    faq: [
      { q: "¿Un clic a WhatsApp cuenta como una venta?", a: "No. Es una intención de contacto. Para medir ventas necesitas confirmar el cierre en el proceso comercial." },
      { q: "¿Enviar señales garantiza mejores resultados publicitarios?", a: "No. Aporta información para medir y tomar decisiones; los resultados también dependen de la oferta, el tráfico y el seguimiento comercial." },
      { q: "¿Debo enviar conversaciones completas?", a: "La propuesta debe definir los datos necesarios y autorizados para cada evento. No damos por necesario ni autorizado enviar el contenido completo de las conversaciones." },
    ],
    relatedServices: ["chatbot-whatsapp-redes-sociales-ia", "calculo-roi-publicitario", "gestion-control-ads", "implementacion-crm-seguimiento-comercial"],
  },
  {
    slug: "wordpress-shopify-o-desarrollo-a-medida",
    title: "WordPress, Shopify o desarrollo a medida: cómo elegir",
    metaTitle: "WordPress vs. Shopify vs. desarrollo a medida",
    metaDescription:
      "Comparación práctica para elegir WordPress, Shopify o desarrollo a medida según contenido, comercio, integraciones y operación.",
    excerpt:
      "Una guía para decidir plataforma por operación, velocidad de salida, autonomía y costo total, no por moda tecnológica.",
    answer:
      "WordPress suele convenir para sitios de contenido administrable; Shopify, para comercio electrónico que necesita salir rápido; y un desarrollo a medida, cuando existen reglas, integraciones o procesos que una plataforma estándar no resuelve bien.",
    publishedAt: "2026-08-17",
    updatedAt: "2026-11-15",
    readingTime: "7 min",
    sections: [
      {
        heading: "La decisión correcta empieza por la operación",
        paragraphs: [
          "La plataforma debe responder a cómo vende y trabaja la empresa. Antes de comparar tecnologías conviene definir quién actualizará el contenido, cuántos productos existen, qué integraciones son obligatorias y qué cambios se esperan durante el próximo año.",
          "También importa el costo total: implementación, aplicaciones, mantenimiento, soporte y tiempo del equipo. Una opción barata al inicio puede resultar costosa si obliga a duplicar tareas o limita una integración crítica.",
        ],
      },
      {
        heading: "Cuándo elegir WordPress",
        paragraphs: [
          "WordPress funciona bien para webs corporativas, medios, catálogos y proyectos donde el equipo necesita editar páginas con frecuencia. WooCommerce permite sumar comercio electrónico, especialmente cuando contenido y venta viven muy conectados.",
        ],
        bullets: ["Contenido administrable", "Amplio ecosistema de integraciones", "Control sobre estructura y alojamiento", "Mantenimiento técnico periódico"],
      },
      {
        heading: "Cuándo elegir Shopify",
        paragraphs: [
          "Shopify es una buena ruta cuando la prioridad es operar una tienda con catálogo, pagos y pedidos sobre una plataforma madura. Reduce decisiones de infraestructura, aunque las aplicaciones y personalizaciones pueden elevar el costo mensual.",
        ],
        bullets: ["Salida rápida al mercado", "Operación de tienda integrada", "Aplicaciones para ampliar funciones", "Menor libertad para reglas muy particulares"],
      },
      {
        heading: "Cuándo construir a medida",
        paragraphs: [
          "El desarrollo a medida tiene sentido cuando el negocio posee procesos propios, múltiples roles, reglas de precio, mercados separados, integraciones profundas o una ventaja operativa que debe quedar dentro del sistema.",
          "No significa construir todo desde cero: una arquitectura responsable reutiliza servicios probados para autenticación, pagos, correo o almacenamiento y concentra el trabajo propio donde aporta valor.",
        ],
      },
    ],
    faq: [
      { q: "¿Se puede migrar más adelante?", a: "Sí, pero toda migración tiene costo. Conviene ordenar datos, URLs, contenido y redirecciones desde el inicio para reducir riesgo." },
      { q: "¿Cuál opción posiciona mejor en Google?", a: "Las tres pueden posicionar. La diferencia está en rendimiento, arquitectura, contenido, enlaces y mantenimiento, no únicamente en el nombre de la plataforma." },
    ],
    relatedServices: ["paginas-web-corporativas", "desarrollo-wordpress", "desarrollo-shopify", "integracion-ecommerce-erp"],
  },
  {
    slug: "como-medir-roi-publicitario",
    title: "Cómo medir el ROI publicitario sin confundir leads con ventas",
    metaTitle: "Cómo calcular el ROI de Google Ads y Meta Ads",
    metaDescription:
      "Guía para conectar inversión, leads, ventas, margen y atribución al calcular el ROI de campañas publicitarias.",
    excerpt:
      "El retorno no termina en el costo por lead. Hay que conectar campañas, oportunidades, ventas y margen.",
    answer:
      "El ROI publicitario se calcula restando el costo de la inversión al beneficio atribuible a la campaña y dividiendo el resultado entre ese costo. Para que la cifra sea útil, debe usar ventas confirmadas y margen, no solo formularios enviados.",
    publishedAt: "2026-08-17",
    updatedAt: "2026-11-15",
    readingTime: "6 min",
    sections: [
      {
        heading: "La fórmula y el dato que suele faltar",
        paragraphs: [
          "La fórmula básica es (beneficio atribuible menos inversión publicitaria) dividido entre inversión publicitaria. El resultado puede expresarse como porcentaje. Sin embargo, el reto no es la fórmula: es conocer qué venta provino de qué campaña y cuánto margen dejó.",
          "Un reporte de Ads muestra clics y conversiones, pero el negocio necesita completar la cadena con el CRM, la facturación o el registro de ventas.",
        ],
      },
      {
        heading: "Datos mínimos para una lectura confiable",
        paragraphs: ["Antes de optimizar presupuesto, reúne un conjunto consistente de datos por periodo y por canal."],
        bullets: ["Inversión por campaña", "Leads válidos y fuente", "Oportunidades calificadas", "Ventas confirmadas", "Ticket y margen", "Tiempo hasta el cierre"],
      },
      {
        heading: "Por qué el costo por lead no basta",
        paragraphs: [
          "Una campaña puede producir leads baratos y ventas pobres. Otra puede tener un costo por lead mayor, pero atraer empresas con mejor ticket o mayor probabilidad de cierre. Por eso conviene evaluar costo por oportunidad, costo de adquisición y margen recuperado.",
          "La calidad también depende de la landing, la velocidad de respuesta y el seguimiento. Ads no puede corregir por sí solo un proceso comercial que deja conversaciones sin atender.",
        ],
      },
      {
        heading: "Qué debe mostrar un panel de ROI",
        paragraphs: [
          "Un panel útil permite filtrar por periodo, canal y campaña; compara inversión con pipeline y ventas; y deja visibles los casos sin atribución. La meta es mejorar decisiones, no ocultar incertidumbre con una cifra única.",
        ],
      },
    ],
    faq: [
      { q: "¿ROAS y ROI son lo mismo?", a: "No. ROAS compara ingresos con gasto publicitario. ROI incorpora costos y beneficio para acercarse a la rentabilidad real." },
      { q: "¿Se puede medir una venta que cerró por WhatsApp?", a: "Sí, si el lead conserva su fuente y el equipo registra el resultado comercial en un CRM o panel conectado." },
    ],
    relatedServices: ["calculo-roi-publicitario", "gestion-control-ads", "panel-monitor-administrativo-inteligente"],
  },
  {
    slug: "automatizar-leads-whatsapp-crm",
    title: "Cómo automatizar leads de WhatsApp y formularios sin perder contexto",
    metaTitle: "Automatizar leads de WhatsApp, formularios y CRM",
    metaDescription:
      "Arquitectura práctica para capturar leads, conservar su fuente, asignar seguimiento y automatizar respuestas entre WhatsApp y CRM.",
    excerpt:
      "El objetivo no es responder por responder: es conservar contexto y asegurar un siguiente paso comercial.",
    answer:
      "Un flujo de leads confiable registra la fuente y la necesidad, guarda el contacto en una base o CRM, envía una respuesta inmediata, asigna responsable y crea recordatorios. La automatización debe permitir intervención humana y registrar cada cambio de estado.",
    publishedAt: "2026-08-17",
    updatedAt: "2026-11-15",
    readingTime: "7 min",
    sections: [
      {
        heading: "El recorrido mínimo de un lead",
        paragraphs: [
          "El proceso empieza antes de WhatsApp. Un enlace de campaña o formulario debe conservar parámetros de atribución, página de entrada y solución consultada. Sin ese contexto, el equipo recibe un número de teléfono, pero pierde la razón y el origen de la conversación.",
        ],
        bullets: ["Captura con contexto", "Registro único", "Respuesta inicial", "Asignación", "Próxima acción", "Resultado comercial"],
      },
      {
        heading: "Qué conviene automatizar",
        paragraphs: [
          "Son buenos candidatos la confirmación de recepción, las preguntas frecuentes, la calificación básica, las alertas al equipo y los recordatorios. Las negociaciones, excepciones y conversaciones sensibles deben conservar una salida clara hacia una persona.",
        ],
      },
      {
        heading: "La base de datos es parte del embudo",
        paragraphs: [
          "Cuando cada canal guarda campos diferentes, comparar rendimiento se vuelve difícil. Conviene definir un modelo común para contacto, empresa, necesidad, fuente, campaña, estado, responsable, valor estimado y próxima acción.",
          "La calidad del dato depende de validaciones, permisos y reglas para evitar duplicados. Automatizar sin una estructura mínima solo mueve el desorden más rápido.",
        ],
      },
      {
        heading: "Cómo medir si la automatización funciona",
        paragraphs: [
          "Revisa tiempo de primera respuesta, porcentaje de leads contactados, avance por estado, oportunidades recuperadas y ventas por fuente. También conviene auditar conversaciones donde el sistema no entendió o derivó tarde.",
        ],
      },
    ],
    faq: [
      { q: "¿Un chatbot debe responder todo?", a: "No. Debe resolver consultas previsibles y entregar a una persona cuando detecta intención de compra, una excepción o baja confianza." },
      { q: "¿Hace falta cambiar de CRM?", a: "No siempre. Primero reviso las APIs y posibilidades del sistema actual; muchas veces conviene integrar antes que reemplazar." },
    ],
    relatedServices: ["control-gestion-atencion-leads", "chatbot-whatsapp-redes-sociales-ia", "desarrollo-de-software", "implementacion-crm-seguimiento-comercial"],
  },
];

export function getResourceArticle(slug: string) {
  return resourceArticles.find((article) => article.slug === slug);
}
