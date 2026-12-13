import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Dominios de medición autorizados a ejecutar scripts.
 *
 * Sin esta lista la política bloquea el archivo de Google Analytics y el de
 * Clarity, y la web parece no recibir visitas aunque las tenga. Se enumeran uno
 * por uno a propósito: abrir `script-src` a `https:` dejaría entrar cualquier
 * script de terceros, que es justo lo que esta cabecera debe impedir.
 */
const analyticsScriptHosts = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://www.clarity.ms",
  "https://*.clarity.ms",
  "https://va.vercel-scripts.com",
].join(" ");

const contentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' ${analyticsScriptHosts}${isDev ? " 'unsafe-eval'" : ""};
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob: https:;
  font-src 'self';
  connect-src 'self' https:;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  ${isDev ? "" : "upgrade-insecure-requests;"}
`;

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy.replace(/\s{2,}/g, " ").trim(),
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  poweredByHeader: false,
  experimental: {
    // Los estilos llegan con el HTML: evita una ida adicional a la red en la
    // primera visita. Revisar esta opción experimental al actualizar Next.
    inlineCss: true,
  },
  turbopack: {
    resolveAlias: {
      // Next 16 admite Chrome/Edge/Firefox 111 y Safari 16.4: estos navegadores
      // ya incorporan los métodos ES que Next sigue incluyendo como fallback.
      // Conservamos URL.canParse y comprobamos el módulo original en prebuild.
      "../build/polyfills/polyfill-module": "./app/lib/modern-polyfills.js",
    },
  },
  images: {
    // Evita saltar de 384 a 640 px para las mascotas y tarjetas intermedias.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 416, 512],
  },
  /**
   * `www` servía la web con estado 200 igual que el dominio raíz, así que el
   * sitio existía en dos direcciones a la vez. Los canonical apuntan al raíz,
   * pero un 308 evita que los buscadores tengan que deducirlo y que la
   * autoridad se reparta entre los dos hosts.
   */
  async redirects() {
    return [
      {
        source: "/productos/zodesk",
        destination: "/casos/zodesk-ecosistema-full-funnel",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "header", key: "x-forwarded-proto", value: "http" }],
        destination: "https://codigofresco.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.codigofresco.com" }],
        destination: "https://codigofresco.com/:path*",
        permanent: true,
      },
      /**
       * Dominio anterior a la marca CodigoFresco. Se redirige ruta por ruta
       * (`/servicios/x` cae en `/servicios/x`, no en la portada) porque una
       * redirección a la portada le dice a Google que la página vieja
       * desapareció y tira a la basura el posicionamiento que ya tenía.
       * Mantener estas dos reglas mientras dukecrea.com siga apuntando al
       * proyecto: son las que traspasan la autoridad al dominio nuevo.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: "dukecrea.com" }],
        destination: "https://codigofresco.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dukecrea.com" }],
        destination: "https://codigofresco.com/:path*",
        permanent: true,
      },
      /**
       * Casos anteriores al portafolio que ahora tienen una versión ampliada.
       * Se redirige a su equivalente directo (no al índice) para conservar lo
       * que ya hubiera ganado cada URL.
       */
      {
        source: "/casos/champion-motors-automatizacion-concesionario",
        destination: "/casos/zodesk-ecosistema-full-funnel",
        permanent: true,
      },
      {
        source: "/casos/camsmark-ecommerce-multipais",
        destination: "/casos/integracion-erp-saint-ecommerce-venezuela",
        permanent: true,
      },
      {
        source: "/en/cases/car-dealership-automation",
        destination: "/en/cases/zodesk-full-funnel-ecosystem",
        permanent: true,
      },
      {
        source: "/en/cases/multi-country-ecommerce",
        destination: "/en/cases/saint-erp-ecommerce-integration",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/demo/camsmark/propuesta.pdf",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Content-Disposition", value: 'inline; filename="Propuesta-Freedom-Ads-Camsmark-Latam.pdf"' },
        ],
      },
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      ...[
        ["/robots.txt", "text/plain; charset=utf-8"],
        ["/sitemap.xml", "application/xml; charset=utf-8"],
        ["/manifest.webmanifest", "application/manifest+json; charset=utf-8"],
      ].map(([source, value]) => ({ source, headers: [{ key: "Content-Type", value }] })),
    ];
  },
};

export default nextConfig;
