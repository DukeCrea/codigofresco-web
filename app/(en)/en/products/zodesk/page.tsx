import type { Metadata } from "next";

import { ProductoPage } from "../../../../producto-page";
import { zodesk } from "../../../../lib/productos";
import { buildMetadata } from "../../../../lib/seo";

const c = zodesk.content.en;

export const metadata: Metadata = buildMetadata({
  title: c.metaTitle,
  description: c.metaDescription,
  path: c.path,
  lang: "en",
  esPath: zodesk.content.es.path,
});

export default function EnglishZoDeskPage() {
  return <ProductoPage producto={zodesk} lang="en" />;
}
