import { getProductoVenezuela } from "../../../lib/venezuela-productos";
import { ProductoLanding, productoMetadata } from "../producto-landing";

const producto = getProductoVenezuela("chatbot-whatsapp");

export const metadata = productoMetadata(producto);

export default function Page() {
  return <ProductoLanding producto={producto} />;
}
