export const siteConfig = {
  name: "Código Fresco",
  url: "https://codigofresco.com",
  email: "hola@codigofresco.com",
  instagram: "https://www.instagram.com/codigofresco",
  whatsappNumber: "50763006579",
  defaultWhatsAppMessage:
    "Hola CodigoFresco, quiero digitalizar mi negocio. ¿Podemos hablar?",
};

export function getWhatsAppUrl(message = siteConfig.defaultWhatsAppMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

