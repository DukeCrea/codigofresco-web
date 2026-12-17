# Auditoría SEO y GEO — Código Fresco

Fecha: 13 de diciembre de 2026. Sitio: https://codigofresco.com. Mercado prioritario: Venezuela. Revisión de producción, con énfasis en chatbots multicanal y páginas web desde US$250.

## Diagnóstico

La base técnica está bien resuelta: las 90 páginas del sitemap responden correctamente, tienen contenido renderizado, títulos y descripciones únicos, canonical propio y un H1. Inicio y las dos páginas comerciales obtuvieron 100/100 en rendimiento y SEO básico de Lighthouse, tanto en móvil como en escritorio.

La principal carencia es de verificación y medición: **codigofresco.com aparece sin verificar en Search Console**. No podemos confirmar su cobertura de indexación ni evaluar consultas, posiciones o tráfico orgánico del dominio nuevo. Esto no significa que Google no pueda indexarlo. El dominio anterior, dukecrea.com, sí está verificado y redirige al nuevo, pero su pantalla de cambio de dirección presenta el formulario inicial, sin destino seleccionado.

En GEO —visibilidad en respuestas generadas por IA— hay una buena base de identidad, contenido y acceso técnico. No se ha demostrado todavía presencia recurrente en respuestas de ChatGPT, Gemini, Perplexity o AI Overviews. Los siguientes avances deben centrarse en indexación comprobada, enlaces internos, evidencia de trabajos reales y contenido que responda preguntas de compra.

**Favicon:** comprobado en producción: ya es el muñequito de Código Fresco. No fue necesario modificarlo ni desplegar otra versión.

## Alcance y método

- Rastreo HTTP de las 90 URL del sitemap: 52 en español y 38 en inglés.
- Revisión de HTML inicial, encabezados, metadatos, robots, sitemap, hreflang, JSON-LD, imágenes, enlaces, fechas y codificación.
- Comprobación de 98 destinos internos únicos, incluidos ocho recursos o páginas adicionales; 38 recursos de imagen y diez destinos externos, excluyendo navegación de WhatsApp y formularios.
- Pruebas de redirecciones, 404 real, rutas excluidas de indexación y respuestas a ocho agentes de usuario de buscadores y asistentes.
- Seis mediciones PageSpeed Insights; inspección visual de inicio y ambas páginas de Venezuela en escritorio y móvil de 390 px, mediante Orca.
- Lectura de Search Console disponible y contraste con el código de la versión desplegada, commit `2eb3353a2e4e57dcd605525feda7eb9638d0f769`.

Esta auditoría no modificó código de la aplicación, DNS, perfiles comerciales ni campañas. No se enviaron formularios comerciales ni mensajes de WhatsApp. Las recomendaciones siguientes están pendientes de implementación.

## 1. Rastreo, indexación y migración

| Comprobación | Resultado observado |
|---|---|
| URL del sitemap | 90 de 90 con HTTP 200; sin duplicados |
| Canonical | Propio y coherente en las 90 URL |
| Robots de páginas del sitemap | Ninguna con `noindex` |
| Contenido sin ejecutar JavaScript | Texto principal presente en HTML |
| H1 | Uno por página |
| Títulos y descripciones | Sin duplicados exactos |
| Hreflang declarado | Destinos presentes y correspondencia recíproca |
| Fechas `lastmod` | Sin fechas futuras en la muestra |
| UTF-8 y texto | Sin patrones de mojibake detectados |
| Ruta inexistente de prueba | HTTP 404 real |
| HTTP y www | Redirecciones permanentes 308 a HTTPS y dominio principal |
| Dominio anterior | Redirección 308 conservando la ruta en los ejemplos probados |

`robots.txt` permite el sitio público, excluye `/panel` y `/api/` y declara el sitemap correcto. Las páginas legales revisadas mantienen `noindex, follow`. Las páginas de demostración/propuesta comprobadas están en `noindex, nofollow`; el PDF probado declara `X-Robots-Tag: noindex, nofollow, noarchive`.

**Prioridad alta: verificar la propiedad del dominio nuevo y revisar la migración.** La propiedad figura bajo “Sin verificar” y abre el diálogo de verificación DNS. La consulta TXT pública realizada no mostró un registro de verificación de Google. El formulario de cambio de dirección del dominio anterior no mostró una migración activa en esa vista. La siguiente acción es verificar ambos extremos, comprobar las redirecciones y tramitar el cambio cuando corresponda. Después, enviar el sitemap e inspeccionar inicio, `/venezuela` y ambas páginas comerciales. El motivo técnico es poder comprobar qué indexa Google y qué canonical elige; el beneficio es detectar exclusiones y atribuir las búsquedas al dominio correcto.

Datos históricos disponibles **solo de dukecrea.com**: del 12 de septiembre al 11 de diciembre de 2026, 2 clics, 327 impresiones, CTR de 0,6 % y posición media de 48,1. El informe de páginas mostraba 0 indexadas y 58 no indexadas. Estos números no representan la cobertura ni el rendimiento de codigofresco.com; las exclusiones del dominio antiguo pueden ser esperables tras redirigirlo. Las consultas visibles estaban concentradas en Panamá, no prueban demanda ni posicionamiento actual en Venezuela.

Los requisitos técnicos hacen una página elegible, pero no garantizan su indexación. [Requisitos técnicos de Google](https://developers.google.com/search/docs/essentials/technical).

## 2. Arquitectura y enlaces internos

Al excluir los enlaces de una página hacia sí misma, aparecen **dos páginas huérfanas dentro del grafo HTML rastreado**:

- `/industrias/concesionarios-de-autos`
- `/industrias/tiendas-multi-pais`

Están en el sitemap y responden 200, pero ninguna de las otras 89 páginas les aporta un enlace HTML. Conviene enlazarlas desde los servicios y casos que ya explican esos problemas. Esto proporciona rutas de descubrimiento y contexto temático, y facilita que un visitante encuentre una solución para su sector.

Las dos páginas de Venezuela están a dos saltos de la portada y reciben enlaces de dos páginas distintas: el índice `/venezuela` y la otra página comercial. Conviene añadir enlaces contextuales desde los servicios generales correspondientes y recursos relevantes, porque actualmente el recorrido comercial depende casi por completo del índice regional. Así se acerca al visitante a la oferta concreta sin multiplicar páginas similares.

No se detectaron fragmentos internos rotos en las páginas rastreadas. De diez destinos externos comprobados, nueve fueron accesibles; LinkedIn respondió 999, una restricción automatizada que impide verificarlo con este método. No se clasifica como enlace roto. Un enlace a `camsmark.shop` redirige hasta `camsmark.com/pa`: actualizarlo al destino final eliminaría saltos innecesarios.

El selector EN de la página de chatbot dice “Ver esta página en inglés”, pero dirige a `/en`, no a una traducción equivalente. Cambiar esa etiqueta cuando solo exista destino genérico evitaría una expectativa incorrecta; no se detectó una declaración hreflang falsa para esa página.

## 3. Rendimiento y experiencia móvil

Mediciones PageSpeed del 13 de diciembre, alrededor de las 22:25–22:26, hora de Madrid. Lighthouse 13.7; móvil emulado con red 4G lenta; carga inicial, una ejecución por combinación.

| Página | Dispositivo | Rendimiento | Accesibilidad | SEO básico | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|
| Inicio | Móvil | 100 | 97 | 100 | 1,1 s | 10 ms | 0 |
| Inicio | Escritorio | 100 | 97 | 100 | 0,3 s | 10 ms | 0 |
| Chatbot Venezuela | Móvil | 100 | 96 | 100 | 1,1 s | 10 ms | 0 |
| Chatbot Venezuela | Escritorio | 100 | 96 | 100 | 0,3 s | 0 ms | 0 |
| Web Venezuela | Móvil | 100 | 96 | 100 | 1,1 s | 0 ms | 0 |
| Web Venezuela | Escritorio | 100 | 96 | 100 | 0,3 s | 30 ms | 0 |

Las seis ejecuciones también obtuvieron 100 en buenas prácticas. No había datos de usuarios reales de CrUX: **no se puede certificar Core Web Vitals de campo ni INP con estos resultados**. El 100 de SEO comprueba aspectos básicos, no autoridad, posiciones o resultados comerciales. [Core Web Vitals de Google](https://developers.google.com/search/docs/appearance/core-web-vitals).

Se confirmó un problema de contraste en textos grises pequeños: marcadores de sección y descriptores de casos de inicio, y el texto inferior del pie de página. Lighthouse señala elementos con `text-gray-500`. Conviene aclarar ese color y verificar el contraste sobre los fondos reales, porque esos textos pierden legibilidad; el beneficio es que más visitantes puedan leerlos sin esfuerzo, preservando la identidad oscura.

Las vistas revisadas no mostraron desbordamiento horizontal a 390 px. Las páginas comerciales presentan el precio, costos variables o alcance, y CTA de WhatsApp; el chatbot menciona WhatsApp, Instagram, TikTok, Telegram y web. La revisión visual fue de vistas representativas, no una certificación completa de accesibilidad con lectores de pantalla.

Las oportunidades de JavaScript no utilizado —aproximadamente 53–86 KiB— y ahorro de imágenes son secundarias frente a indexación y contenido, dado el rendimiento observado. No justifican una reconstrucción de la web.

Informes reproducibles: [inicio](https://pagespeed.web.dev/analysis/https-codigofresco-com/yimaf3x408vsknqe4fg53o?form_factor=mobile), [chatbot](https://pagespeed.web.dev/analysis/https-codigofresco-com-venezuela-chatbot-whatsapp/662g0voo0cgd8zxxwij1c7?form_factor=mobile) y [páginas web](https://pagespeed.web.dev/analysis/https-codigofresco-com-venezuela-pagina-web/1uvgctxdw4qo1giwh9e851?form_factor=mobile).

## 4. Contenido, intención de compra y GEO

La identidad de Código Fresco, Antonio Duque y los servicios aparece de forma explícita. Hay casos, perfiles de autor, preguntas frecuentes y recursos relacionados; no se detectó contenido principal exactamente duplicado. El sitio describe trabajo remoto en varios mercados sin necesitar inventar una sede venezolana.

Las ofertas de Venezuela son claras en lo esencial: página básica desde US$250; chatbot desde US$250 mensuales más consumo variable de mensajes. La página de chatbot explica calificación de prospectos, presentación de productos y señales de conversión para Meta y Google según el alcance. Esa especificación debe mantenerse: mencionar cinco canales no significa que todas las integraciones estén incluidas sin condiciones en cualquier plan.

La oportunidad principal es **añadir evidencia útil para decidir**: demostración identificada como tal, recorrido del producto, ejemplo de entrega y un caso relacionado con resultados comprobables. El texto explica la propuesta, pero la conversación ilustrativa no demuestra por sí sola el funcionamiento de una instalación real. Vincular evidencia auténtica permite al comprador evaluar capacidades y ofrece material original que otros sistemas pueden citar.

Para páginas web falta concretar comercialmente qué incluye el mínimo de US$250: secciones, revisiones, entrega, dominio y alojamiento. La web actual remite estos detalles a la cotización. Antes de publicar un paquete más específico hay que definirlo; no corresponde inventar inclusiones para completar el SEO.

El servicio general de chatbot enfatiza WhatsApp e Instagram, mientras la página de Venezuela desarrolla los cinco canales. Recomiendo actualizar la explicación general y enlazar la oferta regional, manteniendo claro dónde aplican precio y condiciones. Esto reduce discrepancias entre páginas que describen el mismo servicio.

Hay 17 títulos de más de 65 caracteres. Es una señal editorial para revisar claridad y posible truncamiento, no un error de ranking ni un límite rígido. Priorizaría el título del chatbot para mantener visibles servicio, Venezuela y precio. Las páginas de servicios comparten estructura y procesos; conviene mejorar las de mayor intención comercial con ejemplos propios antes de generar más páginas por ciudad.

Plan editorial recomendado, con destinos comerciales claros:

| Contenido | Por qué | Para qué |
|---|---|---|
| Cuánto cuesta un chatbot multicanal en Venezuela | Explicar mensualidad, mensajes, canales e implementación resuelve la principal incertidumbre del precio | Llevar consultas mejor calificadas a la página del chatbot |
| Demostración: de consulta a prospecto calificado | Hace verificable el proceso de preguntas, productos y derivación humana | Mostrar el valor del chatbot antes de solicitar una propuesta |
| Qué incluye una web básica desde US$250 | Un alcance definido evita expectativas incompatibles | Mejorar la calidad de las cotizaciones y comparar ofertas con criterio |
| Qué señales puede enviar un chatbot a Meta y Google | Distingue clic, conversación, prospecto y venta, según integraciones reales | Explicar la conexión con medición y optimización publicitaria |

Google indica que la visibilidad en sus funciones generativas se apoya en fundamentos de SEO y contenido útil y original; no requiere un marcado especial ni una extensión prefijada. [Guía oficial de optimización para IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

### Archivos para IA y datos estructurados

`llms.txt` y `llms-full.txt` responden 200. Sin embargo, el primero afirma que no se publican tarifas, en contradicción con las ofertas nuevas. Solo lista el contacto de Panamá y no enlaza directamente las dos páginas comerciales de Venezuela. El generador del segundo no incorpora esas páginas nuevas.

Recomiendo sincronizar ambos archivos con el contenido visible y distinguir el contacto venezolano del general. La razón es evitar información comercial contradictoria; el beneficio es una fuente auxiliar consistente. **No es una intervención prioritaria para posicionar en Google:** Google declara que ignora `llms.txt` para Search. [Guía de Google, archivos legibles por máquinas](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

El JSON-LD se pudo interpretar en las 90 páginas sin errores de sintaxis; incluye organización, persona, servicios, ofertas, artículos y migas de pan. Eso no equivale a certificar elegibilidad de todos los tipos en cada motor. El catálogo global de servicios se repite en todas las páginas y añade volumen: puede simplificarse posteriormente conservando identificadores de entidad coherentes.

Hay marcado FAQPage en 54 páginas. Las preguntas visibles siguen ayudando al visitante, pero no debe venderse ese marcado como vía a resultados enriquecidos de FAQ: Google retiró esa función el 7 de mayo de 2026. [Registro oficial de cambios](https://developers.google.com/search/updates).

Las solicitudes sintéticas con agentes de usuario Googlebot, Googlebot-Image, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot y PerplexityBot recibieron 200 en la página de chatbot, con el mismo contenido. Esto comprueba respuestas a esos encabezados; no demuestra acceso desde IP reales de los proveedores, indexación ni citas en respuestas de IA.

## 5. Medición y favicon

GA4 está identificado como Código Fresco, con el flujo `G-LLNL42W0YK`. En el trabajo de configuración de esta sesión se verificaron `page_view` y `whatsapp_click` en recepción y tiempo real. La instrumentación exige consentimiento y mantiene denegado el consentimiento publicitario. El evento de formulario se emite después de una respuesta satisfactoria de la API; no se creó un prospecto falso para probarlo.

Los eventos `generate_lead` y `whatsapp_click` están marcados como eventos clave, pero un clic a WhatsApp no acredita una conversación, un prospecto calificado ni una venta. Recomiendo separar esos niveles al evaluar resultados: permite distinguir interés de negocio efectivo. La selección/importación de conversiones en Ads queda pendiente del flujo publicitario. Como la medición se acaba de corregir, aún no hay una serie fiable para atribuir mejoras orgánicas.

El favicon descargado de producción es idéntico al archivo de la versión desplegada y contiene el muñequito en 16, 32 y 48 px. También se sirven icono PNG de 256 px e icono Apple de 180 px, enlazados desde el documento. Si el navegador conserva otro icono, la caché es una explicación posible; no se comprobó la caché del dispositivo del usuario. En resultados de Google, el cambio depende de un nuevo rastreo y no es inmediato. [Documentación del favicon](https://developers.google.com/search/docs/appearance/favicon-in-search).

## 6. Verificaciones ejecutadas y límites

| Verificación | Estado |
|---|---|
| Rastreo independiente de 90 páginas | Finalizado; dos páginas huérfanas detectadas al excluir autoenlaces |
| `AUDIT_BASE_URL=https://codigofresco.com npm run audit:seo` | Pasó: “SEO técnico local: 90 URL indexables verificadas sin fallos.” El destino real fue producción |
| `AUDIT_BASE_URL=https://codigofresco.com node scripts/verify-seo-geo.mjs` | Falló en una aserción del favicon: `AssertionError [ERR_ASSERTION]: 3 !== 2`, línea 91 |
| Diagnóstico del fallo anterior | El test espera exactamente dos tamaños; el ICO válido publicado tiene tres. No es un fallo de disponibilidad o imagen |
| PageSpeed | Seis informes completados por la interfaz; el intento previo de API recibió HTTP 429 `RESOURCE_EXHAUSTED` por cuota |
| Revisión visual | Inicio y dos páginas comerciales en escritorio y móvil; sin desbordamiento horizontal en las vistas de 390 px |
| Lint y build en esta auditoría | No repetidos: no hubo cambios de aplicación ni preparación de un nuevo despliegue |

Conviene actualizar la prueba del favicon para comprobar formato válido y presencia de tamaños requeridos, sin rechazar un tamaño adicional. Así el control automatizado reflejará una regresión real. El resto de recomendaciones necesitará su propia implementación, lint, build y revisión de las páginas afectadas antes de publicarse.

Quedan sin confirmar los datos del dominio nuevo en Search Console, sus Core Web Vitals de campo, su perfil completo de enlaces entrantes y su frecuencia de aparición en respuestas de IA. Tampoco se ha realizado un estudio de volumen de palabras clave o cuota frente a competidores. Una búsqueda pública puntual sin resultados concluyentes no demuestra ausencia de indexación. No se asigna una puntuación arbitraria de “GEO” ni se promete una posición o un plazo de aparición.

## 7. Orden de ejecución recomendado

| Prioridad | Acción | Criterio de aceptación |
|---|---|---|
| Alta · primero | Verificar Search Console y revisar el cambio de dominio | Propiedad nueva verificada; sitemap procesado; inspección documentada de las cuatro URL prioritarias; estado de migración registrado |
| Media · primera semana | Enlazar las dos páginas huérfanas y reforzar enlaces a las ofertas de Venezuela | Nuevo rastreo con enlaces entrantes pertinentes y sin páginas comerciales aisladas |
| Media · primera semana | Mejorar contraste y etiqueta de cambio de idioma | Elementos señalados legibles y etiqueta acorde con el destino real; verificación móvil y escritorio |
| Media · primera semana | Sincronizar información comercial y archivos para IA | Precios, periodicidad, costos variables y contactos regionales coherentes |
| Media · primeras semanas | Añadir demostración/caso y definir el paquete web básico | Evidencia verificable y alcance aprobado, sin promesas inventadas |
| Continua · 30–60 días | Publicar contenido de intención de compra y evaluar consultas/conversiones | Comparación con una línea base de Search Console y GA4, separando clics, prospectos y ventas |
| Mantenimiento | Corregir el test del ICO y revisar metadatos extensos | Pruebas coherentes con el formato válido; títulos claros y diferenciados |

## Evidencias guardadas

- [Inventario de las 90 URL](inventario-url.csv), con metadatos, enlaces entrantes y profundidad.
- [Rastreo detallado](crawl.json), [redirecciones](redirects-special.json), [agentes de usuario](bot-http.json) y [rutas excluidas](indexacion-especial.json).
- [Observaciones de Search Console](search-console-observaciones.json) y [elementos con contraste insuficiente](contraste.json).
- Seis archivos `pagespeed-*.txt` con las lecturas de los informes y archivos de texto del contenido principal por URL.

Los documentos reflejan el estado observado el 13 de diciembre de 2026. La auditoría está documentada; las correcciones propuestas no se presentan como ya ejecutadas.
