# Lanzamiento de Google Ads (Búsqueda) en Venezuela

Todo lo necesario para salir con las dos campañas: web en WordPress (desde $250) y chatbot multicanal (desde $250 al mes más conversaciones).

| Archivo | Qué es |
|---|---|
| `estrategia.md` | La estrategia completa: público, presupuesto, palabras clave, anuncios, metas y reglas |
| `build.py` | Genera el CSV de las campañas. Valida los largos de títulos, descripciones y rutas |
| `google-ads-editor-venezuela.csv` | Campañas, grupos, palabras clave, negativas y anuncios listos para Google Ads Editor (todo en pausa) |
| `app/lib/venezuela-productos.ts` | Textos y precios de las dos landings |

Si cambias un anuncio o una palabra clave, edítalo en `build.py` y vuelve a correr `python3 docs/google-ads-venezuela/build.py`.

---

## Orden de lanzamiento

Cada paso depende del anterior. No encender campañas hasta terminar el paso 4.

### 1. Confirmar la oferta (Antonio)
- [ ] El chatbot pasa la conversación a una persona y el dueño ve el historial en el panel.
- [ ] Cómo se manejan el dominio y el hosting de la web de $250.
- [ ] Formas de pago en Venezuela.
- [ ] Presupuesto de pauta aprobado (la propuesta usa $10 al día: $6 web + $4 chatbot).

### 2. Publicar las landings (Antonio y Noé)
- [ ] Ajustar textos de `app/lib/venezuela-productos.ts` según el paso 1.
- [ ] Commit en `claude/productos-venezuela`, push y merge a `principal`.
- [ ] En `principal`: `npm run lint`, `npm run build` y revisión en celular y computador.
- [ ] Merge a `main` y comprobar en vivo:
  - `https://codigofresco.com/venezuela/pagina-web`
  - `https://codigofresco.com/venezuela/chatbot-whatsapp`
- [ ] Probar los botones de WhatsApp: el mensaje debe llegar con VE-WEB o VE-BOT.

### 3. Medición (Antonio)
- [ ] Crear la cuenta de Google Ads en USD, facturada con la tarjeta de la empresa.
- [ ] Vincular GA4 con Google Ads.
- [ ] En GA4, marcar `whatsapp_click` como evento clave.
- [ ] En Google Ads, importar `whatsapp_click` desde GA4 como **conversión principal**.
- [ ] Abrir una landing con `?utm_source=google&utm_medium=cpc&utm_campaign=prueba`, aceptar cookies, tocar WhatsApp y confirmar que el evento aparece en GA4 (Tiempo real).

> Las cookies importan: GA4 solo carga si el visitante acepta. Los clics de quien rechaza no se cuentan, así que Google Ads verá menos conversiones de las reales. Cruzar siempre con los códigos VE-WEB y VE-BOT que llegan a WhatsApp.

### 4. Cargar las campañas (Antonio)
- [ ] Abrir Google Ads Editor, descargar la cuenta e ir a **Cuenta > Importar > Desde archivo**: `google-ads-editor-venezuela.csv`.
- [ ] Revisar los cambios propuestos y aceptarlos. Todo entra en **pausa**.
- [ ] Configurar a mano en cada campaña:
  - **Ubicaciones:** Caracas, Valencia, Maracaibo, Barquisimeto, Maracay, Lechería, Barcelona y Puerto La Cruz.
  - **Opciones de ubicación:** «Presencia: personas que están o suelen estar en las ubicaciones incluidas».
  - **Horario:** lunes a sábado, de 7:00 a 20:00 (hora de Venezuela).
  - **Redes:** solo la Búsqueda de Google, sin socios de búsqueda ni Display.
  - **Objetivo de conversión:** solo `whatsapp_click`.
- [ ] Agregar recursos: recurso de WhatsApp o mensaje, textos destacados, vínculos a sitios y fragmentos estructurados (ver `estrategia.md`, sección 5).
- [ ] Publicar desde Editor.

### 5. Preparar la atención (Antonio y Noé)
- [ ] Guardar en WhatsApp Business las respuestas rápidas de `estrategia.md`, sección 7.
- [ ] Definir quién responde en el horario de anuncios (meta: menos de 10 minutos).
- [ ] Crear en el panel de leads los estados: respondió, cotizado, vendido y frío.

### 6. Encender y vigilar
- [ ] Activar las dos campañas.
- [ ] Días 1 a 3: confirmar que hay impresiones, clics y conversiones registradas.
- [ ] Cada 2 o 3 días durante el primer mes: revisar los términos de búsqueda y agregar negativas.
- [ ] Cada lunes: anotar inversión, conversaciones, cotizaciones y ventas por campaña.
- [ ] Semana 4: primera revisión con las reglas de `estrategia.md`, sección 9.

---

## Lo que trae el CSV

| Campaña | Presupuesto | Grupos | Landing |
|---|---|---|---|
| VE \| Búsqueda \| Web WordPress | $6 al día | Página web para negocio · Diseño web por ciudad · Precio y cotización · WordPress | `/venezuela/pagina-web` |
| VE \| Búsqueda \| Chatbot WhatsApp | $4 al día | Chatbot de WhatsApp · Automatizar WhatsApp · Por tipo de negocio | `/venezuela/chatbot-whatsapp` |

- 36 palabras clave en concordancia de frase y exacta, más las negativas de cada campaña.
- Un anuncio adaptable por grupo: el título 1 (producto o precio) va fijo y el título 2 cambia según lo que busca cada grupo.
- Puja: «Maximizar clics» con un CPC máximo de $0,50. Pasar a «Maximizar conversiones» con 15 a 30 conversiones.
- UTM automáticas con el sufijo de URL final (`utm_campaign=ve_web` y `ve_bot`).

Si Editor no reconoce alguna columna al importar, se asigna a mano en la pantalla de importación; los nombres siguen el formato en inglés de Editor.
