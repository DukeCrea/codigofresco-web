# Código Fresco: SEO, GEO y Google Ads para Venezuela

> Restricción vigente del propietario: máximo US$30 en total para esta primera inversión, con finalización el 13 de enero de 2027, no un presupuesto mensual renovable. El borrador anterior de USD1/día no garantiza ese límite y no debe activarse así. Revisar presupuesto total de campaña con fecha de finalización y cargos aplicables antes del lanzamiento. No activar webs con gasto adicional. Tarjeta guardada por el propietario; se eligió Omitir → Salir de la creación de la campaña para completar el alta sin publicar el borrador diario. El asistente inicial no ofrece presupuesto total ni fecha de cierre. Tope configurado y verificado después de recargar: presupuesto total USD30.00; inicio 13/12/2026, fin 13/01/2027. Guardado en un nuevo borrador, sin publicar.

Actualización: 13 de diciembre de 2026.

## Estado comprobado

- Páginas publicadas: https://codigofresco.com/venezuela/pagina-web y https://codigofresco.com/venezuela/chatbot-whatsapp. Ambas responden HTTP 200; el 404 quedó resuelto.
- `/venezuela` enlaza ambas ofertas. Web básica desde US$250; chatbot desde US$250 mensuales más mensajes a costo variable.
- Chatbot: WhatsApp, Instagram, TikTok, Telegram y web; calificación de prospectos, presentación de productos y señales de conversión a Meta y Google. El alcance de canales, permisos e integraciones se define en la propuesta. No se verificaron integraciones de clientes ni se promete consumo ilimitado.
- WhatsApp de las páginas de Venezuela: +58 412 293 9184, autorizado por el propietario. No se enviaron mensajes ni se comprobó la recepción en ese número.
- Cuenta Google Ads: 592-935-1494, acceso con duque629@gmail.com. Alta completada sin campaña; administrador accesible, cero campañas publicadas comprobadas.
- Perfil de pagos creado: Antonio Duque, persona física, España. Dirección proporcionada registrada únicamente en Google; no se almacena en este documento. La pantalla muestra zona horaria de España (GMT+01:00).
- Al volver desde el editor del anuncio, el asistente restableció país/zona a Estados Unidos/Nueva York. Se volvió a seleccionar España y hora de España; Google recuperó el perfil existente, sin crear otro. Verificar estos campos antes de enviar el alta.

## Publicación y verificaciones

Se trabajó en `/Users/dukecrea/orca/workspaces/codigofresco-web/anuncios-venezuela-release`, conservando los cambios previos del checkout original y de otros worktrees.

Flujo seguido: `noe` → `principal` → `main`, mediante avances rápidos. Commit publicado: `f299392089ba8652403ae49662c44fab433fd725`.

Despliegue de producción Vercel: `dpl_QAf8yjtgNeCKN76P1cWsfsfBuAaA`, estado READY.

Verificaciones aprobadas:

- `npm ci`, `npm run lint`, `npm run build` (incluye TypeScript).
- `npm audit --audit-level=high`: cero vulnerabilidades tras actualizar dependencias transitivas en el lockfile.
- Auditoría SEO local y pública: 90 URL indexables sin fallos, incluyendo charset, títulos, descripciones, canonical, JSON-LD y mojibake.
- Smoke test de 40 enlaces internos, sitemap, robots, enlaces de WhatsApp y anclas.
- Revisión visual en escritorio y móvil de Home, Venezuela y las dos páginas de producto.
- Consulta de errores de runtime de Vercel para las dos rutas nuevas, ventana de una hora: sin errores registrados. Esto no sustituye el seguimiento posterior.

El primer build detectó fechas verificadas faltantes para las rutas nuevas. Se registraron las fuentes en Git y se regeneraron las fechas; el build final pasó. Las condiciones del consumo se muestran junto al precio y junto a los CTA del chatbot, incluido el botón móvil.

## Borrador inicial de chatbot en Google Ads (obsoleto; no publicar)

- Borrador de campaña: 281499610764467; borrador del asistente: 10226481365.
- Nombre provisional del asistente: Search-1 / Campaign #1. Nombre deseado: `VE | Búsqueda | Chatbot multicanal`.
- Ubicación comprobada: Venezuela, opción de presencia. Socios de búsqueda y Display desactivados.
- Palabras clave: `"chatbot multicanal"`, `"chatbot para empresas"`, `"chatbot whatsapp venezuela"`, `"automatizar whatsapp negocio"`, `[chatbot multicanal]`, `[chatbot whatsapp venezuela]`.
- Diez titulares y dos descripciones cargados. Titular fijado en posición 1: «Chatbots Multicanal con IA».
- Descripción fijada en posición 1: «WhatsApp, Instagram, TikTok, Telegram y web: desde US$250/mes + mensajes a costo variable.» (90 caracteres).
- Segunda descripción: «Califica prospectos, muestra productos y envía señales de conversión a Meta y Google.» (85 caracteres).
- URL final del anuncio actualizada a `https://codigofresco.com/venezuela/chatbot-whatsapp` y avance del asistente hasta facturación completado.
- Recurso de llamada seleccionado: Venezuela, 04122939184. Vista previa comprobada. Recurso anterior de Panamá desmarcado. Sigue pendiente revisar el recurso mexicano heredado a nivel de cuenta antes de activar.
- Puja: clics, sin límite de CPC. Presupuesto del borrador: USD 1,00 de promedio diario.
- Perfil de pagos creado, pero método de pago y aceptación de condiciones pendientes. No se pulsó Enviar.

El propietario sustituyó la referencia inicial de US$1 diario por un máximo de US$30 en total hasta el 13/01/2027. El borrador vigente con presupuesto total se detalla al final; el borrador diario es histórico y no debe publicarse.

## Pendientes

1. Alta y facturación completadas sin publicar una campaña. Nuevo borrador 281499599866033 (draftId 10226487500), nombre VE | Búsqueda | Chatbot multicanal | Ene 2027, presupuesto TOTAL USD30.00, fin 13/01/2027. No publicar el borrador anterior de USD1/día.
2. Corregir la conversión automática basada en visitas a `/contacto`: no representa un contacto recibido. Un clic a WhatsApp tampoco demuestra conversación ni venta; distinguir intención de contacto de contacto calificado.
3. Revisar nombre final, idioma español, negativas, recursos heredados, segmentación y presupuesto antes de cualquier lanzamiento.
4. Crear el grupo de webs en Google Ads. Por ahora solo está preparado en `GOOGLE-ADS-WEB-VENEZUELA.md`; el administrador ya es accesible. Mantenerlo sin gasto adicional.
5. Definir el alcance comercial concreto de cada cotización: secciones, contenido, dominio, hosting, revisiones y plazos de la web; canales, integraciones y consumo del chatbot. La web publicada evita prometer inclusiones no confirmadas.
6. Revisar Search Console e indexación. Analytics ya está configurado y vinculado a Ads; consultar `GOOGLE-ANALYTICS-CONFIGURACION.md`. La importación y selección de conversiones de campaña todavía debe revisarse antes del lanzamiento.

## Referencias

- https://support.google.com/google-ads/answer/1722038
- https://support.google.com/google-ads/answer/9376662
- https://support.google.com/google-ads/answer/10486637
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

## Actualización final del borrador con presupuesto total

- Presupuesto y fechas confirmados tras recargar el navegador, no solo en campos sin guardar. La interfaz indica «Se guardaron todos los cambios». Campaña aún sin publicar.
- Borrador nuevo: 281499599866033; draftId 10226487500. El anterior 281499610764467 queda obsoleto y sin publicar.
- Venezuela únicamente por presencia; socios de búsqueda y Display desactivados; maximizar clics.
- Se retiró el objetivo Contactos de esta campaña para no optimizar por la visita automática a /contacto. El objetivo sigue existiendo a nivel de cuenta.
- Copiados los seis términos de búsqueda, diez titulares y dos descripciones; primer título y descripción fijados. URL final del chatbot y llamada 04122939184 seleccionados. Se quitó un vínculo sugerido ajeno a la oferta («Webinars In Spain»).
- Pendiente antes de publicar: resolver discrepancias del resumen (mostró Anuncios: Ninguno y optimización de recursos activada, mientras el editor conservaba los textos y mostraba los interruptores desactivados), validar medición real y cargos de facturación dentro del máximo autorizado. No asumir que el resumen está correcto ni activar sin revisar.
- El presupuesto total limita inversión publicitaria. No se verificaron cargos bancarios/cambio de moneda ni se deben prometer como incluidos; la retención temporal de USD10 indicada por Google es distinta del consumo publicitario.
