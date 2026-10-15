import type { Metadata } from "next";

import { alternatePaths } from "./i18n/config";
import type { Locale } from "./i18n/config";
import { siteConfig } from "./site";

export const CONTENT_LAST_UPDATED = "2026-08-17";
export const organizationId = `${siteConfig.url}/#organization`;
export const websiteId = `${siteConfig.url}/#website`;

export const defaultSocialImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "CodigoFresco: software, automatización, marketing y datos para empresas",
};

export function buildMetadata({
  title,
  description,
  path,
  locale = "es_PA",
  index = true,
  lang = "es",
  esPath,
}: {
  title: string;
  description: string;
  /** Ruta canónica de ESTA página, en su propio idioma. */
  path: string;
  locale?: "es_PA" | "es_VE" | "en_US";
  index?: boolean;
  lang?: Locale;
  /**
   * Ruta española equivalente. Solo hace falta en las páginas inglesas, que no
   * pueden deducirla de su propia URL. Sin ella no se emite `hreflang` y cada
   * idioma competiría contra el otro en los resultados.
   */
  esPath?: string;
}): Metadata {
  const canonical = path === "/" ? "/" : path;
  const pair = alternatePaths(lang === "en" ? (esPath ?? "/") : canonical);
  const languages: Record<string, string> = { es: pair.es };
  if (pair.en) languages.en = pair.en;
  languages["x-default"] = pair.es;

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : locale,
      url: canonical,
      title,
      description,
      siteName: siteConfig.name,
      images: [defaultSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultSocialImage.url],
    },
    robots: index
      ? undefined
      : {
          index: false,
          follow: true,
        },
  };
}

/**
 * Metaetiquetas de verificación de Google Search Console y Bing Webmaster Tools.
 *
 * Los códigos vienen de variables de entorno para no tener que tocar código
 * cada vez que se da de alta una propiedad. No son secretos (se ven en el HTML
 * de cualquier página), pero así quedan junto al resto de la configuración del
 * despliegue. Se leen al compilar: tras cambiarlas hay que volver a desplegar.
 * Si la propiedad se verifica por DNS, estas variables pueden quedar vacías.
 */
export function siteVerification(): Metadata["verification"] {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return undefined;

  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${siteConfig.url}${items.at(-1)?.path || "/"}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
