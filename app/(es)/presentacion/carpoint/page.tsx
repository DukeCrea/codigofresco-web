import type { Metadata } from "next";

import { DeckCarpoint } from "../../../components/presentacion/deck-carpoint";

const title = "Código Fresco | Presentación para Carpoint";
const description = "Web de catálogo con panel administrativo, ZoDesk para administrar el concesionario y chatbot de WhatsApp: qué incluye cada uno y cuánto cuesta.";

// Presentación preparada para un prospecto: no se indexa ni aparece en el sitemap.
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/presentacion/carpoint" },
  openGraph: { title, description, url: "/presentacion/carpoint", siteName: "Código Fresco", locale: "es_PA", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Código Fresco: ideas frescas que funcionan" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export default function Page() {
  return <DeckCarpoint />;
}
