# Demo Freedom + Ads — Camsmark Latam

Ruta: `/demo/camsmark`. URL prevista: `https://codigofresco.com/demo/camsmark`.
No desplegada. Requiere aprobación del propietario antes de publicar en producción.

## Alcance

- Demo para Ricardo / CAMSCOL SAS, con identidad de Código Fresco en el marco y Camsmark en las piezas.
- Seis publicaciones seleccionables en un teléfono, cuadrícula de perfil, Facebook, historia etiquetada, carrusel de seis láminas, Meta Ads, Google Ads, reporte ilustrativo.
- Explica descubrimiento en redes, exposición pagada en Meta e intención de búsqueda en Google. Distingue anuncios y SEO, sin promesas de resultados.
- Ajuste posterior solicitado por el propietario: la página se centra en mostrar qué hará el servicio. Se retiraron el precio mensual, el bloque comercial, el enlace de Stripe y el precio en la vista previa de WhatsApp. Se conservan los precios de los productos dentro de los ejemplos.
- Sin publicación, autenticación social, APIs publicitarias ni envío de mensajes. La ruta queda excluida de los componentes de medición.
- `noindex, nofollow`, canonical propio y vista previa de WhatsApp. No añadida al menú ni al sitemap.
- Enlace no listado: **no es una página protegida por contraseña**.

## Investigación pública (20 de noviembre de 2026)

Se consultó el [sitio de Champion Motors](https://championmotors.com.pa/) como referencia de presentación del inventario. La consulta inicial del buscador no permitía leer Instagram; después se pudo abrir el perfil y publicaciones individuales con navegador anónimo, sin iniciar sesión.

1. [Toyota Hilux 2016, publicación del 20 de noviembre](https://www.instagram.com/championmotorspanama/p/Df-Kr5Uo36O/): fotografía del vehículo, nombre/año, precio USD 25.599, datos técnicos, CTA a WhatsApp y hashtags de marca, categoría y país. No se tomaron esos datos técnicos como verificados: la publicación muestra un kilometraje que no se validó.
2. [Carrusel del 19 de noviembre](https://www.instagram.com/championmotorspanama/p/Df8G4qnI8bv/): selección de ocho autos con modelos, precios y CTA de consulta. El perfil identifica la publicación como carrusel; la vista pública permitió leer el copy y ver una imagen, no recorrer todas las láminas. Incluye Kia Rio, Toyota Corolla Cross, Suzuki S-Cross, Kia Picanto, Hyundai Accent, Toyota Hilux, Hyundai Creta y Mercedes Benz GLB200.
3. La historia activa del perfil pidió registro o inicio de sesión: no se inspeccionó su contenido. No se fabricaron capturas ni se afirmó haberla visto.
4. [Facebook público](https://www.facebook.com/championmotorspanama/) devolvió `You're Temporarily Blocked` en la lectura web. No se inició sesión ni se insistió mediante APIs.

La página entregada **no contiene el nombre, enlaces, logo ni fotografías de Champion Motors**. La comparación con vehículos es genérica. La referencia documenta el formato; el copy de Camsmark fue redactado específicamente para la demo, no copiado.

Para la explicación de búsqueda se consultó [Google Ads: anuncios y resultados de búsqueda](https://support.google.com/google-ads/answer/1722020?hl=es). Los anuncios pueden aparecer según la búsqueda, segmentación, pujas y otros factores; no equivalen al posicionamiento orgánico.

## Productos

Fuente: fichas públicas y JSON-LD de [Camsmark Panamá](https://camsmark.com/pa). Nombres originales, precios, enlaces y URL originales de imagen están en `app/demo/camsmark/products.ts`. Se usan datos estáticos, sin conectar inventario en tiempo de ejecución.

| Producto | Precio USD |
| --- | ---: |
| Sirena electrónica TCZ-220, 110 V | 53.76 |
| Aislador EL-24, 24 kV | 35.80 |
| Aislador EL-15, 15 kV | 28.90 |
| Aislador EL-6M, 6 kV | 18.35 |
| Aislador SM-76, 600 V | 6.23 |
| Aislador SM-35, 600 V | 2.11 |

Se verificaron ocho fichas; se excluyó la caja TJ-AG-1212X10 por figurar sin existencias. Las seis seleccionadas tenían disponibilidad y foto al consultarlas. Si una imagen falla, se muestra un marcador con el modelo. Los precios corresponden a Panamá, no se extrapolan a Venezuela.

## Dependencias y contexto del repositorio

La auditoría inicial devolvió `17 vulnerabilities (8 moderate, 8 high, 1 critical)`. Se actualizaron Next.js y eslint-config-next de 16.2.9 a 16.4.6 y las dependencias transitivas mediante `npm audit fix`, sin `--force`. La instalación reproducible posterior y la auditoría quedaron con cero vulnerabilidades. Se conservó el script `social` y los demás cambios que ya existían en el directorio.

El repositorio mantiene configuración global de DukeCrea y `dukecrea.com`; esta demo define su propia identidad y metadatos de Código Fresco. Antes de desplegar, comprobar que el proyecto de destino esté vinculado a `codigofresco.com`. No se alteró la configuración del dominio ni se realizó despliegue.

## Verificación

Los logs y capturas se guardan en `output/camsmark-demo/` (directorio ignorado por Git). Resultado final: `npm ci`, lint y build con TypeScript aprobados; `npm audit --audit-level=high`: 0 vulnerabilidades.

70 comprobaciones automáticas aprobadas: seis publicaciones, seis láminas de carrusel, navegación circular, marcador de imagen y recuperación, responsive a 320/390/768/1440 px, metadatos, charset, ausencia de enlaces de pago, enlaces externos, ausencia de medición, sitemap y smoke HTTP 200 de Home y las 16 páginas de servicio. Sin errores de consola en la demo.

También se verificó la operación del carrusel por teclado y eventos táctiles, y se revisaron visualmente Home y el servicio de e-commerce en escritorio y móvil. Evidencias en `verification.json`, `browser-checks.log`, `layout-checks.json`, `layout-checks.log`, `lint.log`, `build.log` y `audit.log`.

Capturas de entrega: `movil.png`, `escritorio.png`, `escritorio-portada.png`, `movil-instagram.png`, `movil-carrusel.png` y `whatsapp-preview.png`.

Aviso de compilación no bloqueante: Next.js ignora un `package-lock.json` ubicado en `/Users/dukecrea`, fuera del repositorio. El build utiliza el proyecto actual y termina correctamente.
