import Link from "next/link";
import { productosVenezuela } from "../lib/venezuela-productos";

export function VenezuelaOffers({ serviceSlugs }: { serviceSlugs?: string[] }) {
  const products = productosVenezuela.filter((product) => !serviceSlugs || serviceSlugs.includes(product.servicioRelacionado.slug));
  if (!products.length) return null;

  return (
    <section className="border-t border-white/10 bg-[#0a0b09] px-6 py-14 md:px-8" aria-labelledby="ofertas-venezuela">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold text-lime-400">Para negocios en Venezuela</p>
        <h2 id="ofertas-venezuela" className="font-display mt-3 text-3xl text-white">Empieza con una propuesta concreta</h2>
        <div className={products.length > 1 ? "mt-7 grid gap-5 md:grid-cols-2" : "mt-7 max-w-3xl"}>
          {products.map((product) => (
            <Link key={product.path} href={product.path} className="block rounded-2xl border border-white/15 bg-black p-6 transition hover:border-lime-400">
              <h3 className="text-xl font-bold text-white">{product.breadcrumb}</h3>
              <p className="mt-3 text-2xl font-bold text-lime-400">Desde {product.precio} {product.precioUnidad}</p>
              <p className="mt-3 leading-7 text-gray-300">{product.precioNota}</p>
              <span className="mt-5 inline-block font-semibold text-lime-400">Ver alcance y consultar →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
