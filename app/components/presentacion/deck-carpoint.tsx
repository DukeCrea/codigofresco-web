import Image from "next/image";

import { Mascot } from "../brand/mascot";
import { PixelArrow } from "../brand/pixels";
import { DeckProgress } from "./deck-progress";

/**
 * Presentación para Carpoint (concesionario, Panamá).
 *
 * Solo tres ofertas: la web de catálogo, ZoDesk y ZoDesk con el chatbot.
 * Las capturas salen de las demos locales (FreedomShop Demo y Autos Demo), con
 * autos, personas y montos ficticios; ninguna es de un cliente.
 */

const WA_NUMBER = "50763006579";
const DEMO_WEB = "https://demo.codigofresco.com";
const DEMO_PANEL = "https://demo.codigofresco.com/admin";
const DEMO_OTRO = "https://demo1.codigofresco.com";

function waLink(texto: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;
}
const etapas = ["Inicio", "Web", "ZoDesk", "Chatbot", "Planes", "Siguiente paso"] as const;

function Captura({ src, alt, caption, priority = false }: { src: string; alt: string; caption?: string; priority?: boolean }) {
  return (
    <figure className="min-w-0 break-inside-avoid">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d0b] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]">
        <p className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </p>
        <Image src={`/presentacion/carpoint/${src}`} alt={alt} width={1600} height={1000} priority={priority} sizes="(min-width: 1024px) 36rem, 92vw" className="h-auto w-full" />
      </div>
      {caption ? <figcaption className="mt-2 text-sm text-gray-500">{caption}</figcaption> : null}
    </figure>
  );
}

function Lamina({ id, etapa, eyebrow, title, lead, children, fin, alt = false }: { id: string; etapa: number; eyebrow: string; title: React.ReactNode; lead?: string; children: React.ReactNode; fin?: boolean; alt?: boolean }) {
  return (
    <section
      id={id}
      data-lamina={id}
      data-etapa={etapa}
      data-fin={fin ? "1" : undefined}
      data-track-section={`carpoint-${id}`}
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

function Precio({ monto, detalle }: { monto: string; detalle: string }) {
  return (
    <p className="inline-flex flex-wrap items-baseline gap-x-2 rounded-2xl border border-lime-400/40 bg-lime-400/10 px-5 py-3">
      <span className="font-display text-3xl text-lime-400 sm:text-4xl">{monto}</span>
      <span className="font-semibold text-gray-200">{detalle}</span>
    </p>
  );
}

const modulos: Array<[string, string[]]> = [
  ["Ventas", ["Inventario del patio", "Autos en la web", "Cotizaciones con seguimiento", "Contratos de venta, compra y consignación", "Encargos de contratos", "Crédito con bancos y financieras", "Autos vendidos", "Trámites de traspaso"]],
  ["Clientes", ["Ficha de cada cliente", "Bandeja de leads de la web", "Reparto entre vendedores", "Autos que le ofrecen para comprar", "Cartas, poderes y finiquitos"]],
  ["Dinero", ["Caja menuda", "Gastos por auto y generales", "Movimientos de dinero", "Cuentas por cobrar", "Cobros y recordatorios automáticos", "KPIs: ventas, ganancias y gastos"]],
  ["Equipo", ["Usuarios y permisos por módulo", "Tareas y automatizaciones", "Avisos al teléfono", "Bitácora de quién hizo qué", "Buscador por placa, teléfono o nombre", "Entrada con Face ID"]],
];

export function DeckCarpoint() {
  const wa = waLink("Hola Código Fresco, les escribo de Carpoint. Vi la presentación y queremos agendar una reunión.");
  const waUsuario = waLink("Hola Código Fresco, les escribo de Carpoint. Queremos un usuario de prueba para el panel de la web.");

  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed]">
      <DeckProgress etapas={etapas} mercado="carpoint" />
      <main id="contenido">
        {/* Portada */}
        <section data-lamina="portada" data-etapa={0} data-track-section="carpoint-portada" className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div aria-hidden="true" className="cf-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_30%,black_10%,transparent_65%)]" />
          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <div>
              <p className="cf-eyebrow">{"> preparada para carpoint"}</p>
              <h1 className="font-display mt-4 text-[2.5rem] leading-[1] text-white sm:text-6xl lg:text-7xl">
                Su concesionario, vendiendo y <em className="text-lime-400">administrándose</em> en un solo lugar.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
                Una web con su inventario, ZoDesk para administrar toda la empresa y, si lo quiere, un chatbot que atiende su WhatsApp de día y de noche.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#web" className="cf-btn">
                  Ver la propuesta
                  <PixelArrow />
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="cf-btn-ghost">
                  Agendar una reunión
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[17rem] sm:max-w-sm">
              <Mascot variant="chicle" animated preload sizes="(min-width: 640px) 24rem, 17rem" className="w-full" />
            </div>
          </div>
          <ol className="relative mx-auto mt-14 grid max-w-6xl gap-3 sm:grid-cols-3">
            {[
              ["01", "Web de catálogo", "USD 2,000 · 50 % al iniciar y 50 % a la entrega"],
              ["02", "ZoDesk", "USD 250 al mes"],
              ["03", "ZoDesk + Chatbot", "USD 800 al mes"],
            ].map(([n, t, p]) => (
              <li key={n} className="cf-card flex items-center gap-4 p-5">
                <span className="font-display text-3xl text-lime-400" aria-hidden="true">{n}</span>
                <span>
                  <span className="font-display block text-lg text-white">{t}</span>
                  <span className="block text-sm text-gray-400">{p}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* 1. Web */}
        <Lamina id="web" etapa={1} eyebrow="01 · web de catálogo con panel administrativo" title="Su inventario en internet, listo para vender por WhatsApp" lead="Cada auto con su ficha, sus fotos y su precio. Usted lo sube una vez desde el panel y ya está publicado." alt>
          <div className="grid gap-6 lg:grid-cols-2">
            <Captura src="web-catalogo.jpg" alt="Catálogo de autos disponibles con filtros por marca, modelo y precio" caption="Catálogo con filtros por marca, modelo y precio." priority />
            <Captura src="web-ficha.jpg" alt="Ficha de un auto con precio, kilometraje, botón de WhatsApp y cálculo de financiamiento" caption="Ficha del auto: WhatsApp, cotización y letra estimada." />
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_minmax(0,36rem)] lg:items-center">
            <div>
              <ul className="space-y-3">
                <Check><strong className="text-white">Catálogo con buscador y filtros</strong> por marca, modelo, año y precio.</Check>
                <Check><strong className="text-white">Ficha por auto</strong> con fotos, datos, botón de WhatsApp y cotizador.</Check>
                <Check><strong className="text-white">Calculadora de financiamiento</strong> y solicitud en línea.</Check>
                <Check><strong className="text-white">«Vende tu auto»:</strong> los dueños le ofrecen su carro con fotos y datos.</Check>
                <Check><strong className="text-white">Panel administrativo</strong> para subir, editar y bajar autos, también desde el teléfono.</Check>
                <Check><strong className="text-white">Rendimiento por auto:</strong> visitas y clics a WhatsApp de cada vehículo.</Check>
                <Check><strong className="text-white">Español e inglés</strong>, con SEO para aparecer en Google.</Check>
              </ul>
              <div className="mt-8"><Precio monto="USD 2,000" detalle="pago único" /></div>
              <p className="mt-3 text-gray-300"><strong className="text-white">50 %</strong> al iniciar y <strong className="text-white">50 %</strong> a la entrega.</p>
            </div>
            <Captura src="web-panel.jpg" alt="Panel administrativo con rendimiento, sincronización y línea de tiempo de un vehículo" caption="Panel administrativo: rendimiento y dónde está publicado cada auto." />
          </div>
          <div className="mt-12 rounded-3xl border border-lime-400/40 bg-[#0c0d0b] p-6 sm:p-8">
            <p className="cf-eyebrow">{"// pruébela usted mismo"}</p>
            <p className="font-display mt-2 text-2xl text-white sm:text-3xl">La web y su panel ya están funcionando</p>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ["Abra la web de demostración", "Recorra el catálogo, las fichas, el cotizador y el financiamiento como lo haría un cliente."],
                ["Entre al panel administrativo", "Le enviamos por WhatsApp un usuario de administrador de prueba."],
                ["Suba un auto", "Cárguelo con sus fotos y véalo publicado en la web al instante."],
              ].map(([t, b], i) => (
                <li key={t} className="break-inside-avoid">
                  <span className="font-mono text-xs text-lime-400">{`0${i + 1}`}</span>
                  <p className="font-display mt-1 text-lg text-white">{t}</p>
                  <p className="mt-1 text-sm leading-6 text-gray-400">{b}</p>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={DEMO_WEB} target="_blank" rel="noopener noreferrer" className="cf-btn">
                Abrir la web de demostración
                <PixelArrow />
              </a>
              <a href={DEMO_PANEL} target="_blank" rel="noopener noreferrer" className="cf-btn-ghost">
                Entrar al panel
              </a>
              <a href={waUsuario} target="_blank" rel="noopener noreferrer" className="cf-btn-ghost">
                Pedir mi usuario de prueba
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-gray-500">
              demo.codigofresco.com · También puede ver otro diseño en <a href={DEMO_OTRO} target="_blank" rel="noopener noreferrer" className="text-gray-300 underline underline-offset-4">demo1.codigofresco.com</a>. Las demos vuelven a su estado inicial cada noche: puede probar sin miedo a dañar nada.
            </p>
          </div>
        </Lamina>

        {/* 2. ZoDesk */}
        <Lamina id="zodesk" etapa={2} eyebrow="02 · zodesk: crm y erp para concesionarios" title="Toda la empresa en un solo sistema" lead="ZoDesk nació dentro de un concesionario de autos usados en Panamá y hoy administra su operación diaria. Todos los módulos van incluidos.">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
            <Captura src="zd-panel.jpg" alt="Panel de métricas de ZoDesk con ventas, cobros, gastos y caja menuda" caption="Panel: los números de cada módulo en una sola pantalla." />
            <div>
              <ul className="space-y-3">
                <Check><strong className="text-white">Contratos</strong> de venta, compra, consignación y cotización, paso a paso y con lectura de cédula.</Check>
                <Check><strong className="text-white">Caja menuda</strong> de cada persona: entradas, salidas y cortes.</Check>
                <Check><strong className="text-white">Gastos</strong> de cada auto y gastos generales.</Check>
                <Check><strong className="text-white">Cuentas por cobrar</strong>, abonos, cartas promesa y bonos del banco.</Check>
                <Check><strong className="text-white">Leads repartidos</strong> entre vendedores, con su ficha y seguimiento.</Check>
              </ul>
              <div className="mt-8"><Precio monto="USD 250" detalle="al mes · todos los módulos" /></div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <Captura src="zd-caja.jpg" alt="Caja menuda con saldos por cuenta y movimientos" caption="Caja menuda: dónde está la plata y quién la movió." />
            <Captura src="zd-gastos.jpg" alt="Gastos por auto con el total invertido en cada placa" caption="Gastos: cuánto se le metió a cada auto." />
            <Captura src="zd-vendidos.jpg" alt="Autos vendidos con lo que debe cada cliente, banco y trámite" caption="Autos vendidos: saldo, banco y trámite de cada venta." />
            <Captura src="zd-porcobrar.jpg" alt="Cuentas por cobrar separadas por saldos de clientes, cartas promesa y bonos" caption="Cuentas por cobrar, separadas por quién tiene que pagar." />
          </div>

          <div className="mt-12">
            <p className="font-display text-2xl text-white">Todo lo que incluye</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {modulos.map(([grupo, items]) => (
                <div key={grupo} className="cf-card break-inside-avoid p-5">
                  <p className="font-mono text-xs uppercase text-lime-400">{grupo}</p>
                  <ul className="mt-3 space-y-1.5 text-sm">{items.map((x) => <Check key={x}>{x}</Check>)}</ul>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-500">Funciona en computadora y en el teléfono. Usuarios para su equipo, cada uno con sus permisos.</p>
          </div>
        </Lamina>

        {/* 3. Chatbot */}
        <Lamina id="chatbot" etapa={3} eyebrow="03 · zodesk + chatbot de whatsapp" title="Su WhatsApp atendido al instante, también de noche" lead="El chatbot responde con los autos de su inventario, precalifica el financiamiento y le pasa al vendedor el cliente listo. Todo dentro de ZoDesk." alt>
          <div className="grid gap-6 lg:grid-cols-2">
            <Captura src="chat-asistente.jpg" alt="Asistente de WhatsApp precalificando a un cliente con botones y llenando su ficha" caption="El asistente pregunta con botones y llena la ficha solo." />
            <Captura src="chat-bandeja.jpg" alt="Bandeja de conversaciones de WhatsApp con la conversación de un cliente abierta" caption="La bandeja: cada chat con su vendedor, su auto y su estado." />
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
            <ul className="space-y-3">
              <Check><strong className="text-white">Responde al instante</strong> con foto, precio y letra de los autos disponibles.</Check>
              <Check><strong className="text-white">Precalifica</strong> con preguntas de botones: forma de pago, ingresos y documentos.</Check>
              <Check><strong className="text-white">Entiende notas de voz</strong> y recibe fotos y documentos.</Check>
              <Check><strong className="text-white">Reparte los chats</strong> entre sus vendedores y le presenta al cliente su asesor.</Check>
              <Check><strong className="text-white">Bandeja tipo WhatsApp de escritorio</strong> para todo el equipo, con la ficha al lado.</Check>
              <Check><strong className="text-white">Recordatorios</strong> para no dejar a ningún cliente sin respuesta.</Check>
            </ul>
            <div className="cf-card p-6">
              <p className="font-display text-xl text-white">Todo incluido</p>
              <p className="mt-2 leading-7 text-gray-400">ZoDesk completo, con todos sus módulos, más el chatbot de WhatsApp con inteligencia artificial, instalado y conectado a su inventario.</p>
              <div className="mt-6"><Precio monto="USD 800" detalle="al mes" /></div>
              <p className="mt-4 text-sm text-gray-500">Ya atiende el WhatsApp de un concesionario de autos usados en Panamá.</p>
            </div>
          </div>
        </Lamina>

        {/* Planes */}
        <Lamina id="planes" etapa={4} eyebrow="inversión" title="Elija cómo empezar">
          <ul className="grid gap-5 lg:grid-cols-3">
            {[
              { n: "01", t: "Web de catálogo", p: "USD 2,000", d: "pago único", items: ["50 % al iniciar y 50 % a la entrega", "Catálogo, fichas y buscador", "Panel administrativo", "Financiamiento y «Vende tu auto»", "Español, inglés y SEO"], destacado: false },
              { n: "02", t: "ZoDesk", p: "USD 250", d: "al mes", items: ["CRM y ERP del concesionario", "Contratos, gastos y caja menuda", "Cobros, ventas y trámites", "Todos los módulos incluidos"], destacado: false },
              { n: "03", t: "ZoDesk + Chatbot", p: "USD 800", d: "al mes", items: ["Todo ZoDesk incluido", "Chatbot de WhatsApp con IA", "Precalificación y reparto", "Bandeja para todo el equipo"], destacado: true },
            ].map((plan) => (
              <li key={plan.n} className={`flex break-inside-avoid flex-col rounded-3xl border p-7 ${plan.destacado ? "border-lime-400 bg-lime-400 text-black" : "border-white/10 bg-[#0c0d0b]"}`}>
                <span className={`font-mono text-xs ${plan.destacado ? "text-black/70" : "text-lime-400"}`}>{plan.destacado ? `${plan.n} · TODO INCLUIDO` : plan.n}</span>
                <p className={`font-display mt-2 text-2xl ${plan.destacado ? "text-black" : "text-white"}`}>{plan.t}</p>
                <p className="mt-4">
                  <span className={`font-display text-5xl ${plan.destacado ? "text-black" : "text-lime-400"}`}>{plan.p}</span>
                  <span className={`ml-2 font-semibold ${plan.destacado ? "text-black/75" : "text-gray-400"}`}>{plan.d}</span>
                </p>
                <ul className="mt-6 space-y-2">
                  {plan.items.map((x) => (
                    <li key={x} className={`flex gap-3 leading-6 ${plan.destacado ? "text-black/85" : "text-gray-300"}`}>
                      <span aria-hidden="true" className={`mt-2 h-2 w-2 flex-none ${plan.destacado ? "bg-black" : "bg-lime-400"}`} />
                      {x}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-gray-500">La web se puede contratar sola o junto con cualquiera de los dos planes. Valores en dólares; los desarrollos adicionales se cotizan aparte y por escrito.</p>
        </Lamina>

        {/* Siguiente paso */}
        <Lamina id="contacto" etapa={5} fin eyebrow="siguiente paso" title={<>Agendemos una <em className="text-lime-400">reunión</em> y se lo explicamos</>} alt>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              ["Reunión", "Le explicamos cada plan y le mostramos la web y ZoDesk funcionando."],
              ["Instalación", "Activamos ZoDesk con su equipo y cargamos su inventario."],
              ["En marcha", "Publicamos la web y conectamos el chatbot a su WhatsApp."],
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
              <p className="font-display text-3xl sm:text-4xl">Agendemos una reunión</p>
              <p className="mt-2 text-lg text-black/75">En persona o por videollamada: le mostramos todo en vivo y resolvemos sus dudas.</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-black px-6 py-3.5 text-lg font-bold text-white transition hover:-translate-y-0.5">
                Agendar por WhatsApp
                <PixelArrow className="text-lime-400" />
              </a>
              <p className="mt-4 text-sm text-black/70">+507 6300-6579 · codigofresco.com · hola@codigofresco.com</p>
            </div>
            <div className="mx-auto w-40 rounded-3xl bg-black p-2 md:w-48">
              <Mascot variant="icono" decorative sizes="12rem" className="w-full rounded-2xl" />
            </div>
          </div>
          <p className="mt-6 text-sm text-gray-500">Capturas de las versiones de demostración, con autos, personas y montos ficticios.</p>
        </Lamina>
      </main>
    </div>
  );
}
