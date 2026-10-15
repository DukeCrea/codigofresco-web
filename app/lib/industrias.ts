/**
 * Páginas por industria (nicho vertical).
 *
 * Las páginas de servicio compiten por términos generales ("desarrollo de
 * software") donde un dominio nuevo no tiene ninguna opción. Estas compiten por
 * la intersección industria + problema, donde los competidores se cuentan por
 * decenas y no por miles, y el visitante llega con la necesidad ya definida.
 *
 * Regla de contenido: solo se describe lo que existe y está en producción. Sin
 * métricas inventadas ni clientes que no hayan sido publicados ya en la web.
 */

export type Industria = {
  slug: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  intro: string;
  problemas: string[];
  construimos: Array<{ title: string; desc: string }>;
  caso: { client: string; desc: string; detalles: string[] };
  faq: Array<{ q: string; a: string }>;
  serviciosRelacionados: string[];
  /** Producto propio que resuelve esta industria, con su página en el sitio. */
  producto?: { name: string; href: string; pitch: string };
  whatsapp: string;
};

export const industrias: Industria[] = [
  {
    slug: "concesionarios-de-autos",
    eyebrow: "Automoción",
    metaTitle: "Software para concesionarios de autos",
    metaDescription:
      "Automatizamos contratos, cotizaciones y seguimiento de saldos para concesionarios de autos, con lectura de documentos por OCR e integración con CRM.",
    heroTitle: "Software y automatización para concesionarios de autos",
    intro:
      "Un concesionario pierde horas en tareas que no venden un carro: redactar contratos, copiar datos de una cédula a un formulario, rehacer cotizaciones y perseguir saldos pendientes. Construimos sistemas que hacen ese trabajo solos y dejan al vendedor vendiendo.",
    problemas: [
      "Contratos y cotizaciones que se redactan a mano, uno por uno, con riesgo de errores en cifras y datos del cliente.",
      "Datos del comprador que se transcriben desde la cédula y se vuelven a escribir en cada documento.",
      "Saldos y abonos que se controlan en hojas de cálculo y se olvidan hasta que el cliente reclama.",
      "Información del cliente repartida entre WhatsApp, correo, el CRM y la carpeta compartida.",
    ],
    construimos: [
      {
        title: "Generación automática de contratos",
        desc: "El vendedor responde unas preguntas y el sistema arma el contrato y la cotización con los datos correctos, listos para firmar.",
      },
      {
        title: "Lectura de documentos con OCR",
        desc: "La cédula del cliente se lee automáticamente y los datos entran al sistema sin transcribir nada a mano.",
      },
      {
        title: "Integración con tu CRM y tu nube",
        desc: "Cada operación queda registrada en el CRM y los documentos archivados en la nube de la empresa, sin pasos manuales.",
      },
      {
        title: "Recordatorios de saldos pendientes",
        desc: "El sistema avisa de los abonos por cobrar antes de que se conviertan en un problema de caja.",
      },
      {
        title: "Operación desde el teléfono",
        desc: "Todo el flujo funciona en el navegador del celular, así que el vendedor lo usa en el piso de ventas y no atado a un escritorio.",
      },
    ],
    caso: {
      client: "Champion Motors",
      desc: "Concesionario de autos para el que construimos la web y la plataforma que hoy es ZoDesk, con la que maneja compras, ventas, cobros y trámites.",
      detalles: [
        "Contratos y proformas que se generan desde el celular",
        "Lectura de cédulas con OCR",
        "Integración con Zoho CRM y Google Drive",
        "Recordatorios automáticos de saldos",
      ],
    },
    faq: [
      {
        q: "¿Sirve si ya uso un CRM?",
        a: "Sí, es lo habitual. El sistema se conecta con el CRM que ya usas en vez de reemplazarlo. En el caso de Champion Motors la integración es con Zoho CRM.",
      },
      {
        q: "¿Mis vendedores tienen que aprender un programa nuevo?",
        a: "No hace falta un curso. Cada persona entra desde el celular y el sistema le hace preguntas guiadas para armar el contrato o registrar la venta. Esa fue la decisión de diseño en Champion Motors y por eso se adoptó rápido.",
      },
      {
        q: "¿Puede adaptarse a mis formatos de contrato?",
        a: "Sí. Los documentos se generan a partir de tus propias plantillas, con tus cláusulas y tu formato. No trabajamos con un contrato genérico.",
      },
      {
        q: "¿Cuánto toma implementarlo?",
        a: "Depende del volumen de documentos y de las integraciones. Lo definimos en el diagnóstico inicial, que no tiene costo, y lo entregamos por etapas para que empieces a usar lo primero sin esperar a que esté todo.",
      },
    ],
    serviciosRelacionados: [
      "desarrollo-de-software",
      "control-gestion-atencion-leads",
      "chatbot-whatsapp-redes-sociales-ia",
    ],
    producto: {
      name: "ZoDesk",
      href: "/productos/zodesk",
      pitch:
        "Si prefieres no construir desde cero, ZoDesk es nuestro software para concesionarios listo para usar: inventario, compras, ventas, contratos, cobros y marketing por una suscripción mensual.",
    },
    whatsapp:
      "Hola CodigoFresco, tengo un concesionario de autos y quiero automatizar contratos y cotizaciones. ¿Podemos hablar?",
  },
  {
    slug: "tiendas-multi-pais",
    eyebrow: "Retail y e-commerce",
    metaTitle: "E-commerce multi-país con inventario separado",
    metaDescription:
      "Una sola tienda online para vender en varios países, con precio, moneda, inventario y proceso de pago separados por mercado y una única administración.",
    heroTitle: "E-commerce para vender en varios países sin duplicar la operación",
    intro:
      "Cuando una marca vende en dos países, lo normal es terminar con dos tiendas, dos inventarios y dos formas de cobrar. Nosotros construimos una sola plataforma que separa lo que debe ir separado (precio, moneda, stock y pago) y unifica lo que debe ir junto (catálogo, pedidos y administración).",
    problemas: [
      "Dos tiendas distintas que hay que actualizar por separado cada vez que cambia un producto.",
      "Precios y monedas que no pueden ser iguales en ambos mercados, pero que hoy se manejan a mano.",
      "Inventario compartido en el papel y separado en la realidad, con ventas de productos que no hay en ese país.",
      "Medios de pago que funcionan en un mercado y no en el otro.",
      "Reportes que hay que juntar a mano para saber cómo va cada país.",
    ],
    construimos: [
      {
        title: "Catálogo único, reglas por país",
        desc: "Un solo producto, con precio, moneda, impuestos y disponibilidad definidos por mercado.",
      },
      {
        title: "Inventario separado por operación",
        desc: "Cada país descuenta de su propio stock, así no vendes lo que no tienes en esa bodega.",
      },
      {
        title: "Proceso de pago por mercado",
        desc: "Cada país con los medios de pago que realmente funcionan ahí, sin obligar al cliente a un método que no puede usar.",
      },
      {
        title: "Una sola administración",
        desc: "Tu equipo entra a un único panel para gestionar productos, pedidos y clientes de todos los mercados.",
      },
      {
        title: "Integración con el sistema que ya usas",
        desc: "La tienda puede conectarse con el ERP o el sistema administrativo que la empresa ya tiene, en vez de obligarte a cambiarlo.",
      },
    ],
    caso: {
      client: "Camsmark",
      desc: "Tienda online única con dos mercados, construida para administrar ventas sin duplicar la operación.",
      detalles: [
        "Precio y moneda separados por país",
        "Inventario y proceso de pago independientes",
        "Catálogo y administración unificados",
        "Construida sobre Laravel y Filament",
      ],
    },
    faq: [
      {
        q: "¿Por qué no simplemente dos tiendas separadas?",
        a: "Porque duplicas el trabajo para siempre: cada producto, cada foto y cada cambio de precio se hace dos veces, y los reportes hay que unirlos a mano. Una plataforma con reglas por país cuesta más al construirla y mucho menos al operarla.",
      },
      {
        q: "¿Puedo empezar con un país y sumar otro después?",
        a: "Sí, y suele ser lo más sensato. Se construye con la estructura multi-país desde el inicio y se activa el segundo mercado cuando la operación esté lista.",
      },
      {
        q: "¿Se integra con mi sistema administrativo o mi ERP?",
        a: "Sí. La tienda puede sincronizarse con el sistema que la empresa ya usa para no llevar dos inventarios distintos.",
      },
      {
        q: "¿Sirve para más de dos países?",
        a: "La estructura es la misma: cada mercado tiene sus reglas de precio, moneda, stock y pago. Sumar un tercero es configuración, no un desarrollo nuevo desde cero.",
      },
    ],
    serviciosRelacionados: ["e-commerce", "desarrollo-de-software", "panel-monitor-administrativo-inteligente"],
    whatsapp:
      "Hola CodigoFresco, quiero vender en varios países con una sola tienda. ¿Podemos hablar?",
  },
  {
    slug: "talleres-de-latoneria-y-pintura",
    eyebrow: "Talleres",
    metaTitle: "Software para talleres de latonería y pintura",
    metaDescription:
      "Sistema para talleres de latonería y pintura en Panamá: cada carro por estación, cotizaciones por pieza por WhatsApp, inventario de insumos, cobros y créditos.",
    heroTitle: "Software para talleres de latonería y pintura",
    intro:
      "En un taller, la plata se pierde en los detalles: el carro que nadie sabe en qué estación va, la cotización que se discute al final, el galón de pintura que salió de la bodega sin anotar para qué carro. Construimos ZoDesk talleres para que cada carro tenga su etapa, su cotización y su cobro en un solo sistema.",
    problemas: [
      "Para saber en qué va un carro hay que ir a buscarlo al patio o preguntarle a cada trabajador.",
      "La cotización se hace a mano y el cliente discute el precio cuando el trabajo ya está hecho.",
      "Los insumos salen de la bodega y nadie anota para qué carro fueron, así que el costo real de cada trabajo es un misterio.",
      "Las cuotas de los autos vendidos a crédito se llevan en un cuaderno y los atrasos se descubren tarde.",
    ],
    construimos: [
      {
        title: "Cada carro en su estación",
        desc: "Tú defines las estaciones del taller (chapistería, preparación, pintura, lavado) y ves quién tiene cada carro y cuántos días lleva ahí.",
      },
      {
        title: "Cotización por pieza",
        desc: "Se marcan las piezas en el dibujo del carro, el precio sale de tu lista y la cotización se envía por WhatsApp. Cada cambio queda guardado como una versión nueva.",
      },
      {
        title: "Inventario ligado al carro",
        desc: "Cada salida de bodega queda asociada al carro que la usó, con aviso cuando un insumo está por acabarse.",
      },
      {
        title: "Cobros y créditos",
        desc: "Lo que debe cada cliente y, si vendes carros a crédito, la cuota de cada día con los más atrasados primero.",
      },
      {
        title: "Trabajadores con PIN",
        desc: "Cada trabajador entra desde el celular con su nombre y un PIN, ve solo sus carros y toca «Empezar» y «Terminé». La plata solo la ven el dueño y administración.",
      },
    ],
    caso: {
      client: "ZoDesk talleres",
      desc: "Nuestro sistema para talleres, hecho junto a un taller de latonería y pintura en Panamá y en producción como servicio mensual.",
      detalles: [
        "Estaciones configurables y seguimiento por carro",
        "Cotizaciones por pieza enviadas por WhatsApp",
        "Contratos de venta a cuotas y cartas con membrete",
        "Gastos fijos, maquinaria y recordatorios",
      ],
    },
    faq: [
      {
        q: "¿Mis trabajadores tienen que saber de computadoras?",
        a: "No. Cada uno entra desde el celular con su nombre y un PIN, ve solo los carros que tiene asignados y marca cuándo empieza y cuándo termina.",
      },
      {
        q: "¿Puedo pasar lo que ya tengo en Excel?",
        a: "Sí. Los autos que ya tienes a crédito se suben de una vez desde una hoja de Excel, y los proveedores, el equipo y la maquinaria se cargan contigo al empezar.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "ZoDesk talleres tiene un solo plan de $200 al mes, para hasta 10 personas y sin costo de instalación. Los precios vigentes están publicados en zodesk.lat/talleres.",
      },
      {
        q: "¿Y si mi taller necesita algo que el sistema no hace?",
        a: "Escríbenos. Si es algo que sirve a otros talleres, lo evaluamos para el producto; si es exclusivo de tu operación, lo cotizamos como desarrollo a medida.",
      },
    ],
    serviciosRelacionados: ["desarrollo-de-software", "panel-monitor-administrativo-inteligente", "control-gestion-atencion-leads"],
    producto: {
      name: "ZoDesk talleres",
      href: "/productos/zodesk",
      pitch:
        "ZoDesk talleres es parte de ZoDesk, el ecosistema de CodigoFresco para negocios de autos. Funciona en el navegador y en el celular, sin instalar nada.",
    },
    whatsapp:
      "Hola CodigoFresco, tengo un taller de latonería y pintura y quiero ver ZoDesk talleres. ¿Podemos hablar?",
  },
];

export function getIndustriaBySlug(slug: string) {
  return industrias.find((industria) => industria.slug === slug);
}
