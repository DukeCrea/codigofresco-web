/**
 * Páginas de producto para Venezuela: una por producto, pensadas como destino
 * de campañas de Google Ads y de búsquedas con intención de compra.
 *
 * Precios, canales y contacto confirmados para la campaña de Venezuela.
 * El alcance de cada integración se define en la propuesta comercial.
 */

export type ProductoVenezuela = {
  slug: string;
  path: string;
  /** Código que viaja en el mensaje de WhatsApp para saber de dónde vino el lead. */
  codigo: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  etiqueta: string;
  titulo: string;
  tituloResaltado: string;
  bajada: string;
  precio: string;
  precioUnidad: string;
  precioNota: string;
  ctaPrincipal: string;
  whatsappMensaje: string;
  dolor: { eyebrow?: string; titulo: string; puntos: string[] };
  /** Escalera de crecimiento: del primer paso (presencia) al sistema completo. */
  escalera?: {
    titulo: string;
    bajada: string;
    escalones: Array<{ etapa: string; titulo: string; precio: string; puntos: string[] }>;
  };
  incluyeEyebrow?: string;
  incluyeTitulo?: string;
  incluye: Array<{ titulo: string; detalle: string }>;
  pasos: Array<{ titulo: string; detalle: string }>;
  prueba?: { titulo: string; texto: string; href: string; enlace: string };
  ejemplo?: { titulo: string; mensajes: Array<{ de: "cliente" | "bot"; texto: string }> };
  paraQuien: string[];
  /** Si existe, reemplaza la lista simple de «Para quién es» por soluciones por tipo de negocio. */
  porNegocio?: Array<{ negocio: string; solucion: string }>;
  faq: Array<{ q: string; a: string }>;
  servicioRelacionado: { slug: string; titulo: string };
  /** Enlace al otro producto de Venezuela: en el hero (enlaceCorto) y en su bloque propio (boton). */
  otroProducto: { path: string; titulo: string; texto: string; boton: string; enlaceCorto: string };
  /** Otras páginas del sitio que continúan el recorrido del cliente: servicios, casos y guías. */
  conexiones: Array<{ href: string; etiqueta: string; titulo: string; texto: string }>;
};

export const venezuelaWhatsAppNumber = "584122939184";

export function getVenezuelaWhatsAppUrl(message: string) {
  return `https://wa.me/${venezuelaWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export const productosVenezuela: ProductoVenezuela[] = [
  {
    "slug": "pagina-web",
    "path": "/venezuela/pagina-web",
    "codigo": "VE-WEB",
    "metaTitle": "Páginas web en Venezuela desde US$250",
    "metaDescription": "Página web para tu negocio en Venezuela desde US$250: hasta 3 secciones, SEO básico y contacto por WhatsApp. Revisa el alcance y solicita tu cotización.",
    "breadcrumb": "Páginas web",
    "etiqueta": "Venezuela · Páginas web para negocios",
    "titulo": "Venezuela está creciendo. ¿Tu negocio",
    "tituloResaltado": "aparece cuando te buscan?",
    "bajada": "Tener presencia en internet es que te encuentren, que te reconozcan y que te compren. Empieza con una página web propia desde US$250 y crece paso a paso, solo cuando tu negocio lo necesite.",
    "precio": "$250",
    "precioUnidad": "",
    "precioNota": "Desde US$250 por una página web de hasta 3 secciones, con SEO básico incluido. Las revisiones, el plazo, el dominio, el alojamiento y cualquier servicio adicional se detallan en la cotización antes de contratar.",
    "ctaPrincipal": "Cotizar mi página web",
    "whatsappMensaje": "Hola Código Fresco, tengo un negocio en Venezuela y quiero información sobre la página web básica desde US$250 (VE-WEB).",
    "dolor": {
      "eyebrow": "Por qué ahora",
      "titulo": "Hoy aparecer en Google cuesta poco. Mañana costará más.",
      "puntos": [
        "Cada vez más clientes en Venezuela buscan en Google antes de comprar, llamar o visitar un negocio.",
        "Hoy hay pocos negocios con página propia en muchas búsquedas locales: quien llega primero se queda con ese espacio.",
        "Un perfil de Instagram no basta: no aparece igual en Google y, si la cuenta falla, te quedas sin vitrina.",
        "Empezar con una página básica sale más barato que llegar tarde, cuando tus competidores ya ocupan esas búsquedas."
      ]
    },
    "incluyeEyebrow": "La propuesta",
    "incluyeTitulo": "Una página pensada para tu negocio",
    "incluye": [
      {
        "titulo": "Hasta 3 secciones",
        "detalle": "Organizamos la información de tu negocio en una página de hasta 3 secciones, por ejemplo: presentación, servicios y contacto."
      },
      {
        "titulo": "Experiencia en celular",
        "detalle": "El diseño se adapta a pantallas de distintos tamaños para que la información sea fácil de consultar."
      },
      {
        "titulo": "Contacto por WhatsApp",
        "detalle": "Facilitamos que las personas interesadas te escriban desde la página."
      },
      {
        "titulo": "SEO básico incluido",
        "detalle": "Configuramos títulos, descripciones y una estructura clara de encabezados. El posicionamiento depende de varios factores y no se garantizan posiciones."
      },
      {
        "titulo": "Alcance por escrito",
        "detalle": "La cotización detalla secciones, contenido, revisiones y entrega antes de empezar."
      },
      {
        "titulo": "Funciones a tu medida",
        "detalle": "Catálogos, tiendas, pagos, reservas e integraciones se evalúan y cotizan según lo que necesites."
      }
    ],
    "pasos": [
      {
        "titulo": "Cuéntanos tu idea",
        "detalle": "Revisamos qué hace tu negocio, a quién atiende y qué quieres conseguir con la página."
      },
      {
        "titulo": "Define el alcance",
        "detalle": "Recibes la propuesta con precio, contenido, condiciones y plazo de entrega."
      },
      {
        "titulo": "Revisa los avances",
        "detalle": "Trabajamos el diseño y los textos con la información que acordemos."
      },
      {
        "titulo": "Publica tu página",
        "detalle": "Comprobamos la navegación, la vista móvil y los enlaces de contacto antes de publicarla."
      }
    ],
    "prueba": {
      "titulo": "Conoce nuestro trabajo en WordPress",
      "texto": "Revisa el caso BARETEC para conocer un proyecto de sitio corporativo administrable realizado por Código Fresco. Es una referencia de trabajo; su alcance no equivale al plan básico.",
      "href": "/casos/baretec-wordpress-corporativo",
      "enlace": "Ver el caso BARETEC"
    },
    "paraQuien": [
      "Negocios locales",
      "Profesionales independientes",
      "Tiendas y distribuidores",
      "Empresas de servicios"
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta una página web básica?",
        "a": "El precio inicial para negocios en Venezuela es desde US$250. La propuesta especifica el alcance final y cualquier costo adicional antes de contratar."
      },
      {
        "q": "¿Qué incluye el precio inicial?",
        "a": "Incluye una página web de hasta 3 secciones y SEO básico: títulos, descripciones y estructura de encabezados. Los textos e imágenes, las revisiones y la entrega se acuerdan por escrito. Más secciones, una tienda, pagos, reservas o integraciones requieren evaluar un alcance adicional."
      },
      {
        "q": "¿Tengo que contratar todo de una vez?",
        "a": "No. Puedes empezar con la página básica desde US$250 y sumar catálogo, pedidos, pagos o un sistema de órdenes después. Cada paso se cotiza por separado antes de empezar."
      },
      {
        "q": "¿El dominio y el alojamiento están incluidos?",
        "a": "No los damos por incluidos en el precio anunciado. Revisamos si ya los tienes y detallamos su contratación o renovación en la cotización."
      },
      {
        "q": "¿En cuánto tiempo estará lista?",
        "a": "El plazo se acuerda según el alcance y la disponibilidad de los textos, imágenes y datos necesarios. Lo conocerás antes de contratar."
      },
      {
        "q": "¿Puedo solicitar mantenimiento?",
        "a": "Sí. Podemos cotizar mantenimiento y cambios posteriores por separado, de acuerdo con lo que necesite la página."
      },
      {
        "q": "¿Trabajan con negocios de cualquier ciudad de Venezuela?",
        "a": "Sí. Coordinamos el proyecto de forma remota por WhatsApp y videollamada."
      }
    ],
    "servicioRelacionado": {
      "slug": "paginas-web-corporativas",
      "titulo": "Páginas web corporativas"
    },
    "otroProducto": {
      "path": "/venezuela/chatbot-whatsapp",
      "titulo": "¿Quieres atender y calificar consultas?",
      "texto": "Conoce nuestros chatbots inteligentes multicanal desde US$250 al mes, más consumo variable de mensajes.",
      "boton": "Ver el chatbot para Venezuela",
      "enlaceCorto": "¿Te escriben muchos clientes? Mira el chatbot multicanal →"
    },
    "escalera": {
      "titulo": "Empieza por estar. Crece hasta vender solo.",
      "bajada": "No tienes que contratar todo de una vez. Cada paso se suma al anterior cuando tu negocio lo necesite, y cada uno se cotiza antes de empezar.",
      "escalones": [
        {
          "etapa": "1 · Presencia",
          "titulo": "Que te encuentren",
          "precio": "Desde US$250",
          "puntos": [
            "Página web de hasta 3 secciones",
            "Diseño adaptado al celular",
            "Contacto por WhatsApp",
            "SEO básico incluido"
          ]
        },
        {
          "etapa": "2 · Reconocimiento",
          "titulo": "Que te prefieran",
          "precio": "Por cotización",
          "puntos": [
            "Más secciones, fotos y textos que venden",
            "Menú o catálogo con código QR",
            "Precios en $ y Bs",
            "Alta en Google Maps"
          ]
        },
        {
          "etapa": "3 · Ventas",
          "titulo": "Que te compren sin llamarte",
          "precio": "Por cotización",
          "puntos": [
            "Pedidos que llegan a tu WhatsApp",
            "Reporte de pagos: Pago Móvil, Zelle, Binance o efectivo",
            "Reservas y agenda de citas"
          ]
        },
        {
          "etapa": "4 · Operación",
          "titulo": "Que crezcas ordenado",
          "precio": "Desde US$1.500",
          "puntos": [
            "Sistema de pedidos con panel de administración",
            "Inventario y precios",
            "Integraciones con tus sistemas"
          ]
        }
      ]
    },
    "porNegocio": [
      {
        "negocio": "Restaurantes y comida",
        "solucion": "Tu menú en línea con código QR, precios en $ y Bs y pedidos que llegan a tu WhatsApp."
      },
      {
        "negocio": "Bodegones y distribuidoras",
        "solucion": "Catálogo con precios actualizados y pedidos por WhatsApp para clientes y revendedores."
      },
      {
        "negocio": "Clínicas, consultorios, estética y barberías",
        "solucion": "Servicios, precios, ubicación y un botón para pedir tu cita."
      },
      {
        "negocio": "Inmobiliarias",
        "solucion": "Fichas de inmuebles con fotos, ubicación y contacto directo con el asesor."
      },
      {
        "negocio": "Posadas y turismo",
        "solucion": "Habitaciones, fotos, temporadas y reservas por WhatsApp."
      },
      {
        "negocio": "Negocios con inventario",
        "solucion": "Un sistema de pedidos con panel cuando el volumen ya no cabe en el chat."
      }
    ],
    "conexiones": [
      {
        "href": "/venezuela/chatbot-whatsapp",
        "etiqueta": "Atención",
        "titulo": "Chatbot multicanal con IA",
        "texto": "Responde y califica a tus clientes por WhatsApp, Instagram, TikTok, Telegram y tu web."
      },
      {
        "href": "/servicios/e-commerce",
        "etiqueta": "Ventas en línea",
        "titulo": "Tienda en línea",
        "texto": "Cuando el catálogo ya necesita carrito, pagos y gestión de pedidos."
      },
      {
        "href": "/casos/integracion-erp-saint-ecommerce-venezuela",
        "etiqueta": "Caso en Venezuela",
        "titulo": "SAINT conectado con la web",
        "texto": "Un agente lee SAINT en cada sede y publica precio y existencias en la web."
      },
      {
        "href": "/servicios/implementacion-crm-seguimiento-comercial",
        "etiqueta": "CRM",
        "titulo": "CRM y seguimiento comercial",
        "texto": "Cada contacto que llega desde la web queda con su origen, un responsable y el siguiente paso."
      },
      {
        "href": "/recursos/wordpress-shopify-o-desarrollo-a-medida",
        "etiqueta": "Guía",
        "titulo": "¿WordPress, Shopify o a medida?",
        "texto": "Compara las opciones según el contenido, las ventas y las integraciones que necesitas."
      },
      {
        "href": "/venezuela",
        "etiqueta": "Venezuela",
        "titulo": "Todo para empresas en Venezuela",
        "texto": "Software, automatización, integraciones y Ads para negocios que operan en Venezuela."
      }
    ]
  },
  {
    "slug": "chatbot-whatsapp",
    "path": "/venezuela/chatbot-whatsapp",
    "codigo": "VE-BOT",
    "metaTitle": "Chatbots con IA en Venezuela desde US$250/mes",
    "metaDescription": "Chatbots de ventas con IA para WhatsApp, Instagram, TikTok, Telegram y web en Venezuela. Desde US$250/mes más mensajes: califican prospectos y presentan productos.",
    "breadcrumb": "Chatbots multicanal",
    "etiqueta": "Venezuela · Chatbots inteligentes de ventas",
    "titulo": "En Venezuela se vende por mensaje.",
    "tituloResaltado": "¿Quién responde cuando tú no puedes?",
    "bajada": "Un chatbot con inteligencia artificial atiende a tus clientes por WhatsApp, Instagram, TikTok, Telegram y tu web: responde consultas, califica a los interesados y presenta tus productos, y te pasa la conversación cuando hace falta una persona.",
    "precio": "$250",
    "precioUnidad": "al mes",
    "precioNota": "Desde US$250 mensuales, más consumo variable de mensajes. Los canales, las integraciones y cualquier costo de implementación se detallan antes de contratar.",
    "ctaPrincipal": "Consultar mi plan de chatbot",
    "whatsappMensaje": "Hola Código Fresco, tengo un negocio en Venezuela y quiero un chatbot multicanal desde US$250 al mes más consumo de mensajes (VE-BOT).",
    "dolor": {
      "eyebrow": "Por qué importa",
      "titulo": "Cada mensaje sin responder es una venta que se va a otro negocio.",
      "puntos": [
        "Tus clientes escriben por varios canales, a cualquier hora y también de noche.",
        "Quien responde primero se queda con la venta; el cliente no espera hasta mañana.",
        "Contestar «¿cuánto cuesta?» cien veces al día le quita a tu equipo el tiempo de atender y cerrar ventas.",
        "Sin un orden, no sabes qué contactos están listos para comprar ni a quién hay que volver a escribirle."
      ]
    },
    "incluyeEyebrow": "Funciones disponibles",
    "incluyeTitulo": "Un chatbot conectado con tu proceso de ventas",
    "incluye": [
      {
        "titulo": "WhatsApp, Instagram y TikTok",
        "detalle": "Define los canales de atención que necesita tu negocio y las conexiones disponibles para tus cuentas."
      },
      {
        "titulo": "Telegram y web",
        "detalle": "Extiende la atención a Telegram y al chat de tu sitio, según los canales contratados."
      },
      {
        "titulo": "Calificación de prospectos",
        "detalle": "Pregunta por la necesidad del cliente y aplica los criterios de calificación que acordemos."
      },
      {
        "titulo": "Presentación de productos",
        "detalle": "Comparte información, imágenes o enlaces de productos según el catálogo y las posibilidades de cada canal."
      },
      {
        "titulo": "Señales a Meta y Google",
        "detalle": "Configura eventos de contactos calificados o ventas para apoyar la medición publicitaria, según la integración, los permisos y los datos disponibles."
      },
      {
        "titulo": "Derivación a tu equipo",
        "detalle": "Define cuándo pasar la conversación a una persona y qué información necesita para continuar."
      }
    ],
    "pasos": [
      {
        "titulo": "Define el objetivo",
        "detalle": "Revisamos qué vendes, qué canales utilizas y qué consultas quieres atender."
      },
      {
        "titulo": "Prepara la información",
        "detalle": "Organizamos productos, preguntas frecuentes y criterios de calificación."
      },
      {
        "titulo": "Prueba los flujos",
        "detalle": "Comprobamos respuestas, derivaciones e integraciones contratadas antes de ponerlos en uso."
      },
      {
        "titulo": "Activa y revisa",
        "detalle": "Revisamos las conversaciones y las señales de conversión para ajustar el funcionamiento."
      }
    ],
    "prueba": {
      "titulo": "Prueba una demostración de calificación",
      "texto": "El caso del chatform de financiamiento muestra preguntas condicionales y una precalificación orientativa con datos ficticios. Es una demostración web de ese proceso; no representa un chatbot conectado a los cinco canales ni aprueba créditos.",
      "href": "/casos/chatform-financiamiento-vehiculos",
      "enlace": "Ver el caso y probar la demostración"
    },
    "ejemplo": {
      "titulo": "Una consulta calificada, paso a paso",
      "mensajes": [
        {
          "de": "cliente",
          "texto": "Hola, busco una página para mi tienda. ¿Cuánto cuesta?"
        },
        {
          "de": "bot",
          "texto": "La página web básica empieza desde US$250. ¿Quieres presentar tu negocio o necesitas recibir pedidos en línea?"
        },
        {
          "de": "cliente",
          "texto": "Quiero mostrar mis productos y que me consulten por WhatsApp."
        },
        {
          "de": "bot",
          "texto": "Entendido. ¿En qué ciudad está tu negocio y para cuándo necesitas la página? Con esos datos, el equipo puede preparar una propuesta."
        }
      ]
    },
    "paraQuien": [
      "Tiendas y distribuidores",
      "Empresas de servicios",
      "Negocios con consultas frecuentes",
      "Equipos comerciales"
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el chatbot?",
        "a": "El plan parte de US$250 mensuales, más el consumo de mensajes, cuyo costo varía. Antes de contratar detallamos el alcance, los canales, las integraciones y cualquier costo de implementación."
      },
      {
        "q": "¿En qué canales puede funcionar?",
        "a": "Ofrecemos chatbots para WhatsApp, Instagram, TikTok, Telegram y web. Revisamos las cuentas, los permisos y las funciones disponibles para acordar qué canales se conectan en tu plan."
      },
      {
        "q": "¿Cómo califica a los clientes potenciales?",
        "a": "Hace preguntas según tu proceso de ventas, como necesidad, presupuesto o plazo, y organiza la información para que tu equipo pueda priorizar los contactos."
      },
      {
        "q": "¿Puede mostrar productos?",
        "a": "Sí. Puede presentar información y enlaces de productos, y otros formatos según el canal y el catálogo conectado. Confirmamos las opciones de tu proyecto antes de implementarlo."
      },
      {
        "q": "¿Qué son las señales de conversión para Meta y Google?",
        "a": "Son eventos que informan sobre resultados comerciales, como un contacto calificado o una venta. Su configuración requiere definir los eventos, las cuentas, los permisos y los datos necesarios. No equivale a una garantía de ventas o de rendimiento publicitario."
      },
      {
        "q": "¿Los mensajes son ilimitados?",
        "a": "No. La mensualidad del servicio y el consumo de mensajes son conceptos separados. El costo del consumo varía y se explica en la propuesta."
      },
      {
        "q": "¿Reemplaza a mi equipo?",
        "a": "El chatbot atiende consultas y reúne información. Los casos que necesitan atención humana se derivan de acuerdo con las reglas definidas para tu negocio."
      }
    ],
    "servicioRelacionado": {
      "slug": "chatbot-whatsapp-redes-sociales-ia",
      "titulo": "Chatbots con IA para WhatsApp y redes"
    },
    "otroProducto": {
      "path": "/venezuela/pagina-web",
      "titulo": "¿Tu negocio necesita una página web?",
      "texto": "Presenta tus productos y servicios con una página web básica desde US$250 para Venezuela.",
      "boton": "Ver la página web para Venezuela",
      "enlaceCorto": "¿Aún no tienes página web? Mira la propuesta desde US$250 →"
    },
    "porNegocio": [
      {
        "negocio": "Restaurantes y delivery",
        "solucion": "Responde el menú, los precios y las zonas de entrega mientras tu equipo prepara los pedidos."
      },
      {
        "negocio": "Bodegones y distribuidoras",
        "solucion": "Presenta productos y precios, y reúne los datos del pedido para que tu equipo lo confirme."
      },
      {
        "negocio": "Repuestos y ferreterías",
        "solucion": "Pregunta modelo o medida y te pasa al cliente con la información lista."
      },
      {
        "negocio": "Clínicas, consultorios y estética",
        "solucion": "Informa servicios y horarios, y reúne los datos para agendar la cita."
      },
      {
        "negocio": "Inmobiliarias",
        "solucion": "Pregunta presupuesto y zona, y prioriza a los interesados con intención real."
      },
      {
        "negocio": "Tiendas en Instagram y TikTok",
        "solucion": "Contesta los mensajes directos al instante para que no pierdas ventas por responder tarde."
      }
    ],
    "conexiones": [
      {
        "href": "/venezuela/pagina-web",
        "etiqueta": "Presencia",
        "titulo": "Página web para tu negocio",
        "texto": "Una página propia para que te encuentren en Google y te escriban desde ahí."
      },
      {
        "href": "/servicios/implementacion-crm-seguimiento-comercial",
        "etiqueta": "CRM",
        "titulo": "CRM y seguimiento comercial",
        "texto": "Conecta los contactos calificados con un CRM para que cada uno tenga responsable y siguiente paso."
      },
      {
        "href": "/recursos/automatizar-leads-whatsapp-crm",
        "etiqueta": "Guía",
        "titulo": "Leads de WhatsApp al CRM",
        "texto": "Cómo capturar, asignar y dar seguimiento a los contactos sin perder de dónde vinieron."
      },
      {
        "href": "/recursos/cuanto-cuesta-chatbot-multicanal-venezuela",
        "etiqueta": "Guía",
        "titulo": "Cuánto cuesta un chatbot en Venezuela",
        "texto": "Qué cubre la mensualidad, cómo se cobra el consumo de mensajes y qué conviene comparar."
      },
      {
        "href": "/casos/zodesk-ecosistema-full-funnel",
        "etiqueta": "Caso",
        "titulo": "ZoDesk: CRM y operación",
        "texto": "El sistema que creamos para concesionarios: captación, calificación, ventas y operación en un solo recorrido."
      },
      {
        "href": "/venezuela",
        "etiqueta": "Venezuela",
        "titulo": "Todo para empresas en Venezuela",
        "texto": "Software, automatización, integraciones y Ads para negocios que operan en Venezuela."
      }
    ]
  }
];

export function getProductoVenezuela(slug: string) {
  const producto = productosVenezuela.find((item) => item.slug === slug);
  if (!producto) throw new Error(`Producto de Venezuela desconocido: ${slug}`);
  return producto;
}
