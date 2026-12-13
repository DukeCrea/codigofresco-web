# Carga inicial y diagnósticos de PageSpeed

La portada tiene su propia entrada `home-page.tsx`: no importar esa entrada desde
`pages.tsx`, que también reúne contacto y archivo. El formulario importa los datos
básicos de contacto desde `site-config.ts`, sin cargar el catálogo de servicios.
El buscador del archivo está en `archive-browser.tsx`, separado de los filtros de
casos usados por la portada. Se conservan el contenido SSR, navegación, idiomas,
filtros, formulario y consentimiento.

## CSS en la primera visita

`experimental.inlineCss` envía los estilos con el HTML, evitando la petición CSS
que bloqueaba el primer render. Es una opción experimental de Next 16.4.6,
actualmente fijado en package.json. Requiere comprobar build y navegación cliente
al actualizar Next. Aumenta el HTML y los estilos no se almacenan por separado en
la primera carga; beneficia especialmente a visitantes nuevos de las campañas.
No equivale a eliminar CSS: cambia su entrega, sin ocultarlo ni mostrar la página
sin estilos. La navegación posterior usa el comportamiento del framework.

## Polyfills modernos

El alias de Turbopack sustituye el módulo interno de polyfills de Next. Los métodos
Array.at/flat/flatMap, Object.fromEntries/hasOwn, String.trimStart/trimEnd,
Symbol.description y Promise.finally ya están en el mínimo documentado de Next 16
(Chrome/Edge/Firefox 111, Safari 16.4). Se conserva URL.canParse, que llegó después.
No se modifica node_modules y no se cambia el soporte mínimo de navegadores.

`npm run build` verifica antes la versión exacta y la huella SHA-256 del módulo
original, prueba URL.canParse con URLs válidas, relativas e inválidas y comprueba
que no sustituya una implementación existente. Una actualización de Next detiene
el build: revisar el mínimo de navegadores, los fallbacks y el alias antes de
actualizar las comprobaciones. No se debe cambiar solo el hash para hacer pasar
la prueba. El alias depende de una ruta interna del framework.

## Verificación

Además de lint, build y audit, revisar móvil/escritorio, cambio de idioma,
navegación cliente hacia servicios/contacto/proyectos, filtros y consentimiento.
Comprobar el HTML de producción y los scripts referenciados (excluyendo nomodule):

- No hay `link[rel=stylesheet]` bloqueante en la respuesta inicial.
- Hay estilos inline; las páginas mantienen el diseño antes y después de navegar.
- El JavaScript inicial de la portada no contiene `LeadIntakeSection`,
  `ArchiveBrowser`, el catálogo de servicios ni los fallbacks ES retirados.
- El fallback `URL.canParse` sigue presente y se cargan los scripts normales de
  React/Next. No se retrasa artificialmente la hidratación para pasar Lighthouse.

El diagnóstico de JavaScript sin usar mide una visita sin ejecutar todas las
interacciones. El runtime compartido puede seguir apareciendo; solo el nuevo
informe público permite afirmar qué avisos desaparecieron.

Documentación: https://nextjs.org/docs/app/api-reference/config/next-config-js/inlineCss
https://nextjs.org/docs/architecture/supported-browsers
