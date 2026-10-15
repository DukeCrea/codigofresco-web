import type { Locale } from "./i18n/config";

/**
 * Productos propios de CodigoFresco.
 *
 * A diferencia de los servicios (que se cotizan por proyecto), un producto se
 * vende como suscripción y tiene su propio sitio. La página aquí existe para
 * dos cosas: que quien busque "software para concesionarios" encuentre a la
 * empresa que lo construye, y que el dominio del producto reciba un enlace
 * desde un sitio con autoridad.
 *
 * Regla de contenido: todo sale de lo publicado en el sitio del producto. Los
 * precios se copian de zodesk.lat (revisados el 2026-10-15); si allá cambian,
 * hay que cambiarlos aquí también, porque van en el JSON-LD de la página.
 */

export type ProductoPlan = {
  name: string;
  monthly: number;
  yearly: number;
  summary: string;
  features: string[];
};

export type ProductoContenido = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitle: string;
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  breadcrumbs: { home: string; products: string };
  antesDespues: { title: string; before: string; after: string; rows: Array<[string, string]> };
  modulosTitle: string;
  modulos: Array<{ title: string; desc: string }>;
  verticalesTitle: string;
  verticales: Array<{ title: string; desc: string; href: string; cta: string }>;
  integracionesTitle: string;
  integraciones: string[];
  planesTitle: string;
  planesNote: string;
  perMonth: string;
  perYear: string;
  planes: ProductoPlan[];
  extras: string[];
  casoTitle: string;
  caso: string;
  casoLink: { label: string; href: string } | null;
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  closingTitle: string;
  closingBody: string;
  closingCta: string;
  whatsapp: string;
};

export type Producto = {
  slug: string;
  name: string;
  url: string;
  category: string;
  countries: string[];
  content: Record<Locale, ProductoContenido>;
};

export const zodesk: Producto = {
  slug: "zodesk",
  name: "ZoDesk",
  url: "https://zodesk.lat",
  category: "BusinessApplication",
  countries: [
    "Panamá",
    "República Dominicana",
    "Puerto Rico",
    "Costa Rica",
    "Guatemala",
    "Honduras",
    "El Salvador",
    "Nicaragua",
    "Colombia",
    "Venezuela",
    "Ecuador",
  ],
  content: {
    es: {
      path: "/productos/zodesk",
      metaTitle: "ZoDesk: software y CRM para concesionarios de autos",
      metaDescription:
        "ZoDesk, el CRM de CodigoFresco para concesionarios de autos usados y talleres: inventario, compras, ventas, contratos, cobros y marketing en un solo sistema.",
      eyebrow: "Producto de CodigoFresco",
      heroTitle: "ZoDesk, el sistema para concesionarios de autos y talleres",
      intro:
        "ZoDesk es el software que construimos con un concesionario real y que hoy ofrecemos como servicio mensual. Ordena el día a día del patio: el inventario sale en tu web y en tus redes, cada cliente que escribe le llega a un vendedor, los contratos salen llenos y sabes cuánto te deben sin abrir una hoja de cálculo.",
      ctaPrimary: "Ver ZoDesk en zodesk.lat",
      ctaSecondary: "Pedir una demostración",
      breadcrumbs: { home: "Inicio", products: "ZoDesk" },
      antesDespues: {
        title: "Lo que cambia en el concesionario",
        before: "Hoy",
        after: "Con ZoDesk",
        rows: [
          ["Contratos en Word, copiando y pegando datos de otro cliente.", "Contratos y proformas llenos solos, en PDF y archivados."],
          ["Los clientes de la web llegan a un correo y nadie sabe quién los atiende.", "Cada formulario le llega a un vendedor, con su historial."],
          ["Los abonos se anotan a mano y el saldo de cada cliente es un cálculo aparte.", "Saldos, cartas promesa y bonos del banco siempre al día."],
          ["Los gastos de cada auto viven en papelitos y en el celular de alguien.", "Gasto por auto y caja chica, con la foto del recibo."],
        ],
      },
      modulosTitle: "Qué hace ZoDesk",
      modulos: [
        { title: "Contratos y proformas", desc: "El vendedor responde paso a paso desde el celular y el documento sale listo para firmar, con tus plantillas y tu membrete." },
        { title: "Lectura de cédula y RUV", desc: "Los datos del comprador se leen de la foto de la cédula, y el Registro Único Vehicular se revisa por secciones, con el VIN y las hipotecas." },
        { title: "Reparto de clientes", desc: "Lo que llega de tu web se reparte entre los vendedores, con aviso al teléfono y recordatorio si nadie responde en 15 minutos." },
        { title: "Cobros y saldos", desc: "Lo que debe cada cliente, las cartas promesa y los bonos del banco, con recordatorios de pago por correo." },
        { title: "Compras e inventario", desc: "Los autos que te ofrecen, su contrato de compra, lo que se le invierte a cada uno y la ganancia real al venderlo." },
        { title: "Trámites, gastos y caja", desc: "Cada traspaso paso a paso, la caja chica con el recibo y los permisos de cada persona del equipo." },
        { title: "Tu web y tus redes", desc: "El catálogo con tu marca y cada auto publicado en Instagram, Facebook y Threads desde el mismo sistema." },
        { title: "Números del negocio", desc: "De qué campaña, anuncio y auto llega cada cliente, y cuánto te costó en pauta vender cada carro." },
      ],
      verticalesTitle: "Dos versiones, un mismo ecosistema",
      verticales: [
        {
          title: "Concesionarios de autos usados",
          desc: "Compras, ventas, contratos, cobros, trámites y marketing del patio, de la vitrina a la entrega.",
          href: "https://zodesk.lat/",
          cta: "ZoDesk para concesionarios",
        },
        {
          title: "Talleres de latonería y pintura",
          desc: "Cada carro en su estación, cotizaciones por pieza enviadas por WhatsApp, inventario de insumos y cobro de autos financiados.",
          href: "https://zodesk.lat/talleres",
          cta: "ZoDesk para talleres",
        },
      ],
      integracionesTitle: "Se conecta con lo que ya usas",
      integraciones: ["Tu página web y su API", "WhatsApp", "Google Drive", "Instagram, Facebook y Threads", "Meta, Google y TikTok", "Stripe"],
      planesTitle: "Planes de ZoDesk para concesionarios",
      planesNote:
        "Precios publicados en zodesk.lat, en dólares. Sin permanencia: puedes cancelar cuando quieras. El plan anual cobra 10 meses y usas 12.",
      perMonth: "/ mes",
      perYear: "/ año",
      planes: [
        {
          name: "Básico",
          monthly: 100,
          yearly: 1000,
          summary: "Tu web andando y la oficina esencial.",
          features: ["Inventario", "Solicitudes que llegan de tu web", "Ventas", "Cuentas por cobrar y cobros"],
        },
        {
          name: "Medio",
          monthly: 250,
          yearly: 2500,
          summary: "Todo lo del Básico, más la administración completa.",
          features: ["Compras y gasto por auto", "Contratos con lectura de cédula", "Caja menuda, trámites y documentos", "Cobros automáticos por correo"],
        },
        {
          name: "Top",
          monthly: 350,
          yearly: 3500,
          summary: "Todo lo del Medio, más marketing y métricas avanzadas.",
          features: ["Embudo de campaña a venta", "Publicador automático en redes", "Qué autos pautar esta semana", "Ventas de vuelta a Meta, Google y TikTok"],
        },
      ],
      extras: [
        "Cada plan incluye 10 personas; persona adicional, $10 al mes.",
        "Web del concesionario, si la necesitas: $2,300 una sola vez, con hosting incluido en el plan.",
        "ZoDesk para talleres: un solo plan de $200 al mes, sin costo de instalación.",
      ],
      casoTitle: "Hecho con un concesionario real",
      caso:
        "ZoDesk nació dentro de Champion Motors, en Panamá. Empezó como un flujo para generar contratos y leer cédulas, y creció hasta convertirse en la plataforma con la que hoy el concesionario maneja compras, ventas, cobros, trámites y caja.",
      casoLink: { label: "Leer el caso Champion Motors", href: "/casos/champion-motors-automatizacion-concesionario" },
      faqTitle: "Preguntas frecuentes sobre ZoDesk",
      faq: [
        {
          q: "¿Qué es ZoDesk?",
          a: "Es un software y CRM para concesionarios de autos usados y talleres de latonería y pintura, desarrollado por CodigoFresco. Reúne inventario, compras, ventas, contratos, cobros, trámites y marketing en un solo sistema que se paga como servicio mensual.",
        },
        {
          q: "¿Tengo que instalar algo?",
          a: "No. ZoDesk funciona en el navegador, en la computadora de la oficina o en el celular. Cada persona entra con su correo y su contraseña, y puede usar Face ID o la huella.",
        },
        {
          q: "¿Funciona en mi país?",
          a: "Está pensado para concesionarios de toda Latinoamérica: Panamá, República Dominicana, Puerto Rico, Centroamérica, Colombia, Venezuela y Ecuador, entre otros. Al empezar se adaptan los contratos, los documentos de identidad y los bancos y financieras con los que trabajas.",
        },
        {
          q: "¿Sirve si ya tengo página web?",
          a: "Sí. Puedes tomar cualquier plan sin pagar la instalación de la web: ZoDesk se conecta a la tuya para recibir los formularios y tu web puede leer el inventario por API.",
        },
        {
          q: "¿Qué diferencia hay entre ZoDesk y un desarrollo a medida de CodigoFresco?",
          a: "ZoDesk es un producto listo para usar, con un precio mensual fijo. Si tu negocio no es un concesionario ni un taller, o necesitas reglas que ningún producto cubre, lo que corresponde es un desarrollo de software a medida, que se cotiza por proyecto.",
        },
      ],
      closingTitle: "¿Tienes un concesionario o un taller?",
      closingBody:
        "Mira el recorrido completo en zodesk.lat o escríbenos y te mostramos ZoDesk funcionando con datos de ejemplo.",
      closingCta: "Hablar con CodigoFresco",
      whatsapp: "Hola CodigoFresco, vi ZoDesk y quiero una demostración para mi negocio. ¿Podemos hablar?",
    },
    en: {
      path: "/en/products/zodesk",
      metaTitle: "ZoDesk: dealership management software and CRM",
      metaDescription:
        "ZoDesk by CodigoFresco is a CRM for used car dealerships and body shops in Latin America: inventory, purchasing, sales, contracts, collections and marketing in one system.",
      eyebrow: "A CodigoFresco product",
      heroTitle: "ZoDesk, the system for used car dealerships and body shops",
      intro:
        "ZoDesk is the software we built alongside a real dealership and now offer as a monthly subscription. It runs the lot day to day: inventory goes live on your website and social media, every inquiry is routed to a salesperson, contracts fill themselves in, and you know who owes what without opening a spreadsheet.",
      ctaPrimary: "Visit zodesk.lat",
      ctaSecondary: "Request a demo",
      breadcrumbs: { home: "Home", products: "ZoDesk" },
      antesDespues: {
        title: "What changes at the dealership",
        before: "Today",
        after: "With ZoDesk",
        rows: [
          ["Contracts in Word, copied and pasted from another customer.", "Contracts and quotes filled in automatically, saved as PDF."],
          ["Website leads land in an inbox and nobody knows who owns them.", "Every form goes to a salesperson, with its full history."],
          ["Payments are logged by hand and each balance is a separate calculation.", "Balances, promissory letters and bank payouts always up to date."],
          ["Each car's expenses live on scraps of paper and someone's phone.", "Cost per car and petty cash, with a photo of the receipt."],
        ],
      },
      modulosTitle: "What ZoDesk does",
      modulos: [
        { title: "Contracts and quotes", desc: "Salespeople answer step by step from their phone and the document comes out ready to sign, on your own templates." },
        { title: "ID and title reading", desc: "Buyer details are read from a photo of their ID, and the vehicle registry document is checked section by section, VIN and liens included." },
        { title: "Lead routing", desc: "Website inquiries are shared among salespeople, with phone alerts and a reminder if nobody replies within 15 minutes." },
        { title: "Collections and balances", desc: "What each customer owes, promissory letters and bank payouts, with automatic payment reminders by email." },
        { title: "Purchasing and inventory", desc: "Cars offered to you, their purchase contract, what you invest in each one and the real profit when it sells." },
        { title: "Paperwork, expenses and cash", desc: "Each title transfer step by step, petty cash with receipts and role-based permissions for the team." },
        { title: "Your website and social media", desc: "A branded catalog, with every car published to Instagram, Facebook and Threads from the same system." },
        { title: "Business metrics", desc: "Which campaign, ad and car each customer came from, and how much ad spend it took to sell each vehicle." },
      ],
      verticalesTitle: "Two editions, one ecosystem",
      verticales: [
        {
          title: "Used car dealerships",
          desc: "Purchasing, sales, contracts, collections, paperwork and marketing, from the showroom to delivery.",
          href: "https://zodesk.lat/",
          cta: "ZoDesk for dealerships",
        },
        {
          title: "Auto body and paint shops",
          desc: "Every car at its station, per-part quotes sent over WhatsApp, supplies inventory and daily collections for financed cars.",
          href: "https://zodesk.lat/talleres",
          cta: "ZoDesk for body shops",
        },
      ],
      integracionesTitle: "Works with the tools you already use",
      integraciones: ["Your website and its API", "WhatsApp", "Google Drive", "Instagram, Facebook and Threads", "Meta, Google and TikTok", "Stripe"],
      planesTitle: "ZoDesk plans for dealerships",
      planesNote:
        "Prices as published on zodesk.lat, in US dollars. No lock-in: cancel any time. The yearly plan bills 10 months and gives you 12.",
      perMonth: "/ month",
      perYear: "/ year",
      planes: [
        {
          name: "Basic",
          monthly: 100,
          yearly: 1000,
          summary: "Your website running plus the essential back office.",
          features: ["Inventory", "Inquiries from your website", "Sales", "Receivables and collections"],
        },
        {
          name: "Standard",
          monthly: 250,
          yearly: 2500,
          summary: "Everything in Basic, plus full administration.",
          features: ["Purchasing and cost per car", "Contracts with ID reading", "Petty cash, paperwork and documents", "Automatic email reminders"],
        },
        {
          name: "Top",
          monthly: 350,
          yearly: 3500,
          summary: "Everything in Standard, plus marketing and advanced metrics.",
          features: ["Campaign-to-sale funnel", "Automatic social publisher", "Which cars to advertise this week", "Sales sent back to Meta, Google and TikTok"],
        },
      ],
      extras: [
        "Every plan includes 10 users; each additional user is $10 per month.",
        "Dealership website, if you need one: $2,300 one-time, with hosting included in the plan.",
        "ZoDesk for body shops: a single $200 monthly plan, no setup fee.",
      ],
      casoTitle: "Built with a real dealership",
      caso:
        "ZoDesk was born inside Champion Motors in Panama. It started as a workflow to generate contracts and read ID cards, and grew into the platform the dealership now uses to run purchasing, sales, collections, paperwork and cash.",
      casoLink: { label: "Read the Champion Motors case", href: "/en/cases/car-dealership-automation" },
      faqTitle: "ZoDesk FAQ",
      faq: [
        {
          q: "What is ZoDesk?",
          a: "It is software and a CRM for used car dealerships and auto body shops, developed by CodigoFresco. It brings inventory, purchasing, sales, contracts, collections, paperwork and marketing into one system, billed as a monthly subscription.",
        },
        {
          q: "Do I need to install anything?",
          a: "No. ZoDesk runs in the browser, on the office computer or on a phone. Each person signs in with their email and password, and can use Face ID or a fingerprint.",
        },
        {
          q: "Is ZoDesk available in English?",
          a: "Today the product is in Spanish and built for Latin American dealerships, with contracts, ID documents and banks adapted to each country.",
        },
        {
          q: "Does it work if I already have a website?",
          a: "Yes. You can take any plan without paying for the website setup: ZoDesk connects to your site to receive inquiries, and your site can read the inventory through the API.",
        },
      ],
      closingTitle: "Running a dealership or a body shop?",
      closingBody: "See the full walkthrough on zodesk.lat, or message us and we will show you ZoDesk running on sample data.",
      closingCta: "Talk to CodigoFresco",
      whatsapp: "Hi CodigoFresco, I saw ZoDesk and would like a demo for my business. Can we talk?",
    },
  },
};

export const productos: Producto[] = [zodesk];
