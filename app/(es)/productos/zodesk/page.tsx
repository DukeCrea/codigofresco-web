import type { Metadata } from "next";

import { ProductoPage } from "../../../producto-page";
import { zodesk } from "../../../lib/productos";
import { buildMetadata } from "../../../lib/seo";

const c = zodesk.content.es;

export const metadata: Metadata = buildMetadata({
  title: c.metaTitle,
  description: c.metaDescription,
  path: c.path,
});

export default function ZoDeskPage() {
  return <ProductoPage producto={zodesk} lang="es" />;
}
