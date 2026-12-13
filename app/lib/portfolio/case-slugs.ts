import type { CaseId } from "./types";

/** Rutas compartidas por los casos y el selector, sin descargar el contenido editorial. */
export const portfolioCaseSlugs: Record<CaseId, { es: string; en: string }> = {
  "marketing-dinamico": { es: "marketing-dinamico-inventario-remarketing", en: "dynamic-inventory-marketing-remarketing" },
  chatform: { es: "chatform-financiamiento-vehiculos", en: "vehicle-financing-chatform" },
  correo: { es: "email-marketing-envios-segmentados", en: "segmented-email-marketing" },
  contenido: { es: "guiones-contenido-basado-en-metricas", en: "data-driven-content-scripts" },
  paneles: { es: "paneles-monitoreo-leads-ventas", en: "lead-sales-monitoring-dashboards" },
  reportes: { es: "reportes-automatizados-por-correo", en: "automated-email-reporting" },
  saint: { es: "integracion-erp-saint-ecommerce-venezuela", en: "saint-erp-ecommerce-integration" },
  zodesk: { es: "zodesk-ecosistema-full-funnel", en: "zodesk-full-funnel-ecosystem" },
};

export const portfolioCaseSlugPairs: Record<string, string> = Object.fromEntries(
  Object.values(portfolioCaseSlugs).map(({ es, en }) => [es, en]),
);
