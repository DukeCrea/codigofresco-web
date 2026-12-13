import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon, WhatsAppIcon } from "../../icons";
import { Breadcrumbs, MarketingHeader, SiteFooter } from "../../marketing-layout";
import { breadcrumbJsonLd, buildMetadata, organizationId, serializeJsonLd } from "../../lib/seo";
import { siteConfig } from "../../lib/site";
import { getVenezuelaWhatsAppUrl, type ProductoVenezuela } from "../../lib/venezuela-productos";

export function productoMetadata(producto: ProductoVenezuela): Metadata {
  return {
    ...buildMetadata({
      title: producto.metaTitle,
      description: producto.metaDescription,
      path: producto.path,
      locale: "es_VE",
    }),
    // Página propia de Venezuela, sin equivalente en otro idioma.
    alternates: { canonical: producto.path },
  };
}

function precioTexto(producto: ProductoVenezuela) {
  return `Desde ${producto.precio}${producto.precioUnidad ? ` ${producto.precioUnidad}` : ""}`;
}

function BotonWhatsApp({ href, children, oscuro = false }: { href: string; children: React.ReactNode; oscuro?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        oscuro
          ? "inline-flex items-center justify-center gap-2 rounded-lg bg-gray-950 px-8 py-3 font-bold text-white transition hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950"
          : "inline-flex items-center justify-center gap-2 rounded-lg bg-lime-400 px-8 py-3 font-bold text-gray-950 shadow-lg shadow-lime-400/20 transition hover:bg-lime-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 motion-safe:hover:-translate-y-0.5"
      }
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
    </a>
  );
}

export function ProductoLanding({ producto }: { producto: ProductoVenezuela }) {
  const whatsappUrl = getVenezuelaWhatsAppUrl(producto.whatsappMensaje);
  const url = `${siteConfig.url}${producto.path}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: producto.metaTitle,
      url,
      description: producto.metaDescription,
      provider: { "@id": organizationId },
      areaServed: { "@type": "Country", name: "Venezuela" },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        price: producto.precio.replace("$", ""),
        url,
        description: `${precioTexto(producto)}. ${producto.precioNota}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: producto.faq.map((item) => ({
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
        { name: producto.breadcrumb, path: producto.path },
      ]),
    },
  ];

  return (
    <div className="min-h-screen bg-black pb-24 text-white md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <MarketingHeader />

      <main id="contenido">
        <section data-track-section={`ve-${producto.slug}-hero`} className="border-b border-gray-900 bg-gray-950 px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <Breadcrumbs
                items={[
                  { label: "Inicio", href: "/" },
                  { label: "Empresas en Venezuela", href: "/venezuela" },
                  { label: producto.breadcrumb, href: producto.path },
                ]}
              />
              <p className="mb-5 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-sm font-semibold text-lime-400">
                {producto.etiqueta}
              </p>
              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                {producto.titulo} <span className="text-lime-400">{producto.tituloResaltado}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">{producto.bajada}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <BotonWhatsApp href={whatsappUrl}>{producto.ctaPrincipal}</BotonWhatsApp>
                <a href="#que-incluye" className="rounded-lg border-2 border-gray-700 px-8 py-3 font-bold text-white transition hover:border-lime-400 hover:text-lime-400">
                  Conocer la propuesta
                </a>
              </div>
              <Link href={producto.otroProducto.path} className="mt-6 inline-block font-semibold text-lime-400 underline-offset-4 hover:underline">
                {producto.otroProducto.enlaceCorto}
              </Link>
            </div>

            <div className="rounded-2xl border border-lime-400/40 bg-black p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-400">Desde</p>
              <p className="mt-2 text-6xl font-bold tracking-tight text-lime-400 md:text-7xl">
                {producto.precio}
                {producto.precioUnidad ? <span className="ml-3 text-2xl font-semibold tracking-normal text-gray-200">{producto.precioUnidad}</span> : null}
              </p>
              <p className="mt-4 text-sm leading-6 text-gray-400">{producto.precioNota}</p>
              <p className="mt-4 text-sm text-gray-300">Atención para Venezuela: +58 412 293 9184.</p>
              <ul className="mt-6 space-y-3">
                {/* Con escalera, el precio «desde» cubre solo el primer escalón: listar lo que incluye ese, no todo el catálogo. */}
                {(producto.escalera?.escalones[0].puntos ?? producto.incluye.slice(0, 4).map((item) => item.titulo)).map((punto) => (
                  <li key={punto} className="flex items-start gap-3 text-gray-200">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-lime-400" />
                    {punto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">{producto.dolor.eyebrow ?? "El problema"}</p>
            <h2 className="text-3xl font-bold text-white">{producto.dolor.titulo}</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {producto.dolor.puntos.map((punto) => (
                <li key={punto} className="rounded-xl border border-gray-800 bg-gray-950 p-5 leading-7 text-gray-300">
                  {punto}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {producto.escalera ? (
          <section className="border-t border-gray-900 bg-gray-950 px-6 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-7xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">Presencia · Reconocimiento · Ventas</p>
              <h2 className="text-3xl font-bold text-white">{producto.escalera.titulo}</h2>
              <p className="mt-4 max-w-3xl leading-7 text-gray-400">{producto.escalera.bajada}</p>
              <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {producto.escalera.escalones.map((escalon, index) => (
                  <li
                    key={escalon.etapa}
                    className={`flex flex-col rounded-xl border bg-black p-6 ${index === 0 ? "border-lime-400" : "border-gray-800"}`}
                  >
                    <span className="text-sm font-bold text-lime-400">{escalon.etapa}</span>
                    <h3 className="mt-2 text-xl font-bold text-white">{escalon.titulo}</h3>
                    <ul className="mt-4 flex-1 space-y-2">
                      {escalon.puntos.map((punto) => (
                        <li key={punto} className="flex items-start gap-2 text-sm leading-6 text-gray-300">
                          <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-lime-400" />
                          {punto}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-gray-800 pt-4 text-lg font-bold text-white">{escalon.precio}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        <section id="que-incluye" className="scroll-mt-24 border-t border-gray-900 bg-black px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">{producto.incluyeEyebrow ?? "Qué incluye"}</p>
            <h2 className="text-3xl font-bold text-white">{producto.incluyeTitulo ?? "Todo lo necesario para empezar a vender"}</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {producto.incluye.map((item) => (
                <div key={item.titulo} className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                  <CheckIcon className="mb-4 h-5 w-5 text-lime-400" />
                  <h3 className="text-lg font-bold text-white">{item.titulo}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">{item.detalle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {producto.ejemplo ? (
          <section className="border-t border-gray-900 px-6 py-16 md:px-8 md:py-20">
            <div className="mx-auto max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">Ejemplo</p>
              <h2 className="text-3xl font-bold text-white">{producto.ejemplo.titulo}</h2>
              <ol className="mt-8 space-y-3 rounded-2xl border border-gray-800 bg-gray-950 p-5" aria-label="Conversación de ejemplo">
                {producto.ejemplo.mensajes.map((mensaje, index) => (
                  <li key={index} className={mensaje.de === "cliente" ? "flex justify-end" : "flex justify-start"}>
                    <p
                      className={
                        mensaje.de === "cliente"
                          ? "max-w-[85%] rounded-2xl rounded-br-sm bg-lime-400 px-4 py-2 text-gray-950"
                          : "max-w-[85%] rounded-2xl rounded-bl-sm bg-gray-800 px-4 py-2 text-gray-100"
                      }
                    >
                      <span className="sr-only">{mensaje.de === "cliente" ? "Cliente: " : "Chatbot: "}</span>
                      {mensaje.texto}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        <section className="border-t border-gray-900 bg-black px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">Cómo trabajamos</p>
            <h2 className="text-3xl font-bold text-white">Del primer contacto a la puesta en marcha</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-4">
              {producto.pasos.map((paso, index) => (
                <li key={paso.titulo} className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                  <span className="text-sm font-bold text-lime-400">Paso {index + 1}</span>
                  <h3 className="mt-2 text-lg font-bold text-white">{paso.titulo}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">{paso.detalle}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-16 md:px-8 md:py-20">
          <div className={`mx-auto grid max-w-7xl gap-10 ${producto.prueba ? "lg:grid-cols-2" : ""}`}>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">Para quién es</p>
              <h2 className="text-3xl font-bold text-white">
                {producto.porNegocio ? "Una solución para cada tipo de negocio" : "Negocios que ya venden y quieren vender mejor"}
              </h2>
              {producto.porNegocio ? (
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {producto.porNegocio.map((item) => (
                    <li key={item.negocio} className="rounded-xl border border-gray-800 bg-gray-950 p-5">
                      <h3 className="font-bold text-white">{item.negocio}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{item.solucion}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {producto.paraQuien.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                      <CheckIcon className="h-5 w-5 shrink-0 text-lime-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {producto.prueba ? (
              <div className="self-start rounded-2xl border border-gray-800 bg-gray-950 p-8">
                <p className="text-sm font-semibold text-lime-400">Experiencia comprobable</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{producto.prueba.titulo}</h3>
                <p className="mt-4 leading-7 text-gray-400">{producto.prueba.texto}</p>
                <Link href={producto.prueba.href} className="mt-5 inline-block font-semibold text-lime-400 underline underline-offset-4 hover:text-lime-300">
                  {producto.prueba.enlace}
                </Link>
              </div>
            ) : null}
          </div>
        </section>

        <section className="border-t border-gray-900 bg-black px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">Preguntas</p>
              <h2 className="text-3xl font-bold text-white">Dudas frecuentes</h2>
              <p className="mt-4 leading-7 text-gray-400">
                ¿Tienes otra pregunta? Escríbenos por WhatsApp y revisamos lo que necesitas.
              </p>
              <p className="mt-4 leading-7 text-gray-400">
                Más detalles técnicos en{" "}
                <Link href={`/servicios/${producto.servicioRelacionado.slug}`} className="font-semibold text-lime-400 underline underline-offset-4 hover:text-lime-300">
                  {producto.servicioRelacionado.titulo}
                </Link>
                .
              </p>
            </div>
            <div className="space-y-4">
              {producto.faq.map((item) => (
                <details key={item.q} className="rounded-lg border border-gray-800 bg-gray-950 p-6">
                  <summary className="cursor-pointer font-bold text-white hover:text-lime-400">{item.q}</summary>
                  <p className="mt-4 leading-7 text-gray-400">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-16 md:px-8" aria-labelledby="todo-se-conecta">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">Todo se conecta</p>
            <h2 id="todo-se-conecta" className="text-3xl font-bold text-white">Lo que puedes sumar después</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {producto.conexiones.map((conexion) => (
                <Link key={conexion.href} href={conexion.href} className="rounded-xl border border-gray-800 bg-gray-950 p-6 transition hover:border-lime-400/70">
                  <p className="text-sm font-semibold text-lime-400">{conexion.etiqueta}</p>
                  <h3 className="mt-2 text-lg font-bold text-white">{conexion.titulo}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">{conexion.texto}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-12 md:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-2xl border border-lime-400/40 bg-gray-950 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">{producto.otroProducto.titulo}</h2>
              <p className="mt-2 text-gray-400">{producto.otroProducto.texto}</p>
            </div>
            <Link href={producto.otroProducto.path} className="shrink-0 rounded-lg bg-lime-400 px-6 py-3 text-center font-bold text-gray-950 transition hover:bg-lime-300">
              {producto.otroProducto.boton}
            </Link>
          </div>
        </section>

        <section data-track-section={`ve-${producto.slug}-cierre`} className="bg-lime-400 px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-gray-950">{precioTexto(producto)}. ¿Empezamos?</h2>
            <p className="mt-4 leading-7 text-gray-900">{producto.precioNota}</p>
            <p className="mt-5 text-xl leading-8 text-gray-900">
              Escríbenos por WhatsApp, cuéntanos de tu negocio y recibe una cotización con el alcance y los costos.
            </p>
            <div className="mt-8">
              <BotonWhatsApp href={whatsappUrl} oscuro>
                {producto.ctaPrincipal}
              </BotonWhatsApp>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* El clic indica intención de contacto; no demuestra una conversación ni una venta. */}
      <div data-track-section={`ve-${producto.slug}-fijo`} className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-800 bg-black/95 p-3 md:hidden">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg bg-lime-400 px-3 py-3 text-sm font-bold text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>
            <span className="block">Escribir por WhatsApp</span>
            <span className="block text-xs font-medium">
              {precioTexto(producto)}{producto.precioUnidad ? " + mensajes a costo variable" : ""}
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
