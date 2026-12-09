import Image from "next/image";
import { Fragment } from "react";

import { etapas, type Mercado } from "../../lib/presentacion";
import { Mascot } from "../brand/mascot";
import { PixelArrow } from "../brand/pixels";
import { DeckProgress } from "./deck-progress";

const WA_NUMBER = "50763006579";

function Icono({ n, size = 24 }: { n: string; size?: number }) {
  return (
    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-white/10 bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG diminuto y local: no gana nada con el optimizador */}
      <img src={`/presentacion/iconos/${n}.svg`} alt="" width={size} height={size} loading="lazy" />
    </span>
  );
}

function Lamina({
  id,
  etapa,
  eyebrow,
  title,
  lead,
  children,
  fin,
  alt = false,
}: {
  id: string;
  etapa: number;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children: React.ReactNode;
  fin?: boolean;
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      data-lamina={id}
      data-etapa={etapa}
      data-fin={fin ? "1" : undefined}
      data-track-section={`presentacion-${id}`}
      aria-labelledby={`${id}-titulo`}
      className={`scroll-mt-20 border-t border-white/10 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${alt ? "bg-[#0a0b09]" : ""}`}
    >
      <div className="mx-auto max-w-6xl">
        <p className="cf-eyebrow">{`// ${eyebrow}`}</p>
        <h2 id={`${id}-titulo`} className="font-display mt-2 max-w-3xl text-3xl leading-[1.08] text-white sm:text-5xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-400">{lead}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 leading-7 text-gray-300">
      <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none bg-lime-400" />
      <span>{children}</span>
    </li>
  );
}

export type Rubro = "servicios" | "concesionario";

type Semana = [string, string, number, number];

/** Lo que cambia según el rubro del prospecto; el resto de la historia es común. */
function contenido(rubro: Rubro, n: Mercado["n"]) {
  if (rubro === "concesionario") {
    return {
      subtitulo: "Web con inventario, chatbot de WhatsApp, sistema de ventas, publicación automática y campañas para concesionarios, en un solo equipo.",
      entenderLead: "Así se ve un concesionario que vende más de lo que sus herramientas aguantan.",
      problemas: [
        ["WhatsApp que se enfría", "El cliente pregunta por un auto de noche y en la mañana ya compró en otro patio."],
        ["Inventario publicado a mano", "Subir cada auto a Instagram, Facebook y Threads se come el día de alguien."],
        ["Contratos a mano", "Copiar la cédula, rehacer la cotización y armar cada contrato desde cero."],
        ["Pauta en autos vendidos", "Se paga publicidad de autos que ya no están y nadie sabe qué anuncio trae compradores."],
      ],
      cierreProblemas: "Cada uno de estos problemas ya lo resolvimos en un concesionario de autos usados en Panamá.",
      diagnostico: [
        "Cómo llegan y cómo se atienden sus clientes",
        "Cómo publica y mueve su inventario",
        "Cómo arma contratos, financiamiento y cobros",
        "Qué conviene automatizar primero",
      ],
      erp: {
        eyebrow: "sistema de ventas · zodesk",
        title: "La oficina del concesionario en un solo sistema",
        lead: "ZoDesk nació en un concesionario: del primer mensaje del cliente al contrato y el cobro, sin hojas de cálculo.",
        items: [
          ["Leads en una bandeja:", "web, WhatsApp y anuncios, repartidos entre los vendedores."],
          ["Contratos y cotizaciones:", "se generan al instante y leen la cédula con OCR."],
          ["Financiamiento:", "solicitudes a bancos y financieras con sus documentos."],
          ["Cuentas por cobrar y caja:", "abonos, saldos y recordatorios de pago."],
          ["Panel gerencial:", "ventas, citas y pendientes de cada vendedor."],
        ] as Array<[string, string]>,
        pasos: ["Lead", "Cita", "Cotización", "Contrato", "Cobro", "Control"],
        alt: "Panel de gestión con ventas, cuentas por cobrar, gastos y caja menuda",
      },
      chat: {
        nombre: "Su Concesionario",
        iniciales: "SC",
        ficha: [["Auto", "SUV compacta 2021"], ["Pago", "Financiado por banco"], ["Siguiente paso", "Prueba de manejo"]] as Array<[string, string]>,
        estado: "Listo para el vendedor",
        mensajes: [
          [true, "Hola, ¿todavía tienen la SUV 2021 del anuncio?"],
          [false, "¡Hola! Sí, está disponible: USD 18,900, automática. ¿La pagarías de contado o financiada?"],
          [true, "Financiada."],
          [false, "Perfecto. Con cuatro preguntas vemos qué opción te conviene. ¿Eres asalariado o independiente?"],
          [true, "Asalariado."],
          [false, "Con tu perfil aplicas por banco. Te presento a Carlos, tu asesor, para agendar la prueba de manejo."],
        ] as Array<[boolean, string]>,
        caption: "Conversación de ejemplo con un concesionario, un auto y un precio ficticios.",
      },
      semanas: [
        ["Diagnóstico", "Procesos, datos y prioridades", 1, 1],
        ["Web con inventario y Google", "Catálogo, fichas y financiamiento", 1, 4],
        ["Chatbot de WhatsApp", "Conectado al inventario", 2, 2],
        ["Publicador automático", "Inventario diario en redes", 2, 1],
        ["Campañas y catálogo de Meta", "Activas desde la semana 2", 2, 9],
        ["ZoDesk: leads y reparto", "Primer módulo en uso", 3, 2],
        ["ZoDesk: contratos y cotizaciones", "Con lectura de cédulas", 5, 2],
        ["ZoDesk: cobros y caja", "Saldos y recordatorios", 7, 2],
        ["Capacitación y puesta en marcha", "Datos migrados, equipo listo", 9, 2],
      ] as Semana[],
      cronogramaNota: "Cronograma de referencia para un concesionario. Se ajusta en el diagnóstico según los módulos y los datos que haya que migrar.",
    };
  }
  return {
    subtitulo: "Página web, CRM y ERP a medida, chatbots de WhatsApp, campañas y automatización en un solo equipo.",
    entenderLead: "Así se ve una empresa de servicios que creció más rápido que sus herramientas.",
    problemas: [
      ["Cuotas que nadie cobró", "Los pagos recurrentes dependen de la memoria de una persona."],
      ["WhatsApp sin responder", "El cliente escribe de noche y en la mañana ya contrató a otro."],
      ["Inventario y gastos en Excel", "Nadie sabe cuánto dejó realmente cada instalación."],
      ["Publicidad a ciegas", "Se invierte en anuncios sin saber cuál trae clientes."],
    ],
    cierreProblemas: "Cada uno de estos problemas tiene una solución que ya construimos para otra empresa.",
    diagnostico: [
      "Cómo llegan y cómo se atienden sus clientes",
      "Cómo cobra, compra y controla gastos",
      "Qué herramientas usa hoy su equipo",
      "Qué conviene automatizar primero",
    ],
    erp: {
      eyebrow: "crm y erp a medida",
      title: "Su operación completa en un solo sistema",
      lead: "Para una empresa que instala y mantiene aires acondicionados: de la solicitud al cobro mensual, sin hojas de cálculo.",
      items: [
        ["Clientes y contratos:", "equipos instalados y vencimientos."],
        ["Órdenes de trabajo:", "cotización, agenda y técnico asignado."],
        ["Cobros recurrentes:", "cuotas, recordatorios y cartera."],
        ["Gastos e inventario:", "compras, caja menuda y existencias."],
        ["Panel gerencial:", "ventas, cobros y pendientes del día."],
      ] as Array<[string, string]>,
      pasos: ["Solicitud", "Cotización", "Orden", "Ejecución", "Cobro", "Control"],
      alt: "Panel de gestión con ventas, cuentas por cobrar, gastos y caja menuda",
    },
    chat: {
      nombre: "Clima Total",
      iniciales: "CT",
      ficha: [["Servicio", `Instalación split ${n.btu} BTU`], ["Zona", "Costa del Este"], ["Cita", "Jueves, 9:00 a. m."]] as Array<[string, string]>,
      estado: "Listo para agendar",
      mensajes: [
        [true, `Hola, ¿cuánto cuesta instalar un split de ${n.btu} BTU?`],
        [false, "¡Hola! La instalación básica cuesta USD 85 e incluye 3 metros de tubería. ¿En qué zona se encuentra?"],
        [true, "En Costa del Este."],
        [false, "Tenemos cupo el jueves a las 9:00 a. m. ¿Se la agendo?"],
        [true, "Sí, por favor."],
        [false, "Listo. Un asesor le confirma en la mañana."],
      ] as Array<[boolean, string]>,
      caption: "Conversación de ejemplo con una empresa y precios ficticios.",
    },
    semanas: [
      ["Diagnóstico", "Procesos, datos y prioridades", 1, 1],
      ["Página web y Google", "Sitio publicado e indexado", 1, 2],
      ["Campañas y contenido", "Meta, Google y TikTok, activas desde la semana 2", 2, 9],
      ["Chatbot de WhatsApp", "Panel y ficha del cliente", 2, 2],
      ["ERP: clientes y órdenes", "Primer módulo en uso", 2, 3],
      ["ERP: cobros recurrentes", "Cuotas y recordatorios", 5, 2],
      ["ERP: gastos e inventario", "Compras y existencias", 7, 2],
      ["Capacitación y puesta en marcha", "Datos migrados, equipo listo", 9, 2],
    ] as Semana[],
    cronogramaNota: "Cronograma de referencia para una empresa de servicios. Se ajusta en el diagnóstico según los módulos y los datos que haya que migrar.",
  };
}

export function Deck({ mercado, rubro = "servicios", para }: { mercado: Mercado; rubro?: Rubro; para?: string }) {
  const { precios, n } = mercado;
  const c = contenido(rubro, n);
  const saludo = para ? `Hola Código Fresco, les escribo de ${para}. Vi su presentación y quiero conversar.` : "Hola Código Fresco, vi su presentación y quiero conversar sobre un proyecto.";
  const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(saludo)}`;

  const tabla: Array<[string, string, string, string]> = [
    ["Página web en WordPress", "Diseño personalizable, editable por usted", precios.web, "1 a 2 semanas"],
    ["Indexación en Google", "Search Console, mapa del sitio y SEO técnico", precios.google, "2 a 3 días"],
    ["Tienda o plataforma a medida", "Base de datos, panel administrativo e inventario", precios.plataforma, "4 a 6 semanas"],
    ["Chatbot de WhatsApp con IA", `Panel, ficha del cliente y hasta ${n.conversaciones} conversaciones al mes`, precios.chatbot, "1 a 2 semanas"],
    ["Campañas y publicación automática", "Meta, Google y TikTok; la pauta se paga aparte", precios.campanas, "Activas en 1 semana"],
    ["CRM o ERP a medida", "Por módulos, según el diagnóstico", "Por cotización", "6 a 10 semanas"],
    ["Bot de Telegram o aplicación web", "Según el alcance", "Por cotización", "2 a 4 semanas"],
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed]">
      <DeckProgress etapas={etapas} mercado={mercado.id} />
      <main id="contenido">
        {/* Portada */}
        <section data-lamina="portada" data-etapa={0} data-track-section="presentacion-portada" className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div aria-hidden="true" className="cf-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_30%,black_10%,transparent_65%)]" />
          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <div>
              <p className="cf-eyebrow">{para ? `> preparada para ${para.toLowerCase()}` : `> ${mercado.etiqueta.toLowerCase()}`}</p>
              <h1 className="font-display mt-4 text-[2.6rem] leading-[1] text-white sm:text-6xl lg:text-7xl">
                Primero entendemos su negocio. Después lo <em className="text-lime-400">digitalizamos</em>.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
                {c.subtitulo}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#entender" className="cf-btn">
                  Ver la presentación
                  <PixelArrow />
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="cf-btn-ghost">
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[17rem] sm:max-w-sm">
              <Mascot variant="chicle" animated preload sizes="(min-width: 640px) 24rem, 17rem" className="w-full" />
            </div>
          </div>
        </section>

        <Lamina id="entender" etapa={0} eyebrow="el punto de partida" title="¿Le suena familiar?" lead={c.entenderLead} alt>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.problemas.map(([t, b], i) => (
              <li key={t} className="cf-card p-6">
                <span className="font-display text-4xl text-lime-400" aria-hidden="true">{`0${i + 1}`}</span>
                <p className="font-display mt-4 text-xl text-white">{t}</p>
                <p className="mt-2 leading-7 text-gray-400">{b}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-lg text-gray-300">{c.cierreProblemas}</p>
        </Lamina>

        <Lamina id="diagnostico" etapa={1} eyebrow="diagnóstico" title="¿Qué tan digitalizada está su empresa?" lead="Antes de proponer nada, ubicamos en qué nivel está hoy y cuál es el siguiente paso que más rinde.">
          <div className="grid gap-8">
            <ol className="grid grid-cols-2 items-end gap-3 sm:grid-cols-4">
              {[
                ["Manual", "Papel, Excel y chats sueltos.", "sm:h-36"],
                ["Presente", "Web, redes y Google al día.", "sm:h-48"],
                ["Conectada", "Clientes, cobros e inventario en un sistema.", "sm:h-60"],
                ["Automatizada", "Chatbots, cobros y reportes que trabajan solos.", "sm:h-72"],
              ].map(([t, b, h], i) => (
                <li key={t} className={`flex min-w-0 flex-col justify-end rounded-2xl border p-4 ${h} ${i === 3 ? "border-lime-400 bg-lime-400 text-black" : "border-white/10 bg-[#0c0d0b]"}`}>
                  <span className={`font-mono text-xs ${i === 3 ? "text-black" : "text-lime-400"}`}>{`NIVEL ${i + 1}`}</span>
                  <span className={`font-display mt-1 text-lg sm:text-base md:text-xl ${i === 3 ? "text-black" : "text-white"}`}>{t}</span>
                  <span className={`mt-1 text-sm leading-5 ${i === 3 ? "text-black/80" : "text-gray-400"}`}>{b}</span>
                </li>
              ))}
            </ol>
            <div className="cf-card p-6">
              <p className="font-display text-xl text-white">En el diagnóstico revisamos</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {c.diagnostico.map((x) => <Check key={x}>{x}</Check>)}
              </ul>
              <p className="mt-4 text-gray-200"><strong>Resultado:</strong> un plan por etapas con alcance, tiempo e inversión por escrito.</p>
            </div>
          </div>
        </Lamina>

        <Lamina id="solucion" etapa={2} eyebrow="la solución" title="Un paquete completo, armado a su medida" alt>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [["wordpress"], "Página web", "Corporativa, editable y lista para Google."],
              [["laravel", "postgresql"], "Tienda o plataforma a medida", "Base de datos y panel administrativo propios."],
              [["zoho"], "CRM y ERP", "Clientes, cobros, gastos e inventario."],
              [["whatsapp", "instagram"], "Chatbot con IA", "Responde, califica y entrega al vendedor."],
              [["meta", "googleads", "tiktok"], "Campañas publicitarias", "Meta, Google y TikTok con medición."],
              [["instagram", "facebook", "threads"], "Contenido y redes", "Creación de contenido y publicación automática."],
              [["telegram"], "Bots de Telegram", "Consultas, pedidos y avisos al equipo."],
              [["google", "googlesearchconsole"], "Google y aplicaciones web", "Indexación, SEO y web apps a medida."],
            ].map(([icons, t, b]) => (
              <li key={t as string} className="cf-card p-5">
                <span className="flex gap-2">{(icons as string[]).map((n) => <Icono key={n} n={n} />)}</span>
                <p className="font-display mt-4 text-lg text-white">{t as string}</p>
                <p className="mt-1 leading-6 text-gray-400">{b as string}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">También trabajamos con Cloudflare, Klaviyo, Stripe, WooCommerce, Google Analytics, Next.js y ZoDesk.</p>
        </Lamina>

        <Lamina id="erp" etapa={2} eyebrow={c.erp.eyebrow} title={c.erp.title} lead={c.erp.lead}>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <ul className="space-y-3">
                {c.erp.items.map(([t, b]) => (
                  <Check key={t}><strong className="text-white">{t}</strong> {b}</Check>
                ))}
              </ul>
              <ol className="mt-8 grid grid-cols-3 gap-2 text-sm font-semibold xl:grid-cols-6">
                {c.erp.pasos.map((s, i) => (
                  <li key={s} className="min-w-0 rounded-lg border border-white/10 bg-[#0c0d0b] px-2 py-2 text-gray-200">
                    <span className="block font-mono text-[10px] text-lime-400">{`0${i + 1}`}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <figure>
              <Image src="/presentacion/zodesk-panel.webp" alt={c.erp.alt} width={1200} height={750} sizes="(min-width: 1024px) 34rem, 92vw" className="h-auto w-full rounded-2xl border border-white/10" />
              <figcaption className="mt-2 text-sm text-gray-500">Panel de ZoDesk, nuestro sistema de gestión en producción. La pantalla muestra una empresa ficticia.</figcaption>
            </figure>
          </div>
        </Lamina>

        <Lamina id="chatbot" etapa={2} eyebrow="producto · chatbot de whatsapp con ia" title="Responde al instante y entrega clientes listos" lead="Un producto que se contrata solo, con o sin el resto del paquete. Atiende su WhatsApp de día y de noche con la información real de su negocio." alt>
          <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-center">
            <div>
              <ul className="space-y-3">
                <Check><strong className="text-white">Conectado a su sistema:</strong> servicios, productos, precios y disponibilidad reales, con foto y botón «Me interesa».</Check>
                <Check><strong className="text-white">Califica con botones</strong> y entiende notas de voz.</Check>
                <Check><strong className="text-white">Reparte las conversaciones</strong> entre sus vendedores y le presenta al cliente su asesor.</Check>
                <Check><strong className="text-white">Panel administrativo</strong> con bandeja tipo WhatsApp de escritorio y la ficha de cada cliente.</Check>
                <Check><strong className="text-white">Recordatorios</strong> para recuperar al cliente que se quedó sin respuesta.</Check>
                <Check><strong className="text-white">Hasta {n.conversaciones} conversaciones al mes</strong>, con la inteligencia artificial incluida.</Check>
              </ul>
              <p className="mt-6 max-w-xl leading-7 text-gray-300">
                <strong className="text-white">Ya en uso</strong> en el WhatsApp de un concesionario de autos: muestra los autos del inventario, precalifica el financiamiento y entrega cada chat al vendedor que corresponde.
              </p>
              <dl className="cf-card mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 p-5 text-sm">
                <dt className="col-span-2 mb-1 font-mono text-xs text-gray-500">FICHA EN EL PANEL</dt>
                {c.chat.ficha.map(([t, d]) => (
                  <Fragment key={t}><dt className="text-gray-500">{t}</dt><dd className="font-semibold text-white">{d}</dd></Fragment>
                ))}
                <dt className="text-gray-500">Estado</dt><dd><span className="rounded-full bg-lime-400 px-2.5 py-0.5 text-xs font-bold text-black">{c.chat.estado}</span></dd>
              </dl>
            </div>
            <figure className="mx-auto w-full max-w-xs">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#efe7dd]">
                <p className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-sm font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-xs" aria-hidden="true">{c.chat.iniciales}</span>
                  <span>{c.chat.nombre}<span className="block text-xs font-normal opacity-80">Asistente virtual · en línea</span></span>
                </p>
                <ol className="flex flex-col gap-2 p-3 text-[13px] leading-5 text-[#111b21]">
                  {c.chat.mensajes.map(([mine, text], i) => (
                    <li key={i} className={`max-w-[85%] rounded-xl px-3 py-2 shadow-sm ${mine ? "self-end bg-[#d9fdd3]" : "self-start bg-white"}`}>{text}</li>
                  ))}
                </ol>
              </div>
              <figcaption className="mt-2 text-sm text-gray-500">{c.chat.caption}</figcaption>
            </figure>
          </div>
        </Lamina>

        <Lamina id="marketing" etapa={2} eyebrow="marketing completo" title="Campañas, contenido y redes que trabajan juntas">
          <ul className="grid gap-4 lg:grid-cols-3">
            {[
              [["meta", "googleads", "tiktok"], "Campañas en Meta, Google y TikTok", ["Estructura por objetivo y público", "Catálogo conectado al inventario", "Medición de WhatsApp y formularios"]],
              [["tiktok", "instagram"], "Creación de contenido", ["Guiones e ideas de video basados en métricas", "Edición para formato vertical", "Un video se convierte en textos listos para cada red"]],
              [["instagram", "facebook", "threads"], "Publicación automática", ["Publicaciones, carruseles e historias diarias", "Contenido generado desde el inventario", "Hoy publica cada día el inventario de un concesionario"]],
            ].map(([icons, t, items]) => (
              <li key={t as string} className="cf-card p-6">
                <span className="flex gap-2">{(icons as string[]).map((x) => <Icono key={x} n={x} />)}</span>
                <p className="font-display mt-4 text-xl text-white">{t as string}</p>
                <ul className="mt-3 space-y-2">{(items as string[]).map((x) => <Check key={x}>{x}</Check>)}</ul>
              </li>
            ))}
          </ul>
        </Lamina>

        <Lamina id="publicador" etapa={2} eyebrow="producto · publicador automático" title="Su inventario, publicado solo en Instagram, Facebook y Threads" lead="Freedom toma cada producto del inventario, arma la publicación con foto, precio y llamado a la acción, y la publica con su propio calendario. Se contrata aparte, sin necesidad del resto del paquete." alt>
          <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-center">
            <div>
              <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  ["Inventario", "Se sincroniza cada hora: lo nuevo entra solo a la cola."],
                  ["Pieza", "Foto, nombre, año, precio y financiamiento, con su marca."],
                  ["Calendario", "Publicaciones, carruseles e historias, con reglas para no repetir."],
                  ["Publicación", "Instagram, Facebook y Threads por las API oficiales de Meta."],
                  ["Aviso", "Telegram y correo: qué salió, qué falló y qué acceso vence."],
                  ["Rendimiento", "Cada publicación queda ligada a su producto para medirla."],
                ].map(([t, b], i) => (
                  <li key={t} className="cf-card p-5">
                    <span className="font-mono text-xs text-lime-400">{`0${i + 1}`}</span>
                    <p className="font-display mt-1 text-lg text-white">{t}</p>
                    <p className="mt-1 text-sm leading-6 text-gray-400">{b}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 max-w-xl leading-7 text-gray-300">
                <strong className="text-white">Hoy publica todos los días</strong> el inventario completo de un concesionario de autos usados en Panamá. Funciona con cualquier catálogo: autos, repuestos o productos de una tienda.
              </p>
            </div>
            <figure className="mx-auto w-full max-w-xs">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white text-[#111]">
                <p className="flex items-center gap-2 px-4 py-3 text-sm font-bold">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-400 text-xs" aria-hidden="true">SC</span>
                  su.concesionario
                  <span className="ml-auto text-xs font-normal text-gray-500">Publicado</span>
                </p>
                <div className="relative flex aspect-square flex-col justify-between bg-[#0c0d0b] p-4 text-white">
                  <span className="self-start rounded-full bg-lime-400 px-2.5 py-0.5 text-xs font-bold text-black">Financiamiento disponible</span>
                  <svg viewBox="0 0 200 80" aria-hidden="true" className="mx-auto w-4/5 text-white/80">
                    <path fill="currentColor" d="M20 52c0-6 4-10 10-11l22-4 22-15c4-3 9-4 14-4h38c6 0 11 2 15 6l15 14 22 3c7 1 12 6 12 12v9c0 3-2 5-5 5h-11a16 16 0 0 0-31 0H76a16 16 0 0 0-31 0H25c-3 0-5-2-5-5z" />
                    <circle cx="60" cy="66" r="11" className="fill-lime-400" />
                    <circle cx="153" cy="66" r="11" className="fill-lime-400" />
                  </svg>
                  <p>
                    <span className="font-display block text-2xl">SUV compacta 2021</span>
                    <span className="block text-sm text-gray-300">Automática · 4x2 · USD 18,900</span>
                  </p>
                </div>
                <p className="px-4 py-3 text-[13px] leading-5">
                  <strong>su.concesionario</strong> Un solo dueño y lista para traspaso. Escríbenos por WhatsApp y te precalificamos hoy mismo.
                </p>
                <p className="flex gap-2 border-t border-black/10 px-4 py-2.5">
                  {[["instagram", "Instagram"], ["facebook", "Facebook"], ["threads", "Threads"]].map(([x, nombre]) => (
                    // eslint-disable-next-line @next/next/no-img-element -- SVG diminuto y local
                    <img key={x} src={`/presentacion/iconos/${x}.svg`} alt={nombre} width={18} height={18} loading="lazy" />
                  ))}
                  <span className="ml-auto text-xs text-gray-500">3 redes, una sola carga</span>
                </p>
              </div>
              <figcaption className="mt-2 text-sm text-gray-500">Publicación de ejemplo con un vehículo, una cuenta y un precio ficticios.</figcaption>
            </figure>
          </div>
        </Lamina>

        <Lamina id="concesionario" etapa={3} eyebrow="caso completo" title="Un concesionario de autos, de punta a punta" lead="Llevamos el marketing de un concesionario de autos usados en Panamá desde 2016. Esto es todo lo que construimos para su operación, de la publicidad al contrato firmado.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [["laravel"], "Web e inventario", ["Catálogo con ficha por auto, buscador y filtros", "Panel administrativo del inventario", "Formulario «Vende tu auto» para conseguir inventario", "Feed del inventario para un portal de clasificados"]],
              [["whatsapp"], "Financiamiento en línea", ["Chat de financiamiento: una pregunta a la vez", "Letra aproximada y autos que encajan con el perfil", "Agenda de visita con días y horas libres", "Medición de abandono por pregunta, sin guardar lo escrito"]],
              [["meta", "googleads", "tiktok"], "Publicidad y medición", ["Catálogo de Meta cuadrado con el inventario cada hora", "Alerta si hay anuncios de autos vendidos", "Píxel y API de Conversiones sin duplicados", "Origen de cada contacto, del anuncio hasta el CRM"]],
              [["zoho", "telegram"], "Ventas y oficina con ZoDesk", ["Bandeja de leads con reparto entre vendedores", "Contratos y cotizaciones generados al instante", "Lectura de cédulas con OCR y carpetas en Google Drive", "Cuentas por cobrar, abonos y recordatorios de saldo"]],
              [["instagram", "facebook", "threads"], "Publicador automático", ["Todo el inventario publicado cada día", "Instagram, Facebook y Threads", "Avisos por Telegram", "Producto aparte: ver «Publicador automático»"]],
              [["whatsapp"], "Chatbot de WhatsApp", ["Responde con los autos del inventario", "Precalifica el financiamiento con botones", "Entrega cada chat al vendedor que corresponde", "Producto aparte: ver «Chatbot de WhatsApp»"]],
            ].map(([icons, t, items]) => (
              <li key={t as string} className="cf-card p-6">
                <span className="flex gap-2">{(icons as string[]).map((x) => <Icono key={x} n={x} />)}</span>
                <p className="font-display mt-4 text-xl text-white">{t as string}</p>
                <ul className="mt-3 space-y-2 text-sm">{(items as string[]).map((x) => <Check key={x}>{x}</Check>)}</ul>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-gray-500">Por confidencialidad no mostramos el nombre del concesionario ni sus cifras de ventas, inventario o inversión publicitaria.</p>
        </Lamina>

        <Lamina id="proyectos" etapa={3} eyebrow="resultados" title="Cuatro proyectos en producción" alt>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <li>
              <a href="#concesionario" className="flex aspect-[1200/617] w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0c0d0b] p-4 transition hover:border-lime-400/60">
                <span className="font-mono text-xs text-lime-400">CASO COMPLETO</span>
                <span className="font-display text-lg leading-tight text-white">Nombre reservado por confidencialidad</span>
              </a>
              <p className="font-display mt-4 text-xl text-white">Concesionario de autos</p>
              <p className="mt-1 text-sm text-gray-400">Autos usados, Panamá.</p>
              <ul className="mt-3 space-y-1 text-sm">{["Web con inventario y financiamiento", "ZoDesk para ventas y contratos", "Chatbot de WhatsApp", "Publicación automática en redes"].map((x) => <Check key={x}>{x}</Check>)}</ul>
            </li>
            {[
              ["camsmark", "Camsmark", "Herramientas industriales, Panamá y Venezuela.", ["Dos tiendas: en USD y en VES", "Panel administrativo propio", "Más de 900 páginas en Google", "Integración con ERP SAINT en curso"]],
              ["baretec", "BARETEC Panamá", "Comercio internacional.", ["Web corporativa en WordPress", "Español e inglés", "Editable por el cliente", "Correos corporativos"]],
              ["milimolo", "Mili & Molo", "Educación infantil bilingüe.", ["Tienda en WooCommerce", "Pagos con Stripe y PayPal", "Correo con Klaviyo y Brevo", "SEO propio, 100 sobre 100"]],
            ].map(([slug, name, desc, items]) => (
              <li key={slug as string}>
                <Image src={`/presentacion/${slug}.webp`} alt={`Sitio web de ${name}`} width={1200} height={617} sizes="(min-width: 1024px) 17rem, (min-width: 640px) 45vw, 92vw" className="h-auto w-full rounded-xl border border-white/10" />
                <p className="font-display mt-4 text-xl text-white">{name as string}</p>
                <p className="mt-1 text-sm text-gray-400">{desc as string}</p>
                <ul className="mt-3 space-y-1 text-sm">{(items as string[]).map((x) => <Check key={x}>{x}</Check>)}</ul>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">Capturas de las páginas públicas, noviembre de 2026.</p>
        </Lamina>

        <Lamina id="numeros" etapa={3} eyebrow="en operación" title="Lo que trabaja todos los días, sin que nadie lo empuje">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["meta", "Publicidad · concesionario", [["Cada hora", "el catálogo de anuncios se cuadra con el inventario, con alerta diaria si algo se descuadra"], ["90 días", "se guarda el origen de cada visita: campaña, anuncio e identificador de clic de Google, Meta y TikTok"]]],
              ["instagram", "Publicador · concesionario", [["Cada día", "sale el inventario a Instagram, Facebook y Threads con su calendario"], ["Al instante", "avisa por Telegram de cada publicación y de cada fallo"]]],
              ["google", "Google · los 4 sitios", [["100 / 100", "en SEO técnico en 3 de los 4 sitios (el cuarto, 92)"], [n.paginas, "páginas declaradas a Google en los mapas del sitio; las 4 webs son rastreables"]]],
            ].map(([icon, label, stats]) => (
              <div key={label as string}>
                <p className="mb-3 flex items-center gap-3 text-sm font-semibold text-gray-200"><Icono n={icon as string} />{label as string}</p>
                <div className="space-y-3">
                  {(stats as string[][]).map(([big, text]) => (
                    <p key={big} className="rounded-2xl border border-white/10 border-t-4 border-t-lime-400 bg-[#0c0d0b] p-5">
                      <span className="font-display block text-4xl text-white sm:text-5xl">{big}</span>
                      <span className="mt-2 block leading-6 text-gray-400">{text}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-sm leading-6 text-gray-500">
            No publicamos cifras de ventas, inventario ni inversión de nuestros clientes. SEO: medición propia con Google Lighthouse en móvil, 27 de noviembre de 2026.
          </p>
        </Lamina>

        <Lamina id="inversion" etapa={4} eyebrow="inversión y tiempos" title="Precios claros desde el primer día" alt>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {tabla.map(([name, detail, price, time]) => (
              <li key={name} className="grid gap-1 py-4 sm:grid-cols-[1.5fr_1fr_auto] sm:items-center sm:gap-6">
                <p>
                  <span className="block font-semibold text-white">{name}</span>
                  <span className="block text-sm text-gray-500">{detail}</span>
                </p>
                <p className="font-display text-xl text-lime-400">{price}</p>
                <p className="text-sm font-semibold text-gray-400 sm:w-40 sm:text-right">{time}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-gray-500">
            {mercado.notaPago}Valores de referencia. La complejidad del proyecto y las solicitudes adicionales se cotizan aparte y se confirman por escrito antes de empezar.
          </p>
        </Lamina>

        <Lamina id="cronograma" etapa={4} eyebrow="cronograma" title="El paquete completo, en diez semanas">
          <ol className="space-y-3">
            {c.semanas.map(([name, detail, start, span], i) => (
              <li key={name} className="grid gap-2 border-b border-white/10 pb-3 md:grid-cols-[17rem_1fr] md:items-center">
                <p>
                  <span className="block font-semibold text-white">{name}</span>
                  <span className="block text-sm text-gray-500">{detail}</span>
                  <span className="mt-0.5 block font-mono text-xs text-lime-400">{span === 1 ? `Semana ${start}` : `Semanas ${start} a ${start + span - 1}`}</span>
                </p>
                <div className="grid grid-cols-10 gap-1" role="img" aria-label={`Semanas ${start} a ${start + span - 1}`}>
                  <span
                    className={`h-5 rounded-md ${i % 2 ? "border border-white/15 bg-white/10" : "bg-lime-400"}`}
                    style={{ gridColumn: `${start} / span ${span}` }}
                  />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-gray-500">{c.cronogramaNota}</p>
        </Lamina>

        <Lamina id="contacto" etapa={5} fin eyebrow="siguiente paso" title={<>Empecemos por <em className="text-lime-400">entender su negocio</em></>} alt>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              ["Conversación inicial", "Nos cuenta cómo trabaja hoy y qué le quita más tiempo."],
              ["Diagnóstico y propuesta", "Plan por etapas con alcance, tiempo e inversión."],
              ["Primera entrega", "Algo funcionando en las primeras dos semanas."],
            ].map(([t, b], i) => (
              <li key={t} className="cf-card p-6">
                <span className="font-display text-4xl text-lime-400" aria-hidden="true">{`0${i + 1}`}</span>
                <p className="font-display mt-3 text-xl text-white">{t}</p>
                <p className="mt-2 leading-7 text-gray-400">{b}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-6 rounded-3xl bg-lime-400 p-8 text-black md:grid-cols-[1fr_auto] md:items-center md:p-10">
            <div>
              <p className="font-display text-3xl sm:text-4xl">Conversemos por WhatsApp</p>
              <p className="mt-2 text-lg text-black/75">Coordinamos el diagnóstico en una llamada de 30 minutos.</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-black px-6 py-3.5 text-lg font-bold text-white transition hover:-translate-y-0.5">
                Escribir al +507 6300-6579
                <PixelArrow className="text-lime-400" />
              </a>
              <p className="mt-4 text-sm text-black/70">codigofresco.com · hola@codigofresco.com</p>
            </div>
            <div className="mx-auto w-40 rounded-3xl bg-black p-2 md:w-48">
              <Mascot variant="icono" decorative sizes="12rem" className="w-full rounded-2xl" />
            </div>
          </div>
        </Lamina>
      </main>
    </div>
  );
}
