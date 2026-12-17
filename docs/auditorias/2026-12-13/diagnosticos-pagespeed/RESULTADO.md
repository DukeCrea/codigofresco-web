# Resultado de la optimización

Publicado en https://codigofresco.com/.
Commit final: `3f531b8ee583a13683247a641c966384b9fba525`.
Despliegue: `dpl_FNKPU4ES3BxvGMbywNkcj75ZxisU` (READY).

## PageSpeed público: 13 de diciembre de 2026, 23:40 CET

[Móvil](https://pagespeed.web.dev/analysis/https-codigofresco-com/9goz274npl9ywynxok683y?form_factor=mobile)
[Escritorio](https://pagespeed.web.dev/analysis/https-codigofresco-com/9goz274npl9ywynxok683y?form_factor=desktop)

| Medición | Móvil | Escritorio |
|---|---:|---:|
| Rendimiento | 100 | 100 |
| Accesibilidad | 100 | 100 |
| Recomendaciones | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 0,9 s | 0,3 s |
| LCP | 0,9 s | 0,3 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |
| Speed Index | 0,9 s | 0,3 s |

Navegación con agentes: 3/3 en ambos. No hay datos de usuarios reales en este informe.
Son mediciones de laboratorio; los valores pueden variar.

## Los avisos de las capturas

- JavaScript antiguo: el aviso ya no aparece. Se retiran fallbacks de métodos
  presentes en los navegadores mínimos de Next 16; se conserva URL.canParse.
- CSS bloqueante y árbol de dependencias de red: los avisos ya no aparecen. CSS
  incluido en el HTML elimina la petición adicional antes del primer render.
- JavaScript sin usar: baja de 48,7 a 27,6 KiB estimados (la interfaz redondea 49 y
  28). Solo queda `11ccyutaej5wi.js`, runtime compartido de React/Next. El formulario,
  buscador del archivo y catálogo de servicios dejaron de viajar con la portada.
  No se eliminaron React ni la hidratación. No se afirma que la web tenga cero avisos.

JavaScript inicial de producción, gzip comparable: 181.615 → 159.564 bytes,
12,14 % menos (excluye nomodule). La cifra de ahorro estimado de Lighthouse no es
la misma que el tamaño realmente retirado del bundle.

## Validación y límites

Lint y build aprobados. npm ci completado. npm audit --audit-level=high: 0
vulnerabilidades. Pruebas de compatibilidad para URL.canParse y comprobación de
versión/hash del módulo original de Next aprobadas. 92 URLs verificadas localmente
y en producción: HTTP, metadatos, canonical, idiomas, UTF-8 y JSON-LD. Verificación
SEO/GEO: 184 bloques JSON-LD, 26 artículos y 20 imágenes de casos. Revisión en
Orca de móvil/escritorio, navegación, filtros, búsqueda, formulario y consentimiento.

CSS inline es una opción experimental de Next: aumenta el HTML y pierde caché
independiente de CSS en primera carga. Está documentada para revisar al actualizar.
El reemplazo de polyfills depende de un módulo interno; una actualización de Next
bloquea el build hasta revisar explícitamente compatibilidad y alias.

El primer intento público terminó con `net::ERR_TIMED_OUT`. El segundo produjo el
informe válido enlazado arriba; no se usan las auditorías fallidas como resultados.

Una ejecución adicional de Lighthouse CLI 13.7.0 devolvió rendimiento 62, TBT de
5.990 ms y 95 KiB sin usar. Se conserva íntegra para transparencia. Incluyó un script
bloqueante adicional de 167 KB en una ruta opaca, ausente de los scripts del HTML
público y de Orca. Una solicitud HTTP independiente con el mismo User-Agent devolvió
404 para esa ruta, mientras la portada devolvió 200 y solo sus scripts de Next.
El origen de ese recurso adicional no se determinó; esta ejecución local no se usa
como medición comparable a PageSpeed. El informe de Google y la comprobación directa
de los bundles coinciden en la ausencia de CSS externo bloqueante y polyfills antiguos.
