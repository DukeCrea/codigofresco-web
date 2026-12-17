# Google Analytics de Código Fresco

Verificación: 13 de diciembre de 2026.

## Configuración guardada

- Propiedad existente conservada: `547950955`, renombrada de DukeCrea a Código Fresco. Moneda USD y zona histórica America/Panama conservadas; no son el país fiscal ni la segmentación de Ads.
- Flujo web `15358620223`: Código Fresco | Web, URL https://codigofresco.com.
- ID de medición: `G-LLNL42W0YK`, ya presente en la variable pública de Vercel.
- Corrección de marca adicional: la cuenta de Tag Manager `6369051027` y el contenedor de la etiqueta todavía mostraban `dukecrea.com`. Ambos se renombraron a Código Fresco y se verificó el guardado. Se conservaron los identificadores `G-LLNL42W0YK` y `GT-5R4Z5F2W`.
- Vinculación confirmada con Google Ads `592-935-1494`, identificador de vínculo `16542442302`. Publicidad personalizada desactivada, confirmado mediante API después de guardar.
- `generate_lead` y `whatsapp_click` aparecen en Eventos clave, ambos con recuento una vez por sesión. El formulario emite `generate_lead` después de que `/api/leads` responde correctamente. WhatsApp representa un clic, no una conversación, contacto calificado ni venta.
- No se activó ninguna campaña ni se alteró el presupuesto publicitario. Sigue vigente el borrador de US$30 totales hasta el 13/01/2027.

## Corrección publicada

La implementación anterior cargaba gtag.js pero introducía arrays en dataLayer. Google no procesaba esos comandos. Se cambió al formato Arguments documentado por Google y se comprobó la recepción real.

Se mantiene el registro manual de una visita por navegación, con `send_page_view: false` y medición mejorada desactivada. La inicialización queda protegida contra repeticiones. La biblioteca de eventos verifica consentimiento antes de enviar a Analytics, Clarity o Vercel.

El banner autoriza analítica opcional: solo se concede analytics_storage; ad_storage, ad_user_data y ad_personalization permanecen denegados. No se cargan etiquetas de Google sin aceptación. Google Signals y la personalización publicitaria también quedan desactivados en la configuración del sitio.

Commit: `2eb3353a2e4e57dcd605525feda7eb9638d0f769`, flujo `noe` → `principal` → `main`. Despliegue de producción Vercel `dpl_GFsgNTe8ZmweowNdsJrYXagGZitX`, READY, https://codigofresco.com.

## Verificaciones realizadas

- `npm ci`, `npm run lint`, `npm run build`: aprobados; build incluye TypeScript.
- `npm audit --audit-level=high`: cero vulnerabilidades.
- Local: rechazo sin gtag ni peticiones de Google; aceptación con una visita; navegación entre cookies, Venezuela y chatbot con una visita por ruta; un clic a WhatsApp genera un único evento.
- Producción: `page_view` y `whatsapp_click` enviados al ID correcto, respuestas HTTP 204 de Google Analytics. Informe de tiempo real confirmó ambos eventos; las visitas de prueba forman parte de los primeros datos.
- Revocación desde Cookies y rechazo en producción: gtag ausente y cero peticiones de Google en la carga nueva.
- Revisión visual en escritorio y móvil; banner legible con aceptar/rechazar accesibles, CTA del chatbot operativo; charset UTF-8 y canonical correctos.
- Sin errores de runtime registrados en Vercel durante la ventana consultada de una hora para Home, Venezuela, ambas páginas de producto y Cookies.
- En local, Vercel Analytics y Speed Insights muestran errores de MIME porque sus endpoints son de la plataforma Vercel; no impidieron probar GA4. Verificación pública de GA4 completada.

## Límites y siguiente paso de Ads

No se enviaron formularios ficticios al correo real ni mensajes por WhatsApp. La recepción de un lead real y la posterior calificación/venta no se probaron. El indicador general del flujo todavía mostraba «sin datos durante 48 horas», aunque la API de tiempo real y las respuestas de red ya confirmaban recepción.

Antes de lanzar anuncios: revisar/importar las conversiones de Analytics en Ads, distinguir intención de WhatsApp de lead recibido, verificar etiquetado automático y resolver las discrepancias del resumen del borrador publicitario registradas en `SEO-GEO-ADS-VENEZUELA.md`. Vincular Analytics no activa campañas ni configura por sí solo sus objetivos de puja.

Referencias técnicas: https://developers.google.com/tag-platform/gtagjs/configure y https://developers.google.com/tag-platform/security/guides/consent.
