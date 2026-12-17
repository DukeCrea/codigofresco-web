# Mejoras SEO y GEO aplicadas — Código Fresco

Fecha: 13 de diciembre de 2026. Este seguimiento complementa la auditoría inicial; sus observaciones anteriores a la intervención se conservan como línea base.

## Publicación

Cambios publicados en https://codigofresco.com desde el commit `869ba71c5a1b76bc08e0b7a05097bd464dba213c`, mediante el flujo `noe → principal → main`. Vercel confirmó el despliegue `dpl_BtE2o1cqgn79obpDfqfLufkAP1Tr` en estado **READY**, con los dominios de producción asignados y sin error de alias.

La implementación se hizo en el worktree de release `/Users/dukecrea/orca/workspaces/codigofresco-web/anuncios-venezuela-release`. No se sobrescribió el código pendiente del directorio original en `claude/bitacora-trabajos`.

## Search Console

- Propiedad de dominio `codigofresco.com` verificada mediante DNS/Domain Connect. La autorización se completó en el navegador de Orca, después de que el conector de Cloudflare devolviera `403 insufficient_scope` para `zone.read`.
- Cambio de dirección confirmado de `dukecrea.com` a `codigofresco.com`, con fecha de inicio 13 de diciembre de 2026. Google muestra «Este sitio web se está trasladando».
- Sitemap enviado y procesado: estado **Correcto**, 90 páginas descubiertas y 1 vídeo en la lectura mostrada. El error inicial «No se ha podido obtener» desapareció tras procesarlo Google. Después del despliegue se reenvió la misma URL; el sitemap publicado contiene ahora **92 URL**, incluyendo las dos nuevas guías. El contador de Search Console puede actualizarse después.
- El informe de cobertura, actualizado al 7 de diciembre, muestra **91 indexadas y 14 sin indexar**. Es una fotografía histórica, no equivale a las 92 URL del sitemap actual.
- `/`: Google confirma «La URL está en Google». Solicitud de nuevo rastreo aceptada para recoger los cambios y el favicon.
- `/venezuela`: Google confirma «La URL está en Google», HTTPS y una ruta de exploración válida.
- `/venezuela/chatbot-whatsapp`: el índice todavía no la reconocía; la prueba en tiempo real confirmó que está disponible y se puede indexar. Solicitud de indexación aceptada.
- `/venezuela/pagina-web`: el índice todavía no la reconocía. Solicitud de indexación aceptada tras la comprobación automática de la URL publicada.
- El 404 histórico `/productos/zodesk` se corrigió con redirección permanente 308 a `/casos/zodesk-ecosistema-full-funnel`. Destino comprobado con HTTP 200. Google confirma **«Resultado de la validación: iniciada»** el 13 de diciembre.
- Las siete exclusiones `noindex` corresponden a páginas legales: privacidad, cookies y términos en español/inglés, más eliminación de datos. Son exclusiones previstas.
- Las tres URL con redirección son variantes HTTP y/o www de la portada; sus redirecciones a HTTPS sin www son previstas.
- La URL «Descubierta: actualmente sin indexar» es `/en/services/intelligent-admin-dashboard`, accesible y válida en el rastreo de producción; Google aceptó su solicitud de indexación.
- Las dos URL «Rastreada: actualmente sin indexar» corresponden a archivos de imagen Open Graph de casos en inglés, no a páginas comerciales.

Las solicitudes aceptadas no confirman indexación inmediata. La resolución final de la validación del 404 y la actualización de los informes dependen del siguiente rastreo de Google.

## Oferta y contenido

El paquete de páginas web queda definido desde **US$250, hasta 3 secciones y SEO básico incluido**, conforme al alcance confirmado. Revisiones, plazo, dominio, alojamiento y adicionales se detallan en la cotización.

La oferta de chatbot mantiene **desde US$250 mensuales más consumo variable de mensajes**. Se explican WhatsApp, Instagram, TikTok, Telegram y web, calificación de prospectos, presentación de productos y señales a Meta y Google, según canales contratados, permisos e integración. No se confunde una conversación o un contacto calificado con una venta.

Se añadieron dos guías útiles para consultas comerciales:

- https://codigofresco.com/recursos/cuanto-cuesta-chatbot-multicanal-venezuela
- https://codigofresco.com/recursos/chatbot-senales-conversion-meta-google

Se sincronizaron `llms.txt` y `llms-full.txt` con las ofertas y el contacto de Venezuela. Esto evita información contradictoria para visitantes y sistemas que consulten esas fuentes; no garantiza menciones en respuestas de IA.

La página del chatbot enlaza una demostración real de preguntas condicionales y precalificación web. Se explica su alcance para que el visitante pueda valorar la experiencia sin atribuirle conexiones a canales que esa demo no tiene.

## Arquitectura, experiencia y marca

Las páginas de industrias antes aisladas reciben ahora enlaces desde servicios relacionados. El rastreo de 92 páginas detectó **cero páginas huérfanas**, excluyendo autoenlaces. Las ofertas web y chatbot reciben enlaces desde 5 y 7 páginas distintas, respectivamente, y cada industria recibe 3.

Se añadieron ofertas contextuales a la portada, servicios y recursos. Se mejoró el contraste de etiquetas y textos secundarios, y el selector de idioma aclara cuándo conduce al inicio en inglés. El enlace externo a Camsmark apunta al destino final.

El favicon publicado contiene la **carita de Código Fresco**, comprobada visualmente en `icon.png` (256 × 256), junto con ICO de 16/32/48 y Apple icon de 180 × 180. La página declara los iconos y todos responden correctamente. También se verificó HTTP 200 con agente de usuario Googlebot-Image y coincidencia binaria con los archivos del despliegue (esto comprueba la respuesta por agente de usuario, no sustituye un rastreo real de Google). Search Console carga el antiguo «CF» desde `https://www.google.com/s2/favicons?sz=32&domain=codigofresco.com`: se comprobó descargando ambas imágenes. No es el icono que está sirviendo actualmente el sitio.

Se solicitó el nuevo rastreo de la portada. Google documenta que el procesamiento del favicon puede tardar días o semanas; no hay confirmación de que su caché ya se haya actualizado. Referencia: https://developers.google.com/search/docs/appearance/favicon-in-search

## Verificación

| Control | Resultado |
|---|---|
| `npm ci` | Correcto; instalación reproducible |
| `npm run lint` | Correcto |
| `npm run build` | Correcto; 116 rutas generadas |
| `npm audit --audit-level=high` | 0 vulnerabilidades |
| `git diff --check` | Correcto |
| Auditoría SEO pública local y producción | 92 URL, sin fallos |
| JSON-LD y recursos en producción | 184 bloques válidos; 26 artículos; 20 imágenes sociales de casos; 190 identificadores de entidades coherentes |
| Grafo de enlaces en producción | 92 páginas; cero huérfanas |
| Paquete comercial y archivos para IA | Alcance, precio y contacto coherentes |
| ZoDesk | 308 permanente al caso actual, destino 200 |
| Escritorio y móvil | Revisión visual de portada, ofertas, servicio de chatbot y guía; sin desbordamiento en las vistas de 390 y 1365 px comprobadas |
| UTF-8 y contenido | Charset, cabeceras, metadatos y HTML comprobados; sin mojibake detectado |
| IndexNow | HTTP 200 para 6 URL actualizadas; recepción aceptada, no confirmación de indexación |

Se corrigió además el test del ICO para aceptar archivos válidos con tamaños adicionales y seguir exigiendo los tamaños necesarios. No se cambió una imagen correcta para satisfacer una prueba obsoleta.

## Evidencias y seguimiento

- `verificacion-produccion-mejoras.json`: detalle de la comprobación de páginas y recursos.
- `audit-produccion-mejoras.txt`: salida de la auditoría técnica contra producción.
- `favicon-publicado-mascota.png` y `favicon-google-cache-cf.png`: comparación de iconos.

Queda pendiente de Google: indexar las dos ofertas, reflejar las nuevas guías del sitemap, cerrar la validación del 404 y renovar el favicon en sus superficies. No se han vuelto a medir las seis puntuaciones PageSpeed de la auditoría inicial ni se afirma una mejora numérica posterior. Tampoco se presenta una puntuación de GEO o visibilidad real en IA sin medición.

Como seguimiento, conviene comparar consultas de Venezuela y contactos reales tras acumular datos: el motivo es separar visibilidad de resultados comerciales, y el beneficio es decidir qué contenidos y ofertas merecen más inversión. No se activaron campañas ni se modificó el presupuesto publicitario.
