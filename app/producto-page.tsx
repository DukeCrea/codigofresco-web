import Link from "next/link";

import { CheckIcon, WhatsAppIcon } from "./icons";
import { Breadcrumbs, MarketingHeader, SiteFooter, SystemVisual } from "./marketing-layout";
import type { Locale } from "./lib/i18n/config";
import type { Producto } from "./lib/productos";
import { breadcrumbJsonLd, organizationId, serializeJsonLd } from "./lib/seo";
import { getWhatsAppUrl, siteConfig } from "./lib/site";

/**
 * Página de un producto propio, compartida por los dos idiomas.
 *
 * El JSON-LD declara el producto como `SoftwareApplication` con CodigoFresco
 * como autor y los planes como ofertas: es lo que permite a Google y a los
 * asistentes de IA responder "¿quién hace ZoDesk?" y "¿cuánto cuesta?".
 */
export function ProductoPage({ producto, lang }: { producto: Producto; lang: Locale }) {
  const c = producto.content[lang];
  const pageUrl = `${siteConfig.url}${c.path}`;
  const whatsappUrl = getWhatsAppUrl(c.whatsapp);
  const homePath = lang === "en" ? "/en" : "/";
  // En dólares con "$" en los dos idiomas, como en zodesk.lat: con es-PA el
  // formateador escribe "USD 100", que no es como se lee un precio en Panamá.
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software`,
        name: producto.name,
        url: producto.url,
        sameAs: [producto.url],
        mainEntityOfPage: pageUrl,
        description: c.metaDescription,
        applicationCategory: producto.category,
        operatingSystem: "Web",
        inLanguage: "es",
        countriesSupported: producto.countries,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        offers: c.planes.map((plan) => ({
          "@type": "Offer",
          name: `${producto.name} ${plan.name}`,
          price: plan.monthly,
          priceCurrency: "USD",
          url: producto.url,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.monthly,
            priceCurrency: "USD",
            unitCode: "MON",
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: c.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      breadcrumbJsonLd([
        { name: c.breadcrumbs.home, path: homePath },
        { name: c.breadcrumbs.products, path: c.path },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <MarketingHeader whatsappMessage={c.whatsapp} lang={lang} />

      <main>
        <section className="border-b border-gray-900 bg-gray-950 px-6 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <Breadcrumbs
                lang={lang}
                items={[
                  { label: c.breadcrumbs.home, href: homePath },
                  { label: c.breadcrumbs.products, href: c.path },
                ]}
              />
              <div className="mb-5 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-sm font-semibold text-lime-300">
                {c.eyebrow}
              </div>
              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">{c.heroTitle}</h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">{c.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={producto.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-lime-400 px-8 py-3 font-bold text-gray-950 shadow-lg shadow-lime-400/20 transition hover:-translate-y-0.5 hover:bg-lime-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
                >
                  {c.ctaPrimary}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-700 px-8 py-3 font-bold text-white transition hover:border-lime-400 hover:text-lime-400"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {c.ctaSecondary}
                </a>
              </div>
            </div>
            <SystemVisual lang={lang} labels={c.modulos.slice(0, 4).map((item) => item.title)} />
          </div>
        </section>

        <section className="px-6 py-20 md:px-8">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-white">{c.antesDespues.title}</h2>
            <div className="mt-8 overflow-hidden rounded-xl border border-gray-800">
              <div className="hidden grid-cols-2 bg-gray-900 text-sm font-semibold uppercase tracking-[0.14em] md:grid">
                <p className="p-4 text-gray-400">{c.antesDespues.before}</p>
                <p className="p-4 text-lime-300">{c.antesDespues.after}</p>
              </div>
              {c.antesDespues.rows.map(([before, after]) => (
                <div key={before} className="grid border-t border-gray-800 md:grid-cols-2 md:first:border-t-0">
                  <p className="bg-gray-950 p-4 leading-7 text-gray-400">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 md:hidden">{c.antesDespues.before}</span>
                    {before}
                  </p>
                  <p className="flex gap-3 bg-black p-4 leading-7 text-gray-200">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-lime-400" />
                    <span>
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-lime-300 md:hidden">{c.antesDespues.after}</span>
                      {after}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 bg-black px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-white">{c.modulosTitle}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {c.modulos.map((item) => (
                <div key={item.title} className="rounded-xl border border-gray-800 bg-gray-950 p-6">
                  <CheckIcon className="mb-4 h-5 w-5 text-lime-400" />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-white">{c.verticalesTitle}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {c.verticales.map((item) => (
                <div key={item.title} className="flex flex-col rounded-xl border border-gray-800 bg-gray-950 p-7">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-gray-300">{item.desc}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex font-bold text-lime-300 underline underline-offset-4 hover:text-lime-200"
                  >
                    {item.cta}
                  </a>
                </div>
              ))}
            </div>
            <h3 className="mt-14 text-xl font-bold text-white">{c.integracionesTitle}</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {c.integraciones.map((item) => (
                <li key={item} className="rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-gray-900 bg-gray-950 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-white">{c.planesTitle}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-400">{c.planesNote}</p>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {c.planes.map((plan) => (
                <div key={plan.name} className="flex flex-col rounded-xl border border-gray-800 bg-black p-7">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-4">
                    <span className="text-4xl font-bold text-lime-300">{money.format(plan.monthly)}</span>{" "}
                    <span className="text-gray-400">{c.perMonth}</span>
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {money.format(plan.yearly)} {c.perYear}
                  </p>
                  <p className="mt-5 leading-7 text-gray-300">{plan.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-6 text-gray-300">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-lime-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul className="mt-8 space-y-2 text-sm leading-6 text-gray-400">
              {c.extras.map((extra) => (
                <li key={extra}>{extra}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-gray-900 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-4xl rounded-xl border border-gray-800 bg-gray-950 p-8">
            <h2 className="text-3xl font-bold text-white">{c.casoTitle}</h2>
            <p className="mt-4 leading-7 text-gray-300">{c.caso}</p>
            {c.casoLink ? (
              <Link href={c.casoLink.href} className="mt-7 inline-flex font-bold text-lime-300 underline underline-offset-4 hover:text-lime-200">
                {c.casoLink.label}
              </Link>
            ) : null}
          </div>
        </section>

        <section className="border-t border-gray-900 bg-black px-6 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <h2 className="text-3xl font-bold text-white">{c.faqTitle}</h2>
            <div className="space-y-4">
              {c.faq.map((item) => (
                <details key={item.q} className="rounded-lg border border-gray-800 bg-gray-950 p-6">
                  <summary className="cursor-pointer font-bold text-white hover:text-lime-400">{item.q}</summary>
                  <p className="mt-4 leading-7 text-gray-400">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-lime-400 to-lime-500 px-6 py-20 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-gray-950">{c.closingTitle}</h2>
            <p className="mt-5 text-xl leading-8 text-gray-900">{c.closingBody}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-950 px-8 py-3 font-bold text-white transition hover:bg-gray-800"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {c.closingCta}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
