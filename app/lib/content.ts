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
      "CodigoFresco diseña y desarrolla sitios corporativos, tiendas, landing pages, sistemas internos y paneles. Elegimos Next.js, WordPress, Shopify o una arquitectura a medida según la operación, el tiempo de salida y el nivel de control que necesita la empresa.",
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
      "Conectamos formularios, WhatsApp, redes sociales, CRM, correo, hojas de cálculo y bases de datos para que cada lead quede registrado, reciba una respuesta útil y tenga un siguiente paso visible para el equipo.",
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
      "Evaluamos oferta, contenido, campañas, rutas de conversión y datos para priorizar acciones que puedan medirse. El objetivo es conectar inversión publicitaria, leads, ventas y margen, no producir actividad sin lectura comercial.",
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
  /** Producto propio que nació de este proyecto, si lo hay. */
  product?: { name: string; href: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "champion-motors-automatizacion-concesionario",
    client: "Champion Motors",
    sector: "Concesionario de autos",
    metaTitle: "Caso Champion Motors: automatización para concesionario",
    metaDescription:
      "Web del concesionario y ZoDesk, la plataforma que une contratos, lectura de cédulas, clientes, cobros, Zoho CRM y Google Drive en la operación de Champion Motors.",
    challenge:
      "La operación comercial necesitaba producir cotizaciones y contratos, leer documentos, organizar archivos y mantener seguimiento sin depender de tareas desconectadas.",
    solution:
      "Desarrollamos la web del concesionario y la plataforma que hoy se llama ZoDesk: contratos y proformas que se generan desde el celular, lectura de cédulas con OCR, reparto de clientes entre vendedores, cobros, Zoho CRM para la gestión comercial y Google Drive para ordenar los documentos. Empezó como un bot de mensajería para generar contratos y creció hasta convertirse en un sistema completo.",
    result:
      "El equipo opera compras, ventas, cobros, trámites y caja desde un mismo sistema, en la computadora o en el celular. Lo construido para Champion Motors es la base de ZoDesk, que hoy ofrecemos a otros concesionarios y talleres.",
    capabilities: ["Contratos y proformas automáticos", "OCR de cédulas", "Reparto y seguimiento de clientes", "Cobros y saldos"],
    stack: ["Laravel", "Python", "FastAPI", "Zoho CRM", "Google Drive"],
    relatedServices: ["desarrollo-de-software", "control-gestion-atencion-leads", "panel-monitor-administrativo-inteligente"],
    product: { name: "ZoDesk", href: "/productos/zodesk" },
  },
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
    slug: "camsmark-ecommerce-multipais",
    client: "Camsmark",
    sector: "E-commerce multi-país",
    metaTitle: "Caso Camsmark: e-commerce multi-país",
    metaDescription:
      "Tienda online con precios, moneda, inventario y pagos separados por país, administrada desde una sola operación.",
    challenge:
      "La tienda debía atender dos mercados con reglas diferentes sin duplicar catálogos, administración ni procesos internos.",
    solution:
      "Creamos un e-commerce con separación de precio, moneda, inventario y proceso de pago por país, más un panel administrativo central.",
    result:
      "La empresa puede operar ambos mercados desde una misma plataforma y conservar las diferencias comerciales de cada país.",
    capabilities: ["Catálogo multi-país", "Inventario por mercado", "Moneda y precios locales", "Panel administrativo"],
    stack: ["Laravel", "Filament", "MySQL"],
    relatedServices: ["e-commerce", "panel-monitor-administrativo-inteligente", "desarrollo-de-software"],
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
    updatedAt: "2026-08-17",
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
    relatedServices: ["paginas-web-corporativas", "desarrollo-wordpress", "desarrollo-shopify"],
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
    updatedAt: "2026-08-17",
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
    updatedAt: "2026-08-17",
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
      { q: "¿Hace falta cambiar de CRM?", a: "No siempre. Primero revisamos las APIs y posibilidades del sistema actual; muchas veces conviene integrar antes que reemplazar." },
    ],
    relatedServices: ["control-gestion-atencion-leads", "chatbot-whatsapp-redes-sociales-ia", "desarrollo-de-software"],
  },
  {
    slug: "cuanto-cuesta-una-pagina-web-en-panama",
    title: "¿Cuánto cuesta una página web en Panamá? Precios reales 2026",
    metaTitle: "¿Cuánto cuesta una página web en Panamá? Precios 2026",
    metaDescription:
      "Rangos de precio en Panamá para landing pages, webs corporativas, e-commerce y software a medida: qué incluye cada uno, costos ocultos y señales de alerta.",
    excerpt:
      "Rangos orientativos del mercado panameño por tipo de proyecto, qué debe incluir cada uno y qué costos recurrentes nadie menciona en la primera reunión.",
    answer:
      "En Panamá, una landing page profesional suele costar entre $150 y $500; una web corporativa administrable, entre $300 y $1,500; una tienda en línea, entre $800 y $3,000; y el software a medida parte de los $3,000 por fase. Son rangos orientativos del mercado: el precio real depende del alcance, y por eso cada proyecto serio se cotiza por escrito.",
    publishedAt: "2026-10-15",
    updatedAt: "2026-10-15",
    readingTime: "8 min",
    sections: [
      {
        heading: "Por qué las cifras varían tanto",
        paragraphs: [
          "Si pides tres cotizaciones para el mismo sitio en Panamá, es normal recibir una de $200, una de $900 y una de $4,000. No es que alguien esté mintiendo: cada propuesta describe un producto distinto. Una usa una plantilla sin ajustar, otra incluye diseño propio y optimización para Google, y la tercera contempla integraciones y funcionalidad a medida.",
          "Por eso la pregunta útil no es solo cuánto cuesta, sino qué incluye exactamente ese precio. Los rangos de esta guía son orientativos del mercado panameño en 2026 y sirven para ubicarse; el precio final de cualquier proyecto se define con una cotización detallada por escrito, con alcance, entregables y plazos.",
        ],
      },
      {
        heading: "Rangos por tipo de proyecto",
        paragraphs: [
          "Una landing page —una sola página enfocada en convertir visitas en contactos o ventas— suele moverse entre $150 y $500 según el nivel de diseño, los textos y la conexión con publicidad y medición.",
          "Una web corporativa administrable, del tipo que necesita la mayoría de las empresas en Panamá —entre 4 y 8 páginas, editable por el propio cliente, con formulario de contacto y optimización para Google—, parte desde unos $300 y puede llegar a $1,500 cuando exige diseño a la medida, versión bilingüe o secciones especiales. Como referencia real: un proyecto corporativo de 6 páginas con tema propio en WordPress, SEO, correos corporativos y formulario conectado a una hoja de cálculo puede entregarse llave en mano por poco más de $400.",
          "Una tienda en línea funcional —catálogo, carrito, pasarela de pago y notificaciones— suele ubicarse entre $800 y $3,000 según la cantidad de productos, los métodos de pago (Yappy, tarjetas, transferencia) y la logística de entrega. Y el software a medida —sistemas con reglas de negocio propias, varios roles, integraciones o mercados separados, por ejemplo una operación que vende en Panamá y Venezuela con precios y pagos distintos— normalmente parte de los $3,000 por fase y se presupuesta por etapas.",
        ],
        bullets: [
          "Landing page: $150 – $500",
          "Web corporativa: $300 – $1,500",
          "E-commerce: $800 – $3,000",
          "Software a medida: desde $3,000 por fase",
        ],
      },
      {
        heading: "Qué debe incluir un precio serio",
        paragraphs: [
          "Un precio profesional incluye más que páginas publicadas. Antes de comparar cifras, verifica que la propuesta cubra lo mínimo que separa un sitio que trabaja de un folleto en internet.",
        ],
        bullets: [
          "Diseño adaptado a celular, tablet y computadora",
          "Panel para editar textos e imágenes sin programar",
          "Optimización SEO: títulos, datos estructurados, sitemap",
          "Formulario que registra los prospectos, no solo un correo",
          "Carga rápida e imágenes optimizadas",
          "Propiedad total del sitio y sus accesos para el cliente",
        ],
      },
      {
        heading: "Factores que suben o bajan el precio",
        paragraphs: [
          "Sube el precio todo lo que exige trabajo a la medida: diseño propio en lugar de plantilla, redacción de contenidos desde cero, versión en otro idioma, integraciones con sistemas que ya usa la empresa (CRM, facturación, WhatsApp), cantidad de productos en una tienda y funcionalidad especial como cotizadores, reservas o áreas de clientes.",
          "Baja el precio llegar con el material listo —textos, fotografías, logotipo— y definir bien el alcance desde el inicio. Los proyectos más caros no suelen serlo por la tecnología, sino por los cambios de rumbo a mitad de camino: cada rediseño sobre lo ya construido cuesta más que haberlo decidido antes.",
        ],
      },
      {
        heading: "Los costos que no aparecen en la cotización",
        paragraphs: [
          "El desarrollo se paga una vez; la operación se paga siempre. Un sitio profesional en Panamá tiene costos recurrentes que conviene conocer antes de firmar: el dominio ronda los $15 a $25 al año; un hosting decente, entre $5 y $15 al mes; el correo corporativo sobre Google Workspace, alrededor de $6 a $7 por usuario al mes; y el mantenimiento —actualizaciones, respaldos, seguridad— suele ofrecerse desde unos $25 mensuales.",
          "En total, mantener operativa una web corporativa típica cuesta entre $25 y $50 al mes entre servicios de terceros y mantenimiento. Desconfía de quien no menciona estos costos: no desaparecen por omitirlos, solo llegan por sorpresa. Y un punto no negociable: dominio y hosting deben contratarse a nombre del cliente, nunca del proveedor.",
        ],
      },
      {
        heading: "Señales de alerta en una cotización demasiado barata",
        paragraphs: [
          "Una web de $100 existe, pero conviene entender qué se está comprando. Las señales de alerta más comunes en el mercado panameño son fáciles de detectar si se sabe qué preguntar.",
        ],
        bullets: [
          "No especifica qué incluye ni cuántas páginas son",
          "El dominio y el hosting quedan a nombre del proveedor",
          "No entrega accesos ni propiedad del sitio",
          "No menciona SEO, velocidad ni versión móvil",
          "Cobra cada cambio pequeño porque el cliente no puede editar",
          "No existe cotización por escrito ni garantía",
        ],
      },
      {
        heading: "Cómo saber cuánto costaría tu proyecto",
        paragraphs: [
          "La única cifra que importa es la de tu caso: cuántas páginas, qué debe hacer el sitio, con qué sistemas se conecta y quién lo va a operar. En CodigoFresco cada proyecto se cotiza por escrito, con alcance detallado, plazos de entrega, rondas de revisión y garantía, y el sitio queda en propiedad total del cliente.",
          "Si estás evaluando una página web para tu empresa en Panamá, pide un diagnóstico gratis en codigofresco.com/contacto: revisamos tu situación, te decimos qué tipo de proyecto necesitas de verdad y recibes una cotización clara para comparar con quien quieras.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta una página web sencilla en Panamá?",
        a: "Una landing page profesional suele costar entre $150 y $500, y una web corporativa administrable parte desde unos $300 más los costos anuales de dominio y hosting. El precio exacto depende del número de páginas, el diseño y las funciones, por eso se confirma con una cotización por escrito.",
      },
      {
        q: "¿Cuánto cuesta mantener una página web al mes?",
        a: "Entre $25 y $50 mensuales para una web corporativa típica: hosting ($5–$15), dominio prorrateado, correo corporativo si se usa Google Workspace y un plan de mantenimiento con actualizaciones y respaldos desde unos $25 al mes.",
      },
      {
        q: "¿Por qué hay webs de $100 y webs de $3,000?",
        a: "Porque son productos distintos. La de $100 suele ser una plantilla sin SEO, sin panel de edición y muchas veces con el dominio a nombre del proveedor. La de $3,000 incluye diseño propio, funcionalidad a medida o comercio electrónico. Lo importante es comparar qué incluye cada precio, no solo la cifra.",
      },
      {
        q: "¿El precio incluye el dominio y el hosting?",
        a: "Normalmente no: son servicios de terceros que se pagan aparte ($15–$25 al año el dominio y $5–$15 al mes el hosting) y deben contratarse a nombre del cliente. Una cotización seria los detalla por separado en lugar de esconderlos.",
      },
    ],
    relatedServices: ["paginas-web-corporativas", "e-commerce", "desarrollo-de-software"],
  },
  {
    slug: "por-que-mi-pagina-web-no-aparece-en-google",
    title: "¿Por qué mi página web no aparece en Google? Causas y soluciones",
    metaTitle: "¿Por qué mi página web no aparece en Google?",
    metaDescription:
      "Las causas más comunes por las que una web no aparece en Google y cómo resolverlas: indexación, Search Console, sitemap, contenido, velocidad y ficha de negocio.",
    excerpt:
      "Una guía para revisar paso a paso por qué Google no muestra tu sitio, qué puedes arreglar tú mismo y cuándo el problema está en cómo se construyó la web.",
    answer:
      "Una página web no aparece en Google por tres motivos principales: Google todavía no la ha descubierto o indexado, algo en el sitio le impide indexarla (una etiqueta noindex, un robots.txt mal configurado o páginas duplicadas), o sí está indexada, pero no tiene contenido ni autoridad suficientes para competir en las búsquedas que importan. Search Console es la herramienta gratuita que permite saber en cuál de los tres casos estás.",
    publishedAt: "2026-10-15",
    updatedAt: "2026-10-15",
    readingTime: "7 min",
    sections: [
      {
        heading: "Primero: comprueba si Google conoce tu sitio",
        paragraphs: [
          "Escribe site:tudominio.com en el buscador de Google. Si no aparece ningún resultado, Google no tiene tu web en su índice y el problema es de indexación, no de posicionamiento. Si aparecen tus páginas, pero no cuando buscas lo que vendes, el problema es de relevancia y competencia.",
          "Esa distinción ahorra tiempo y dinero: no tiene sentido invertir en contenido o en enlaces si Google ni siquiera puede leer el sitio, y no sirve de nada pedir una reindexación si la web ya está indexada y lo que falta es una página que responda a la búsqueda del cliente.",
        ],
      },
      {
        heading: "Causas técnicas que impiden la indexación",
        paragraphs: [
          "Son las más frustrantes porque no se ven a simple vista: el sitio se ve bien en el navegador, pero le dice a Google que no lo indexe. Suelen aparecer cuando una web se publica desde un entorno de pruebas o cuando una plantilla trae configuraciones por defecto que nadie revisó.",
        ],
        bullets: [
          "Etiqueta noindex olvidada en todo el sitio o en páginas clave",
          "Un robots.txt que bloquea el rastreo de todo el dominio",
          "Sin sitemap.xml o con URLs que dan error",
          "Versiones duplicadas (con y sin www, http y https) sin redirección",
          "Contenido que solo se carga con JavaScript y llega vacío al rastreador",
          "Una web nueva que nadie ha dado de alta en Search Console",
        ],
      },
      {
        heading: "Search Console: la herramienta que lo explica todo",
        paragraphs: [
          "Google Search Console es gratuita y muestra qué páginas están indexadas, cuáles no y por qué. Allí se envía el sitemap, se solicita la indexación de una URL nueva y se ven las búsquedas por las que tu web ya aparece, con sus clics e impresiones.",
          "Para darla de alta hay que demostrar que eres el dueño del dominio, con un registro DNS o una etiqueta en el HTML. Bing tiene su equivalente, Bing Webmaster Tools, que además alimenta a varios asistentes de inteligencia artificial. Si tu proveedor no te dio acceso a ninguna de las dos, pídeselo: son tuyas, no suyas.",
        ],
      },
      {
        heading: "Cuando sí está indexada, pero nadie la encuentra",
        paragraphs: [
          "Una web de cinco páginas con textos genéricos compite mal contra sitios con años de contenido. Google muestra la página que mejor responde a cada búsqueda, y si tu sitio solo dice que ofreces servicios de calidad, no responde a nada concreto.",
          "Lo que funciona es tener una página por cada servicio y por cada tipo de cliente, con títulos que usen las palabras con las que busca la gente, preguntas frecuentes reales y datos verificables. También ayudan la velocidad de carga en el celular, los datos estructurados que explican a Google qué es cada página y los enlaces desde otros sitios que hablan de tu empresa.",
        ],
      },
      {
        heading: "Si tu negocio atiende en una ciudad, no olvides la ficha",
        paragraphs: [
          "Para búsquedas como diseño de páginas web en Panamá o taller de pintura cerca de mí, Google muestra primero el mapa con fichas de negocio. Crear y verificar el Perfil de Empresa de Google, con categoría, horario, fotos y reseñas, suele traer contactos antes que la propia web.",
        ],
      },
      {
        heading: "Cuándo el problema es la web misma",
        paragraphs: [
          "Si el sitio está hecho con un constructor que no deja editar títulos ni descripciones, carga lento en el celular o no permite crear páginas nuevas sin pagar cada cambio, ningún ajuste de SEO lo va a salvar. En ese caso conviene rehacerlo sobre una base que el equipo pueda mantener y que Google pueda leer sin obstáculos.",
          "En CodigoFresco revisamos estos puntos en el diagnóstico inicial, sin costo: te decimos si el problema es de indexación, de contenido o de la plataforma, y qué cuesta resolverlo.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto tarda Google en indexar una página web nueva?",
        a: "Puede tardar desde unos días hasta varias semanas. Enviar el sitemap en Search Console y solicitar la indexación de las páginas principales acelera el proceso, pero Google decide cuándo rastrear y qué indexar.",
      },
      {
        q: "¿Tengo que pagar para aparecer en Google?",
        a: "No. Los resultados orgánicos no se compran. Lo que se paga son los anuncios de Google Ads, que aparecen marcados como patrocinados. El posicionamiento orgánico depende de la calidad técnica y del contenido del sitio.",
      },
      {
        q: "¿Por qué mi web aparece cuando busco el nombre de mi empresa, pero no mis servicios?",
        a: "Porque buscar el nombre es fácil: nadie más compite por él. Para aparecer en búsquedas de servicios hace falta una página dedicada a cada uno, con contenido útil y suficiente autoridad frente a la competencia.",
      },
      {
        q: "¿Sirve de algo el archivo llms.txt para la inteligencia artificial?",
        a: "Es un resumen del sitio pensado para asistentes de IA. No sustituye al SEO: los asistentes también se apoyan en buscadores como Google y Bing, así que primero hay que estar bien indexado.",
      },
    ],
    relatedServices: ["seo-y-geo", "paginas-web-corporativas", "landing-pages"],
  },
  {
    slug: "software-para-concesionarios-de-autos",
    title: "Software para concesionarios de autos: qué debe tener en 2026",
    metaTitle: "Software para concesionarios de autos: qué debe tener",
    metaDescription:
      "Qué debe resolver un software o CRM para concesionarios de autos usados: inventario, leads, contratos, cobros, trámites y marketing. Guía para elegir en Latinoamérica.",
    excerpt:
      "Los módulos que de verdad mueven la operación de un patio de autos usados y las preguntas que conviene hacer antes de contratar un sistema.",
    answer:
      "Un buen software para concesionarios de autos usados debe reunir en un solo lugar el inventario con su costo real, los clientes que llegan de la web y las redes, los contratos y documentos, los cobros y saldos, los trámites de traspaso y la medición de la publicidad. Si cada una de esas piezas vive en una herramienta distinta, el concesionario sigue dependiendo de hojas de cálculo y de la memoria de su equipo.",
    publishedAt: "2026-10-15",
    updatedAt: "2026-10-15",
    readingTime: "6 min",
    sections: [
      {
        heading: "Por qué un CRM genérico se queda corto",
        paragraphs: [
          "Los CRM genéricos están pensados para registrar contactos y oportunidades. Un concesionario necesita eso y mucho más: cada venta lleva un auto con su historial de gastos, un contrato con datos exactos, a veces un bono del banco o una carta promesa, un traspaso que tarda semanas y un saldo que hay que cobrar.",
          "Cuando el CRM no entiende de autos, el equipo termina usándolo como libreta de teléfonos y el resto de la operación sigue en Word, Excel y WhatsApp.",
        ],
      },
      {
        heading: "Los módulos que no pueden faltar",
        paragraphs: [
          "Más que una lista larga de funciones, importa que estas piezas estén conectadas entre sí, para que un dato se escriba una sola vez.",
        ],
        bullets: [
          "Inventario con el costo de compra y lo invertido en cada auto",
          "Reparto de clientes de la web y las redes entre vendedores",
          "Contratos y proformas generados con los datos del cliente",
          "Lectura de cédula y documentos del vehículo",
          "Cuentas por cobrar, cartas promesa y bonos del banco",
          "Trámites de traspaso con su estado",
          "Caja chica y gastos con recibo",
          "Medición de qué campaña trae compradores",
        ],
      },
      {
        heading: "La ganancia real de cada auto",
        paragraphs: [
          "Muchos patios conocen el precio de venta, pero no lo que realmente ganaron. El margen real es el precio de venta menos la compra y todo lo que se le invirtió: mecánica, pintura, rines, trámites y la pauta que hizo falta para venderlo. Un sistema que registra cada gasto contra el auto da esa cifra sin hacer cuentas a mano.",
        ],
      },
      {
        heading: "Preguntas antes de contratar un sistema",
        paragraphs: [
          "Una demostración bonita no garantiza que el sistema sirva en tu patio. Estas preguntas ayudan a separar lo que funciona de lo que solo se ve bien.",
        ],
        bullets: [
          "¿Se adapta a mis contratos y a los bancos con los que trabajo?",
          "¿Mis vendedores pueden usarlo desde el celular?",
          "¿Se conecta con mi web actual o me obliga a cambiarla?",
          "¿Quién ve los números del negocio y quién no?",
          "¿Puedo cancelar sin perder mi información?",
        ],
      },
      {
        heading: "Comprar un producto o construir a medida",
        paragraphs: [
          "Para la mayoría de los concesionarios conviene un producto ya probado, porque el costo de construir un sistema propio solo se justifica cuando la operación tiene reglas que nada en el mercado resuelve. Nosotros hacemos las dos cosas: ZoDesk es el software para concesionarios que desarrollamos con un patio real en Panamá y que hoy se ofrece por suscripción, y cuando un cliente necesita algo distinto, lo construimos a medida.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un software para concesionarios?",
        a: "Los sistemas por suscripción suelen cobrar una mensualidad según los módulos y el número de usuarios. Como referencia, los planes de ZoDesk van de $100 a $350 al mes para hasta 10 personas, según lo publicado en zodesk.lat.",
      },
      {
        q: "¿Sirve para un concesionario pequeño?",
        a: "Sí. Un patio pequeño suele beneficiarse más, porque la misma persona vende, cobra y hace los trámites, y un sistema ordenado le devuelve horas cada semana.",
      },
      {
        q: "¿Tengo que dejar de usar WhatsApp?",
        a: "No. Lo razonable es que el sistema se apoye en WhatsApp: que el vendedor reciba el aviso y abra la conversación con un toque, y que quede registrado quién atiende a cada cliente.",
      },
    ],
    relatedServices: ["desarrollo-de-software", "control-gestion-atencion-leads", "panel-monitor-administrativo-inteligente"],
  },
];

export function getResourceArticle(slug: string) {
  return resourceArticles.find((article) => article.slug === slug);
}
