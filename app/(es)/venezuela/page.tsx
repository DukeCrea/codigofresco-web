import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon, WhatsAppIcon } from "../../icons";
import { Breadcrumbs, MarketingHeader, SiteFooter, SystemVisual } from "../../marketing-layout";
import { breadcrumbJsonLd, buildMetadata, organizationId, serializeJsonLd } from "../../lib/seo";
import { services, siteConfig } from "../../lib/site";
import { getVenezuelaWhatsAppUrl as getWhatsAppUrl, productosVenezuela } from "../../lib/venezuela-productos";

const metaTitle = "Software e IA para empresas en Venezuela";
const metaDescription =
  "Desarrollo de software, e-commerce, automatización con IA y Ads para empresas en Venezuela. Trabajo en remoto y con operación multi-país Panamá-Venezuela.";

const baseMetadata = buildMetadata({
  title: metaTitle,
  description: metaDescription,
  path: "/venezuela",
  locale: "es_VE",
});

export const metadata: Metadata = {
  ...baseMetadata,
  // Página propia para Venezuela, no una traducción de la portada: lleva su
  // canonical y ningún hreflang (no tiene equivalente en otro idioma).
  alternates: {
    canonical: "/venezuela",
  },
};

const whatsappUrl = getWhatsAppUrl(
  "Hola CodigoFresco, tengo una empresa en Venezuela y quiero digitalizarla. ¿Podemos hablar?",
);

const casos = [
  {
    client: "Camsmark",
    sector: "E-commerce multi-país",
    desc: "Tienda online con mercados en Panamá y Venezuela: precio, moneda y stock separados por tienda, con un catálogo único.",
    href: null,
  },
  {
    client: "Agentes de integración con SAINT",
    sector: "ERP local conectado con la web",
    desc: "Un agente en Go lee SAINT en el equipo de cada sede y publica precio y stock en la tienda por conexión saliente, sin abrir puertos. Funciona también sobre enlace satelital.",
    href: "/casos/integracion-erp-saint-ecommerce-venezuela",
  },
];

const comoTrabajamos = [
  {
    title: "Todo el proceso es remoto",
    desc: "Levantamiento, avances y entregas por WhatsApp y videollamada. No hace falta que estés en Panamá ni que yo viaje a Venezuela.",
  },
  {
    title: "Entrego en la nube",
    desc: "Tu web, tienda o sistema queda desplegado en infraestructura internacional, accesible desde cualquier país y sin depender de un servidor local.",
  },
  {
    title: "Pensado para operar en dos países",
    desc: "Si vendes o facturas en Venezuela y en Panamá, construyo el sistema para manejar precios, monedas, inventario y reportes separados desde una sola administración.",
  },
];

const faq = [
  {
    q: "¿Trabajas con empresas que están en Venezuela?",
    a: "Sí. El trabajo es remoto de principio a fin: reuniones por videollamada, seguimiento por WhatsApp y entrega en la nube. Ya tengo sistemas en producción que operan con Venezuela y Panamá al mismo tiempo.",
  },
  {
    q: "¿Puedes manejar una operación en dos países a la vez?",
    a: "Sí. En Camsmark cada país tiene su tienda con precio, moneda y stock propios, alimentados desde el ERP SAINT de cada sede, y se administran desde un solo panel. El cobro en línea y la escritura de pedidos en el ERP siguen pendientes de activación.",
  },
  {
    q: "¿Qué servicios aplican para una empresa venezolana?",
    a: "Los mismos que ofrezco en Panamá: páginas web, tiendas online, software a medida, chatbots de WhatsApp con IA, automatizaciones, paneles administrativos, gestión de Ads y auditorías de contenido y redes.",
  },
  {
    q: "¿Cómo empiezo?",
    a: "Escríbeme por WhatsApp y revisamos juntos el punto de partida. Analizo tu operación actual y propongo una ruta concreta, con alcance y orden de prioridades.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Desarrollo de software, automatización e IA para empresas en Venezuela",
    url: `${siteConfig.url}/venezuela`,
    description: metaDescription,
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "Venezuela" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
  {
    "@context": "https://schema.org",
    ...breadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Empresas en Venezuela", path: "/venezuela" },
    ]),
  },
];

export default function VenezuelaPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <MarketingHeader whatsappMessage="Hola CodigoFresco, tengo una empresa en Venezuela y quiero digitalizarla. ¿Podemos hablar?" />

      <main id="contenido">
        <section className="border-b border-gray-900 bg-gray-950 px-6 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Empresas en Venezuela", href: "/venezuela" }]} />
              <div className="mb-5 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-sm font-semibold text-lime-400">Venezuela · Trabajo 100% remoto</div>
              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">Software, automatización e IA para empresas en <span className="text-lime-400">Venezuela</span></h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">Desarrollo webs, tiendas online, software a medida y automatizaciones con inteligencia artificial para empresas venezolanas. Tengo sistemas en producción que operan con Venezuela y Panamá al mismo tiempo.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-lime-400 px-8 py-3 font-bold text-gray-950 shadow-lg shadow-lime-400/20 transition hover:-translate-y-0.5 hover:bg-lime-400/85"><WhatsAppIcon className="h-5 w-5" />Conversemos por WhatsApp</a>
                <Link href="/servicios" className="rounded-lg border-2 border-gray-700 px-8 py-3 font-bold text-white transition hover:border-lime-400 hover:text-lime-400">Ver todas las soluciones</Link>
              </div>
            </div>
            <SystemVisual labels={["Operación remota", "Multi-país", "Automatización", "Soporte"]} />
          </div>
        </section>

        <section className="px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
              Para empezar ya
            </p>
            <h2 className="text-3xl font-bold text-white">Dos soluciones con precio claro en dólares</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {productosVenezuela.map((producto) => (
                <Link
                  key={producto.slug}
                  href={producto.path}
                  className="rounded-xl border border-lime-400/40 bg-gray-950 p-6 transition hover:border-lime-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-400 motion-safe:hover:-translate-y-1"
                >
                  <p className="text-sm font-semibold text-lime-400">{producto.etiqueta.replace("Venezuela · ", "")}</p>
                  <p className="mt-2 text-3xl font-bold text-white">
                    Desde {producto.precio}
                    {producto.precioUnidad ? <span className="ml-2 text-lg font-semibold text-gray-300">{producto.precioUnidad}</span> : null}
                  </p>
                  <p className="mt-3 leading-7 text-gray-400">{producto.metaDescription}</p>
                  <p className="mt-3 text-sm leading-6 text-gray-400">{producto.precioNota}</p>
                  <span className="mt-4 inline-block font-semibold text-lime-400 underline underline-offset-4">Ver detalles</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
              Cómo trabajo
            </p>
            <h2 className="text-3xl font-bold text-white">
              La distancia no es el problema, la operación sí
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {comoTrabajamos.map((item) => (
                <div key={item.title} className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                  <CheckIcon className="mb-4 h-5 w-5 text-lime-400" />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 bg-black px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
              Casos multi-país
            </p>
            <h2 className="text-3xl font-bold text-white">
              Sistemas que ya operan con Venezuela
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {casos.map((caso) => (
                <div key={caso.client} className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                  <p className="text-sm font-semibold text-lime-400">{caso.sector}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{caso.client}</h3>
                  <p className="mt-3 leading-7 text-gray-400">{caso.desc}</p>
                  {caso.href ? (
                    <Link href={caso.href} className="mt-4 inline-block font-semibold text-lime-400 underline underline-offset-4 hover:text-lime-400">
                      Leer el caso completo
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
              Soluciones
            </p>
            <h2 className="text-3xl font-bold text-white">Qué puedo construir para tu empresa</h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-400">
              Todo mi catálogo aplica igual para una empresa venezolana. Estas son las
              soluciones disponibles.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/servicios/${service.slug}`}
                  className="rounded-xl border border-gray-800 bg-gray-950 p-5 transition hover:-translate-y-1 hover:border-lime-400/70"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-lime-400">
                    {service.categoryLabel}
                  </p>
                  <h3 className="mt-2 font-bold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">{service.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 bg-black px-6 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
                Preguntas
              </p>
              <h2 className="text-3xl font-bold text-white">Dudas frecuentes</h2>
              <p className="mt-4 leading-7 text-gray-400">
                Lo que suelen preguntarnos las empresas venezolanas antes de empezar.
              </p>
            </div>
            <div className="space-y-4">
              {faq.map((item) => (
                <details key={item.q} className="rounded-lg border border-gray-800 bg-gray-950 p-6">
                  <summary className="cursor-pointer font-bold text-white hover:text-lime-400">
                    {item.q}
                  </summary>
                  <p className="mt-4 leading-7 text-gray-400">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-lime-400 to-lime-400 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-gray-950">¿Revisamos el proceso de tu empresa?</h2>
            <p className="mt-5 text-xl leading-8 text-gray-900">
              Cuéntame cómo operas hoy y te propongo una ruta concreta. El diagnóstico inicial no
              tiene costo.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-950 px-8 py-3 font-bold text-white transition hover:bg-gray-800"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Hablar con CodigoFresco
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
